import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionDisableVpcClassicLinkDnsSupportRouter = t.router({
  getActionDisableVpcClassicLinkDnsSupport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          VpcId: Schema.optionalKey(Schema.String),
          Action: Schema.Literal('DisableVpcClassicLinkDnsSupport'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDisableVpcClassicLinkDnsSupport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DisableVpcClassicLinkDnsSupport'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
