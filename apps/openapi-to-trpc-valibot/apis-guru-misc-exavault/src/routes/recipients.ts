import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ShareRecipientsResponseSchema } from '../components'

const t = initTRPC.create()

export const recipientsRouter = t.router({
  postRecipientsSharesInvitesShareId: t.procedure
    .input(
      v.object({
        shareId: v.pipe(v.number(), v.integer()),
        recipientId: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('ID number of recipient to send a new invitation to.'),
          ),
        ),
      }),
    )
    .output(ShareRecipientsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
