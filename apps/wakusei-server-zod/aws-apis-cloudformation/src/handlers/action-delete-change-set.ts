import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteChangeSet = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteChangeSet',
    description:
      '<p>Deletes the specified change set. Deleting change sets ensures that no one executes the wrong change set.</p> <p>If the call successfully completes, CloudFormation successfully deleted the change set.</p> <p>If <code>IncludeNestedStacks</code> specifies <code>True</code> during the creation of the nested change set, then <code>DeleteChangeSet</code> will delete all change sets that belong to the stacks hierarchy and will also delete all change sets for nested stacks with the status of <code>REVIEW_IN_PROGRESS</code>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ChangeSetName: z
        .string()
        .regex(/[a-zA-Z][-a-zA-Z0-9]*|arn:[-a-zA-Z0-9:\/]*/)
        .min(1)
        .max(1600),
      StackName: z
        .string()
        .regex(/([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/)
        .min(1)
        .exactOptional(),
      Action: z.literal('DeleteChangeSet'),
      Version: z.literal('2010-05-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteChangeSet = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteChangeSet',
    description:
      '<p>Deletes the specified change set. Deleting change sets ensures that no one executes the wrong change set.</p> <p>If the call successfully completes, CloudFormation successfully deleted the change set.</p> <p>If <code>IncludeNestedStacks</code> specifies <code>True</code> during the creation of the nested change set, then <code>DeleteChangeSet</code> will delete all change sets that belong to the stacks hierarchy and will also delete all change sets for nested stacks with the status of <code>REVIEW_IN_PROGRESS</code>.</p>',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('DeleteChangeSet'), Version: z.literal('2010-05-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
