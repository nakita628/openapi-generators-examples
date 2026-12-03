import { os } from '@orpc/server'
import { InputStringContainsSchema, OutputStringSchema } from '../components'

export const postContainsString = os
  .route({
    method: 'POST',
    path: '/ContainsString',
    tags: ['Text'],
    summary: 'Text - Contains string',
    description: 'Determine if a string contains another string',
  })
  .input(InputStringContainsSchema)
  .output(OutputStringSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
