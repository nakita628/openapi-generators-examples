import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionEnableVpcClassicLinkDnsSupportRouter = t.router({
  getActionEnableVpcClassicLinkDnsSupport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          VpcId: Schema.optionalKey(Schema.String),
          Action: Schema.Literal('EnableVpcClassicLinkDnsSupport'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionEnableVpcClassicLinkDnsSupport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('EnableVpcClassicLinkDnsSupport'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
