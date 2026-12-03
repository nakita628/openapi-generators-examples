import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DescribeProjectsResponseSchema, ProjectNamesSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceDescribeProjectsRouter = t.router({
  postXAmzTargetRekognitionServiceDescribeProjects: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          ProjectNames: v.intersect([
            ProjectNamesSchema,
            v.pipe(
              v.any(),
              v.description(
                "A list of the projects that you want Amazon Rekognition Custom Labels to describe. If you don't specify a value, the response includes descriptions for all the projects in your AWS account.",
              ),
            ),
          ]),
        }),
      ),
    )
    .output(DescribeProjectsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
