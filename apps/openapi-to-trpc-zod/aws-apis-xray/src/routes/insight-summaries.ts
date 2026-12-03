import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetInsightSummariesResultSchema, InsightStateSchema } from '../components'

const t = initTRPC.create()

export const InsightSummariesRouter = t.router({
  postInsightSummaries: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        States: z
          .array(InsightStateSchema)
          .min(0)
          .max(1)
          .meta({ description: 'The list of insight states. ' })
          .exactOptional(),
        GroupARN: z
          .string()
          .min(1)
          .max(400)
          .meta({
            description:
              "The Amazon Resource Name (ARN) of the group. Required if the GroupName isn't provided.",
          })
          .exactOptional(),
        GroupName: z
          .string()
          .min(1)
          .max(32)
          .meta({ description: "The name of the group. Required if the GroupARN isn't provided." })
          .exactOptional(),
        StartTime: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              "The beginning of the time frame in which the insights started. The start time can't be more than 30 days old.",
          }),
        EndTime: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              "The end of the time frame in which the insights ended. The end time can't be more than 30 days old.",
          }),
      }),
    )
    .output(GetInsightSummariesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
