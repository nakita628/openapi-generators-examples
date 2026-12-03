import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateGovCloudAccountRequestSchema,
  CreateGovCloudAccountResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSOrganizationsV20161128CreateGovCloudAccountRouter = t.router({
  postXAmzTargetAWSOrganizationsV20161128CreateGovCloudAccount: t.procedure
    .input(CreateGovCloudAccountRequestSchema)
    .output(CreateGovCloudAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
