import { os } from '@orpc/server'
import * as z from 'zod'
import { TagValueSchema, WaveSchema } from '../components'

export const postCreateWave = os
  .route({
    method: 'POST',
    path: '/CreateWave',
    description: 'Create wave.',
    successStatus: 201,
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
        .meta({ description: 'Wave name.' }),
      tags: z
        .record(z.string(), TagValueSchema)
        .meta({ description: 'Wave tags.' })
        .exactOptional(),
    }),
  )
  .output(WaveSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
