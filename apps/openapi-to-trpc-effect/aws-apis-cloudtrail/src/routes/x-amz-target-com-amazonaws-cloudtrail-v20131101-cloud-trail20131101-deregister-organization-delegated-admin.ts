import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeregisterOrganizationDelegatedAdminRequestSchema,
  DeregisterOrganizationDelegatedAdminResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101DeregisterOrganizationDelegatedAdminRouter =
  t.router({
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101DeregisterOrganizationDelegatedAdmin:
      t.procedure
        .input(Schema.toStandardSchemaV1(DeregisterOrganizationDelegatedAdminRequestSchema))
        .output(Schema.toStandardSchemaV1(DeregisterOrganizationDelegatedAdminResponseSchema))
        .mutation(() => {
          throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
        }),
  })
