import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { IdSchema, InviteJoinResponseSchema, InviteResponseSchema } from '../components'

const t = initTRPC.create()

export const invitesRouter = t.router({
  getInvitesTarget: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema })))
    .output(Schema.toStandardSchemaV1(InviteResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvitesTarget: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema })))
    .output(Schema.toStandardSchemaV1(InviteJoinResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInvitesTarget: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
