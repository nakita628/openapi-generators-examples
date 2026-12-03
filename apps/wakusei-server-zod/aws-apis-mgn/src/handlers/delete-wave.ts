import { os } from '@orpc/server'
import * as z from 'zod'
import { DeleteWaveResponseSchema } from '../components'

export const postDeleteWave = os
  .route({
    method: 'POST',
    path: '/DeleteWave',
    description: 'Delete wave.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    z.object({
      waveID: z
        .string()
        .regex(/^wave-[0-9a-zA-Z]{17}$/)
        .length(22)
        .meta({ description: 'Wave ID.' }),
    }),
  )
  .output(DeleteWaveResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
