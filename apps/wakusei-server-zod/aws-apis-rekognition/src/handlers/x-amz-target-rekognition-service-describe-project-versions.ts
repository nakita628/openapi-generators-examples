import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DescribeProjectVersionsResponseSchema,
  ProjectArnSchema,
  VersionNamesSchema,
} from '../components'

export const postXAmzTargetRekognitionServiceDescribeProjectVersions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=RekognitionService.DescribeProjectVersions',
    description:
      "<p>Lists and describes the versions of a model in an Amazon Rekognition Custom Labels project. You can specify up to 10 model versions in <code>ProjectVersionArns</code>. If you don't specify a value, descriptions for all model versions in the project are returned.</p> <p>This operation requires permissions to perform the <code>rekognition:DescribeProjectVersions</code> action.</p>",
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      ProjectArn: z.intersection(
        ProjectArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the project that contains the models you want to describe.',
          }),
      ),
      VersionNames: z
        .intersection(
          VersionNamesSchema,
          z
            .any()
            .meta({
              description:
                "A list of model version names that you want to describe. You can add up to 10 model version names to the list. If you don't specify a value, all model descriptions are returned. A version name is part of a model (ProjectVersion) ARN. For example, <code>my-model.2020-01-21T09.10.15</code> is the version name in the following ARN. <code>arn:aws:rekognition:us-east-1:123456789012:project/getting-started/version/<i>my-model.2020-01-21T09.10.15</i>/1234567890123</code>.",
            }),
        )
        .exactOptional(),
    }),
  )
  .output(DescribeProjectVersionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
