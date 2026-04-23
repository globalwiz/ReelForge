import { GoogleGenAI } from "@google/genai";
import { AspectRatio, MediaType } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export async function generateImage(prompt: string, aspectRatio: AspectRatio) {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [{ text: prompt }],
      },
      config: {
        imageConfig: {
          aspectRatio: aspectRatio === '9:16' ? '9:16' : 
                       aspectRatio === '16:9' ? '16:9' : 
                       aspectRatio === '4:3' ? '4:3' : 
                       aspectRatio === '3:4' ? '3:4' : '1:1',
        }
      }
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
      }
    }
    throw new Error('No image was generated');
  } catch (error) {
    console.error('Image generation error:', error);
    throw error;
  }
}

export async function generateVideo(prompt: string, aspectRatio: '16:9' | '9:16') {
  const apiKey = process.env.GEMINI_API_KEY || '';
  try {
    let operation = await ai.models.generateVideos({
      model: 'veo-3.1-lite-generate-preview',
      prompt: prompt,
      config: {
        numberOfVideos: 1,
        resolution: '1080p',
        aspectRatio: aspectRatio,
      }
    });

    // Poll for completion
    while (!operation.done) {
      // Wait for 10 seconds as recommended
      await new Promise(resolve => setTimeout(resolve, 10000));
      operation = await ai.operations.getVideosOperation({ operation: operation });
    }

    const videoData = operation.response?.generatedVideos?.[0]?.video;
    
    if (videoData?.videoBytes) {
      return `data:video/mp4;base64,${videoData.videoBytes}`;
    } else if (videoData?.uri) {
      const resp = await fetch(videoData.uri, {
        method: 'GET',
        headers: {
          'x-goog-api-key': apiKey,
        },
      });
      const blob = await resp.blob();
      return URL.createObjectURL(blob);
    }
    
    throw new Error('Video generation failed or returned no data');
  } catch (error) {
    console.error('Video generation error:', error);
    throw error;
  }
}
