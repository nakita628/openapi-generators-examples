import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { IncidentIdSchema, ListEngagementsResultSchema, TimeRangeSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSSMContactsListEngagementsRouter = t.router({
  postXAmzTargetSSMContactsListEngagements: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          IncidentId: v.intersect([
            IncidentIdSchema,
            v.pipe(
              v.any(),
              v.description(
                "The Amazon Resource Name (ARN) of the incident you're listing engagements for.",
              ),
            ),
          ]),
          TimeRangeValue: v.intersect([
            TimeRangeSchema,
            v.pipe(v.any(), v.description('The time range to lists engagements for an incident.')),
          ]),
        }),
      ),
    )
    .output(ListEngagementsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
