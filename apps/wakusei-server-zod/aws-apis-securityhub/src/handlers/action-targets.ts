import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      Name: z
        .string()
        .regex(/.*\S.*/)
        .meta({
          description: 'The name of the custom action target. Can contain up to 20 characters.',
        }),
      Description: z
        .string()
        .regex(/.*\S.*/)
        .meta({ description: 'The description for the custom action target.' }),
      Id: z
        .string()
        .regex(/.*\S.*/)
        .meta({
          description:
            'The ID for the custom action target. Can contain up to 20 alphanumeric characters.',
        }),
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
  .input(z.object({ ActionTargetArn: z.string().regex(/.*\S.*/) }))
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
    z.object({
      ActionTargetArn: z.string().regex(/.*\S.*/),
      Name: z
        .string()
        .regex(/.*\S.*/)
        .meta({ description: 'The updated name of the custom action target.' })
        .exactOptional(),
      Description: z
        .string()
        .regex(/.*\S.*/)
        .meta({ description: 'The updated description for the custom action target.' })
        .exactOptional(),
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
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      ActionTargetArns: z
        .array(NonEmptyStringSchema)
        .meta({
          description:
            'A list of custom action target ARNs for the custom action targets to retrieve.',
        })
        .exactOptional(),
    }),
  )
  .output(DescribeActionTargetsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
