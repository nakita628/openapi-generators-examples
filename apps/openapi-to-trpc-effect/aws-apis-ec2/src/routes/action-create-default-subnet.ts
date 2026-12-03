import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionCreateDefaultSubnetRouter = t.router({
  getActionCreateDefaultSubnet: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AvailabilityZone: Schema.String,
          DryRun: Schema.optionalKey(Schema.Boolean),
          Ipv6Native: Schema.optionalKey(Schema.Boolean),
          Action: Schema.Literal('CreateDefaultSubnet'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateDefaultSubnet: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('CreateDefaultSubnet'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
