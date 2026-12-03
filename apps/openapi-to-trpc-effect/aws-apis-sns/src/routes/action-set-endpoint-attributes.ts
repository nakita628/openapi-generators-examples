import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionSetEndpointAttributesRouter = t.router({
  getActionSetEndpointAttributes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EndpointArn: Schema.String,
          Attributes: Schema.Record(Schema.String, StringSchema),
          Action: Schema.Literal('SetEndpointAttributes'),
          Version: Schema.Literal('2010-03-31'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSetEndpointAttributes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('SetEndpointAttributes'),
          Version: Schema.Literal('2010-03-31'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
