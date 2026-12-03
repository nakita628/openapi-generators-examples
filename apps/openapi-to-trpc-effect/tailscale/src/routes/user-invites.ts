import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UserInviteSchema } from '../components'

const t = initTRPC.create()

export const userInvitesRouter = t.router({
  getUserInvitesUserInviteId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ userInviteId: Schema.String })))
    .output(Schema.toStandardSchemaV1(UserInviteSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserInvitesUserInviteId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ userInviteId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserInvitesUserInviteIdResend: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ userInviteId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
