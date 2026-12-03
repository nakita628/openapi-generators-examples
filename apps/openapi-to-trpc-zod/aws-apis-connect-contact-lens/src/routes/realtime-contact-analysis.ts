import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListRealtimeContactAnalysisSegmentsResponseSchema } from '../components'

const t = initTRPC.create()

export const realtimeContactAnalysisRouter = t.router({
  postRealtimeContactAnalysisAnalysisSegments: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        InstanceId: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(256)
          .meta({ description: 'The identifier of the Amazon Connect instance.' }),
        ContactId: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(256)
          .meta({ description: 'The identifier of the contact.' }),
      }),
    )
    .output(ListRealtimeContactAnalysisSegmentsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
