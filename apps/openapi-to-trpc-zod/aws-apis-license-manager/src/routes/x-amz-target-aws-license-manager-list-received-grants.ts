import { initTRPC, TRPCError } from '@trpc/server'
import { ListReceivedGrantsRequestSchema, ListReceivedGrantsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLicenseManagerListReceivedGrantsRouter = t.router({
  postXAmzTargetAWSLicenseManagerListReceivedGrants: t.procedure
    .input(ListReceivedGrantsRequestSchema)
    .output(ListReceivedGrantsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
