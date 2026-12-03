import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListInvitationsResponseSchema } from '../components'

const t = initTRPC.create()

export const invitationsRouter = t.router({
  postInvitationsList: t.procedure
    .input(v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })))
    .output(ListInvitationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
