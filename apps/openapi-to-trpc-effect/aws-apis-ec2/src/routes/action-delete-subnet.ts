import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionDeleteSubnetRouter = t.router({
  getActionDeleteSubnet: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          SubnetId: Schema.String,
          DryRun: Schema.optionalKey(Schema.Boolean),
          Action: Schema.Literal('DeleteSubnet'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteSubnet: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DeleteSubnet'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
