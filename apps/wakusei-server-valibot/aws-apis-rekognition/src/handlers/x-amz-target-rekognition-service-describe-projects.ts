import { os } from '@orpc/server'
import * as v from 'valibot'
import { DescribeProjectsResponseSchema, ProjectNamesSchema } from '../components'

export const postXAmzTargetRekognitionServiceDescribeProjects = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=RekognitionService.DescribeProjects',
    description:
      '<p>Gets information about your Amazon Rekognition Custom Labels projects. </p> <p>This operation requires permissions to perform the <code>rekognition:DescribeProjects</code> action.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      ProjectNames: v.optional(
        v.intersect([
          ProjectNamesSchema,
          v.pipe(
            v.any(),
            v.description(
              "A list of the projects that you want Amazon Rekognition Custom Labels to describe. If you don't specify a value, the response includes descriptions for all the projects in your AWS account.",
            ),
          ),
        ]),
      ),
    }),
  )
  .output(DescribeProjectsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
