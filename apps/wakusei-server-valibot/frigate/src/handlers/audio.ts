import { os } from '@orpc/server'
import { AudioTranscriptionBodySchema, GenericResponseSchema } from '../components'

export const putAudioTranscribe = os
  .route({
    method: 'PUT',
    path: '/audio/transcribe',
    tags: ['Classification'],
    summary: 'Transcribe audio',
    description:
      '**Access:** Admin role required.\n\nTranscribes audio from a specific event.\n    Requires audio transcription to be enabled in the configuration. The event_id\n    must exist in the database. Returns a success message or an error if audio transcription is not enabled or the event_id is invalid.',
    successDescription: 'Successful Response',
  })
  .input(AudioTranscriptionBodySchema)
  .output(GenericResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
