import { initTRPC, TRPCError } from '@trpc/server'
import { GetContactMethodsRequestSchema, GetContactMethodsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetContactMethodsRouter = t.router({
  postXAmzTargetLightsail20161128GetContactMethods: t.procedure
    .input(GetContactMethodsRequestSchema)
    .output(GetContactMethodsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
