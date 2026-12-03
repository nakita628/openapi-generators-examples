import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DescribeProtectedResourceOutputSchema,
  ListProtectedResourcesOutputSchema,
  ListRecoveryPointsByResourceOutputSchema,
} from '../components'

export const getResourcesResourceArn = os
  .route({
    method: 'GET',
    path: '/resources/{resourceArn}',
    description:
      'Returns information about a saved resource, including the last time it was backed up, its Amazon Resource Name (ARN), and the Amazon Web Services service type of the saved resource.',
    successDescription: 'Success',
  })
  .input(z.object({ resourceArn: z.string() }))
  .output(DescribeProtectedResourceOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getResources = os
  .route({
    method: 'GET',
    path: '/resources/',
    description:
      'Returns an array of resources successfully backed up by Backup, including the time the resource was saved, an Amazon Resource Name (ARN) of the resource, and a resource type.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      nextToken: z.string().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .exactOptional(),
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
  )
  .output(ListProtectedResourcesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getResourcesResourceArnRecoveryPoints = os
  .route({
    method: 'GET',
    path: '/resources/{resourceArn}/recovery-points/',
    description:
      '<p>Returns detailed information about all the recovery points of the type specified by a resource Amazon Resource Name (ARN).</p> <note> <p>For Amazon EFS and Amazon EC2, this action only lists recovery points created by Backup.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      resourceArn: z.string(),
      nextToken: z.string().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .exactOptional(),
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
  )
  .output(ListRecoveryPointsByResourceOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
