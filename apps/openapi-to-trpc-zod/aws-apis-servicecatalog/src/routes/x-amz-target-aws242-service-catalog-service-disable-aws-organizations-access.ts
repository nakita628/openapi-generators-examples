import { initTRPC, TRPCError } from '@trpc/server'
import {
  DisableAWSOrganizationsAccessInputSchema,
  DisableAWSOrganizationsAccessOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceDisableAWSOrganizationsAccessRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceDisableAWSOrganizationsAccess: t.procedure
    .input(DisableAWSOrganizationsAccessInputSchema)
    .output(DisableAWSOrganizationsAccessOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
