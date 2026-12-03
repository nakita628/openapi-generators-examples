import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  InviteAccountToOrganizationRequestSchema,
  InviteAccountToOrganizationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSOrganizationsV20161128InviteAccountToOrganizationRouter = t.router({
  postXAmzTargetAWSOrganizationsV20161128InviteAccountToOrganization: t.procedure
    .input(Schema.toStandardSchemaV1(InviteAccountToOrganizationRequestSchema))
    .output(Schema.toStandardSchemaV1(InviteAccountToOrganizationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
