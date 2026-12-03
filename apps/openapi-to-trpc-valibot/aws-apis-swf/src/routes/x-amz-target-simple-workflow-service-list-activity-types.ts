import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        maximumPageSize: v.optional(v.string()),
        nextPageToken: v.optional(v.string()),
        domain: v.intersect([
          DomainNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the domain in which the activity types have been registered.',
            ),
          ),
        ]),
        name: v.optional(
          v.intersect([
            NameSchema,
            v.pipe(
              v.any(),
              v.description('If specified, only lists the activity types that have this name.'),
            ),
          ]),
        ),
        registrationStatus: v.intersect([
          RegistrationStatusSchema,
          v.pipe(
            v.any(),
            v.description('Specifies the registration status of the activity types to list.'),
          ),
        ]),
        reverseOrder: v.optional(
          v.intersect([
            ReverseOrderSchema,
            v.pipe(
              v.any(),
              v.description(
                'When set to <code>true</code>, returns the results in reverse order. By default, the results are returned in ascending alphabetical order by <code>name</code> of the activity types.',
              ),
            ),
          ]),
        ),
      }),
    )
    .output(ActivityTypeInfosSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
