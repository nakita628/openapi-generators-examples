import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { McpRequestSchema } from '../components'

const t = initTRPC.create()

export const mcpRouter = t.router({
  postMcp: t.procedure
    .input(Schema.toStandardSchemaV1(McpRequestSchema))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
