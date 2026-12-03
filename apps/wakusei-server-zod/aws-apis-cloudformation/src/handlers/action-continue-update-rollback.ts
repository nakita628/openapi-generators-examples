import { os } from '@orpc/server'
import * as z from 'zod'
import { ResourceToSkipSchema } from '../components'

export const getActionContinueUpdateRollback = os
  .route({
    method: 'GET',
    path: '/#Action=ContinueUpdateRollback',
    description:
      "<p>For a specified stack that's in the <code>UPDATE_ROLLBACK_FAILED</code> state, continues rolling it back to the <code>UPDATE_ROLLBACK_COMPLETE</code> state. Depending on the cause of the failure, you can manually <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/troubleshooting.html#troubleshooting-errors-update-rollback-failed\"> fix the error</a> and continue the rollback. By continuing the rollback, you can return your stack to a working state (the <code>UPDATE_ROLLBACK_COMPLETE</code> state), and then try to update the stack again.</p> <p>A stack goes into the <code>UPDATE_ROLLBACK_FAILED</code> state when CloudFormation can't roll back all changes after a failed stack update. For example, you might have a stack that's rolling back to an old database instance that was deleted outside of CloudFormation. Because CloudFormation doesn't know the database was deleted, it assumes that the database instance still exists and attempts to roll back to it, causing the update rollback to fail.</p>",
    successDescription: 'Success',
  })
  .input(
    z.object({
      StackName: z
        .string()
        .regex(/([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/)
        .min(1),
      RoleARN: z.string().min(20).max(2048).exactOptional(),
      ResourcesToSkip: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ResourceToSkipSchema),
        )
        .exactOptional(),
      ClientRequestToken: z
        .string()
        .regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
        .min(1)
        .max(128)
        .exactOptional(),
      Action: z.literal('ContinueUpdateRollback'),
      Version: z.literal('2010-05-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionContinueUpdateRollback = os
  .route({
    method: 'POST',
    path: '/#Action=ContinueUpdateRollback',
    description:
      "<p>For a specified stack that's in the <code>UPDATE_ROLLBACK_FAILED</code> state, continues rolling it back to the <code>UPDATE_ROLLBACK_COMPLETE</code> state. Depending on the cause of the failure, you can manually <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/troubleshooting.html#troubleshooting-errors-update-rollback-failed\"> fix the error</a> and continue the rollback. By continuing the rollback, you can return your stack to a working state (the <code>UPDATE_ROLLBACK_COMPLETE</code> state), and then try to update the stack again.</p> <p>A stack goes into the <code>UPDATE_ROLLBACK_FAILED</code> state when CloudFormation can't roll back all changes after a failed stack update. For example, you might have a stack that's rolling back to an old database instance that was deleted outside of CloudFormation. Because CloudFormation doesn't know the database was deleted, it assumes that the database instance still exists and attempts to roll back to it, causing the update rollback to fail.</p>",
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('ContinueUpdateRollback'), Version: z.literal('2010-05-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
