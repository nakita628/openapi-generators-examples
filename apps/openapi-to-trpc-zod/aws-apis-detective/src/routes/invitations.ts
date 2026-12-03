import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListInvitationsResponseSchema } from '../components'

const t = initTRPC.create()

export const invitationsRouter = t.router({
  postInvitationsList: t.procedure
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListInvitationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
