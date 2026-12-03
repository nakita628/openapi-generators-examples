import { os } from '@orpc/server'
import { InputConvertVolumeSchema, OutputNumberSchema } from '../components'

export const postConvertVolume = os
  .route({
    method: 'POST',
    path: '/ConvertVolume',
    tags: ['Math'],
    summary: 'Math - Convert volume',
    description: 'Convert value from one volume measurement to another',
  })
  .input(InputConvertVolumeSchema)
  .output(OutputNumberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
