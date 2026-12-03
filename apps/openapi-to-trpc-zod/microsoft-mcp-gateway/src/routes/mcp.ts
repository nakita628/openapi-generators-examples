import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { McpRequestSchema } from '../components'

const t = initTRPC.create()

export const mcpRouter = t.router({
  postMcp: t.procedure
    .input(McpRequestSchema)
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
