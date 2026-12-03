import { os } from '@orpc/server'
import { InputTranslateStringSchema, OutputStringSchema } from '../components'

export const postTranslateString = os
  .route({
    method: 'POST',
    path: '/TranslateString',
    tags: ['Text'],
    summary: 'Text - Translate string',
    description: 'Translate a string into a different language',
  })
  .input(InputTranslateStringSchema)
  .output(OutputStringSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
