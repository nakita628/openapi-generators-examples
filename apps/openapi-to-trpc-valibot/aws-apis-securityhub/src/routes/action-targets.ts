import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CreateActionTargetResponseSchema,
  DeleteActionTargetResponseSchema,
  DescribeActionTargetsResponseSchema,
  NonEmptyStringSchema,
  UpdateActionTargetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const actionTargetsRouter = t.router({
  postActionTargets: t.procedure
    .input(
      v.object({
        Name: v.pipe(
          v.pipe(v.string(), v.regex(/.*\S.*/)),
          v.description('The name of the custom action target. Can contain up to 20 characters.'),
        ),
        Description: v.pipe(
          v.pipe(v.string(), v.regex(/.*\S.*/)),
          v.description('The description for the custom action target.'),
        ),
        Id: v.pipe(
          v.pipe(v.string(), v.regex(/.*\S.*/)),
          v.description(
            'The ID for the custom action target. Can contain up to 20 alphanumeric characters.',
          ),
        ),
      }),
    )
    .output(CreateActionTargetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteActionTargetsActionTargetArn: t.procedure
    .input(v.object({ ActionTargetArn: v.pipe(v.string(), v.regex(/.*\S.*/)) }))
    .output(DeleteActionTargetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchActionTargetsActionTargetArn: t.procedure
    .input(
      v.object({
        ActionTargetArn: v.pipe(v.string(), v.regex(/.*\S.*/)),
        Name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/.*\S.*/)),
            v.description('The updated name of the custom action target.'),
          ),
        ),
        Description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/.*\S.*/)),
            v.description('The updated description for the custom action target.'),
          ),
        ),
      }),
    )
    .output(UpdateActionTargetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionTargetsGet: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          ActionTargetArns: v.pipe(
            v.array(NonEmptyStringSchema),
            v.description(
              'A list of custom action target ARNs for the custom action targets to retrieve.',
            ),
          ),
        }),
      ),
    )
    .output(DescribeActionTargetsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
