import { initTRPC, TRPCError } from '@trpc/server'
import {
  ListDistributedGrantsRequestSchema,
  ListDistributedGrantsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLicenseManagerListDistributedGrantsRouter = t.router({
  postXAmzTargetAWSLicenseManagerListDistributedGrants: t.procedure
    .input(ListDistributedGrantsRequestSchema)
    .output(ListDistributedGrantsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
