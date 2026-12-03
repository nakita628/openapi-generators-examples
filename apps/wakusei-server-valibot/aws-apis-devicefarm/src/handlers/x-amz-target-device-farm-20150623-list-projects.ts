import { os } from '@orpc/server'
import * as v from 'valibot'
import { AmazonResourceNameSchema, ListProjectsResultSchema } from '../components'

export const postXAmzTargetDeviceFarm20150623ListProjects = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DeviceFarm_20150623.ListProjects',
    description: 'Gets information about projects.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      nextToken: v.optional(v.string()),
      arn: v.optional(
        v.intersect([
          AmazonResourceNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'Optional. If no Amazon Resource Name (ARN) is specified, then AWS Device Farm returns a list of all projects for the AWS account. You can also specify a project ARN.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(ListProjectsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
