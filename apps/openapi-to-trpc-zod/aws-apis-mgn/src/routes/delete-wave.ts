import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DeleteWaveResponseSchema } from '../components'

const t = initTRPC.create()

export const DeleteWaveRouter = t.router({
  postDeleteWave: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
