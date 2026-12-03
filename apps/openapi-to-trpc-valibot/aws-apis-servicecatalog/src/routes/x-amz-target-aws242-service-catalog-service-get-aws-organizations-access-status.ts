import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetAWSOrganizationsAccessStatusInputSchema,
  GetAWSOrganizationsAccessStatusOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceGetAWSOrganizationsAccessStatusRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceGetAWSOrganizationsAccessStatus: t.procedure
    .input(GetAWSOrganizationsAccessStatusInputSchema)
    .output(GetAWSOrganizationsAccessStatusOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
