import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DescribeWorldTemplateResponseSchema } from '../components'

const t = initTRPC.create()

export const describeWorldTemplateRouter = t.router({
  postDescribeWorldTemplate: t.procedure
    .input(
      z.object({
        template: z
          .string()
          .regex(/arn:.*/)
          .min(1)
          .max(1224)
          .meta({
            description:
              'The Amazon Resource Name (arn) of the world template you want to describe.',
          }),
      }),
    )
    .output(DescribeWorldTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
