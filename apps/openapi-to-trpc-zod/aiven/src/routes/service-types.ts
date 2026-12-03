import { initTRPC, TRPCError } from '@trpc/server'
import { ListPublicServiceTypesResponseSchema } from '../components'

const t = initTRPC.create()

export const serviceTypesRouter = t.router({
  getServiceTypes: t.procedure.output(ListPublicServiceTypesResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
