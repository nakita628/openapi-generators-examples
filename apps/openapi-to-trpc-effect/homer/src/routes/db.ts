import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { NodeListResponseSchema } from '../components'

const t = initTRPC.create()

export const dbRouter = t.router({
  getDbNodes: t.procedure.output(Schema.toStandardSchemaV1(NodeListResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
