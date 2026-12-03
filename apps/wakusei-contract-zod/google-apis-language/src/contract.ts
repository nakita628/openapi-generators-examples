import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AnalyzeEntitiesResponseSchema,
  AnalyzeSentimentResponseSchema,
  AnalyzeSyntaxResponseSchema,
  AnnotateTextResponseSchema,
  DocumentSchema,
  FeaturesSchema,
} from './components'

export const contract = {
  postV1beta1DocumentsAnalyzeEntities: oc
    .route({
      method: 'POST',
      path: '/v1beta1/documents:analyzeEntities',
      tags: ['documents'],
      description:
        'Finds named entities (currently proper names and common nouns) in the text along with entity types, salience, mentions for each entity, and other properties.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        document: DocumentSchema.exactOptional(),
        encodingType: z
          .enum(['NONE', 'UTF8', 'UTF16', 'UTF32'])
          .meta({ description: 'The encoding type used by the API to calculate offsets.' })
          .exactOptional(),
      }),
    )
    .output(AnalyzeEntitiesResponseSchema),
  postV1beta1DocumentsAnalyzeSentiment: oc
    .route({
      method: 'POST',
      path: '/v1beta1/documents:analyzeSentiment',
      tags: ['documents'],
      description: 'Analyzes the sentiment of the provided text.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        document: DocumentSchema.exactOptional(),
        encodingType: z
          .enum(['NONE', 'UTF8', 'UTF16', 'UTF32'])
          .meta({
            description:
              'The encoding type used by the API to calculate sentence offsets for the sentence sentiment.',
          })
          .exactOptional(),
      }),
    )
    .output(AnalyzeSentimentResponseSchema),
  postV1beta1DocumentsAnalyzeSyntax: oc
    .route({
      method: 'POST',
      path: '/v1beta1/documents:analyzeSyntax',
      tags: ['documents'],
      description:
        'Analyzes the syntax of the text and provides sentence boundaries and tokenization along with part of speech tags, dependency trees, and other properties.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        document: DocumentSchema.exactOptional(),
        encodingType: z
          .enum(['NONE', 'UTF8', 'UTF16', 'UTF32'])
          .meta({ description: 'The encoding type used by the API to calculate offsets.' })
          .exactOptional(),
      }),
    )
    .output(AnalyzeSyntaxResponseSchema),
  postV1beta1DocumentsAnnotateText: oc
    .route({
      method: 'POST',
      path: '/v1beta1/documents:annotateText',
      tags: ['documents'],
      description:
        'A convenience method that provides all the features that analyzeSentiment, analyzeEntities, and analyzeSyntax provide in one call.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        document: DocumentSchema.exactOptional(),
        encodingType: z
          .enum(['NONE', 'UTF8', 'UTF16', 'UTF32'])
          .meta({ description: 'The encoding type used by the API to calculate offsets.' })
          .exactOptional(),
        features: FeaturesSchema.exactOptional(),
      }),
    )
    .output(AnnotateTextResponseSchema),
}
