import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      StackName: z.string(),
      RetainResources: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(LogicalResourceIdSchema),
        )
        .exactOptional(),
      RoleARN: z.string().min(20).max(2048).exactOptional(),
      ClientRequestToken: z
        .string()
        .regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
        .min(1)
        .max(128)
        .exactOptional(),
      Action: z.literal('DeleteStack'),
      Version: z.literal('2010-05-15'),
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
  .input(z.object({ Action: z.literal('DeleteStack'), Version: z.literal('2010-05-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
