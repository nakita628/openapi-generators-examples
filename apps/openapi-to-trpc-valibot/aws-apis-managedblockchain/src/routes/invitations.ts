import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListInvitationsOutputSchema, RejectInvitationOutputSchema } from '../components'

const t = initTRPC.create()

export const invitationsRouter = t.router({
  getInvitations: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          nextToken: v.pipe(v.string(), v.maxCodePoints(128)),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    )
    .output(ListInvitationsOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInvitationsInvitationId: t.procedure
    .input(v.object({ invitationId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)) }))
    .output(RejectInvitationOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
