import { initTRPC, TRPCError } from '@trpc/server'
import { ApiKeySchema, GroupSchema, ServiceSchema } from '../components'

const t = initTRPC.create()

export const newRouter = t.router({
  getNewApikey: t.procedure.output(ApiKeySchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNewGroup: t.procedure.output(GroupSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNewService: t.procedure.output(ServiceSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
