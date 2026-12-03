import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionListStackResources = os
  .route({
    method: 'GET',
    path: '/#Action=ListStackResources',
    description:
      '<p>Returns descriptions of all resources of the specified stack.</p> <p>For deleted stacks, ListStackResources returns resource information for up to 90 days after the stack has been deleted.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      StackName: z.string(),
      NextToken: z.string().min(1).max(1024).exactOptional(),
      Action: z.literal('ListStackResources'),
      Version: z.literal('2010-05-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionListStackResources = os
  .route({
    method: 'POST',
    path: '/#Action=ListStackResources',
    description:
      '<p>Returns descriptions of all resources of the specified stack.</p> <p>For deleted stacks, ListStackResources returns resource information for up to 90 days after the stack has been deleted.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      NextToken: z.string().exactOptional(),
      Action: z.literal('ListStackResources'),
      Version: z.literal('2010-05-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
