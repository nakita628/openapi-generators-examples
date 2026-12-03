import { os } from '@orpc/server'
import { InputConvertPowerSchema, OutputNumberSchema } from '../components'

export const postConvertPower = os
  .route({
    method: 'POST',
    path: '/ConvertPower',
    tags: ['Math'],
    summary: 'Math - Convert power',
    description: 'Convert value from one power measurement to another',
  })
  .input(InputConvertPowerSchema)
  .output(OutputNumberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
