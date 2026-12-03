import { os } from '@orpc/server'
import { InputConvertDurationSchema, OutputNumberSchema } from '../components'

export const postConvertDuration = os
  .route({
    method: 'POST',
    path: '/ConvertDuration',
    tags: ['Math'],
    summary: 'Math - Convert duration',
    description: 'Convert value from one duration measurement to another',
  })
  .input(InputConvertDurationSchema)
  .output(OutputNumberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
