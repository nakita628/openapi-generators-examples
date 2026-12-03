import { os } from '@orpc/server'
import * as v from 'valibot'
import { LogicalResourceIdSchema } from '../components'

export const getActionDeleteStack = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteStack',
    description:
      "Deletes a specified stack. Once the call completes successfully, stack deletion starts. Deleted stacks don't show up in the <a>DescribeStacks</a> operation if the deletion has been completed successfully.",
    successDescription: 'Success',
  })
  .input(
    v.object({
      StackName: v.string(),
      RetainResources: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(LogicalResourceIdSchema),
        ),
      ),
      RoleARN: v.optional(v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048))),
      ClientRequestToken: v.optional(
        v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      ),
      Action: v.literal('DeleteStack'),
      Version: v.literal('2010-05-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteStack = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteStack',
    description:
      "Deletes a specified stack. Once the call completes successfully, stack deletion starts. Deleted stacks don't show up in the <a>DescribeStacks</a> operation if the deletion has been completed successfully.",
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('DeleteStack'), Version: v.literal('2010-05-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
