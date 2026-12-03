import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DescribeWorldGenerationJobResponseSchema } from '../components'

const t = initTRPC.create()

export const describeWorldGenerationJobRouter = t.router({
  postDescribeWorldGenerationJob: t.procedure
    .input(
      z.object({
        job: z
          .string()
          .regex(/arn:.*/)
          .min(1)
          .max(1224)
          .meta({
            description: 'The Amazon Resource Name (arn) of the world generation job to describe.',
          }),
      }),
    )
    .output(DescribeWorldGenerationJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
