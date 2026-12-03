import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionSetIdentityDkimEnabledRouter = t.router({
  getActionSetIdentityDkimEnabled: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Identity: Schema.String,
          DkimEnabled: Schema.Boolean,
          Action: Schema.Literal('SetIdentityDkimEnabled'),
          Version: Schema.Literal('2010-12-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSetIdentityDkimEnabled: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('SetIdentityDkimEnabled'),
          Version: Schema.Literal('2010-12-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
