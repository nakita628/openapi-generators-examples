import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        document: DocumentSchema.meta({ description: 'Input document.' }).exactOptional(),
        encodingType: z
          .enum(['NONE', 'UTF8', 'UTF16', 'UTF32'])
          .meta({ description: 'The encoding type used by the API to calculate offsets.' })
          .exactOptional(),
      }),
    )
    .output(AnalyzeEntitiesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1DocumentsAnalyzeSentiment: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        document: DocumentSchema.meta({ description: 'Input document.' }).exactOptional(),
        encodingType: z
          .enum(['NONE', 'UTF8', 'UTF16', 'UTF32'])
          .meta({
            description:
              'The encoding type used by the API to calculate sentence offsets for the sentence sentiment.',
          })
          .exactOptional(),
      }),
    )
    .output(AnalyzeSentimentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1DocumentsAnalyzeSyntax: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        document: DocumentSchema.meta({ description: 'Input document.' }).exactOptional(),
        encodingType: z
          .enum(['NONE', 'UTF8', 'UTF16', 'UTF32'])
          .meta({ description: 'The encoding type used by the API to calculate offsets.' })
          .exactOptional(),
      }),
    )
    .output(AnalyzeSyntaxResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1DocumentsAnnotateText: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        document: DocumentSchema.meta({ description: 'Input document.' }).exactOptional(),
        encodingType: z
          .enum(['NONE', 'UTF8', 'UTF16', 'UTF32'])
          .meta({ description: 'The encoding type used by the API to calculate offsets.' })
          .exactOptional(),
        features: FeaturesSchema.meta({ description: 'The enabled features.' }).exactOptional(),
      }),
    )
    .output(AnnotateTextResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
