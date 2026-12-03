import { os } from '@orpc/server'
import { InputStringComparisonSchema, OutputStringSchema } from '../components'

export const postCompareStrings = os
  .route({
    method: 'POST',
    path: '/CompareStrings',
    tags: ['Text'],
    summary: 'Text - Compare strings',
    description: 'Perform a comparison of two strings',
  })
  .input(InputStringComparisonSchema)
  .output(OutputStringSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
