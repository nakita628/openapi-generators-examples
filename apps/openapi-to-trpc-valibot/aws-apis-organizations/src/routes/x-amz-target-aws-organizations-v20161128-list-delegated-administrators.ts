import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListDelegatedAdministratorsResponseSchema, ServicePrincipalSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSOrganizationsV20161128ListDelegatedAdministratorsRouter = t.router({
  postXAmzTargetAWSOrganizationsV20161128ListDelegatedAdministrators: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          ServicePrincipal: v.intersect([
            ServicePrincipalSchema,
            v.pipe(
              v.any(),
              v.description(
                "<p>Specifies a service principal name. If specified, then the operation lists the delegated administrators only for the specified service.</p> <p>If you don't specify a service principal, the operation lists all delegated administrators for all services in your organization.</p>",
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListDelegatedAdministratorsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
