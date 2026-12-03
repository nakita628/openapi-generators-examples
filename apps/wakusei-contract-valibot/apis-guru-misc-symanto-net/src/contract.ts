import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  LanguageDetectionRequestSchema,
  LanguageDetectionResponseSchema,
  PredictionResultsSchema,
  TopicSentimentResponseSchema,
} from './components'

export const contract = {
  postCommunication: oc
    .route({
      method: 'POST',
      path: '/communication',
      tags: ['Text Analysis'],
      summary: 'Communication & Tonality',
      description:
        'Identify the purpose and writing style of a written text.\n\nSupported Languages: [`ar`, `de`, `en`, `es`, `fr`, `it`, `nl`, `pt`, `ru`, `tr`, `zh`]\n\nReturned labels:\n* action-seeking\n* fact-oriented\n* information-seeking\n* self-revealing',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        all: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(PredictionResultsSchema),
  postEkmanEmotion: oc
    .route({
      method: 'POST',
      path: '/ekman-emotion',
      tags: ['Text Analysis'],
      summary: 'Emotion Analysis',
      description:
        'Detect the emotions of the text based on Ekman.\n\nSupported Langauges: [`en`, `de`, `es`]\n\nReturned labels:\n* anger\n* disgust\n* fear\n* joy\n* sadness\n* surprise\n* no-emotion',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        all: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(PredictionResultsSchema),
  postEmotion: oc
    .route({
      method: 'POST',
      path: '/emotion',
      tags: ['Text Analysis'],
      summary: 'Emotion Analysis',
      description:
        'Detect the emotions of the text.\n\nSupported Langauges: [`en`, `de`, `es`]\n\nReturned labels:\n* anger\n* joy\n* love\n* sadness\n* surprise\n* uncategorized',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        all: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(PredictionResultsSchema),
  postLanguageDetection: oc
    .route({
      method: 'POST',
      path: '/language-detection',
      tags: ['Text Analysis'],
      summary: 'Language Detection',
      description:
        'Identifies what language a text is written in. Only languages that our API supports can be analyzed.\n\nReturned labels:\n* language_code of the detected language',
      successDescription: 'Successful Response',
    })
    .input(LanguageDetectionRequestSchema)
    .output(LanguageDetectionResponseSchema),
  postPersonality: oc
    .route({
      method: 'POST',
      path: '/personality',
      tags: ['Text Analysis'],
      summary: 'Personality Traits',
      description:
        'Predict the personality trait of author of any written text.\n\nSupported Languages: [`ar`, `de`, `en`, `es`, `fr`, `it`, `nl`, `pt`, `ru`, `tr`, `zh`]\n\nReturned labels:\n\n* emotional\n* rational',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        all: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(PredictionResultsSchema),
  postSentiment: oc
    .route({
      method: 'POST',
      path: '/sentiment',
      tags: ['Text Analysis'],
      summary: 'Sentiment Analysis',
      description:
        'Evaluate the overall tonality of the text.\n\nSupported Languages: [`en`, `de`, `es`]\n\nReturned labels:\n* positive\n* negative',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        all: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(PredictionResultsSchema),
  postTopicSentiment: oc
    .route({
      method: 'POST',
      path: '/topic-sentiment',
      tags: ['Text Analysis'],
      summary: 'Extracts topics and sentiments and relates them.',
    })
    .input(
      v.object({ domain: v.optional(v.picklist(['Ecom', 'Employee', 'Hotel', 'Restaurant'])) }),
    )
    .output(TopicSentimentResponseSchema),
}
