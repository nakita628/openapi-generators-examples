import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionAssociateTrunkInterfaceRouter = t.router({
  getActionAssociateTrunkInterface: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          BranchInterfaceId: Schema.String,
          TrunkInterfaceId: Schema.String,
          VlanId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          GreKey: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          ClientToken: Schema.optionalKey(Schema.String),
          DryRun: Schema.optionalKey(Schema.Boolean),
          Action: Schema.Literal('AssociateTrunkInterface'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAssociateTrunkInterface: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('AssociateTrunkInterface'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
