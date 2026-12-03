import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DomainInfosSchema, RegistrationStatusSchema, ReverseOrderSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSimpleWorkflowServiceListDomainsRouter = t.router({
  postXAmzTargetSimpleWorkflowServiceListDomains: t.procedure
    .input(
      z.object({
        maximumPageSize: z.string().exactOptional(),
        nextPageToken: z.string().exactOptional(),
        registrationStatus: z.intersection(
          RegistrationStatusSchema,
          z
            .any()
            .meta({ description: 'Specifies the registration status of the domains to list.' }),
        ),
        reverseOrder: z
          .intersection(
            ReverseOrderSchema,
            z
              .any()
              .meta({
                description:
                  'When set to <code>true</code>, returns the results in reverse order. By default, the results are returned in ascending alphabetical order by <code>name</code> of the domains.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DomainInfosSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
