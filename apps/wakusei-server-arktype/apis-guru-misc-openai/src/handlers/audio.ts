import { os } from '@orpc/server'
import { CreateTranscriptionResponseSchema, CreateTranslationResponseSchema } from '../components'

export const postAudioTranscriptions = os
  .route({
    method: 'POST',
    path: '/audio/transcriptions',
    tags: ['OpenAI'],
    summary: 'Transcribes audio into the input language.',
  })
  .output(CreateTranscriptionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAudioTranslations = os
  .route({
    method: 'POST',
    path: '/audio/translations',
    tags: ['OpenAI'],
    summary: 'Translates audio into into English.',
  })
  .output(CreateTranslationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
