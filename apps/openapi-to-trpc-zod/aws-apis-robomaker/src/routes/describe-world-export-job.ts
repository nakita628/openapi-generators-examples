import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DescribeWorldExportJobResponseSchema } from '../components'

const t = initTRPC.create()

export const describeWorldExportJobRouter = t.router({
  postDescribeWorldExportJob: t.procedure
    .input(
      z.object({
        job: z
          .string()
          .regex(/arn:.*/)
          .min(1)
          .max(1224)
          .meta({
            description: 'The Amazon Resource Name (arn) of the world export job to describe.',
          }),
      }),
    )
    .output(DescribeWorldExportJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
