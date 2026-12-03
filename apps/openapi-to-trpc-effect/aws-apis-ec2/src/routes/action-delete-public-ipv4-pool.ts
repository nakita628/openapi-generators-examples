import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionDeletePublicIpv4PoolRouter = t.router({
  getActionDeletePublicIpv4Pool: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DryRun: Schema.optionalKey(Schema.Boolean),
          PoolId: Schema.String,
          Action: Schema.Literal('DeletePublicIpv4Pool'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeletePublicIpv4Pool: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DeletePublicIpv4Pool'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
