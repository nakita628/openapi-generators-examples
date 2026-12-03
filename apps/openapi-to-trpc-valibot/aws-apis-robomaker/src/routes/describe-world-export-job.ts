import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DescribeWorldExportJobResponseSchema } from '../components'

const t = initTRPC.create()

export const describeWorldExportJobRouter = t.router({
  postDescribeWorldExportJob: t.procedure
    .input(
      v.object({
        job: v.pipe(
          v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
          v.description('The Amazon Resource Name (arn) of the world export job to describe.'),
        ),
      }),
    )
    .output(DescribeWorldExportJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
