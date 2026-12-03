import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetInsightImpactGraphResultSchema } from '../components'

const t = initTRPC.create()

export const InsightImpactGraphRouter = t.router({
  postInsightImpactGraph: t.procedure
    .input(
      z.object({
        InsightId: z
          .string()
          .regex(
            /[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-5][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}/,
          )
          .meta({
            description:
              "The insight's unique identifier. Use the GetInsightSummaries action to retrieve an InsightId.",
          }),
        StartTime: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              "The estimated start time of the insight, in Unix time seconds. The StartTime is inclusive of the value provided and can't be more than 30 days old.",
          }),
        EndTime: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              "The estimated end time of the insight, in Unix time seconds. The EndTime is exclusive of the value provided. The time range between the start time and end time can't be more than six hours. ",
          }),
        NextToken: z
          .string()
          .min(1)
          .max(2000)
          .meta({
            description:
              'Specify the pagination token returned by a previous request to retrieve the next page of results. ',
          })
          .exactOptional(),
      }),
    )
    .output(GetInsightImpactGraphResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
