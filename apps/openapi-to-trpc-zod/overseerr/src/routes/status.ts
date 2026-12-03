import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const statusRouter = t.router({
  getStatus: t.procedure
    .output(
      z.object({
        version: z
          .string()
          .meta({ examples: ['1.0.0'] })
          .exactOptional(),
        commitTag: z.string().exactOptional(),
        updateAvailable: z.boolean().exactOptional(),
        commitsBehind: z.number().exactOptional(),
        restartRequired: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatusAppdata: t.procedure
    .output(
      z.object({
        appData: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        appDataPath: z
          .string()
          .meta({ examples: ['/app/config'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
