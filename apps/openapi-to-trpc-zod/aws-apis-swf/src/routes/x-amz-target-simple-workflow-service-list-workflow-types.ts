import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        maximumPageSize: z.string().exactOptional(),
        nextPageToken: z.string().exactOptional(),
        domain: z.intersection(
          DomainNameSchema,
          z
            .any()
            .meta({
              description:
                'The name of the domain in which the workflow types have been registered.',
            }),
        ),
        name: z
          .intersection(
            NameSchema,
            z.any().meta({ description: 'If specified, lists the workflow type with this name.' }),
          )
          .exactOptional(),
        registrationStatus: z.intersection(
          RegistrationStatusSchema,
          z
            .any()
            .meta({
              description: 'Specifies the registration status of the workflow types to list.',
            }),
        ),
        reverseOrder: z
          .intersection(
            ReverseOrderSchema,
            z
              .any()
              .meta({
                description:
                  'When set to <code>true</code>, returns the results in reverse order. By default the results are returned in ascending alphabetical order of the <code>name</code> of the workflow types.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(WorkflowTypeInfosSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
