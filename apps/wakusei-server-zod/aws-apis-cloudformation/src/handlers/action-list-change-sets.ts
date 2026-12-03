import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionListChangeSets = os
  .route({
    method: 'GET',
    path: '/#Action=ListChangeSets',
    description:
      'Returns the ID and status of each active change set for a stack. For example, CloudFormation lists change sets that are in the <code>CREATE_IN_PROGRESS</code> or <code>CREATE_PENDING</code> state.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      StackName: z
        .string()
        .regex(/([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/)
        .min(1),
      NextToken: z.string().min(1).max(1024).exactOptional(),
      Action: z.literal('ListChangeSets'),
      Version: z.literal('2010-05-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionListChangeSets = os
  .route({
    method: 'POST',
    path: '/#Action=ListChangeSets',
    description:
      'Returns the ID and status of each active change set for a stack. For example, CloudFormation lists change sets that are in the <code>CREATE_IN_PROGRESS</code> or <code>CREATE_PENDING</code> state.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      NextToken: z.string().exactOptional(),
      Action: z.literal('ListChangeSets'),
      Version: z.literal('2010-05-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
