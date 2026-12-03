import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DescribeJobLogItemsResponseSchema } from '../components'

const t = initTRPC.create()

export const DescribeJobLogItemsRouter = t.router({
  postDescribeJobLogItems: t.procedure
    .input(
      v.object({
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        jobID: v.pipe(
          v.pipe(v.string(), v.regex(/^mgnjob-[0-9a-zA-Z]{17}$/), v.codePoints(24)),
          v.description('Request to describe Job log job ID.'),
        ),
      }),
    )
    .output(DescribeJobLogItemsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
