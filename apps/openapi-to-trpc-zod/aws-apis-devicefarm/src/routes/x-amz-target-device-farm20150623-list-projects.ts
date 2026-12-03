import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AmazonResourceNameSchema, ListProjectsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623ListProjectsRouter = t.router({
  postXAmzTargetDeviceFarm20150623ListProjects: t.procedure
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        arn: z
          .intersection(
            AmazonResourceNameSchema,
            z
              .any()
              .meta({
                description:
                  'Optional. If no Amazon Resource Name (ARN) is specified, then AWS Device Farm returns a list of all projects for the AWS account. You can also specify a project ARN.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListProjectsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
