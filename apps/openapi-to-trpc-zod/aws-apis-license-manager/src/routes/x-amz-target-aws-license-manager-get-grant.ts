import { initTRPC, TRPCError } from '@trpc/server'
import { GetGrantRequestSchema, GetGrantResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLicenseManagerGetGrantRouter = t.router({
  postXAmzTargetAWSLicenseManagerGetGrant: t.procedure
    .input(GetGrantRequestSchema)
    .output(GetGrantResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
