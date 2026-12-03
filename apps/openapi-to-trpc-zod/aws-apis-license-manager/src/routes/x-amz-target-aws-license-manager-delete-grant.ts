import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteGrantRequestSchema, DeleteGrantResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLicenseManagerDeleteGrantRouter = t.router({
  postXAmzTargetAWSLicenseManagerDeleteGrant: t.procedure
    .input(DeleteGrantRequestSchema)
    .output(DeleteGrantResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
