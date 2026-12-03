import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { NamespaceSchema } from '../components'

const t = initTRPC.create()

export const namespacesRouter = t.router({
  getNamespaces: t.procedure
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
    .output(z.array(NamespaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
