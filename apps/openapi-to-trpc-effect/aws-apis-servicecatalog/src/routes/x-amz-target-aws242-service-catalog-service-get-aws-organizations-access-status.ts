import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetAWSOrganizationsAccessStatusInputSchema,
  GetAWSOrganizationsAccessStatusOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceGetAWSOrganizationsAccessStatusRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceGetAWSOrganizationsAccessStatus: t.procedure
    .input(Schema.toStandardSchemaV1(GetAWSOrganizationsAccessStatusInputSchema))
    .output(Schema.toStandardSchemaV1(GetAWSOrganizationsAccessStatusOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
