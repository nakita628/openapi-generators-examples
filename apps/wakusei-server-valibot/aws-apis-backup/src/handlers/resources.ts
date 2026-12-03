import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ resourceArn: v.string() }))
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
    v.object({
      nextToken: v.optional(v.string()),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
      ),
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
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
    v.object({
      resourceArn: v.string(),
      nextToken: v.optional(v.string()),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
      ),
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
    }),
  )
  .output(ListRecoveryPointsByResourceOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
