import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const versionRouter = t.router({
  getVersion: t.procedure
    .output(
      z.object({
        version: z.string().meta({ description: 'The version of Ory Hydra.' }).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
