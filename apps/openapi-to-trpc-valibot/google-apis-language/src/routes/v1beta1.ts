import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          document: v.pipe(DocumentSchema, v.description('Input document.')),
          encodingType: v.pipe(
            v.picklist(['NONE', 'UTF8', 'UTF16', 'UTF32']),
            v.description('The encoding type used by the API to calculate offsets.'),
          ),
        }),
      ),
    )
    .output(AnalyzeEntitiesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1DocumentsAnalyzeSentiment: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          document: v.pipe(DocumentSchema, v.description('Input document.')),
          encodingType: v.pipe(
            v.picklist(['NONE', 'UTF8', 'UTF16', 'UTF32']),
            v.description(
              'The encoding type used by the API to calculate sentence offsets for the sentence sentiment.',
            ),
          ),
        }),
      ),
    )
    .output(AnalyzeSentimentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1DocumentsAnalyzeSyntax: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          document: v.pipe(DocumentSchema, v.description('Input document.')),
          encodingType: v.pipe(
            v.picklist(['NONE', 'UTF8', 'UTF16', 'UTF32']),
            v.description('The encoding type used by the API to calculate offsets.'),
          ),
        }),
      ),
    )
    .output(AnalyzeSyntaxResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1DocumentsAnnotateText: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          document: v.pipe(DocumentSchema, v.description('Input document.')),
          encodingType: v.pipe(
            v.picklist(['NONE', 'UTF8', 'UTF16', 'UTF32']),
            v.description('The encoding type used by the API to calculate offsets.'),
          ),
          features: v.pipe(FeaturesSchema, v.description('The enabled features.')),
        }),
      ),
    )
    .output(AnnotateTextResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
