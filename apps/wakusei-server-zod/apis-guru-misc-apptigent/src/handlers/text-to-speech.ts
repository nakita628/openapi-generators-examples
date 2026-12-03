import { os } from '@orpc/server'
import { InputTextToSpeechSchema } from '../components'

export const postTextToSpeech = os
  .route({
    method: 'POST',
    path: '/TextToSpeech',
    tags: ['Text'],
    summary: 'Text - Text to Speech',
    description: 'Convert text to an audio file using AI-driven speech synthesis.',
  })
  .input(InputTextToSpeechSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
