import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { WaveSchema } from '../components'

const t = initTRPC.create()

export const UnarchiveWaveRouter = t.router({
  postUnarchiveWave: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
