import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AssociationSessionSchema } from '../components'

const t = initTRPC.create()

export const associationsessionsRouter = t.router({
  getAssociationsessionsStart: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literals(['csv', 'json'])),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          productCode: Schema.Array(Schema.Literals(['AFC', 'AFG', 'AFMC', 'AFS', 'AFV'])),
          websiteUrl: Schema.String,
          callbackUrl: Schema.optionalKey(Schema.String),
          userLocale: Schema.optionalKey(Schema.String),
          websiteLocale: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssociationSessionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssociationsessionsVerify: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literals(['csv', 'json'])),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          token: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssociationSessionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
