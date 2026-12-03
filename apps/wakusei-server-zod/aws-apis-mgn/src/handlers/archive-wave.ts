import { os } from '@orpc/server'
import * as z from 'zod'
import { WaveSchema } from '../components'

export const postArchiveWave = os
  .route({
    method: 'POST',
    path: '/ArchiveWave',
    description: 'Archive wave.',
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
  .output(WaveSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
