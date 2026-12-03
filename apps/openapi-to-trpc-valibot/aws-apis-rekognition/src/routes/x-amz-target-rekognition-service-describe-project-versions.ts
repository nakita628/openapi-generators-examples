import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DescribeProjectVersionsResponseSchema,
  ProjectArnSchema,
  VersionNamesSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceDescribeProjectVersionsRouter = t.router({
  postXAmzTargetRekognitionServiceDescribeProjectVersions: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        ProjectArn: v.intersect([
          ProjectArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the project that contains the models you want to describe.',
            ),
          ),
        ]),
        VersionNames: v.optional(
          v.intersect([
            VersionNamesSchema,
            v.pipe(
              v.any(),
              v.description(
                "A list of model version names that you want to describe. You can add up to 10 model version names to the list. If you don't specify a value, all model descriptions are returned. A version name is part of a model (ProjectVersion) ARN. For example, <code>my-model.2020-01-21T09.10.15</code> is the version name in the following ARN. <code>arn:aws:rekognition:us-east-1:123456789012:project/getting-started/version/<i>my-model.2020-01-21T09.10.15</i>/1234567890123</code>.",
              ),
            ),
          ]),
        ),
      }),
    )
    .output(DescribeProjectVersionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
