import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AmazonResourceNameSchema, ListUniqueProblemsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623ListUniqueProblemsRouter = t.router({
  postXAmzTargetDeviceFarm20150623ListUniqueProblems: t.procedure
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        arn: z.intersection(
          AmazonResourceNameSchema,
          z.any().meta({ description: "The unique problems' ARNs." }),
        ),
      }),
    )
    .output(ListUniqueProblemsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
