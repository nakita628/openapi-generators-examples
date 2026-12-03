import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  EnableAWSOrganizationsAccessInputSchema,
  EnableAWSOrganizationsAccessOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceEnableAWSOrganizationsAccessRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceEnableAWSOrganizationsAccess: t.procedure
    .input(Schema.toStandardSchemaV1(EnableAWSOrganizationsAccessInputSchema))
    .output(Schema.toStandardSchemaV1(EnableAWSOrganizationsAccessOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
