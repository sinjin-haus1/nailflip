import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { OpenAI } from 'openai';
import ElevenLabs from 'elevenlabs';

@Injectable()
export class TtsService {
  private openai: OpenAI;
  private elevenlabs: typeof ElevenLabs;

  constructor(private configService: ConfigService) {
    this.openai = new OpenAI({ apiKey: this.configService.get('OPENAI_API_KEY') });
    this.elevenlabs = new ElevenLabs({
      apiKey: this.configService.get('ELEVENLABS_API_KEY') || '',
    });
  }

  async generateNarration(text: string, voiceId = 'alloy'): Promise<string> {
    const outputPath = `/tmp/nailflip_tts_${Date.now()}.mp3`;

    try {
      const mp3 = await this.openai.audio.speech.create({
        model: 'tts-1',
        voice: voiceId as any,
        input: text,
      });
      const buffer = Buffer.from(await mp3.arrayBuffer());
      require('fs').writeFileSync(outputPath, buffer);
      return outputPath;
    } catch {
      // fallback to elevenlabs
      const audio = await this.elevenlabs.textToSpeech.convert(voiceId || '21m00Tcm4TlvDq8ikWAM', {
        text,
        model_id: 'eleven_monolingual_v1',
      });
      const chunks: Buffer[] = [];
      for await (const chunk of audio) chunks.push(chunk);
      require('fs').writeFileSync(outputPath, Buffer.concat(chunks));
      return outputPath;
    }
  }

  getNailStyleNarrations(style: string): string {
    const narrations: Record<string, string> = {
      GEL: 'GEL NAILS — sleek, durable, and long-lasting shine. Perfect for everyday elegance.',
      ACRYLIC: 'ACRYLIC NAILS — strong, versatile, endless shape possibilities. Built to last.',
      FRENCH: 'FRENCH MANICURE — timeless, sophisticated, always in style. Classic beauty redefined.',
      ART: 'NAIL ART — expressive, bold, uniquely you. Every design tells a story.',
      MINIMALIST: 'MINIMALIST NAILS — clean lines, subtle beauty, effortless chic.',
    };
    return narrations[style] || narrations['GEL'];
  }
}
