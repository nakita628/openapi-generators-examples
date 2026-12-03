import { Schema } from 'effect'

export const LanguageDetectionSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ description: 'id of the text.' })),
  text: Schema.String.annotate({ description: 'the text itself.' }),
})

export type LanguageDetectionSchema = Schema.Schema.Type<typeof LanguageDetectionSchema>

export const LanguageDetectionRequestSchema = Schema.Array(LanguageDetectionSchema).check(
  Schema.isMinLength(1),
  Schema.isMaxLength(64),
)

export type LanguageDetectionRequestSchema = Schema.Schema.Type<
  typeof LanguageDetectionRequestSchema
>

export const LanguagePredictedSchema = Schema.Struct({
  detected_language: Schema.String.annotate({
    description: 'the detected language_code corresponding to the input text.',
  }),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'id of the post.' })),
})

export type LanguagePredictedSchema = Schema.Schema.Type<typeof LanguagePredictedSchema>

export const LanguageDetectionResponseSchema = Schema.Array(LanguagePredictedSchema)

export type LanguageDetectionResponseSchema = Schema.Schema.Type<
  typeof LanguageDetectionResponseSchema
>

export const PostSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'id of the post.', jsonSchemaExamples: ['1'] }),
  ),
  language: Schema.String.annotate({
    description: 'language_code of the text.',
    jsonSchemaExamples: ['en'],
  }),
  text: Schema.String.annotate({
    description: 'the text to be analysed.',
    jsonSchemaExamples: ['I love the service'],
  }),
})

export type PostSchema = Schema.Schema.Type<typeof PostSchema>

export const PredictionSchema = Schema.Struct({
  prediction: Schema.String.annotate({ description: 'the predicted label.' }),
  probability: Schema.Number.annotate({ description: 'the probability of the predicted label.' }),
})

export type PredictionSchema = Schema.Schema.Type<typeof PredictionSchema>

export const PostPredictedSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ description: 'id of the post.' })),
  predictions: Schema.Array(PredictionSchema).annotate({ description: 'the list of predictions.' }),
})

export type PostPredictedSchema = Schema.Schema.Type<typeof PostPredictedSchema>

export const PostRequestSchema = Schema.Array(PostSchema).check(
  Schema.isMinLength(1),
  Schema.isMaxLength(32),
)

export type PostRequestSchema = Schema.Schema.Type<typeof PostRequestSchema>

export const PredictionResultsSchema = Schema.Array(PostPredictedSchema)

export type PredictionResultsSchema = Schema.Schema.Type<typeof PredictionResultsSchema>

export const SentimentSchema = Schema.Struct({
  category: Schema.optionalKey(Schema.String),
  end: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  negationTerm: Schema.optionalKey(Schema.String),
  parentCategory: Schema.optionalKey(Schema.String),
  positive: Schema.optionalKey(Schema.Boolean),
  scale: Schema.optionalKey(Schema.Number),
  start: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  text: Schema.optionalKey(Schema.String),
})

export type SentimentSchema = Schema.Schema.Type<typeof SentimentSchema>

export const TopicSchema = Schema.Struct({
  category: Schema.optionalKey(Schema.String),
  end: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  polarity: Schema.optionalKey(Schema.Number),
  start: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  text: Schema.optionalKey(Schema.String),
  topic: Schema.optionalKey(Schema.String),
})

export type TopicSchema = Schema.Schema.Type<typeof TopicSchema>

export const TopicSentimentSchema = Schema.Struct({
  sentence: Schema.optionalKey(Schema.String),
  sentiment: Schema.optionalKey(SentimentSchema),
  topic: Schema.optionalKey(TopicSchema),
})

export type TopicSentimentSchema = Schema.Schema.Type<typeof TopicSentimentSchema>

export const TopicSentimentOutputSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  language: Schema.optionalKey(Schema.String),
  sentiments: Schema.optionalKey(Schema.Array(SentimentSchema)),
  text: Schema.optionalKey(Schema.String),
  topicSentiments: Schema.optionalKey(Schema.Array(TopicSentimentSchema)),
  topics: Schema.optionalKey(Schema.Array(TopicSchema)),
})

export type TopicSentimentOutputSchema = Schema.Schema.Type<typeof TopicSentimentOutputSchema>

export const TopicSentimentResponseSchema = Schema.Array(TopicSentimentOutputSchema)

export type TopicSentimentResponseSchema = Schema.Schema.Type<typeof TopicSentimentResponseSchema>

export const ValidationErrorSchema = Schema.Struct({
  loc: Schema.Array(Schema.String),
  msg: Schema.String,
  type: Schema.String,
})

export type ValidationErrorSchema = Schema.Schema.Type<typeof ValidationErrorSchema>

export const ValidationErrorsSchema = Schema.Struct({
  detail: Schema.optionalKey(Schema.Array(ValidationErrorSchema)),
})

export type ValidationErrorsSchema = Schema.Schema.Type<typeof ValidationErrorsSchema>
