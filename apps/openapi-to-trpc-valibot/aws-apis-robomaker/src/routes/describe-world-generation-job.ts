import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DescribeWorldGenerationJobResponseSchema } from '../components'

const t = initTRPC.create()

export const describeWorldGenerationJobRouter = t.router({
  postDescribeWorldGenerationJob: t.procedure
    .input(
      v.object({
        job: v.pipe(
          v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
          v.description('The Amazon Resource Name (arn) of the world generation job to describe.'),
        ),
      }),
    )
    .output(DescribeWorldGenerationJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
