import { type } from 'arktype'

export const LanguageDetectionSchema = type({
  'id?': type('string').describe('id of the text.'),
  text: type('string').describe('the text itself.'),
})

export type LanguageDetectionSchema = typeof LanguageDetectionSchema.infer

export const LanguageDetectionRequestSchema = type(type(LanguageDetectionSchema).array()).and(
  type('1 <= unknown[] <= 64'),
)

export type LanguageDetectionRequestSchema = typeof LanguageDetectionRequestSchema.infer

export const LanguagePredictedSchema = type({
  detected_language: type('string').describe(
    'the detected language_code corresponding to the input text.',
  ),
  'id?': type('string').describe('id of the post.'),
})

export type LanguagePredictedSchema = typeof LanguagePredictedSchema.infer

export const LanguageDetectionResponseSchema = type(LanguagePredictedSchema).array()

export type LanguageDetectionResponseSchema = typeof LanguageDetectionResponseSchema.infer

export const PostSchema = type({
  'id?': type('string').describe('id of the post.'),
  language: type('string').describe('language_code of the text.'),
  text: type('string').describe('the text to be analysed.'),
})

export type PostSchema = typeof PostSchema.infer

export const PredictionSchema = type({
  prediction: type('string').describe('the predicted label.'),
  probability: type('number').describe('the probability of the predicted label.'),
})

export type PredictionSchema = typeof PredictionSchema.infer

export const PostPredictedSchema = type({
  'id?': type('string').describe('id of the post.'),
  predictions: type(PredictionSchema).array().describe('the list of predictions.'),
})

export type PostPredictedSchema = typeof PostPredictedSchema.infer

export const PostRequestSchema = type(type(PostSchema).array()).and(type('1 <= unknown[] <= 32'))

export type PostRequestSchema = typeof PostRequestSchema.infer

export const PredictionResultsSchema = type(PostPredictedSchema).array()

export type PredictionResultsSchema = typeof PredictionResultsSchema.infer

export const SentimentSchema = type({
  'category?': 'string',
  'end?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'negationTerm?': 'string',
  'parentCategory?': 'string',
  'positive?': 'boolean',
  'scale?': 'number',
  'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'text?': 'string',
})

export type SentimentSchema = typeof SentimentSchema.infer

export const TopicSchema = type({
  'category?': 'string',
  'end?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'polarity?': 'number',
  'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'text?': 'string',
  'topic?': 'string',
})

export type TopicSchema = typeof TopicSchema.infer

export const TopicSentimentSchema = type({
  'sentence?': 'string',
  'sentiment?': SentimentSchema,
  'topic?': TopicSchema,
})

export type TopicSentimentSchema = typeof TopicSentimentSchema.infer

export const TopicSentimentOutputSchema = type({
  'id?': 'string',
  'language?': 'string',
  'sentiments?': type(SentimentSchema).array(),
  'text?': 'string',
  'topicSentiments?': type(TopicSentimentSchema).array(),
  'topics?': type(TopicSchema).array(),
})

export type TopicSentimentOutputSchema = typeof TopicSentimentOutputSchema.infer

export const TopicSentimentResponseSchema = type(TopicSentimentOutputSchema).array()

export type TopicSentimentResponseSchema = typeof TopicSentimentResponseSchema.infer

export const ValidationErrorSchema = type({ loc: 'string[]', msg: 'string', type: 'string' })

export type ValidationErrorSchema = typeof ValidationErrorSchema.infer

export const ValidationErrorsSchema = type({ 'detail?': type(ValidationErrorSchema).array() })

export type ValidationErrorsSchema = typeof ValidationErrorsSchema.infer
