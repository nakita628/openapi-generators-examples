import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DescribeWorldTemplateResponseSchema } from '../components'

const t = initTRPC.create()

export const describeWorldTemplateRouter = t.router({
  postDescribeWorldTemplate: t.procedure
    .input(
      v.object({
        template: v.pipe(
          v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
          v.description(
            'The Amazon Resource Name (arn) of the world template you want to describe.',
          ),
        ),
      }),
    )
    .output(DescribeWorldTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
