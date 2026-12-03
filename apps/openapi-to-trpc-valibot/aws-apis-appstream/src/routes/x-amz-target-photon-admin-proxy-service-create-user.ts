import { initTRPC, TRPCError } from '@trpc/server'
import { CreateUserRequestSchema, CreateUserResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceCreateUserRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceCreateUser: t.procedure
    .input(CreateUserRequestSchema)
    .output(CreateUserResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
