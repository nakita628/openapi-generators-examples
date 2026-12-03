import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { NodeListResultSchema, NodeSchema } from '../components'

const t = initTRPC.create()

export const infraRouter = t.router({
  getInfraNodes: t.procedure.output(NodeListResultSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getInfraNodesId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(NodeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
