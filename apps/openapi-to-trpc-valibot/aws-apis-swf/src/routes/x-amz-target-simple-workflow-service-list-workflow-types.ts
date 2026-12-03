import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DomainNameSchema,
  NameSchema,
  RegistrationStatusSchema,
  ReverseOrderSchema,
  WorkflowTypeInfosSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSimpleWorkflowServiceListWorkflowTypesRouter = t.router({
  postXAmzTargetSimpleWorkflowServiceListWorkflowTypes: t.procedure
    .input(
      v.object({
        maximumPageSize: v.optional(v.string()),
        nextPageToken: v.optional(v.string()),
        domain: v.intersect([
          DomainNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the domain in which the workflow types have been registered.',
            ),
          ),
        ]),
        name: v.optional(
          v.intersect([
            NameSchema,
            v.pipe(v.any(), v.description('If specified, lists the workflow type with this name.')),
          ]),
        ),
        registrationStatus: v.intersect([
          RegistrationStatusSchema,
          v.pipe(
            v.any(),
            v.description('Specifies the registration status of the workflow types to list.'),
          ),
        ]),
        reverseOrder: v.optional(
          v.intersect([
            ReverseOrderSchema,
            v.pipe(
              v.any(),
              v.description(
                'When set to <code>true</code>, returns the results in reverse order. By default the results are returned in ascending alphabetical order of the <code>name</code> of the workflow types.',
              ),
            ),
          ]),
        ),
      }),
    )
    .output(WorkflowTypeInfosSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
