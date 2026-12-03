import * as v from 'valibot'

export const LanguageDetectionSchema = v.object({
  id: v.optional(v.pipe(v.string(), v.description('id of the text.'))),
  text: v.pipe(v.string(), v.description('the text itself.')),
})

export type LanguageDetectionSchema = v.InferOutput<typeof LanguageDetectionSchema>

export const LanguageDetectionRequestSchema = v.pipe(
  v.array(LanguageDetectionSchema),
  v.minLength(1),
  v.maxLength(64),
)

export type LanguageDetectionRequestSchema = v.InferOutput<typeof LanguageDetectionRequestSchema>

export const LanguagePredictedSchema = v.object({
  detected_language: v.pipe(
    v.string(),
    v.description('the detected language_code corresponding to the input text.'),
  ),
  id: v.optional(v.pipe(v.string(), v.description('id of the post.'))),
})

export type LanguagePredictedSchema = v.InferOutput<typeof LanguagePredictedSchema>

export const LanguageDetectionResponseSchema = v.array(LanguagePredictedSchema)

export type LanguageDetectionResponseSchema = v.InferOutput<typeof LanguageDetectionResponseSchema>

export const PostSchema = v.object({
  id: v.optional(
    v.pipe(v.string(), v.description('id of the post.'), v.metadata({ examples: ['1'] })),
  ),
  language: v.pipe(
    v.string(),
    v.description('language_code of the text.'),
    v.metadata({ examples: ['en'] }),
  ),
  text: v.pipe(
    v.string(),
    v.description('the text to be analysed.'),
    v.metadata({ examples: ['I love the service'] }),
  ),
})

export type PostSchema = v.InferOutput<typeof PostSchema>

export const PredictionSchema = v.object({
  prediction: v.pipe(v.string(), v.description('the predicted label.')),
  probability: v.pipe(v.number(), v.description('the probability of the predicted label.')),
})

export type PredictionSchema = v.InferOutput<typeof PredictionSchema>

export const PostPredictedSchema = v.object({
  id: v.optional(v.pipe(v.string(), v.description('id of the post.'))),
  predictions: v.pipe(v.array(PredictionSchema), v.description('the list of predictions.')),
})

export type PostPredictedSchema = v.InferOutput<typeof PostPredictedSchema>

export const PostRequestSchema = v.pipe(v.array(PostSchema), v.minLength(1), v.maxLength(32))

export type PostRequestSchema = v.InferOutput<typeof PostRequestSchema>

export const PredictionResultsSchema = v.array(PostPredictedSchema)

export type PredictionResultsSchema = v.InferOutput<typeof PredictionResultsSchema>

export const SentimentSchema = v.partial(
  v.object({
    category: v.string(),
    end: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    negationTerm: v.string(),
    parentCategory: v.string(),
    positive: v.boolean(),
    scale: v.number(),
    start: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    text: v.string(),
  }),
)

export type SentimentSchema = v.InferOutput<typeof SentimentSchema>

export const TopicSchema = v.partial(
  v.object({
    category: v.string(),
    end: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    polarity: v.number(),
    start: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    text: v.string(),
    topic: v.string(),
  }),
)

export type TopicSchema = v.InferOutput<typeof TopicSchema>

export const TopicSentimentSchema = v.partial(
  v.object({ sentence: v.string(), sentiment: SentimentSchema, topic: TopicSchema }),
)

export type TopicSentimentSchema = v.InferOutput<typeof TopicSentimentSchema>

export const TopicSentimentOutputSchema = v.partial(
  v.object({
    id: v.string(),
    language: v.string(),
    sentiments: v.array(SentimentSchema),
    text: v.string(),
    topicSentiments: v.array(TopicSentimentSchema),
    topics: v.array(TopicSchema),
  }),
)

export type TopicSentimentOutputSchema = v.InferOutput<typeof TopicSentimentOutputSchema>

export const TopicSentimentResponseSchema = v.array(TopicSentimentOutputSchema)

export type TopicSentimentResponseSchema = v.InferOutput<typeof TopicSentimentResponseSchema>

export const ValidationErrorSchema = v.object({
  loc: v.array(v.string()),
  msg: v.string(),
  type: v.string(),
})

export type ValidationErrorSchema = v.InferOutput<typeof ValidationErrorSchema>

export const ValidationErrorsSchema = v.partial(
  v.object({ detail: v.array(ValidationErrorSchema) }),
)

export type ValidationErrorsSchema = v.InferOutput<typeof ValidationErrorsSchema>
