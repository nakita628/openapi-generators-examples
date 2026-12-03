import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DomainInfosSchema, RegistrationStatusSchema, ReverseOrderSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSimpleWorkflowServiceListDomainsRouter = t.router({
  postXAmzTargetSimpleWorkflowServiceListDomains: t.procedure
    .input(
      v.object({
        maximumPageSize: v.optional(v.string()),
        nextPageToken: v.optional(v.string()),
        registrationStatus: v.intersect([
          RegistrationStatusSchema,
          v.pipe(
            v.any(),
            v.description('Specifies the registration status of the domains to list.'),
          ),
        ]),
        reverseOrder: v.optional(
          v.intersect([
            ReverseOrderSchema,
            v.pipe(
              v.any(),
              v.description(
                'When set to <code>true</code>, returns the results in reverse order. By default, the results are returned in ascending alphabetical order by <code>name</code> of the domains.',
              ),
            ),
          ]),
        ),
      }),
    )
    .output(DomainInfosSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
