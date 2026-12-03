import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ActivityTypeInfosSchema,
  DomainNameSchema,
  NameSchema,
  RegistrationStatusSchema,
  ReverseOrderSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSimpleWorkflowServiceListActivityTypesRouter = t.router({
  postXAmzTargetSimpleWorkflowServiceListActivityTypes: t.procedure
    .input(
      z.object({
        maximumPageSize: z.string().exactOptional(),
        nextPageToken: z.string().exactOptional(),
        domain: z.intersection(
          DomainNameSchema,
          z
            .any()
            .meta({
              description:
                'The name of the domain in which the activity types have been registered.',
            }),
        ),
        name: z
          .intersection(
            NameSchema,
            z
              .any()
              .meta({
                description: 'If specified, only lists the activity types that have this name.',
              }),
          )
          .exactOptional(),
        registrationStatus: z.intersection(
          RegistrationStatusSchema,
          z
            .any()
            .meta({
              description: 'Specifies the registration status of the activity types to list.',
            }),
        ),
        reverseOrder: z
          .intersection(
            ReverseOrderSchema,
            z
              .any()
              .meta({
                description:
                  'When set to <code>true</code>, returns the results in reverse order. By default, the results are returned in ascending alphabetical order by <code>name</code> of the activity types.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ActivityTypeInfosSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
