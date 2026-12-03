import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ShareRecipientsResponseSchema } from '../components'

const t = initTRPC.create()

export const recipientsRouter = t.router({
  postRecipientsSharesInvitesShareId: t.procedure
    .input(
      z.object({
        shareId: z.int(),
        recipientId: z
          .int32()
          .meta({ description: 'ID number of recipient to send a new invitation to.' })
          .exactOptional(),
      }),
    )
    .output(ShareRecipientsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
