import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeregisterOrganizationDelegatedAdminRequestSchema,
  DeregisterOrganizationDelegatedAdminResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101DeregisterOrganizationDelegatedAdminRouter =
  t.router({
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101DeregisterOrganizationDelegatedAdmin:
      t.procedure
        .input(DeregisterOrganizationDelegatedAdminRequestSchema)
        .output(DeregisterOrganizationDelegatedAdminResponseSchema)
        .mutation(() => {
          throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
        }),
  })
