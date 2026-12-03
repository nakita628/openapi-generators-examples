import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DescribeProjectsResponseSchema, ProjectNamesSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceDescribeProjectsRouter = t.router({
  postXAmzTargetRekognitionServiceDescribeProjects: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ProjectNames: z
          .intersection(
            ProjectNamesSchema,
            z
              .any()
              .meta({
                description:
                  "A list of the projects that you want Amazon Rekognition Custom Labels to describe. If you don't specify a value, the response includes descriptions for all the projects in your AWS account.",
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeProjectsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
