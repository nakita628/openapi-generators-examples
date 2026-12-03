import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetPublisherProfilesByAccountIdResponseSchema } from '../components'

const t = initTRPC.create()

export const publisherRouter = t.router({
  getPublisherAccountIdProfiles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          accountId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetPublisherProfilesByAccountIdResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
