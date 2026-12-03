import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionListIdentitiesRouter = t.router({
  getActionListIdentities: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          IdentityType: Schema.optionalKey(Schema.Literals(['EmailAddress', 'Domain'])),
          NextToken: Schema.optionalKey(Schema.String),
          MaxItems: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          Action: Schema.Literal('ListIdentities'),
          Version: Schema.Literal('2010-12-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListIdentities: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxItems: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
          Action: Schema.Literal('ListIdentities'),
          Version: Schema.Literal('2010-12-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
