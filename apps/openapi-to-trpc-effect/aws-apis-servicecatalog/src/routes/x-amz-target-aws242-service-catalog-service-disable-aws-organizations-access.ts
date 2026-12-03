import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DisableAWSOrganizationsAccessInputSchema,
  DisableAWSOrganizationsAccessOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceDisableAWSOrganizationsAccessRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceDisableAWSOrganizationsAccess: t.procedure
    .input(Schema.toStandardSchemaV1(DisableAWSOrganizationsAccessInputSchema))
    .output(Schema.toStandardSchemaV1(DisableAWSOrganizationsAccessOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
