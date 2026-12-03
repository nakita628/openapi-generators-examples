import { os } from '@orpc/server'
import { InputConvertEnergySchema, OutputNumberSchema } from '../components'

export const postConvertEnergy = os
  .route({
    method: 'POST',
    path: '/ConvertEnergy',
    tags: ['Math'],
    summary: 'Math - Convert energy',
    description: 'Convert value from one energy measurement to another',
  })
  .input(InputConvertEnergySchema)
  .output(OutputNumberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
