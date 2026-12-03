import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListInvitationsOutputSchema, RejectInvitationOutputSchema } from '../components'

const t = initTRPC.create()

export const invitationsRouter = t.router({
  getInvitations: t.procedure
    .input(
      z.object({
        maxResults: z.int().min(1).max(100).exactOptional(),
        nextToken: z.string().max(128).exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListInvitationsOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInvitationsInvitationId: t.procedure
    .input(z.object({ invitationId: z.string().min(1).max(32) }))
    .output(RejectInvitationOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
