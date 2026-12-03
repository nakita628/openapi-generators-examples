import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CreateActionTargetResponseSchema,
  DeleteActionTargetResponseSchema,
  DescribeActionTargetsResponseSchema,
  NonEmptyStringSchema,
  UpdateActionTargetResponseSchema,
} from '../components'

export const postActionTargets = os
  .route({
    method: 'POST',
    path: '/actionTargets',
    description:
      '<p>Creates a custom action target in Security Hub.</p> <p>You can use custom actions on findings and insights in Security Hub to trigger target actions in Amazon CloudWatch Events.</p>',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteActionTargetsActionTargetArn = os
  .route({
    method: 'DELETE',
    path: '/actionTargets/{ActionTargetArn}',
    description:
      '<p>Deletes a custom action target from Security Hub.</p> <p>Deleting a custom action target does not affect any findings or insights that were already sent to Amazon CloudWatch Events using the custom action.</p>',
    successDescription: 'Success',
  })
  .input(v.object({ ActionTargetArn: v.pipe(v.string(), v.regex(/.*\S.*/)) }))
  .output(DeleteActionTargetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchActionTargetsActionTargetArn = os
  .route({
    method: 'PATCH',
    path: '/actionTargets/{ActionTargetArn}',
    description: 'Updates the name and description of a custom action target in Security Hub.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionTargetsGet = os
  .route({
    method: 'POST',
    path: '/actionTargets/get',
    description: 'Returns a list of the custom action targets in Security Hub in your account.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      ActionTargetArns: v.optional(
        v.pipe(
          v.array(NonEmptyStringSchema),
          v.description(
            'A list of custom action target ARNs for the custom action targets to retrieve.',
          ),
        ),
      ),
    }),
  )
  .output(DescribeActionTargetsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
