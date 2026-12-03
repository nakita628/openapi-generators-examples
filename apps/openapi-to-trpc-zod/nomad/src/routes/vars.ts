import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { VariableMetadataSchema } from '../components'

const t = initTRPC.create()

export const varsRouter = t.router({
  getVars: t.procedure
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        wait: z.string().exactOptional(),
        stale: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        per_page: z.int().exactOptional(),
        next_token: z.string().exactOptional(),
      }),
    )
    .output(z.array(VariableMetadataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
