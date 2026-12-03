import { os } from '@orpc/server'
import { InputDateTimeDifferenceSchema, OutputDateDifferenceSchema } from '../components'

export const postDateTimeDifference = os
  .route({
    method: 'POST',
    path: '/DateTimeDifference',
    tags: ['DateTime'],
    summary: 'DateTime - DateTime difference',
    description: 'Calculate the difference between two dates',
  })
  .input(InputDateTimeDifferenceSchema)
  .output(OutputDateDifferenceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
