import { os } from '@orpc/server'
import { OutputStringSchema } from '../components'

export const postSpeechToText = os
  .route({
    method: 'POST',
    path: '/SpeechToText',
    tags: ['Text'],
    summary: 'Text - Speech to Text',
    description: 'Convert audio file to text (10MB limit)',
  })
  .output(OutputStringSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
