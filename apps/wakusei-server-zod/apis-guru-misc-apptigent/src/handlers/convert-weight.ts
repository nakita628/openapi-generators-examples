import { os } from '@orpc/server'
import { InputConvertWeightSchema, OutputNumberSchema } from '../components'

export const postConvertWeight = os
  .route({
    method: 'POST',
    path: '/ConvertWeight',
    tags: ['Math'],
    summary: 'Math - Convert weight',
    description: 'Convert value from one weight measurement to another',
  })
  .input(InputConvertWeightSchema)
  .output(OutputNumberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
