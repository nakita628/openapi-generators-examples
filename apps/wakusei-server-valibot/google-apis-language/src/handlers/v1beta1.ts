import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AnalyzeEntitiesResponseSchema,
  AnalyzeSentimentResponseSchema,
  AnalyzeSyntaxResponseSchema,
  AnnotateTextResponseSchema,
  DocumentSchema,
  FeaturesSchema,
} from '../components'

export const postV1beta1DocumentsAnalyzeEntities = os
  .route({
    method: 'POST',
    path: '/v1beta1/documents:analyzeEntities',
    tags: ['documents'],
    description:
      'Finds named entities (currently proper names and common nouns) in the text along with entity types, salience, mentions for each entity, and other properties.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      document: v.optional(DocumentSchema),
      encodingType: v.optional(
        v.pipe(
          v.picklist(['NONE', 'UTF8', 'UTF16', 'UTF32']),
          v.description('The encoding type used by the API to calculate offsets.'),
        ),
      ),
    }),
  )
  .output(AnalyzeEntitiesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1DocumentsAnalyzeSentiment = os
  .route({
    method: 'POST',
    path: '/v1beta1/documents:analyzeSentiment',
    tags: ['documents'],
    description: 'Analyzes the sentiment of the provided text.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      document: v.optional(DocumentSchema),
      encodingType: v.optional(
        v.pipe(
          v.picklist(['NONE', 'UTF8', 'UTF16', 'UTF32']),
          v.description(
            'The encoding type used by the API to calculate sentence offsets for the sentence sentiment.',
          ),
        ),
      ),
    }),
  )
  .output(AnalyzeSentimentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1DocumentsAnalyzeSyntax = os
  .route({
    method: 'POST',
    path: '/v1beta1/documents:analyzeSyntax',
    tags: ['documents'],
    description:
      'Analyzes the syntax of the text and provides sentence boundaries and tokenization along with part of speech tags, dependency trees, and other properties.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      document: v.optional(DocumentSchema),
      encodingType: v.optional(
        v.pipe(
          v.picklist(['NONE', 'UTF8', 'UTF16', 'UTF32']),
          v.description('The encoding type used by the API to calculate offsets.'),
        ),
      ),
    }),
  )
  .output(AnalyzeSyntaxResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1DocumentsAnnotateText = os
  .route({
    method: 'POST',
    path: '/v1beta1/documents:annotateText',
    tags: ['documents'],
    description:
      'A convenience method that provides all the features that analyzeSentiment, analyzeEntities, and analyzeSyntax provide in one call.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      document: v.optional(DocumentSchema),
      encodingType: v.optional(
        v.pipe(
          v.picklist(['NONE', 'UTF8', 'UTF16', 'UTF32']),
          v.description('The encoding type used by the API to calculate offsets.'),
        ),
      ),
      features: v.optional(FeaturesSchema),
    }),
  )
  .output(AnnotateTextResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
