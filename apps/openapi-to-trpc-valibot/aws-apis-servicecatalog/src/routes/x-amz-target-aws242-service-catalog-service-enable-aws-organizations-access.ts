import { initTRPC, TRPCError } from '@trpc/server'
import {
  EnableAWSOrganizationsAccessInputSchema,
  EnableAWSOrganizationsAccessOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceEnableAWSOrganizationsAccessRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceEnableAWSOrganizationsAccess: t.procedure
    .input(EnableAWSOrganizationsAccessInputSchema)
    .output(EnableAWSOrganizationsAccessOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
