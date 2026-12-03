import { Schema, SchemaTransformation } from 'effect'

export const ApiTokenStatusSchema = Schema.Struct({
  expiresInMillis: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  remainingCalls: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  resetsInMillis: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  token: Schema.optionalKey(Schema.String),
  totalRequests: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  valid: Schema.optionalKey(Schema.Boolean),
})

export type ApiTokenStatusSchema = Schema.Schema.Type<typeof ApiTokenStatusSchema>

export const AudioFileSchema = Schema.Struct({
  attributionText: Schema.optionalKey(Schema.String),
  attributionUrl: Schema.optionalKey(Schema.String),
  audioType: Schema.optionalKey(Schema.String),
  commentCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  createdBy: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  duration: Schema.optionalKey(Schema.Number),
  fileUrl: Schema.optionalKey(Schema.String),
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  voteAverage: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  voteCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  voteWeightedAverage: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  word: Schema.optionalKey(Schema.String),
})

export type AudioFileSchema = Schema.Schema.Type<typeof AudioFileSchema>

export const AudioTypeSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  name: Schema.optionalKey(Schema.String),
})

export type AudioTypeSchema = Schema.Schema.Type<typeof AudioTypeSchema>

export const AuthenticationTokenSchema = Schema.Struct({
  token: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  userSignature: Schema.optionalKey(Schema.String),
})

export type AuthenticationTokenSchema = Schema.Schema.Type<typeof AuthenticationTokenSchema>

export const BigramSchema = Schema.Struct({
  count: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  gram1: Schema.optionalKey(Schema.String),
  gram2: Schema.optionalKey(Schema.String),
  mi: Schema.optionalKey(Schema.Number),
  wlmi: Schema.optionalKey(Schema.Number),
})

export type BigramSchema = Schema.Schema.Type<typeof BigramSchema>

export const CategorySchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  name: Schema.optionalKey(Schema.String),
})

export type CategorySchema = Schema.Schema.Type<typeof CategorySchema>

export const CitationSchema = Schema.Struct({
  cite: Schema.optionalKey(Schema.String),
  source: Schema.optionalKey(Schema.String),
})

export type CitationSchema = Schema.Schema.Type<typeof CitationSchema>

export const ContentProviderSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  name: Schema.optionalKey(Schema.String),
})

export type ContentProviderSchema = Schema.Schema.Type<typeof ContentProviderSchema>

export const DefinitionSchema = Schema.Struct({
  attributionText: Schema.optionalKey(Schema.String),
  attributionUrl: Schema.optionalKey(Schema.String),
  citations: Schema.optionalKey(Schema.Array(Schema.Unknown)),
  exampleUses: Schema.optionalKey(Schema.Array(Schema.Unknown)),
  extendedText: Schema.optionalKey(Schema.String),
  labels: Schema.optionalKey(Schema.Array(Schema.Unknown)),
  notes: Schema.optionalKey(Schema.Array(Schema.Unknown)),
  partOfSpeech: Schema.optionalKey(Schema.String),
  relatedWords: Schema.optionalKey(Schema.Array(Schema.Unknown)),
  score: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  seqString: Schema.optionalKey(Schema.String),
  sequence: Schema.optionalKey(Schema.String),
  sourceDictionary: Schema.optionalKey(Schema.String),
  text: Schema.optionalKey(Schema.String),
  textProns: Schema.optionalKey(Schema.Array(Schema.Unknown)),
  word: Schema.optionalKey(Schema.String),
})

export type DefinitionSchema = Schema.Schema.Type<typeof DefinitionSchema>

export const DefinitionSearchResultsSchema = Schema.Struct({
  results: Schema.optionalKey(Schema.Array(Schema.Unknown)),
  totalResults: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type DefinitionSearchResultsSchema = Schema.Schema.Type<typeof DefinitionSearchResultsSchema>

export const ScoredWordSchema = Schema.Struct({
  baseWordScore: Schema.optionalKey(Schema.Number),
  docTermCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  lemma: Schema.optionalKey(Schema.String),
  partOfSpeech: Schema.optionalKey(Schema.String),
  position: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  score: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  sentenceId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  stopword: Schema.optionalKey(Schema.Boolean),
  word: Schema.optionalKey(Schema.String),
  wordType: Schema.optionalKey(Schema.String),
})

export type ScoredWordSchema = Schema.Schema.Type<typeof ScoredWordSchema>

export const SentenceSchema = Schema.Struct({
  display: Schema.optionalKey(Schema.String),
  documentMetadataId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  hasScoredWords: Schema.optionalKey(Schema.Boolean),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  rating: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  scoredWords: Schema.optionalKey(Schema.Array(Schema.Unknown)),
})

export type SentenceSchema = Schema.Schema.Type<typeof SentenceSchema>

export const ExampleSchema = Schema.Struct({
  documentId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  exampleId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  provider: Schema.optionalKey(ContentProviderSchema),
  rating: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  score: Schema.optionalKey(ScoredWordSchema),
  sentence: Schema.optionalKey(SentenceSchema),
  text: Schema.optionalKey(Schema.String),
  title: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(Schema.String),
  word: Schema.optionalKey(Schema.String),
  year: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type ExampleSchema = Schema.Schema.Type<typeof ExampleSchema>

export const ExampleSearchResultsSchema = Schema.Struct({
  examples: Schema.optionalKey(Schema.Array(Schema.Unknown)),
  facets: Schema.optionalKey(Schema.Array(Schema.Unknown)),
})

export type ExampleSearchResultsSchema = Schema.Schema.Type<typeof ExampleSearchResultsSchema>

export const ExampleUsageSchema = Schema.Struct({ text: Schema.optionalKey(Schema.String) })

export type ExampleUsageSchema = Schema.Schema.Type<typeof ExampleUsageSchema>

export const FacetSchema = Schema.Struct({
  facetValues: Schema.optionalKey(Schema.Array(Schema.Unknown)),
  name: Schema.optionalKey(Schema.String),
})

export type FacetSchema = Schema.Schema.Type<typeof FacetSchema>

export const FacetValueSchema = Schema.Struct({
  count: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  value: Schema.optionalKey(Schema.String),
})

export type FacetValueSchema = Schema.Schema.Type<typeof FacetValueSchema>

export const FrequencySchema = Schema.Struct({
  count: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  year: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type FrequencySchema = Schema.Schema.Type<typeof FrequencySchema>

export const FrequencySummarySchema = Schema.Struct({
  frequency: Schema.optionalKey(Schema.Array(Schema.Unknown)),
  frequencyString: Schema.optionalKey(Schema.String),
  totalCount: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  unknownYearCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  word: Schema.optionalKey(Schema.String),
})

export type FrequencySummarySchema = Schema.Schema.Type<typeof FrequencySummarySchema>

export const LabelSchema = Schema.Struct({
  text: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
})

export type LabelSchema = Schema.Schema.Type<typeof LabelSchema>

export const LongSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type LongSchema = Schema.Schema.Type<typeof LongSchema>

export const NoteSchema = Schema.Struct({
  appliesTo: Schema.optionalKey(Schema.Array(Schema.String)),
  noteType: Schema.optionalKey(Schema.String),
  pos: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  value: Schema.optionalKey(Schema.String),
})

export type NoteSchema = Schema.Schema.Type<typeof NoteSchema>

export const PartOfSpeechSchema = Schema.Struct({
  allCategories: Schema.optionalKey(Schema.Array(Schema.Unknown)),
  roots: Schema.optionalKey(Schema.Array(Schema.Unknown)),
  storageAbbr: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type PartOfSpeechSchema = Schema.Schema.Type<typeof PartOfSpeechSchema>

export const RelatedSchema = Schema.Struct({
  gram: Schema.optionalKey(Schema.String),
  label1: Schema.optionalKey(Schema.String),
  label2: Schema.optionalKey(Schema.String),
  label3: Schema.optionalKey(Schema.String),
  label4: Schema.optionalKey(Schema.String),
  relationshipType: Schema.optionalKey(Schema.String),
  words: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type RelatedSchema = Schema.Schema.Type<typeof RelatedSchema>

export const RootSchema = Schema.Struct({
  categories: Schema.optionalKey(Schema.Array(Schema.Unknown)),
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  name: Schema.optionalKey(Schema.String),
})

export type RootSchema = Schema.Schema.Type<typeof RootSchema>

export const SimpleDefinitionSchema = Schema.Struct({
  note: Schema.optionalKey(Schema.String),
  partOfSpeech: Schema.optionalKey(Schema.String),
  source: Schema.optionalKey(Schema.String),
  text: Schema.optionalKey(Schema.String),
})

export type SimpleDefinitionSchema = Schema.Schema.Type<typeof SimpleDefinitionSchema>

export const SimpleExampleSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  text: Schema.optionalKey(Schema.String),
  title: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(Schema.String),
})

export type SimpleExampleSchema = Schema.Schema.Type<typeof SimpleExampleSchema>

export const StringValueSchema = Schema.Struct({ word: Schema.optionalKey(Schema.String) })

export type StringValueSchema = Schema.Schema.Type<typeof StringValueSchema>

export const SyllableSchema = Schema.Struct({
  seq: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  text: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
})

export type SyllableSchema = Schema.Schema.Type<typeof SyllableSchema>

export const TextPronSchema = Schema.Struct({
  raw: Schema.optionalKey(Schema.String),
  rawType: Schema.optionalKey(Schema.String),
  seq: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type TextPronSchema = Schema.Schema.Type<typeof TextPronSchema>

export const UserSchema = Schema.Struct({
  displayName: Schema.optionalKey(Schema.String),
  email: Schema.optionalKey(Schema.String),
  faceBookId: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  password: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  userName: Schema.optionalKey(Schema.String),
  username: Schema.optionalKey(Schema.String),
})

export type UserSchema = Schema.Schema.Type<typeof UserSchema>

export const WordListSchema = Schema.Struct({
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  description: Schema.optionalKey(Schema.String),
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  lastActivityAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  name: Schema.optionalKey(Schema.String),
  numberWordsInList: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  permalink: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  userId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  username: Schema.optionalKey(Schema.String),
})

export type WordListSchema = Schema.Schema.Type<typeof WordListSchema>

export const WordListWordSchema = Schema.Struct({
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  numberCommentsOnWord: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  numberLists: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  userId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  username: Schema.optionalKey(Schema.String),
  word: Schema.optionalKey(Schema.String),
})

export type WordListWordSchema = Schema.Schema.Type<typeof WordListWordSchema>

export const WordObjectSchema = Schema.Struct({
  canonicalForm: Schema.optionalKey(Schema.String),
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  originalWord: Schema.optionalKey(Schema.String),
  suggestions: Schema.optionalKey(Schema.Array(Schema.String)),
  vulgar: Schema.optionalKey(Schema.String),
  word: Schema.optionalKey(Schema.String),
})

export type WordObjectSchema = Schema.Schema.Type<typeof WordObjectSchema>

export const WordOfTheDaySchema = Schema.Struct({
  category: Schema.optionalKey(Schema.String),
  contentProvider: Schema.optionalKey(ContentProviderSchema),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  createdBy: Schema.optionalKey(Schema.String),
  definitions: Schema.optionalKey(Schema.Array(Schema.Unknown)),
  examples: Schema.optionalKey(Schema.Array(Schema.Unknown)),
  htmlExtra: Schema.optionalKey(Schema.String),
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  note: Schema.optionalKey(Schema.String),
  parentId: Schema.optionalKey(Schema.String),
  publishDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  word: Schema.optionalKey(Schema.String),
})

export type WordOfTheDaySchema = Schema.Schema.Type<typeof WordOfTheDaySchema>

export const WordSearchResultSchema = Schema.Struct({
  count: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  lexicality: Schema.optionalKey(Schema.Number),
  word: Schema.optionalKey(Schema.String),
})

export type WordSearchResultSchema = Schema.Schema.Type<typeof WordSearchResultSchema>

export const WordSearchResultsSchema = Schema.Struct({
  searchResults: Schema.optionalKey(Schema.Array(Schema.Unknown)),
  totalResults: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type WordSearchResultsSchema = Schema.Schema.Type<typeof WordSearchResultsSchema>
