import { initTRPC, TRPCError } from '@trpc/server'
import { CreateGrantRequestSchema, CreateGrantResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLicenseManagerCreateGrantRouter = t.router({
  postXAmzTargetAWSLicenseManagerCreateGrant: t.procedure
    .input(CreateGrantRequestSchema)
    .output(CreateGrantResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
