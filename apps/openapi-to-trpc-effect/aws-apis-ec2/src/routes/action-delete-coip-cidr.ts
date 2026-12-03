import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionDeleteCoipCidrRouter = t.router({
  getActionDeleteCoipCidr: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Cidr: Schema.String,
          CoipPoolId: Schema.String,
          DryRun: Schema.optionalKey(Schema.Boolean),
          Action: Schema.Literal('DeleteCoipCidr'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteCoipCidr: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DeleteCoipCidr'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
