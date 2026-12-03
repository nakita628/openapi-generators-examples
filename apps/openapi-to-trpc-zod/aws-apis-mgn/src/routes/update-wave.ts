import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { WaveSchema } from '../components'

const t = initTRPC.create()

export const UpdateWaveRouter = t.router({
  postUpdateWave: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
