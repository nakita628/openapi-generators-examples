import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { NodeListResultSchema, NodeSchema } from '../components'

const t = initTRPC.create()

export const infraRouter = t.router({
  getInfraNodes: t.procedure.output(Schema.toStandardSchemaV1(NodeListResultSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getInfraNodesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(NodeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
