import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ resourceArn: type('string') }))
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
    type({
      'nextToken?': type('string'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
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
    type({
      resourceArn: type('string'),
      'nextToken?': type('string'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
    }),
  )
  .output(ListRecoveryPointsByResourceOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
