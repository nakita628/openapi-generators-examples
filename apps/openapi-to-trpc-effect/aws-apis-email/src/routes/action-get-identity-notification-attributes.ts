import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { IdentitySchema } from '../components'

const t = initTRPC.create()

export const ActionGetIdentityNotificationAttributesRouter = t.router({
  getActionGetIdentityNotificationAttributes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Identities: Schema.Array(IdentitySchema),
          Action: Schema.Literal('GetIdentityNotificationAttributes'),
          Version: Schema.Literal('2010-12-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetIdentityNotificationAttributes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('GetIdentityNotificationAttributes'),
          Version: Schema.Literal('2010-12-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
