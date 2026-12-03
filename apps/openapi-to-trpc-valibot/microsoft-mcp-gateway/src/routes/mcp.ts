import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { McpRequestSchema } from '../components'

const t = initTRPC.create()

export const mcpRouter = t.router({
  postMcp: t.procedure
    .input(McpRequestSchema)
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
