import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AmazonResourceNameSchema, ListProjectsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623ListProjectsRouter = t.router({
  postXAmzTargetDeviceFarm20150623ListProjects: t.procedure
    .input(
      v.partial(
        v.object({
          nextToken: v.string(),
          arn: v.intersect([
            AmazonResourceNameSchema,
            v.pipe(
              v.any(),
              v.description(
                'Optional. If no Amazon Resource Name (ARN) is specified, then AWS Device Farm returns a list of all projects for the AWS account. You can also specify a project ARN.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListProjectsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
