import * as z from 'zod'

export const ApiTokenStatusSchema = z.object({
  expiresInMillis: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  remainingCalls: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  resetsInMillis: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  token: z.string().exactOptional(),
  totalRequests: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  valid: z.boolean().exactOptional(),
})

export type ApiTokenStatusSchema = z.infer<typeof ApiTokenStatusSchema>

export const AudioFileSchema = z.object({
  attributionText: z.string().exactOptional(),
  attributionUrl: z.string().exactOptional(),
  audioType: z.string().exactOptional(),
  commentCount: z.int32().exactOptional(),
  createdAt: z.iso.date().exactOptional(),
  createdBy: z.string().exactOptional(),
  description: z.string().exactOptional(),
  duration: z.number().exactOptional(),
  fileUrl: z.string().exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  voteAverage: z.float32().exactOptional(),
  voteCount: z.int().exactOptional(),
  voteWeightedAverage: z.float32().exactOptional(),
  word: z.string().exactOptional(),
})

export type AudioFileSchema = z.infer<typeof AudioFileSchema>

export const AudioTypeSchema = z.object({
  id: z.int32().exactOptional(),
  name: z.string().exactOptional(),
})

export type AudioTypeSchema = z.infer<typeof AudioTypeSchema>

export const AuthenticationTokenSchema = z.object({
  token: z.string().exactOptional(),
  userId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  userSignature: z.string().exactOptional(),
})

export type AuthenticationTokenSchema = z.infer<typeof AuthenticationTokenSchema>

export const BigramSchema = z.object({
  count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  gram1: z.string().exactOptional(),
  gram2: z.string().exactOptional(),
  mi: z.number().exactOptional(),
  wlmi: z.number().exactOptional(),
})

export type BigramSchema = z.infer<typeof BigramSchema>

export const CategorySchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  name: z.string().exactOptional(),
})

export type CategorySchema = z.infer<typeof CategorySchema>

export const CitationSchema = z.object({
  cite: z.string().exactOptional(),
  source: z.string().exactOptional(),
})

export type CitationSchema = z.infer<typeof CitationSchema>

export const ContentProviderSchema = z.object({
  id: z.int32().exactOptional(),
  name: z.string().exactOptional(),
})

export type ContentProviderSchema = z.infer<typeof ContentProviderSchema>

export const DefinitionSchema = z.object({
  attributionText: z.string().exactOptional(),
  attributionUrl: z.string().exactOptional(),
  citations: z.array(z.any()).exactOptional(),
  exampleUses: z.array(z.any()).exactOptional(),
  extendedText: z.string().exactOptional(),
  labels: z.array(z.any()).exactOptional(),
  notes: z.array(z.any()).exactOptional(),
  partOfSpeech: z.string().exactOptional(),
  relatedWords: z.array(z.any()).exactOptional(),
  score: z.float32().exactOptional(),
  seqString: z.string().exactOptional(),
  sequence: z.string().exactOptional(),
  sourceDictionary: z.string().exactOptional(),
  text: z.string().exactOptional(),
  textProns: z.array(z.any()).exactOptional(),
  word: z.string().exactOptional(),
})

export type DefinitionSchema = z.infer<typeof DefinitionSchema>

export const DefinitionSearchResultsSchema = z.object({
  results: z.array(z.any()).exactOptional(),
  totalResults: z.int32().exactOptional(),
})

export type DefinitionSearchResultsSchema = z.infer<typeof DefinitionSearchResultsSchema>

export const ScoredWordSchema = z.object({
  baseWordScore: z.number().exactOptional(),
  docTermCount: z.int32().exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  lemma: z.string().exactOptional(),
  partOfSpeech: z.string().exactOptional(),
  position: z.int32().exactOptional(),
  score: z.float32().exactOptional(),
  sentenceId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  stopword: z.boolean().exactOptional(),
  word: z.string().exactOptional(),
  wordType: z.string().exactOptional(),
})

export type ScoredWordSchema = z.infer<typeof ScoredWordSchema>

export const SentenceSchema = z.object({
  display: z.string().exactOptional(),
  documentMetadataId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  hasScoredWords: z.boolean().exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  rating: z.int32().exactOptional(),
  scoredWords: z.array(z.any()).exactOptional(),
})

export type SentenceSchema = z.infer<typeof SentenceSchema>

export const ExampleSchema = z.object({
  documentId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  exampleId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  provider: ContentProviderSchema.exactOptional(),
  rating: z.float32().exactOptional(),
  score: ScoredWordSchema.exactOptional(),
  sentence: SentenceSchema.exactOptional(),
  text: z.string().exactOptional(),
  title: z.string().exactOptional(),
  url: z.string().exactOptional(),
  word: z.string().exactOptional(),
  year: z.int().exactOptional(),
})

export type ExampleSchema = z.infer<typeof ExampleSchema>

export const ExampleSearchResultsSchema = z.object({
  examples: z.array(z.any()).exactOptional(),
  facets: z.array(z.any()).exactOptional(),
})

export type ExampleSearchResultsSchema = z.infer<typeof ExampleSearchResultsSchema>

export const ExampleUsageSchema = z.object({ text: z.string().exactOptional() })

export type ExampleUsageSchema = z.infer<typeof ExampleUsageSchema>

export const FacetSchema = z.object({
  facetValues: z.array(z.any()).exactOptional(),
  name: z.string().exactOptional(),
})

export type FacetSchema = z.infer<typeof FacetSchema>

export const FacetValueSchema = z.object({
  count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  value: z.string().exactOptional(),
})

export type FacetValueSchema = z.infer<typeof FacetValueSchema>

export const FrequencySchema = z.object({
  count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  year: z.int32().exactOptional(),
})

export type FrequencySchema = z.infer<typeof FrequencySchema>

export const FrequencySummarySchema = z.object({
  frequency: z.array(z.any()).exactOptional(),
  frequencyString: z.string().exactOptional(),
  totalCount: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  unknownYearCount: z.int32().exactOptional(),
  word: z.string().exactOptional(),
})

export type FrequencySummarySchema = z.infer<typeof FrequencySummarySchema>

export const LabelSchema = z.object({
  text: z.string().exactOptional(),
  type: z.string().exactOptional(),
})

export type LabelSchema = z.infer<typeof LabelSchema>

export const LongSchema = z.object({
  value: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type LongSchema = z.infer<typeof LongSchema>

export const NoteSchema = z.object({
  appliesTo: z.array(z.string()).exactOptional(),
  noteType: z.string().exactOptional(),
  pos: z.int32().exactOptional(),
  value: z.string().exactOptional(),
})

export type NoteSchema = z.infer<typeof NoteSchema>

export const PartOfSpeechSchema = z.object({
  allCategories: z.array(z.any()).exactOptional(),
  roots: z.array(z.any()).exactOptional(),
  storageAbbr: z.array(z.string()).exactOptional(),
})

export type PartOfSpeechSchema = z.infer<typeof PartOfSpeechSchema>

export const RelatedSchema = z.object({
  gram: z.string().exactOptional(),
  label1: z.string().exactOptional(),
  label2: z.string().exactOptional(),
  label3: z.string().exactOptional(),
  label4: z.string().exactOptional(),
  relationshipType: z.string().exactOptional(),
  words: z.array(z.string()).exactOptional(),
})

export type RelatedSchema = z.infer<typeof RelatedSchema>

export const RootSchema = z.object({
  categories: z.array(z.any()).exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  name: z.string().exactOptional(),
})

export type RootSchema = z.infer<typeof RootSchema>

export const SimpleDefinitionSchema = z.object({
  note: z.string().exactOptional(),
  partOfSpeech: z.string().exactOptional(),
  source: z.string().exactOptional(),
  text: z.string().exactOptional(),
})

export type SimpleDefinitionSchema = z.infer<typeof SimpleDefinitionSchema>

export const SimpleExampleSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  text: z.string().exactOptional(),
  title: z.string().exactOptional(),
  url: z.string().exactOptional(),
})

export type SimpleExampleSchema = z.infer<typeof SimpleExampleSchema>

export const StringValueSchema = z.object({ word: z.string().exactOptional() })

export type StringValueSchema = z.infer<typeof StringValueSchema>

export const SyllableSchema = z.object({
  seq: z.int32().exactOptional(),
  text: z.string().exactOptional(),
  type: z.string().exactOptional(),
})

export type SyllableSchema = z.infer<typeof SyllableSchema>

export const TextPronSchema = z.object({
  raw: z.string().exactOptional(),
  rawType: z.string().exactOptional(),
  seq: z.int32().exactOptional(),
})

export type TextPronSchema = z.infer<typeof TextPronSchema>

export const UserSchema = z.object({
  displayName: z.string().exactOptional(),
  email: z.string().exactOptional(),
  faceBookId: z.string().exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  password: z.string().exactOptional(),
  status: z.int32().exactOptional(),
  userName: z.string().exactOptional(),
  username: z.string().exactOptional(),
})

export type UserSchema = z.infer<typeof UserSchema>

export const WordListSchema = z.object({
  createdAt: z.iso.date().exactOptional(),
  description: z.string().exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  lastActivityAt: z.iso.date().exactOptional(),
  name: z.string().exactOptional(),
  numberWordsInList: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  permalink: z.string().exactOptional(),
  type: z.string().exactOptional(),
  updatedAt: z.iso.date().exactOptional(),
  userId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  username: z.string().exactOptional(),
})

export type WordListSchema = z.infer<typeof WordListSchema>

export const WordListWordSchema = z.object({
  createdAt: z.iso.date().exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  numberCommentsOnWord: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  numberLists: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  userId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  username: z.string().exactOptional(),
  word: z.string().exactOptional(),
})

export type WordListWordSchema = z.infer<typeof WordListWordSchema>

export const WordObjectSchema = z.object({
  canonicalForm: z.string().exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  originalWord: z.string().exactOptional(),
  suggestions: z.array(z.string()).exactOptional(),
  vulgar: z.string().exactOptional(),
  word: z.string().exactOptional(),
})

export type WordObjectSchema = z.infer<typeof WordObjectSchema>

export const WordOfTheDaySchema = z.object({
  category: z.string().exactOptional(),
  contentProvider: ContentProviderSchema.exactOptional(),
  createdAt: z.iso.date().exactOptional(),
  createdBy: z.string().exactOptional(),
  definitions: z.array(z.any()).exactOptional(),
  examples: z.array(z.any()).exactOptional(),
  htmlExtra: z.string().exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  note: z.string().exactOptional(),
  parentId: z.string().exactOptional(),
  publishDate: z.iso.date().exactOptional(),
  word: z.string().exactOptional(),
})

export type WordOfTheDaySchema = z.infer<typeof WordOfTheDaySchema>

export const WordSearchResultSchema = z.object({
  count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  lexicality: z.number().exactOptional(),
  word: z.string().exactOptional(),
})

export type WordSearchResultSchema = z.infer<typeof WordSearchResultSchema>

export const WordSearchResultsSchema = z.object({
  searchResults: z.array(z.any()).exactOptional(),
  totalResults: z.int32().exactOptional(),
})

export type WordSearchResultsSchema = z.infer<typeof WordSearchResultsSchema>
