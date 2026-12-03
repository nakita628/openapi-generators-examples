import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AmazonResourceNameSchema, ListSuitesResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623ListSuitesRouter = t.router({
  postXAmzTargetDeviceFarm20150623ListSuites: t.procedure
    .input(
      v.object({
        nextToken: v.optional(v.string()),
        arn: v.intersect([
          AmazonResourceNameSchema,
          v.pipe(v.any(), v.description("The job's Amazon Resource Name (ARN).")),
        ]),
      }),
    )
    .output(ListSuitesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
