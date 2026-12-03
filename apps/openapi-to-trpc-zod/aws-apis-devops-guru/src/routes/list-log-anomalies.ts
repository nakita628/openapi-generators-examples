import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListAnomalousLogGroupsResponseSchema } from '../components'

const t = initTRPC.create()

export const listLogAnomaliesRouter = t.router({
  postListLogAnomalies: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        InsightId: z
          .string()
          .regex(/^[\w-]*$/)
          .min(1)
          .max(100)
          .meta({ description: ' The ID of the insight containing the log groups. ' }),
      }),
    )
    .output(ListAnomalousLogGroupsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
