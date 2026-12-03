import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { NodeListResultSchema, NodeSchema } from '../components'

const t = initTRPC.create()

export const infraRouter = t.router({
  getInfraNodes: t.procedure.output(NodeListResultSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getInfraNodesId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(NodeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
