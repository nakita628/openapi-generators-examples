import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TagValueSchema, WaveSchema } from '../components'

const t = initTRPC.create()

export const CreateWaveRouter = t.router({
  postCreateWave: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
