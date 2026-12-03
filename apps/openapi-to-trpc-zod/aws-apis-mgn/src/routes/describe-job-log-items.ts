import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DescribeJobLogItemsResponseSchema } from '../components'

const t = initTRPC.create()

export const DescribeJobLogItemsRouter = t.router({
  postDescribeJobLogItems: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        jobID: z
          .string()
          .regex(/^mgnjob-[0-9a-zA-Z]{17}$/)
          .length(24)
          .meta({ description: 'Request to describe Job log job ID.' }),
      }),
    )
    .output(DescribeJobLogItemsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
