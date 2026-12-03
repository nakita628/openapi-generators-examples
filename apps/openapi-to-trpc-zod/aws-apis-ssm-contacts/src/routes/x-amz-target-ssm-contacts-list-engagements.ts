import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { IncidentIdSchema, ListEngagementsResultSchema, TimeRangeSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSSMContactsListEngagementsRouter = t.router({
  postXAmzTargetSSMContactsListEngagements: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        IncidentId: z
          .intersection(
            IncidentIdSchema,
            z
              .any()
              .meta({
                description:
                  "The Amazon Resource Name (ARN) of the incident you're listing engagements for.",
              }),
          )
          .exactOptional(),
        TimeRangeValue: z
          .intersection(
            TimeRangeSchema,
            z.any().meta({ description: 'The time range to lists engagements for an incident.' }),
          )
          .exactOptional(),
      }),
    )
    .output(ListEngagementsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
