import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ApiKeySchema, GroupSchema, ServiceSchema } from '../components'

const t = initTRPC.create()

export const newRouter = t.router({
  getNewApikey: t.procedure.output(Schema.toStandardSchemaV1(ApiKeySchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNewGroup: t.procedure.output(Schema.toStandardSchemaV1(GroupSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNewService: t.procedure.output(Schema.toStandardSchemaV1(ServiceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
