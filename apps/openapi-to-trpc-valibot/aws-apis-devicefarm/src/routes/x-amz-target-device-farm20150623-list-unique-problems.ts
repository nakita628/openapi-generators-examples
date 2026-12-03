import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AmazonResourceNameSchema, ListUniqueProblemsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623ListUniqueProblemsRouter = t.router({
  postXAmzTargetDeviceFarm20150623ListUniqueProblems: t.procedure
    .input(
      v.object({
        nextToken: v.optional(v.string()),
        arn: v.intersect([
          AmazonResourceNameSchema,
          v.pipe(v.any(), v.description("The unique problems' ARNs.")),
        ]),
      }),
    )
    .output(ListUniqueProblemsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
