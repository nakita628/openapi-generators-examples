import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListInvitationsResponseSchema } from '../components'

const t = initTRPC.create()

export const invitationsRouter = t.router({
  postInvitationsList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListInvitationsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
