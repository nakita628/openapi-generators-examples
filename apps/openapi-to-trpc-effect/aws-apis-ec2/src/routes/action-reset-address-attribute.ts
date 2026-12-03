import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionResetAddressAttributeRouter = t.router({
  getActionResetAddressAttribute: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AllocationId: Schema.String,
          Attribute: Schema.Literal('domain-name'),
          DryRun: Schema.optionalKey(Schema.Boolean),
          Action: Schema.Literal('ResetAddressAttribute'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionResetAddressAttribute: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('ResetAddressAttribute'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
