import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ShareRecipientsResponseSchema } from '../components'

const t = initTRPC.create()

export const recipientsRouter = t.router({
  postRecipientsSharesInvitesShareId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          shareId: Schema.Number.check(Schema.isInt()),
          recipientId: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'ID number of recipient to send a new invitation to.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ShareRecipientsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
