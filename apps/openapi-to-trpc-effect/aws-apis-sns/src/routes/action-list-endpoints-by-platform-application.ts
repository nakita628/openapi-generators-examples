import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionListEndpointsByPlatformApplicationRouter = t.router({
  getActionListEndpointsByPlatformApplication: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          PlatformApplicationArn: Schema.String,
          NextToken: Schema.optionalKey(Schema.String),
          Action: Schema.Literal('ListEndpointsByPlatformApplication'),
          Version: Schema.Literal('2010-03-31'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListEndpointsByPlatformApplication: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          NextToken: Schema.optionalKey(Schema.String),
          Action: Schema.Literal('ListEndpointsByPlatformApplication'),
          Version: Schema.Literal('2010-03-31'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
