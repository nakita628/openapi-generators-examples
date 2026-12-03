import { initTRPC, TRPCError } from '@trpc/server'
import { RejectGrantRequestSchema, RejectGrantResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLicenseManagerRejectGrantRouter = t.router({
  postXAmzTargetAWSLicenseManagerRejectGrant: t.procedure
    .input(RejectGrantRequestSchema)
    .output(RejectGrantResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
