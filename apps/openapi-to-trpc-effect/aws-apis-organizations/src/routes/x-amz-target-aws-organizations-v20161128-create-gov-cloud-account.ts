import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateGovCloudAccountRequestSchema,
  CreateGovCloudAccountResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSOrganizationsV20161128CreateGovCloudAccountRouter = t.router({
  postXAmzTargetAWSOrganizationsV20161128CreateGovCloudAccount: t.procedure
    .input(Schema.toStandardSchemaV1(CreateGovCloudAccountRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateGovCloudAccountResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
