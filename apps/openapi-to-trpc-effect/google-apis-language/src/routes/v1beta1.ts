import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AnalyzeEntitiesResponseSchema,
  AnalyzeSentimentResponseSchema,
  AnalyzeSyntaxResponseSchema,
  AnnotateTextResponseSchema,
  DocumentSchema,
  FeaturesSchema,
} from '../components'

const t = initTRPC.create()

export const v1beta1Router = t.router({
  postV1beta1DocumentsAnalyzeEntities: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          document: Schema.optionalKey(DocumentSchema.annotate({ description: 'Input document.' })),
          encodingType: Schema.optionalKey(
            Schema.Literals(['NONE', 'UTF8', 'UTF16', 'UTF32']).annotate({
              description: 'The encoding type used by the API to calculate offsets.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AnalyzeEntitiesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1DocumentsAnalyzeSentiment: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          document: Schema.optionalKey(DocumentSchema.annotate({ description: 'Input document.' })),
          encodingType: Schema.optionalKey(
            Schema.Literals(['NONE', 'UTF8', 'UTF16', 'UTF32']).annotate({
              description:
                'The encoding type used by the API to calculate sentence offsets for the sentence sentiment.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AnalyzeSentimentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1DocumentsAnalyzeSyntax: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          document: Schema.optionalKey(DocumentSchema.annotate({ description: 'Input document.' })),
          encodingType: Schema.optionalKey(
            Schema.Literals(['NONE', 'UTF8', 'UTF16', 'UTF32']).annotate({
              description: 'The encoding type used by the API to calculate offsets.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AnalyzeSyntaxResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1DocumentsAnnotateText: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          document: Schema.optionalKey(DocumentSchema.annotate({ description: 'Input document.' })),
          encodingType: Schema.optionalKey(
            Schema.Literals(['NONE', 'UTF8', 'UTF16', 'UTF32']).annotate({
              description: 'The encoding type used by the API to calculate offsets.',
            }),
          ),
          features: Schema.optionalKey(
            FeaturesSchema.annotate({ description: 'The enabled features.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AnnotateTextResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
