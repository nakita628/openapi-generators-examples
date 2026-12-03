import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionDeleteVerifiedAccessInstanceRouter = t.router({
  getActionDeleteVerifiedAccessInstance: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          VerifiedAccessInstanceId: Schema.String,
          DryRun: Schema.optionalKey(Schema.Boolean),
          ClientToken: Schema.optionalKey(Schema.String),
          Action: Schema.Literal('DeleteVerifiedAccessInstance'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteVerifiedAccessInstance: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DeleteVerifiedAccessInstance'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
