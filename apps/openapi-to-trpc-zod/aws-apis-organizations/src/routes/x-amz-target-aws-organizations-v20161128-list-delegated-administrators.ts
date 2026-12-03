import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListDelegatedAdministratorsResponseSchema, ServicePrincipalSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSOrganizationsV20161128ListDelegatedAdministratorsRouter = t.router({
  postXAmzTargetAWSOrganizationsV20161128ListDelegatedAdministrators: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ServicePrincipal: z
          .intersection(
            ServicePrincipalSchema,
            z
              .any()
              .meta({
                description:
                  "<p>Specifies a service principal name. If specified, then the operation lists the delegated administrators only for the specified service.</p> <p>If you don't specify a service principal, the operation lists all delegated administrators for all services in your organization.</p>",
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListDelegatedAdministratorsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
