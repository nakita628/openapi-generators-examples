import { os } from '@orpc/server'
import * as z from 'zod'
import { WaveSchema } from '../components'

export const postUpdateWave = os
  .route({
    method: 'POST',
    path: '/UpdateWave',
    description: 'Update wave.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      description: z
        .string()
        .regex(/^[^\x00]*$/)
        .min(0)
        .max(600)
        .meta({ description: 'Wave description.' })
        .exactOptional(),
      name: z
        .string()
        .regex(/^[^\s\x00]( *[^\s\x00])*$/)
        .min(1)
        .max(256)
        .meta({ description: 'Wave name.' })
        .exactOptional(),
      waveID: z
        .string()
        .regex(/^wave-[0-9a-zA-Z]{17}$/)
        .length(22)
        .meta({ description: 'Wave ID.' }),
    }),
  )
  .output(WaveSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
