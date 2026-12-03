import { os } from '@orpc/server'
import * as z from 'zod'
import { StackStatusSchema } from '../components'

export const getActionListStacks = os
  .route({
    method: 'GET',
    path: '/#Action=ListStacks',
    description:
      'Returns the summary information for stacks whose status matches the specified StackStatusFilter. Summary information for stacks that have been deleted is kept for 90 days after the stack is deleted. If no StackStatusFilter is specified, summary information for all stacks is returned (including existing stacks and stacks that have been deleted).',
    successDescription: 'Success',
  })
  .input(
    z.object({
      NextToken: z.string().min(1).max(1024).exactOptional(),
      StackStatusFilter: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(StackStatusSchema),
        )
        .exactOptional(),
      Action: z.literal('ListStacks'),
      Version: z.literal('2010-05-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionListStacks = os
  .route({
    method: 'POST',
    path: '/#Action=ListStacks',
    description:
      'Returns the summary information for stacks whose status matches the specified StackStatusFilter. Summary information for stacks that have been deleted is kept for 90 days after the stack is deleted. If no StackStatusFilter is specified, summary information for all stacks is returned (including existing stacks and stacks that have been deleted).',
    successDescription: 'Success',
  })
  .input(
    z.object({
      NextToken: z.string().exactOptional(),
      Action: z.literal('ListStacks'),
      Version: z.literal('2010-05-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
