import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionModifyIdentityIdFormatRouter = t.router({
  getActionModifyIdentityIdFormat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          PrincipalArn: Schema.String,
          Resource: Schema.String,
          UseLongIds: Schema.Boolean,
          Action: Schema.Literal('ModifyIdentityIdFormat'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyIdentityIdFormat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('ModifyIdentityIdFormat'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
