import * as z from 'zod'

export const IntegerSchema = z.int()

export type IntegerSchema = z.infer<typeof IntegerSchema>

export const StringSchema = z.string().min(1)

export type StringSchema = z.infer<typeof StringSchema>

export const FloatSchema = z.float32()

export type FloatSchema = z.infer<typeof FloatSchema>

export const DominantLanguageSchema = z
  .object({
    LanguageCode: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The RFC 5646 language code for the dominant language. For more information about RFC 5646, see <a href="https://tools.ietf.org/html/rfc5646">Tags for Identifying Languages</a> on the <i>IETF Tools</i> web site.',
          }),
      )
      .exactOptional(),
    Score: z
      .intersection(
        FloatSchema,
        z
          .any()
          .meta({
            description:
              'The level of confidence that Amazon Comprehend has in the accuracy of the detection.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Returns the code for the dominant language in the input text and the level of confidence that Amazon Comprehend has in the accuracy of the detection.',
  })

export type DominantLanguageSchema = z.infer<typeof DominantLanguageSchema>

export const ListOfDominantLanguagesSchema = z.array(DominantLanguageSchema)

export type ListOfDominantLanguagesSchema = z.infer<typeof ListOfDominantLanguagesSchema>

export const BatchDetectDominantLanguageItemResultSchema = z
  .object({
    Index: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The zero-based index of the document in the input list.' }),
      )
      .exactOptional(),
    Languages: z
      .intersection(
        ListOfDominantLanguagesSchema,
        z
          .any()
          .meta({
            description:
              'One or more <a>DominantLanguage</a> objects describing the dominant languages in the document.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The result of calling the operation. The operation returns one object for each document that is successfully processed by the operation.',
  })

export type BatchDetectDominantLanguageItemResultSchema = z.infer<
  typeof BatchDetectDominantLanguageItemResultSchema
>

export const ListOfDetectDominantLanguageResultSchema = z.array(
  BatchDetectDominantLanguageItemResultSchema,
)

export type ListOfDetectDominantLanguageResultSchema = z.infer<
  typeof ListOfDetectDominantLanguageResultSchema
>

export const BatchItemErrorSchema = z
  .object({
    Index: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The zero-based index of the document in the input list.' }),
      )
      .exactOptional(),
    ErrorCode: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The numeric error code of the error.' }),
      )
      .exactOptional(),
    ErrorMessage: z
      .intersection(StringSchema, z.any().meta({ description: 'A text description of the error.' }))
      .exactOptional(),
  })
  .meta({
    description:
      'Describes an error that occurred while processing a document in a batch. The operation returns on <code>BatchItemError</code> object for each document that contained an error.',
  })

export type BatchItemErrorSchema = z.infer<typeof BatchItemErrorSchema>

export const BatchItemErrorListSchema = z.array(BatchItemErrorSchema)

export type BatchItemErrorListSchema = z.infer<typeof BatchItemErrorListSchema>

export const BatchDetectDominantLanguageResponseSchema = z.object({
  ResultList: z.intersection(
    ListOfDetectDominantLanguageResultSchema,
    z
      .any()
      .meta({
        description:
          'A list of objects containing the results of the operation. The results are sorted in ascending order by the <code>Index</code> field and match the order of the documents in the input list. If all of the documents contain an error, the <code>ResultList</code> is empty.',
      }),
  ),
  ErrorList: z.intersection(
    BatchItemErrorListSchema,
    z
      .any()
      .meta({
        description:
          'A list containing one object for each document that contained an error. The results are sorted in ascending order by the <code>Index</code> field and match the order of the documents in the input list. If there are no errors in the batch, the <code>ErrorList</code> is empty.',
      }),
  ),
})

export type BatchDetectDominantLanguageResponseSchema = z.infer<
  typeof BatchDetectDominantLanguageResponseSchema
>

export const CustomerInputStringSchema = z.string().min(1)

export type CustomerInputStringSchema = z.infer<typeof CustomerInputStringSchema>

export const CustomerInputStringListSchema = z.array(CustomerInputStringSchema).min(1)

export type CustomerInputStringListSchema = z.infer<typeof CustomerInputStringListSchema>

export const BatchDetectDominantLanguageRequestSchema = z.object({
  TextList: z.intersection(
    CustomerInputStringListSchema,
    z
      .any()
      .meta({
        description:
          'A list containing the UTF-8 encoded text of the input documents. The list can contain a maximum of 25 documents. Each document should contain at least 20 characters. The maximum size of each document is 5 KB.',
      }),
  ),
})

export type BatchDetectDominantLanguageRequestSchema = z.infer<
  typeof BatchDetectDominantLanguageRequestSchema
>

export const InvalidRequestExceptionSchema = z.any()

export type InvalidRequestExceptionSchema = z.infer<typeof InvalidRequestExceptionSchema>

export const TextSizeLimitExceededExceptionSchema = z.any()

export type TextSizeLimitExceededExceptionSchema = z.infer<
  typeof TextSizeLimitExceededExceptionSchema
>

export const BatchSizeLimitExceededExceptionSchema = z.any()

export type BatchSizeLimitExceededExceptionSchema = z.infer<
  typeof BatchSizeLimitExceededExceptionSchema
>

export const InternalServerExceptionSchema = z.any()

export type InternalServerExceptionSchema = z.infer<typeof InternalServerExceptionSchema>

export const EntityTypeSchema = z.enum([
  'PERSON',
  'LOCATION',
  'ORGANIZATION',
  'COMMERCIAL_ITEM',
  'EVENT',
  'DATE',
  'QUANTITY',
  'TITLE',
  'OTHER',
])

export type EntityTypeSchema = z.infer<typeof EntityTypeSchema>

export const ChildBlockSchema = z
  .object({
    ChildBlockId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Unique identifier for the child block.' }),
      )
      .exactOptional(),
    BeginOffset: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({ description: 'Offset of the start of the child block within its parent block.' }),
      )
      .exactOptional(),
    EndOffset: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({ description: 'Offset of the end of the child block within its parent block.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Nested block contained within a block.' })

export type ChildBlockSchema = z.infer<typeof ChildBlockSchema>

export const ListOfChildBlocksSchema = z.array(ChildBlockSchema)

export type ListOfChildBlocksSchema = z.infer<typeof ListOfChildBlocksSchema>

export const BlockReferenceSchema = z
  .object({
    BlockId: z
      .intersection(StringSchema, z.any().meta({ description: 'Unique identifier for the block.' }))
      .exactOptional(),
    BeginOffset: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'Offset of the start of the block within its parent block.' }),
      )
      .exactOptional(),
    EndOffset: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'Offset of the end of the block within its parent block.' }),
      )
      .exactOptional(),
    ChildBlocks: z
      .intersection(
        ListOfChildBlocksSchema,
        z.any().meta({ description: 'List of child blocks within this block.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A reference to a block. ' })

export type BlockReferenceSchema = z.infer<typeof BlockReferenceSchema>

export const ListOfBlockReferencesSchema = z.array(BlockReferenceSchema)

export type ListOfBlockReferencesSchema = z.infer<typeof ListOfBlockReferencesSchema>

export const EntitySchema = z
  .object({
    Score: z
      .intersection(
        FloatSchema,
        z
          .any()
          .meta({
            description:
              'The level of confidence that Amazon Comprehend has in the accuracy of the detection.',
          }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        EntityTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The entity type. For entity detection using the built-in model, this field contains one of the standard entity types listed below.</p> <p>For custom entity detection, this field contains one of the entity types that you specified when you trained your custom model.</p>',
          }),
      )
      .exactOptional(),
    Text: z
      .intersection(StringSchema, z.any().meta({ description: 'The text of the entity.' }))
      .exactOptional(),
    BeginOffset: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              '<p>The zero-based offset from the beginning of the source text to the first character in the entity.</p> <p>This field is empty for non-text input.</p>',
          }),
      )
      .exactOptional(),
    EndOffset: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              '<p>The zero-based offset from the beginning of the source text to the last character in the entity.</p> <p>This field is empty for non-text input.</p>',
          }),
      )
      .exactOptional(),
    BlockReferences: z
      .intersection(
        ListOfBlockReferencesSchema,
        z
          .any()
          .meta({
            description:
              'A reference to each block for this entity. This field is empty for plain-text input.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p>Provides information about an entity. </p> <p> </p>' })

export type EntitySchema = z.infer<typeof EntitySchema>

export const ListOfEntitiesSchema = z.array(EntitySchema)

export type ListOfEntitiesSchema = z.infer<typeof ListOfEntitiesSchema>

export const BatchDetectEntitiesItemResultSchema = z
  .object({
    Index: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The zero-based index of the document in the input list.' }),
      )
      .exactOptional(),
    Entities: z
      .intersection(
        ListOfEntitiesSchema,
        z
          .any()
          .meta({
            description:
              'One or more <a>Entity</a> objects, one for each entity detected in the document.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The result of calling the operation. The operation returns one object for each document that is successfully processed by the operation.',
  })

export type BatchDetectEntitiesItemResultSchema = z.infer<
  typeof BatchDetectEntitiesItemResultSchema
>

export const ListOfDetectEntitiesResultSchema = z.array(BatchDetectEntitiesItemResultSchema)

export type ListOfDetectEntitiesResultSchema = z.infer<typeof ListOfDetectEntitiesResultSchema>

export const BatchDetectEntitiesResponseSchema = z.object({
  ResultList: z.intersection(
    ListOfDetectEntitiesResultSchema,
    z
      .any()
      .meta({
        description:
          'A list of objects containing the results of the operation. The results are sorted in ascending order by the <code>Index</code> field and match the order of the documents in the input list. If all of the documents contain an error, the <code>ResultList</code> is empty.',
      }),
  ),
  ErrorList: z.intersection(
    BatchItemErrorListSchema,
    z
      .any()
      .meta({
        description:
          'A list containing one object for each document that contained an error. The results are sorted in ascending order by the <code>Index</code> field and match the order of the documents in the input list. If there are no errors in the batch, the <code>ErrorList</code> is empty.',
      }),
  ),
})

export type BatchDetectEntitiesResponseSchema = z.infer<typeof BatchDetectEntitiesResponseSchema>

export const LanguageCodeSchema = z.enum([
  'en',
  'es',
  'fr',
  'de',
  'it',
  'pt',
  'ar',
  'hi',
  'ja',
  'ko',
  'zh',
  'zh-TW',
])

export type LanguageCodeSchema = z.infer<typeof LanguageCodeSchema>

export const BatchDetectEntitiesRequestSchema = z.object({
  TextList: z.intersection(
    CustomerInputStringListSchema,
    z
      .any()
      .meta({
        description:
          'A list containing the UTF-8 encoded text of the input documents. The list can contain a maximum of 25 documents. The maximum size of each document is 5 KB.',
      }),
  ),
  LanguageCode: z.intersection(
    LanguageCodeSchema,
    z
      .any()
      .meta({
        description:
          'The language of the input documents. You can specify any of the primary languages supported by Amazon Comprehend. All documents must be in the same language.',
      }),
  ),
})

export type BatchDetectEntitiesRequestSchema = z.infer<typeof BatchDetectEntitiesRequestSchema>

export const UnsupportedLanguageExceptionSchema = z.any()

export type UnsupportedLanguageExceptionSchema = z.infer<typeof UnsupportedLanguageExceptionSchema>

export const KeyPhraseSchema = z
  .object({
    Score: z
      .intersection(
        FloatSchema,
        z
          .any()
          .meta({
            description:
              'The level of confidence that Amazon Comprehend has in the accuracy of the detection.',
          }),
      )
      .exactOptional(),
    Text: z
      .intersection(StringSchema, z.any().meta({ description: 'The text of a key noun phrase.' }))
      .exactOptional(),
    BeginOffset: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The zero-based offset from the beginning of the source text to the first character in the key phrase.',
          }),
      )
      .exactOptional(),
    EndOffset: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The zero-based offset from the beginning of the source text to the last character in the key phrase.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a key noun phrase.' })

export type KeyPhraseSchema = z.infer<typeof KeyPhraseSchema>

export const ListOfKeyPhrasesSchema = z.array(KeyPhraseSchema)

export type ListOfKeyPhrasesSchema = z.infer<typeof ListOfKeyPhrasesSchema>

export const BatchDetectKeyPhrasesItemResultSchema = z
  .object({
    Index: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The zero-based index of the document in the input list.' }),
      )
      .exactOptional(),
    KeyPhrases: z
      .intersection(
        ListOfKeyPhrasesSchema,
        z
          .any()
          .meta({
            description:
              'One or more <a>KeyPhrase</a> objects, one for each key phrase detected in the document.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The result of calling the operation. The operation returns one object for each document that is successfully processed by the operation.',
  })

export type BatchDetectKeyPhrasesItemResultSchema = z.infer<
  typeof BatchDetectKeyPhrasesItemResultSchema
>

export const ListOfDetectKeyPhrasesResultSchema = z.array(BatchDetectKeyPhrasesItemResultSchema)

export type ListOfDetectKeyPhrasesResultSchema = z.infer<typeof ListOfDetectKeyPhrasesResultSchema>

export const BatchDetectKeyPhrasesResponseSchema = z.object({
  ResultList: z.intersection(
    ListOfDetectKeyPhrasesResultSchema,
    z
      .any()
      .meta({
        description:
          'A list of objects containing the results of the operation. The results are sorted in ascending order by the <code>Index</code> field and match the order of the documents in the input list. If all of the documents contain an error, the <code>ResultList</code> is empty.',
      }),
  ),
  ErrorList: z.intersection(
    BatchItemErrorListSchema,
    z
      .any()
      .meta({
        description:
          'A list containing one object for each document that contained an error. The results are sorted in ascending order by the <code>Index</code> field and match the order of the documents in the input list. If there are no errors in the batch, the <code>ErrorList</code> is empty.',
      }),
  ),
})

export type BatchDetectKeyPhrasesResponseSchema = z.infer<
  typeof BatchDetectKeyPhrasesResponseSchema
>

export const BatchDetectKeyPhrasesRequestSchema = z.object({
  TextList: z.intersection(
    CustomerInputStringListSchema,
    z
      .any()
      .meta({
        description:
          'A list containing the UTF-8 encoded text of the input documents. The list can contain a maximum of 25 documents. The maximum size of each document is 5 KB.',
      }),
  ),
  LanguageCode: z.intersection(
    LanguageCodeSchema,
    z
      .any()
      .meta({
        description:
          'The language of the input documents. You can specify any of the primary languages supported by Amazon Comprehend. All documents must be in the same language.',
      }),
  ),
})

export type BatchDetectKeyPhrasesRequestSchema = z.infer<typeof BatchDetectKeyPhrasesRequestSchema>

export const SentimentTypeSchema = z.enum(['POSITIVE', 'NEGATIVE', 'NEUTRAL', 'MIXED'])

export type SentimentTypeSchema = z.infer<typeof SentimentTypeSchema>

export const SentimentScoreSchema = z
  .object({
    Positive: z
      .intersection(
        FloatSchema,
        z
          .any()
          .meta({
            description:
              'The level of confidence that Amazon Comprehend has in the accuracy of its detection of the <code>POSITIVE</code> sentiment.',
          }),
      )
      .exactOptional(),
    Negative: z
      .intersection(
        FloatSchema,
        z
          .any()
          .meta({
            description:
              'The level of confidence that Amazon Comprehend has in the accuracy of its detection of the <code>NEGATIVE</code> sentiment.',
          }),
      )
      .exactOptional(),
    Neutral: z
      .intersection(
        FloatSchema,
        z
          .any()
          .meta({
            description:
              'The level of confidence that Amazon Comprehend has in the accuracy of its detection of the <code>NEUTRAL</code> sentiment.',
          }),
      )
      .exactOptional(),
    Mixed: z
      .intersection(
        FloatSchema,
        z
          .any()
          .meta({
            description:
              'The level of confidence that Amazon Comprehend has in the accuracy of its detection of the <code>MIXED</code> sentiment.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the level of confidence that Amazon Comprehend has in the accuracy of its detection of sentiments.',
  })

export type SentimentScoreSchema = z.infer<typeof SentimentScoreSchema>

export const BatchDetectSentimentItemResultSchema = z
  .object({
    Index: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The zero-based index of the document in the input list.' }),
      )
      .exactOptional(),
    Sentiment: z
      .intersection(
        SentimentTypeSchema,
        z.any().meta({ description: 'The sentiment detected in the document.' }),
      )
      .exactOptional(),
    SentimentScore: z
      .intersection(
        SentimentScoreSchema,
        z
          .any()
          .meta({
            description:
              'The level of confidence that Amazon Comprehend has in the accuracy of its sentiment detection.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The result of calling the operation. The operation returns one object for each document that is successfully processed by the operation.',
  })

export type BatchDetectSentimentItemResultSchema = z.infer<
  typeof BatchDetectSentimentItemResultSchema
>

export const ListOfDetectSentimentResultSchema = z.array(BatchDetectSentimentItemResultSchema)

export type ListOfDetectSentimentResultSchema = z.infer<typeof ListOfDetectSentimentResultSchema>

export const BatchDetectSentimentResponseSchema = z.object({
  ResultList: z.intersection(
    ListOfDetectSentimentResultSchema,
    z
      .any()
      .meta({
        description:
          'A list of objects containing the results of the operation. The results are sorted in ascending order by the <code>Index</code> field and match the order of the documents in the input list. If all of the documents contain an error, the <code>ResultList</code> is empty.',
      }),
  ),
  ErrorList: z.intersection(
    BatchItemErrorListSchema,
    z
      .any()
      .meta({
        description:
          'A list containing one object for each document that contained an error. The results are sorted in ascending order by the <code>Index</code> field and match the order of the documents in the input list. If there are no errors in the batch, the <code>ErrorList</code> is empty.',
      }),
  ),
})

export type BatchDetectSentimentResponseSchema = z.infer<typeof BatchDetectSentimentResponseSchema>

export const BatchDetectSentimentRequestSchema = z.object({
  TextList: z.intersection(
    CustomerInputStringListSchema,
    z
      .any()
      .meta({
        description:
          'A list containing the UTF-8 encoded text of the input documents. The list can contain a maximum of 25 documents. The maximum size of each document is 5 KB. ',
      }),
  ),
  LanguageCode: z.intersection(
    LanguageCodeSchema,
    z
      .any()
      .meta({
        description:
          'The language of the input documents. You can specify any of the primary languages supported by Amazon Comprehend. All documents must be in the same language.',
      }),
  ),
})

export type BatchDetectSentimentRequestSchema = z.infer<typeof BatchDetectSentimentRequestSchema>

export const PartOfSpeechTagTypeSchema = z.enum([
  'ADJ',
  'ADP',
  'ADV',
  'AUX',
  'CONJ',
  'CCONJ',
  'DET',
  'INTJ',
  'NOUN',
  'NUM',
  'O',
  'PART',
  'PRON',
  'PROPN',
  'PUNCT',
  'SCONJ',
  'SYM',
  'VERB',
])

export type PartOfSpeechTagTypeSchema = z.infer<typeof PartOfSpeechTagTypeSchema>

export const PartOfSpeechTagSchema = z
  .object({
    Tag: z
      .intersection(
        PartOfSpeechTagTypeSchema,
        z.any().meta({ description: 'Identifies the part of speech that the token represents.' }),
      )
      .exactOptional(),
    Score: z
      .intersection(
        FloatSchema,
        z
          .any()
          .meta({
            description:
              'The confidence that Amazon Comprehend has that the part of speech was correctly identified.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Identifies the part of speech represented by the token and gives the confidence that Amazon Comprehend has that the part of speech was correctly identified. For more information about the parts of speech that Amazon Comprehend can identify, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/how-syntax.html">Syntax</a> in the Comprehend Developer Guide. ',
  })

export type PartOfSpeechTagSchema = z.infer<typeof PartOfSpeechTagSchema>

export const SyntaxTokenSchema = z
  .object({
    TokenId: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'A unique identifier for a token.' }),
      )
      .exactOptional(),
    Text: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The word that was recognized in the source text.' }),
      )
      .exactOptional(),
    BeginOffset: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The zero-based offset from the beginning of the source text to the first character in the word.',
          }),
      )
      .exactOptional(),
    EndOffset: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The zero-based offset from the beginning of the source text to the last character in the word.',
          }),
      )
      .exactOptional(),
    PartOfSpeech: z
      .intersection(
        PartOfSpeechTagSchema,
        z
          .any()
          .meta({
            description:
              'Provides the part of speech label and the confidence level that Amazon Comprehend has that the part of speech was correctly identified. For more information, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/how-syntax.html">Syntax</a> in the Comprehend Developer Guide. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a work in the input text that was recognized and assigned a part of speech. There is one syntax token record for each word in the source text.',
  })

export type SyntaxTokenSchema = z.infer<typeof SyntaxTokenSchema>

export const ListOfSyntaxTokensSchema = z.array(SyntaxTokenSchema)

export type ListOfSyntaxTokensSchema = z.infer<typeof ListOfSyntaxTokensSchema>

export const BatchDetectSyntaxItemResultSchema = z
  .object({
    Index: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The zero-based index of the document in the input list.' }),
      )
      .exactOptional(),
    SyntaxTokens: z
      .intersection(
        ListOfSyntaxTokensSchema,
        z
          .any()
          .meta({
            description:
              'The syntax tokens for the words in the document, one token for each word.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The result of calling the operation. The operation returns one object that is successfully processed by the operation.',
  })

export type BatchDetectSyntaxItemResultSchema = z.infer<typeof BatchDetectSyntaxItemResultSchema>

export const ListOfDetectSyntaxResultSchema = z.array(BatchDetectSyntaxItemResultSchema)

export type ListOfDetectSyntaxResultSchema = z.infer<typeof ListOfDetectSyntaxResultSchema>

export const BatchDetectSyntaxResponseSchema = z.object({
  ResultList: z.intersection(
    ListOfDetectSyntaxResultSchema,
    z
      .any()
      .meta({
        description:
          'A list of objects containing the results of the operation. The results are sorted in ascending order by the <code>Index</code> field and match the order of the documents in the input list. If all of the documents contain an error, the <code>ResultList</code> is empty.',
      }),
  ),
  ErrorList: z.intersection(
    BatchItemErrorListSchema,
    z
      .any()
      .meta({
        description:
          'A list containing one object for each document that contained an error. The results are sorted in ascending order by the <code>Index</code> field and match the order of the documents in the input list. If there are no errors in the batch, the <code>ErrorList</code> is empty.',
      }),
  ),
})

export type BatchDetectSyntaxResponseSchema = z.infer<typeof BatchDetectSyntaxResponseSchema>

export const SyntaxLanguageCodeSchema = z.enum(['en', 'es', 'fr', 'de', 'it', 'pt'])

export type SyntaxLanguageCodeSchema = z.infer<typeof SyntaxLanguageCodeSchema>

export const BatchDetectSyntaxRequestSchema = z.object({
  TextList: z.intersection(
    CustomerInputStringListSchema,
    z
      .any()
      .meta({
        description:
          'A list containing the UTF-8 encoded text of the input documents. The list can contain a maximum of 25 documents. The maximum size for each document is 5 KB.',
      }),
  ),
  LanguageCode: z.intersection(
    SyntaxLanguageCodeSchema,
    z
      .any()
      .meta({
        description:
          'The language of the input documents. You can specify any of the following languages supported by Amazon Comprehend: German ("de"), English ("en"), Spanish ("es"), French ("fr"), Italian ("it"), or Portuguese ("pt"). All documents must be in the same language.',
      }),
  ),
})

export type BatchDetectSyntaxRequestSchema = z.infer<typeof BatchDetectSyntaxRequestSchema>

export const ListOfDescriptiveMentionIndicesSchema = z.array(IntegerSchema)

export type ListOfDescriptiveMentionIndicesSchema = z.infer<
  typeof ListOfDescriptiveMentionIndicesSchema
>

export const TargetedSentimentEntityTypeSchema = z.enum([
  'PERSON',
  'LOCATION',
  'ORGANIZATION',
  'FACILITY',
  'BRAND',
  'COMMERCIAL_ITEM',
  'MOVIE',
  'MUSIC',
  'BOOK',
  'SOFTWARE',
  'GAME',
  'PERSONAL_TITLE',
  'EVENT',
  'DATE',
  'QUANTITY',
  'ATTRIBUTE',
  'OTHER',
])

export type TargetedSentimentEntityTypeSchema = z.infer<typeof TargetedSentimentEntityTypeSchema>

export const MentionSentimentSchema = z
  .object({
    Sentiment: z
      .intersection(
        SentimentTypeSchema,
        z.any().meta({ description: 'The sentiment of the mention. ' }),
      )
      .exactOptional(),
    SentimentScore: SentimentScoreSchema.exactOptional(),
  })
  .meta({
    description:
      '<p>Contains the sentiment and sentiment score for one mention of an entity.</p> <p>For more information about targeted sentiment, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/how-targeted-sentiment.html">Targeted sentiment</a>.</p>',
  })

export type MentionSentimentSchema = z.infer<typeof MentionSentimentSchema>

export const TargetedSentimentMentionSchema = z
  .object({
    Score: z
      .intersection(
        FloatSchema,
        z
          .any()
          .meta({
            description:
              'Model confidence that the entity is relevant. Value range is zero to one, where one is highest confidence.',
          }),
      )
      .exactOptional(),
    GroupScore: z
      .intersection(
        FloatSchema,
        z
          .any()
          .meta({
            description:
              'The confidence that all the entities mentioned in the group relate to the same entity.',
          }),
      )
      .exactOptional(),
    Text: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The text in the document that identifies the entity.' }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        TargetedSentimentEntityTypeSchema,
        z
          .any()
          .meta({
            description:
              'The type of the entity. Amazon Comprehend supports a variety of <a href="https://docs.aws.amazon.com/comprehend/latest/dg/how-targeted-sentiment.html#how-targeted-sentiment-entities">entity types</a>.',
          }),
      )
      .exactOptional(),
    MentionSentiment: z
      .intersection(
        MentionSentimentSchema,
        z
          .any()
          .meta({ description: 'Contains the sentiment and sentiment score for the mention.' }),
      )
      .exactOptional(),
    BeginOffset: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({ description: 'The offset into the document text where the mention begins.' }),
      )
      .exactOptional(),
    EndOffset: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The offset into the document text where the mention ends.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Information about one mention of an entity. The mention information includes the location of the mention in the text and the sentiment of the mention.</p> <p>For more information about targeted sentiment, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/how-targeted-sentiment.html">Targeted sentiment</a>.</p>',
  })

export type TargetedSentimentMentionSchema = z.infer<typeof TargetedSentimentMentionSchema>

export const ListOfMentionsSchema = z.array(TargetedSentimentMentionSchema)

export type ListOfMentionsSchema = z.infer<typeof ListOfMentionsSchema>

export const TargetedSentimentEntitySchema = z
  .object({
    DescriptiveMentionIndex: z
      .intersection(
        ListOfDescriptiveMentionIndicesSchema,
        z
          .any()
          .meta({
            description:
              'One or more index into the Mentions array that provides the best name for the entity group.',
          }),
      )
      .exactOptional(),
    Mentions: z
      .intersection(
        ListOfMentionsSchema,
        z
          .any()
          .meta({
            description:
              'An array of mentions of the entity in the document. The array represents a co-reference group. See <a href="https://docs.aws.amazon.com/comprehend/latest/dg/how-targeted-sentiment.html#how-targeted-sentiment-values"> Co-reference group</a> for an example. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Information about one of the entities found by targeted sentiment analysis.</p> <p>For more information about targeted sentiment, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/how-targeted-sentiment.html">Targeted sentiment</a>.</p>',
  })

export type TargetedSentimentEntitySchema = z.infer<typeof TargetedSentimentEntitySchema>

export const ListOfTargetedSentimentEntitiesSchema = z.array(TargetedSentimentEntitySchema)

export type ListOfTargetedSentimentEntitiesSchema = z.infer<
  typeof ListOfTargetedSentimentEntitiesSchema
>

export const BatchDetectTargetedSentimentItemResultSchema = z
  .object({
    Index: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The zero-based index of this result in the input list.' }),
      )
      .exactOptional(),
    Entities: z
      .intersection(
        ListOfTargetedSentimentEntitiesSchema,
        z.any().meta({ description: 'An array of targeted sentiment entities.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Analysis results for one of the documents in the batch.' })

export type BatchDetectTargetedSentimentItemResultSchema = z.infer<
  typeof BatchDetectTargetedSentimentItemResultSchema
>

export const ListOfDetectTargetedSentimentResultSchema = z.array(
  BatchDetectTargetedSentimentItemResultSchema,
)

export type ListOfDetectTargetedSentimentResultSchema = z.infer<
  typeof ListOfDetectTargetedSentimentResultSchema
>

export const BatchDetectTargetedSentimentResponseSchema = z.object({
  ResultList: z.intersection(
    ListOfDetectTargetedSentimentResultSchema,
    z
      .any()
      .meta({
        description:
          'A list of objects containing the results of the operation. The results are sorted in ascending order by the <code>Index</code> field and match the order of the documents in the input list. If all of the documents contain an error, the <code>ResultList</code> is empty.',
      }),
  ),
  ErrorList: z.intersection(
    BatchItemErrorListSchema,
    z.any().meta({ description: 'List of errors that the operation can return.' }),
  ),
})

export type BatchDetectTargetedSentimentResponseSchema = z.infer<
  typeof BatchDetectTargetedSentimentResponseSchema
>

export const BatchDetectTargetedSentimentRequestSchema = z.object({
  TextList: z.intersection(
    CustomerInputStringListSchema,
    z
      .any()
      .meta({
        description:
          'A list containing the UTF-8 encoded text of the input documents. The list can contain a maximum of 25 documents. The maximum size of each document is 5 KB.',
      }),
  ),
  LanguageCode: z.intersection(
    LanguageCodeSchema,
    z
      .any()
      .meta({
        description:
          'The language of the input documents. Currently, English is the only supported language.',
      }),
  ),
})

export type BatchDetectTargetedSentimentRequestSchema = z.infer<
  typeof BatchDetectTargetedSentimentRequestSchema
>

export const DocumentClassSchema = z
  .object({
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the class.' }))
      .exactOptional(),
    Score: z
      .intersection(
        FloatSchema,
        z
          .any()
          .meta({
            description:
              'The confidence score that Amazon Comprehend has this class correctly attributed.',
          }),
      )
      .exactOptional(),
    Page: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'Page number in the input document. This field is present in the response only if your request includes the <code>Byte</code> parameter. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies the class that categorizes the document being analyzed' })

export type DocumentClassSchema = z.infer<typeof DocumentClassSchema>

export const ListOfClassesSchema = z.array(DocumentClassSchema)

export type ListOfClassesSchema = z.infer<typeof ListOfClassesSchema>

export const DocumentLabelSchema = z
  .object({
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the label.' }))
      .exactOptional(),
    Score: z
      .intersection(
        FloatSchema,
        z
          .any()
          .meta({
            description:
              'The confidence score that Amazon Comprehend has this label correctly attributed.',
          }),
      )
      .exactOptional(),
    Page: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'Page number where the label occurs. This field is present in the response only if your request includes the <code>Byte</code> parameter. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies one of the label or labels that categorize the document being analyzed.',
  })

export type DocumentLabelSchema = z.infer<typeof DocumentLabelSchema>

export const ListOfLabelsSchema = z.array(DocumentLabelSchema)

export type ListOfLabelsSchema = z.infer<typeof ListOfLabelsSchema>

export const ExtractedCharactersListItemSchema = z
  .object({
    Page: z
      .intersection(IntegerSchema, z.any().meta({ description: 'Page number.' }))
      .exactOptional(),
    Count: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'Number of characters extracted from each page.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Array of the number of characters extracted from each page.' })

export type ExtractedCharactersListItemSchema = z.infer<typeof ExtractedCharactersListItemSchema>

export const ListOfExtractedCharactersSchema = z.array(ExtractedCharactersListItemSchema)

export type ListOfExtractedCharactersSchema = z.infer<typeof ListOfExtractedCharactersSchema>

export const DocumentMetadataSchema = z
  .object({
    Pages: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'Number of pages in the document.' }),
      )
      .exactOptional(),
    ExtractedCharacters: z
      .intersection(
        ListOfExtractedCharactersSchema,
        z
          .any()
          .meta({
            description:
              'List of pages in the document, with the number of characters extracted from each page.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the document, discovered during text extraction.' })

export type DocumentMetadataSchema = z.infer<typeof DocumentMetadataSchema>

export const DocumentTypeSchema = z.enum([
  'NATIVE_PDF',
  'SCANNED_PDF',
  'MS_WORD',
  'IMAGE',
  'PLAIN_TEXT',
  'TEXTRACT_DETECT_DOCUMENT_TEXT_JSON',
  'TEXTRACT_ANALYZE_DOCUMENT_JSON',
])

export type DocumentTypeSchema = z.infer<typeof DocumentTypeSchema>

export const DocumentTypeListItemSchema = z
  .object({
    Page: z
      .intersection(IntegerSchema, z.any().meta({ description: 'Page number.' }))
      .exactOptional(),
    Type: z
      .intersection(DocumentTypeSchema, z.any().meta({ description: 'Document type.' }))
      .exactOptional(),
  })
  .meta({ description: 'Document type for each page in the document.' })

export type DocumentTypeListItemSchema = z.infer<typeof DocumentTypeListItemSchema>

export const ListOfDocumentTypeSchema = z.array(DocumentTypeListItemSchema)

export type ListOfDocumentTypeSchema = z.infer<typeof ListOfDocumentTypeSchema>

export const PageBasedErrorCodeSchema = z.enum([
  'TEXTRACT_BAD_PAGE',
  'TEXTRACT_PROVISIONED_THROUGHPUT_EXCEEDED',
  'PAGE_CHARACTERS_EXCEEDED',
  'PAGE_SIZE_EXCEEDED',
  'INTERNAL_SERVER_ERROR',
])

export type PageBasedErrorCodeSchema = z.infer<typeof PageBasedErrorCodeSchema>

export const ErrorsListItemSchema = z
  .object({
    Page: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'Page number where the error occurred.' }),
      )
      .exactOptional(),
    ErrorCode: z
      .intersection(
        PageBasedErrorCodeSchema,
        z.any().meta({ description: 'Error code for the cause of the error.' }),
      )
      .exactOptional(),
    ErrorMessage: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Text message explaining the reason for the error.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Text extraction encountered one or more page-level errors in the input document.</p> <p>The <code>ErrorCode</code> contains one of the following values:</p> <ul> <li> <p>TEXTRACT_BAD_PAGE - Amazon Textract cannot read the page. For more information about page limits in Amazon Textract, see <a href="https://docs.aws.amazon.com/textract/latest/dg/limits-document.html"> Page Quotas in Amazon Textract</a>.</p> </li> <li> <p>TEXTRACT_PROVISIONED_THROUGHPUT_EXCEEDED - The number of requests exceeded your throughput limit. For more information about throughput quotas in Amazon Textract, see <a href="https://docs.aws.amazon.com/textract/latest/dg/limits-quotas-explained.html"> Default quotas in Amazon Textract</a>.</p> </li> <li> <p>PAGE_CHARACTERS_EXCEEDED - Too many text characters on the page (10,000 characters maximum).</p> </li> <li> <p>PAGE_SIZE_EXCEEDED - The maximum page size is 10 MB.</p> </li> <li> <p>INTERNAL_SERVER_ERROR - The request encountered a service issue. Try the API request again.</p> </li> </ul>',
  })

export type ErrorsListItemSchema = z.infer<typeof ErrorsListItemSchema>

export const ListOfErrorsSchema = z.array(ErrorsListItemSchema)

export type ListOfErrorsSchema = z.infer<typeof ListOfErrorsSchema>

export const PageBasedWarningCodeSchema = z.enum([
  'INFERENCING_PLAINTEXT_WITH_NATIVE_TRAINED_MODEL',
  'INFERENCING_NATIVE_DOCUMENT_WITH_PLAINTEXT_TRAINED_MODEL',
])

export type PageBasedWarningCodeSchema = z.infer<typeof PageBasedWarningCodeSchema>

export const WarningsListItemSchema = z
  .object({
    Page: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'Page number in the input document.' }),
      )
      .exactOptional(),
    WarnCode: z
      .intersection(
        PageBasedWarningCodeSchema,
        z.any().meta({ description: 'The type of warning.' }),
      )
      .exactOptional(),
    WarnMessage: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Text message associated with the warning.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The system identified one of the following warnings while processing the input document:</p> <ul> <li> <p>The document to classify is plain text, but the classifier is a native model.</p> </li> <li> <p>The document to classify is semi-structured, but the classifier is a plain-text model.</p> </li> </ul>',
  })

export type WarningsListItemSchema = z.infer<typeof WarningsListItemSchema>

export const ListOfWarningsSchema = z.array(WarningsListItemSchema)

export type ListOfWarningsSchema = z.infer<typeof ListOfWarningsSchema>

export const ClassifyDocumentResponseSchema = z.object({
  Classes: z
    .intersection(
      ListOfClassesSchema,
      z
        .any()
        .meta({
          description:
            'The classes used by the document being analyzed. These are used for multi-class trained models. Individual classes are mutually exclusive and each document is expected to have only a single class assigned to it. For example, an animal can be a dog or a cat, but not both at the same time. ',
        }),
    )
    .exactOptional(),
  Labels: z
    .intersection(
      ListOfLabelsSchema,
      z
        .any()
        .meta({
          description:
            'The labels used the document being analyzed. These are used for multi-label trained models. Individual labels represent different categories that are related in some manner and are not mutually exclusive. For example, a movie can be just an action movie, or it can be an action movie, a science fiction movie, and a comedy, all at the same time. ',
        }),
    )
    .exactOptional(),
  DocumentMetadata: z
    .intersection(
      DocumentMetadataSchema,
      z
        .any()
        .meta({
          description:
            'Extraction information about the document. This field is present in the response only if your request includes the <code>Byte</code> parameter. ',
        }),
    )
    .exactOptional(),
  DocumentType: z
    .intersection(
      ListOfDocumentTypeSchema,
      z
        .any()
        .meta({
          description:
            'The document type for each page in the input document. This field is present in the response only if your request includes the <code>Byte</code> parameter. ',
        }),
    )
    .exactOptional(),
  Errors: z
    .intersection(
      ListOfErrorsSchema,
      z
        .any()
        .meta({
          description:
            'Page-level errors that the system detected while processing the input document. The field is empty if the system encountered no errors.',
        }),
    )
    .exactOptional(),
  Warnings: z
    .intersection(
      ListOfWarningsSchema,
      z
        .any()
        .meta({
          description:
            '<p>Warnings detected while processing the input document. The response includes a warning if there is a mismatch between the input document type and the model type associated with the endpoint that you specified. The response can also include warnings for individual pages that have a mismatch. </p> <p>The field is empty if the system generated no warnings.</p>',
        }),
    )
    .exactOptional(),
})

export type ClassifyDocumentResponseSchema = z.infer<typeof ClassifyDocumentResponseSchema>

export const DocumentClassifierEndpointArnSchema = z
  .string()
  .regex(
    /arn:aws(-[^:]+)?:comprehend:[a-zA-Z0-9-]*:[0-9]{12}:document-classifier-endpoint\/[a-zA-Z0-9](-*[a-zA-Z0-9])*/,
  )
  .max(256)

export type DocumentClassifierEndpointArnSchema = z.infer<
  typeof DocumentClassifierEndpointArnSchema
>

export const SemiStructuredDocumentBlobSchema = z.string().min(1)

export type SemiStructuredDocumentBlobSchema = z.infer<typeof SemiStructuredDocumentBlobSchema>

export const DocumentReadActionSchema = z.enum([
  'TEXTRACT_DETECT_DOCUMENT_TEXT',
  'TEXTRACT_ANALYZE_DOCUMENT',
])

export type DocumentReadActionSchema = z.infer<typeof DocumentReadActionSchema>

export const DocumentReadModeSchema = z.enum(['SERVICE_DEFAULT', 'FORCE_DOCUMENT_READ_ACTION'])

export type DocumentReadModeSchema = z.infer<typeof DocumentReadModeSchema>

export const DocumentReadFeatureTypesSchema = z
  .enum(['TABLES', 'FORMS'])
  .meta({
    description:
      '<p>Specifies the type of Amazon Textract features to apply. If you chose <code>TEXTRACT_ANALYZE_DOCUMENT</code> as the read action, you must specify one or both of the following values:</p> <ul> <li> <p> <code>TABLES</code> - Returns additional information about any tables that are detected in the input document. </p> </li> <li> <p> <code>FORMS</code> - Returns additional information about any forms that are detected in the input document. </p> </li> </ul>',
  })

export type DocumentReadFeatureTypesSchema = z.infer<typeof DocumentReadFeatureTypesSchema>

export const ListOfDocumentReadFeatureTypesSchema = z
  .array(DocumentReadFeatureTypesSchema)
  .min(1)
  .max(2)

export type ListOfDocumentReadFeatureTypesSchema = z.infer<
  typeof ListOfDocumentReadFeatureTypesSchema
>

export const DocumentReaderConfigSchema = z
  .object({
    DocumentReadAction: z.intersection(
      DocumentReadActionSchema,
      z
        .any()
        .meta({
          description:
            '<p>This field defines the Amazon Textract API operation that Amazon Comprehend uses to extract text from PDF files and image files. Enter one of the following values:</p> <ul> <li> <p> <code>TEXTRACT_DETECT_DOCUMENT_TEXT</code> - The Amazon Comprehend service uses the <code>DetectDocumentText</code> API operation. </p> </li> <li> <p> <code>TEXTRACT_ANALYZE_DOCUMENT</code> - The Amazon Comprehend service uses the <code>AnalyzeDocument</code> API operation. </p> </li> </ul>',
        }),
    ),
    DocumentReadMode: z
      .intersection(
        DocumentReadModeSchema,
        z
          .any()
          .meta({
            description:
              '<p>Determines the text extraction actions for PDF files. Enter one of the following values:</p> <ul> <li> <p> <code>SERVICE_DEFAULT</code> - use the Amazon Comprehend service defaults for PDF files.</p> </li> <li> <p> <code>FORCE_DOCUMENT_READ_ACTION</code> - Amazon Comprehend uses the Textract API specified by DocumentReadAction for all PDF files, including digital PDF files. </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    FeatureTypes: z
      .intersection(
        ListOfDocumentReadFeatureTypesSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the type of Amazon Textract features to apply. If you chose <code>TEXTRACT_ANALYZE_DOCUMENT</code> as the read action, you must specify one or both of the following values:</p> <ul> <li> <p> <code>TABLES</code> - Returns information about any tables that are detected in the input document. </p> </li> <li> <p> <code>FORMS</code> - Returns information and the data from any forms that are detected in the input document. </p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Provides configuration parameters to override the default actions for extracting text from PDF documents and image files. </p> <p> By default, Amazon Comprehend performs the following actions to extract text from files, based on the input file type: </p> <ul> <li> <p> <b>Word files</b> - Amazon Comprehend parser extracts the text. </p> </li> <li> <p> <b>Digital PDF files</b> - Amazon Comprehend parser extracts the text. </p> </li> <li> <p> <b>Image files and scanned PDF files</b> - Amazon Comprehend uses the Amazon Textract <code>DetectDocumentText</code> API to extract the text. </p> </li> </ul> <p> <code>DocumentReaderConfig</code> does not apply to plain text files or Word files.</p> <p> For image files and PDF documents, you can override these default actions using the fields listed below. For more information, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/idp-set-textract-options.html"> Setting text extraction options</a> in the Comprehend Developer Guide. </p>',
  })

export type DocumentReaderConfigSchema = z.infer<typeof DocumentReaderConfigSchema>

export const ClassifyDocumentRequestSchema = z.object({
  Text: z
    .intersection(
      CustomerInputStringSchema,
      z
        .any()
        .meta({
          description:
            'The document text to be analyzed. If you enter text using this parameter, do not use the <code>Bytes</code> parameter.',
        }),
    )
    .exactOptional(),
  EndpointArn: z.intersection(
    DocumentClassifierEndpointArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Number (ARN) of the endpoint. For information about endpoints, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/manage-endpoints.html">Managing endpoints</a>.',
      }),
  ),
  Bytes: z
    .intersection(
      SemiStructuredDocumentBlobSchema,
      z
        .any()
        .meta({
          description:
            '<p>Use the <code>Bytes</code> parameter to input a text, PDF, Word or image file. You can also use the <code>Bytes</code> parameter to input an Amazon Textract <code>DetectDocumentText</code> or <code>AnalyzeDocument</code> output file.</p> <p>Provide the input document as a sequence of base64-encoded bytes. If your code uses an Amazon Web Services SDK to classify documents, the SDK may encode the document file bytes for you. </p> <p>The maximum length of this field depends on the input document type. For details, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/idp-inputs-sync.html"> Inputs for real-time custom analysis</a> in the Comprehend Developer Guide. </p> <p>If you use the <code>Bytes</code> parameter, do not use the <code>Text</code> parameter.</p>',
        }),
    )
    .exactOptional(),
  DocumentReaderConfig: z
    .intersection(
      DocumentReaderConfigSchema,
      z
        .any()
        .meta({
          description:
            'Provides configuration parameters to override the default actions for extracting text from PDF documents and image files.',
        }),
    )
    .exactOptional(),
})

export type ClassifyDocumentRequestSchema = z.infer<typeof ClassifyDocumentRequestSchema>

export const ResourceUnavailableExceptionSchema = z.any()

export type ResourceUnavailableExceptionSchema = z.infer<typeof ResourceUnavailableExceptionSchema>

export const PiiEntityTypeSchema = z.enum([
  'BANK_ACCOUNT_NUMBER',
  'BANK_ROUTING',
  'CREDIT_DEBIT_NUMBER',
  'CREDIT_DEBIT_CVV',
  'CREDIT_DEBIT_EXPIRY',
  'PIN',
  'EMAIL',
  'ADDRESS',
  'NAME',
  'PHONE',
  'SSN',
  'DATE_TIME',
  'PASSPORT_NUMBER',
  'DRIVER_ID',
  'URL',
  'AGE',
  'USERNAME',
  'PASSWORD',
  'AWS_ACCESS_KEY',
  'AWS_SECRET_KEY',
  'IP_ADDRESS',
  'MAC_ADDRESS',
  'ALL',
  'LICENSE_PLATE',
  'VEHICLE_IDENTIFICATION_NUMBER',
  'UK_NATIONAL_INSURANCE_NUMBER',
  'CA_SOCIAL_INSURANCE_NUMBER',
  'US_INDIVIDUAL_TAX_IDENTIFICATION_NUMBER',
  'UK_UNIQUE_TAXPAYER_REFERENCE_NUMBER',
  'IN_PERMANENT_ACCOUNT_NUMBER',
  'IN_NREGA',
  'INTERNATIONAL_BANK_ACCOUNT_NUMBER',
  'SWIFT_CODE',
  'UK_NATIONAL_HEALTH_SERVICE_NUMBER',
  'CA_HEALTH_NUMBER',
  'IN_AADHAAR',
  'IN_VOTER_NUMBER',
])

export type PiiEntityTypeSchema = z.infer<typeof PiiEntityTypeSchema>

export const EntityLabelSchema = z
  .object({
    Name: z
      .intersection(PiiEntityTypeSchema, z.any().meta({ description: 'The name of the label.' }))
      .exactOptional(),
    Score: z
      .intersection(
        FloatSchema,
        z
          .any()
          .meta({
            description:
              'The level of confidence that Amazon Comprehend has in the accuracy of the detection.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies one of the label or labels that categorize the personally identifiable information (PII) entity being analyzed.',
  })

export type EntityLabelSchema = z.infer<typeof EntityLabelSchema>

export const ListOfEntityLabelsSchema = z.array(EntityLabelSchema)

export type ListOfEntityLabelsSchema = z.infer<typeof ListOfEntityLabelsSchema>

export const ContainsPiiEntitiesResponseSchema = z.object({
  Labels: z
    .intersection(
      ListOfEntityLabelsSchema,
      z
        .any()
        .meta({
          description:
            'The labels used in the document being analyzed. Individual labels represent personally identifiable information (PII) entity types.',
        }),
    )
    .exactOptional(),
})

export type ContainsPiiEntitiesResponseSchema = z.infer<typeof ContainsPiiEntitiesResponseSchema>

export const ContainsPiiEntitiesRequestSchema = z.object({
  Text: z.intersection(
    StringSchema,
    z.any().meta({ description: 'A UTF-8 text string. The maximum string size is 100 KB.' }),
  ),
  LanguageCode: z.intersection(
    LanguageCodeSchema,
    z
      .any()
      .meta({
        description:
          'The language of the input documents. Currently, English is the only valid language.',
      }),
  ),
})

export type ContainsPiiEntitiesRequestSchema = z.infer<typeof ContainsPiiEntitiesRequestSchema>

export const ComprehendDatasetArnSchema = z
  .string()
  .regex(
    /arn:aws(-[^:]+)?:comprehend:[a-zA-Z0-9-]*:[0-9]{12}:flywheel\/[a-zA-Z0-9](-*[a-zA-Z0-9])*\/dataset\/[a-zA-Z0-9](-*[a-zA-Z0-9])*/,
  )
  .max(256)

export type ComprehendDatasetArnSchema = z.infer<typeof ComprehendDatasetArnSchema>

export const CreateDatasetResponseSchema = z.object({
  DatasetArn: z
    .intersection(
      ComprehendDatasetArnSchema,
      z.any().meta({ description: 'The ARN of the dataset.' }),
    )
    .exactOptional(),
})

export type CreateDatasetResponseSchema = z.infer<typeof CreateDatasetResponseSchema>

export const ComprehendFlywheelArnSchema = z
  .string()
  .regex(
    /arn:aws(-[^:]+)?:comprehend:[a-zA-Z0-9-]*:[0-9]{12}:flywheel\/[a-zA-Z0-9](-*[a-zA-Z0-9])*/,
  )
  .max(256)

export type ComprehendFlywheelArnSchema = z.infer<typeof ComprehendFlywheelArnSchema>

export const ComprehendArnNameSchema = z
  .string()
  .regex(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*$/)
  .max(63)

export type ComprehendArnNameSchema = z.infer<typeof ComprehendArnNameSchema>

export const DatasetTypeSchema = z.enum(['TRAIN', 'TEST'])

export type DatasetTypeSchema = z.infer<typeof DatasetTypeSchema>

export const DescriptionSchema = z
  .string()
  .regex(/^([a-zA-Z0-9_])[\\a-zA-Z0-9_@#%*+=:?.\/!\s-]*$/)
  .max(2048)

export type DescriptionSchema = z.infer<typeof DescriptionSchema>

export const AttributeNamesListItemSchema = z
  .string()
  .regex(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*/)
  .min(1)
  .max(63)

export type AttributeNamesListItemSchema = z.infer<typeof AttributeNamesListItemSchema>

export const AttributeNamesListSchema = z.array(AttributeNamesListItemSchema)

export type AttributeNamesListSchema = z.infer<typeof AttributeNamesListSchema>

export const S3UriSchema = z
  .string()
  .regex(/s3:\/\/[a-z0-9][\.\-a-z0-9]{1,61}[a-z0-9](\/.*)?/)
  .max(1024)

export type S3UriSchema = z.infer<typeof S3UriSchema>

export const AugmentedManifestsDocumentTypeFormatSchema = z.enum([
  'PLAIN_TEXT_DOCUMENT',
  'SEMI_STRUCTURED_DOCUMENT',
])

export type AugmentedManifestsDocumentTypeFormatSchema = z.infer<
  typeof AugmentedManifestsDocumentTypeFormatSchema
>

export const DatasetAugmentedManifestsListItemSchema = z
  .object({
    AttributeNames: z.intersection(
      AttributeNamesListSchema,
      z
        .any()
        .meta({
          description:
            '<p>The JSON attribute that contains the annotations for your training documents. The number of attribute names that you specify depends on whether your augmented manifest file is the output of a single labeling job or a chained labeling job.</p> <p>If your file is the output of a single labeling job, specify the LabelAttributeName key that was used when the job was created in Ground Truth.</p> <p>If your file is the output of a chained labeling job, specify the LabelAttributeName key for one or more jobs in the chain. Each LabelAttributeName key provides the annotations from an individual job.</p>',
        }),
    ),
    S3Uri: z.intersection(
      S3UriSchema,
      z.any().meta({ description: 'The Amazon S3 location of the augmented manifest file.' }),
    ),
    AnnotationDataS3Uri: z
      .intersection(
        S3UriSchema,
        z
          .any()
          .meta({
            description:
              'The S3 prefix to the annotation files that are referred in the augmented manifest file.',
          }),
      )
      .exactOptional(),
    SourceDocumentsS3Uri: z
      .intersection(
        S3UriSchema,
        z
          .any()
          .meta({
            description:
              'The S3 prefix to the source files (PDFs) that are referred to in the augmented manifest file.',
          }),
      )
      .exactOptional(),
    DocumentType: z
      .intersection(
        AugmentedManifestsDocumentTypeFormatSchema,
        z
          .any()
          .meta({
            description:
              "<p>The type of augmented manifest. If you don't specify, the default is PlainTextDocument. </p> <p> <code>PLAIN_TEXT_DOCUMENT</code> A document type that represents any unicode text that is encoded in UTF-8.</p>",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An augmented manifest file that provides training data for your custom model. An augmented manifest file is a labeled dataset that is produced by Amazon SageMaker Ground Truth.',
  })

export type DatasetAugmentedManifestsListItemSchema = z.infer<
  typeof DatasetAugmentedManifestsListItemSchema
>

export const DatasetAugmentedManifestsListSchema = z.array(DatasetAugmentedManifestsListItemSchema)

export type DatasetAugmentedManifestsListSchema = z.infer<
  typeof DatasetAugmentedManifestsListSchema
>

export const DatasetDataFormatSchema = z.enum(['COMPREHEND_CSV', 'AUGMENTED_MANIFEST'])

export type DatasetDataFormatSchema = z.infer<typeof DatasetDataFormatSchema>

export const LabelDelimiterSchema = z
  .string()
  .regex(/^[ ~!@#$%^*\-_+=|\\:;\t>?\/]$/)
  .length(1)

export type LabelDelimiterSchema = z.infer<typeof LabelDelimiterSchema>

export const DatasetDocumentClassifierInputDataConfigSchema = z
  .object({
    S3Uri: z.intersection(
      S3UriSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon S3 URI for the input data. The S3 bucket must be in the same Region as the API endpoint that you are calling. The URI can point to a single input file or it can provide the prefix for a collection of input files.</p> <p>For example, if you use the URI <code>S3://bucketName/prefix</code>, if the prefix is a single file, Amazon Comprehend uses that file as input. If more than one file begins with the prefix, Amazon Comprehend uses all of them as input.</p> <p>This parameter is required if you set <code>DataFormat</code> to <code>COMPREHEND_CSV</code>.</p>',
        }),
    ),
    LabelDelimiter: z
      .intersection(
        LabelDelimiterSchema,
        z
          .any()
          .meta({
            description:
              "Indicates the delimiter used to separate each label for training a multi-label classifier. The default delimiter between labels is a pipe (|). You can use a different character as a delimiter (if it's an allowed character) by specifying it under Delimiter for labels. If the training documents use a delimiter other than the default or the delimiter you specify, the labels on that line will be combined to make a single unique label, such as LABELLABELLABEL.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Describes the dataset input data configuration for a document classifier model.</p> <p>For more information on how the input file is formatted, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/prep-classifier-data.html">Preparing training data</a> in the Comprehend Developer Guide. </p>',
  })

export type DatasetDocumentClassifierInputDataConfigSchema = z.infer<
  typeof DatasetDocumentClassifierInputDataConfigSchema
>

export const DatasetEntityRecognizerAnnotationsSchema = z
  .object({
    S3Uri: z.intersection(
      S3UriSchema,
      z
        .any()
        .meta({
          description:
            ' Specifies the Amazon S3 location where the training documents for an entity recognizer are located. The URI must be in the same Region as the API endpoint that you are calling.',
        }),
    ),
  })
  .meta({ description: 'Describes the annotations associated with a entity recognizer.' })

export type DatasetEntityRecognizerAnnotationsSchema = z.infer<
  typeof DatasetEntityRecognizerAnnotationsSchema
>

export const InputFormatSchema = z.enum(['ONE_DOC_PER_FILE', 'ONE_DOC_PER_LINE'])

export type InputFormatSchema = z.infer<typeof InputFormatSchema>

export const DatasetEntityRecognizerDocumentsSchema = z
  .object({
    S3Uri: z.intersection(
      S3UriSchema,
      z
        .any()
        .meta({
          description:
            ' Specifies the Amazon S3 location where the documents for the dataset are located. ',
        }),
    ),
    InputFormat: z
      .intersection(
        InputFormatSchema,
        z
          .any()
          .meta({
            description:
              ' Specifies how the text in an input file should be processed. This is optional, and the default is ONE_DOC_PER_LINE. ONE_DOC_PER_FILE - Each file is considered a separate document. Use this option when you are processing large documents, such as newspaper articles or scientific papers. ONE_DOC_PER_LINE - Each line in a file is considered a separate document. Use this option when you are processing many short documents, such as text messages.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Describes the documents submitted with a dataset for an entity recognizer model.',
  })

export type DatasetEntityRecognizerDocumentsSchema = z.infer<
  typeof DatasetEntityRecognizerDocumentsSchema
>

export const DatasetEntityRecognizerEntityListSchema = z
  .object({
    S3Uri: z.intersection(
      S3UriSchema,
      z
        .any()
        .meta({
          description: 'Specifies the Amazon S3 location where the entity list is located.',
        }),
    ),
  })
  .meta({
    description:
      '<p>Describes the dataset entity list for an entity recognizer model.</p> <p>For more information on how the input file is formatted, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/prep-training-data-cer.html">Preparing training data</a> in the Comprehend Developer Guide. </p>',
  })

export type DatasetEntityRecognizerEntityListSchema = z.infer<
  typeof DatasetEntityRecognizerEntityListSchema
>

export const DatasetEntityRecognizerInputDataConfigSchema = z
  .object({
    Annotations: z
      .intersection(
        DatasetEntityRecognizerAnnotationsSchema,
        z
          .any()
          .meta({
            description:
              'The S3 location of the annotation documents for your custom entity recognizer.',
          }),
      )
      .exactOptional(),
    Documents: z.intersection(
      DatasetEntityRecognizerDocumentsSchema,
      z
        .any()
        .meta({
          description:
            'The format and location of the training documents for your custom entity recognizer.',
        }),
    ),
    EntityList: z
      .intersection(
        DatasetEntityRecognizerEntityListSchema,
        z
          .any()
          .meta({
            description: 'The S3 location of the entity list for your custom entity recognizer.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the format and location of the input data. You must provide either the <code>Annotations</code> parameter or the <code>EntityList</code> parameter.',
  })

export type DatasetEntityRecognizerInputDataConfigSchema = z.infer<
  typeof DatasetEntityRecognizerInputDataConfigSchema
>

export const DatasetInputDataConfigSchema = z
  .object({
    AugmentedManifests: z
      .intersection(
        DatasetAugmentedManifestsListSchema,
        z
          .any()
          .meta({
            description:
              'A list of augmented manifest files that provide training data for your custom model. An augmented manifest file is a labeled dataset that is produced by Amazon SageMaker Ground Truth. ',
          }),
      )
      .exactOptional(),
    DataFormat: z
      .intersection(
        DatasetDataFormatSchema,
        z
          .any()
          .meta({
            description:
              '<p> <code>COMPREHEND_CSV</code>: The data format is a two-column CSV file, where the first column contains labels and the second column contains documents.</p> <p> <code>AUGMENTED_MANIFEST</code>: The data format </p>',
          }),
      )
      .exactOptional(),
    DocumentClassifierInputDataConfig: z
      .intersection(
        DatasetDocumentClassifierInputDataConfigSchema,
        z
          .any()
          .meta({
            description:
              '<p>The input properties for training a document classifier model. </p> <p>For more information on how the input file is formatted, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/prep-classifier-data.html">Preparing training data</a> in the Comprehend Developer Guide. </p>',
          }),
      )
      .exactOptional(),
    EntityRecognizerInputDataConfig: z
      .intersection(
        DatasetEntityRecognizerInputDataConfigSchema,
        z
          .any()
          .meta({ description: 'The input properties for training an entity recognizer model.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies the format and location of the input data for the dataset.' })

export type DatasetInputDataConfigSchema = z.infer<typeof DatasetInputDataConfigSchema>

export const ClientRequestTokenStringSchema = z
  .string()
  .regex(/^[a-zA-Z0-9-]+$/)
  .min(1)
  .max(64)

export type ClientRequestTokenStringSchema = z.infer<typeof ClientRequestTokenStringSchema>

export const TagKeySchema = z.string().min(1).max(128)

export type TagKeySchema = z.infer<typeof TagKeySchema>

export const TagValueSchema = z.string().min(0).max(256)

export type TagValueSchema = z.infer<typeof TagValueSchema>

export const TagSchema = z
  .object({
    Key: z.intersection(
      TagKeySchema,
      z
        .any()
        .meta({
          description:
            'The initial part of a key-value pair that forms a tag associated with a given resource. For instance, if you want to show which resources are used by which departments, you might use “Department” as the key portion of the pair, with multiple possible values such as “sales,” “legal,” and “administration.” ',
        }),
    ),
    Value: z
      .intersection(
        TagValueSchema,
        z
          .any()
          .meta({
            description:
              ' The second part of a key-value pair that forms a tag associated with a given resource. For instance, if you want to show which resources are used by which departments, you might use “Department” as the initial (key) portion of the pair, with a value of “sales” to indicate the sales department. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A key-value pair that adds as a metadata to a resource used by Amazon Comprehend. For example, a tag with the key-value pair ‘Department’:’Sales’ might be added to a resource to indicate its use by a particular department. ',
  })

export type TagSchema = z.infer<typeof TagSchema>

export const TagListSchema = z.array(TagSchema)

export type TagListSchema = z.infer<typeof TagListSchema>

export const CreateDatasetRequestSchema = z.object({
  FlywheelArn: z.intersection(
    ComprehendFlywheelArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Number (ARN) of the flywheel of the flywheel to receive the data.',
      }),
  ),
  DatasetName: z.intersection(
    ComprehendArnNameSchema,
    z.any().meta({ description: 'Name of the dataset.' }),
  ),
  DatasetType: z
    .intersection(
      DatasetTypeSchema,
      z
        .any()
        .meta({
          description:
            'The dataset type. You can specify that the data in a dataset is for training the model or for testing the model.',
        }),
    )
    .exactOptional(),
  Description: z
    .intersection(DescriptionSchema, z.any().meta({ description: 'Description of the dataset.' }))
    .exactOptional(),
  InputDataConfig: z.intersection(
    DatasetInputDataConfigSchema,
    z
      .any()
      .meta({
        description:
          'Information about the input data configuration. The type of input data varies based on the format of the input and whether the data is for a classifier model or an entity recognition model.',
      }),
  ),
  ClientRequestToken: z
    .intersection(
      ClientRequestTokenStringSchema,
      z
        .any()
        .meta({
          description:
            "A unique identifier for the request. If you don't set the client request token, Amazon Comprehend generates one.",
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(TagListSchema, z.any().meta({ description: 'Tags for the dataset.' }))
    .exactOptional(),
})

export type CreateDatasetRequestSchema = z.infer<typeof CreateDatasetRequestSchema>

export const ResourceInUseExceptionSchema = z.any()

export type ResourceInUseExceptionSchema = z.infer<typeof ResourceInUseExceptionSchema>

export const TooManyTagsExceptionSchema = z.any()

export type TooManyTagsExceptionSchema = z.infer<typeof TooManyTagsExceptionSchema>

export const TooManyRequestsExceptionSchema = z.any()

export type TooManyRequestsExceptionSchema = z.infer<typeof TooManyRequestsExceptionSchema>

export const ResourceLimitExceededExceptionSchema = z.any()

export type ResourceLimitExceededExceptionSchema = z.infer<
  typeof ResourceLimitExceededExceptionSchema
>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundExceptionSchema = z.infer<typeof ResourceNotFoundExceptionSchema>

export const DocumentClassifierArnSchema = z
  .string()
  .regex(
    /arn:aws(-[^:]+)?:comprehend:[a-zA-Z0-9-]*:[0-9]{12}:document-classifier\/[a-zA-Z0-9](-*[a-zA-Z0-9])*(\/version\/[a-zA-Z0-9](-*[a-zA-Z0-9])*)?/,
  )
  .max(256)

export type DocumentClassifierArnSchema = z.infer<typeof DocumentClassifierArnSchema>

export const CreateDocumentClassifierResponseSchema = z.object({
  DocumentClassifierArn: z
    .intersection(
      DocumentClassifierArnSchema,
      z
        .any()
        .meta({
          description: 'The Amazon Resource Name (ARN) that identifies the document classifier.',
        }),
    )
    .exactOptional(),
})

export type CreateDocumentClassifierResponseSchema = z.infer<
  typeof CreateDocumentClassifierResponseSchema
>

export const VersionNameSchema = z
  .string()
  .regex(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*$/)
  .max(63)

export type VersionNameSchema = z.infer<typeof VersionNameSchema>

export const IamRoleArnSchema = z
  .string()
  .regex(/arn:aws(-[^:]+)?:iam::[0-9]{12}:role\/.+/)
  .min(20)
  .max(2048)

export type IamRoleArnSchema = z.infer<typeof IamRoleArnSchema>

export const DocumentClassifierDataFormatSchema = z.enum(['COMPREHEND_CSV', 'AUGMENTED_MANIFEST'])

export type DocumentClassifierDataFormatSchema = z.infer<typeof DocumentClassifierDataFormatSchema>

export const SplitSchema = z.enum(['TRAIN', 'TEST'])

export type SplitSchema = z.infer<typeof SplitSchema>

export const AugmentedManifestsListItemSchema = z
  .object({
    S3Uri: z.intersection(
      S3UriSchema,
      z.any().meta({ description: 'The Amazon S3 location of the augmented manifest file.' }),
    ),
    Split: z
      .intersection(
        SplitSchema,
        z
          .any()
          .meta({
            description:
              "<p>The purpose of the data you've provided in the augmented manifest. You can either train or test this data. If you don't specify, the default is train.</p> <p>TRAIN - all of the documents in the manifest will be used for training. If no test documents are provided, Amazon Comprehend will automatically reserve a portion of the training documents for testing.</p> <p> TEST - all of the documents in the manifest will be used for testing.</p>",
          }),
      )
      .exactOptional(),
    AttributeNames: z.intersection(
      AttributeNamesListSchema,
      z
        .any()
        .meta({
          description:
            '<p>The JSON attribute that contains the annotations for your training documents. The number of attribute names that you specify depends on whether your augmented manifest file is the output of a single labeling job or a chained labeling job.</p> <p>If your file is the output of a single labeling job, specify the LabelAttributeName key that was used when the job was created in Ground Truth.</p> <p>If your file is the output of a chained labeling job, specify the LabelAttributeName key for one or more jobs in the chain. Each LabelAttributeName key provides the annotations from an individual job.</p>',
        }),
    ),
    AnnotationDataS3Uri: z
      .intersection(
        S3UriSchema,
        z
          .any()
          .meta({
            description:
              'The S3 prefix to the annotation files that are referred in the augmented manifest file.',
          }),
      )
      .exactOptional(),
    SourceDocumentsS3Uri: z
      .intersection(
        S3UriSchema,
        z
          .any()
          .meta({
            description:
              'The S3 prefix to the source files (PDFs) that are referred to in the augmented manifest file.',
          }),
      )
      .exactOptional(),
    DocumentType: z
      .intersection(
        AugmentedManifestsDocumentTypeFormatSchema,
        z
          .any()
          .meta({
            description:
              "<p>The type of augmented manifest. PlainTextDocument or SemiStructuredDocument. If you don't specify, the default is PlainTextDocument. </p> <ul> <li> <p> <code>PLAIN_TEXT_DOCUMENT</code> A document type that represents any unicode text that is encoded in UTF-8.</p> </li> <li> <p> <code>SEMI_STRUCTURED_DOCUMENT</code> A document type with positional and structural context, like a PDF. For training with Amazon Comprehend, only PDFs are supported. For inference, Amazon Comprehend support PDFs, DOCX and TXT.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An augmented manifest file that provides training data for your custom model. An augmented manifest file is a labeled dataset that is produced by Amazon SageMaker Ground Truth.',
  })

export type AugmentedManifestsListItemSchema = z.infer<typeof AugmentedManifestsListItemSchema>

export const DocumentClassifierAugmentedManifestsListSchema = z.array(
  AugmentedManifestsListItemSchema,
)

export type DocumentClassifierAugmentedManifestsListSchema = z.infer<
  typeof DocumentClassifierAugmentedManifestsListSchema
>

export const DocumentClassifierDocumentTypeFormatSchema = z.enum([
  'PLAIN_TEXT_DOCUMENT',
  'SEMI_STRUCTURED_DOCUMENT',
])

export type DocumentClassifierDocumentTypeFormatSchema = z.infer<
  typeof DocumentClassifierDocumentTypeFormatSchema
>

export const DocumentClassifierDocumentsSchema = z
  .object({
    S3Uri: z.intersection(
      S3UriSchema,
      z
        .any()
        .meta({
          description:
            'The S3 URI location of the training documents specified in the S3Uri CSV file.',
        }),
    ),
    TestS3Uri: z
      .intersection(
        S3UriSchema,
        z
          .any()
          .meta({
            description:
              'The S3 URI location of the test documents included in the TestS3Uri CSV file. This field is not required if you do not specify a test CSV file.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The location of the training documents. This parameter is required in a request to create a native classifier model.',
  })

export type DocumentClassifierDocumentsSchema = z.infer<typeof DocumentClassifierDocumentsSchema>

export const DocumentClassifierInputDataConfigSchema = z
  .object({
    DataFormat: z
      .intersection(
        DocumentClassifierDataFormatSchema,
        z
          .any()
          .meta({
            description:
              "<p>The format of your training data:</p> <ul> <li> <p> <code>COMPREHEND_CSV</code>: A two-column CSV file, where labels are provided in the first column, and documents are provided in the second. If you use this value, you must provide the <code>S3Uri</code> parameter in your request.</p> </li> <li> <p> <code>AUGMENTED_MANIFEST</code>: A labeled dataset that is produced by Amazon SageMaker Ground Truth. This file is in JSON lines format. Each line is a complete JSON object that contains a training document and its associated labels. </p> <p>If you use this value, you must provide the <code>AugmentedManifests</code> parameter in your request.</p> </li> </ul> <p>If you don't specify a value, Amazon Comprehend uses <code>COMPREHEND_CSV</code> as the default.</p>",
          }),
      )
      .exactOptional(),
    S3Uri: z
      .intersection(
        S3UriSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Amazon S3 URI for the input data. The S3 bucket must be in the same Region as the API endpoint that you are calling. The URI can point to a single input file or it can provide the prefix for a collection of input files.</p> <p>For example, if you use the URI <code>S3://bucketName/prefix</code>, if the prefix is a single file, Amazon Comprehend uses that file as input. If more than one file begins with the prefix, Amazon Comprehend uses all of them as input.</p> <p>This parameter is required if you set <code>DataFormat</code> to <code>COMPREHEND_CSV</code>.</p>',
          }),
      )
      .exactOptional(),
    TestS3Uri: z
      .intersection(
        S3UriSchema,
        z
          .any()
          .meta({
            description:
              'This specifies the Amazon S3 location where the test annotations for an entity recognizer are located. The URI must be in the same Amazon Web Services Region as the API endpoint that you are calling. ',
          }),
      )
      .exactOptional(),
    LabelDelimiter: z
      .intersection(
        LabelDelimiterSchema,
        z
          .any()
          .meta({
            description:
              "Indicates the delimiter used to separate each label for training a multi-label classifier. The default delimiter between labels is a pipe (|). You can use a different character as a delimiter (if it's an allowed character) by specifying it under Delimiter for labels. If the training documents use a delimiter other than the default or the delimiter you specify, the labels on that line will be combined to make a single unique label, such as LABELLABELLABEL.",
          }),
      )
      .exactOptional(),
    AugmentedManifests: z
      .intersection(
        DocumentClassifierAugmentedManifestsListSchema,
        z
          .any()
          .meta({
            description:
              '<p>A list of augmented manifest files that provide training data for your custom model. An augmented manifest file is a labeled dataset that is produced by Amazon SageMaker Ground Truth.</p> <p>This parameter is required if you set <code>DataFormat</code> to <code>AUGMENTED_MANIFEST</code>.</p>',
          }),
      )
      .exactOptional(),
    DocumentType: z
      .intersection(
        DocumentClassifierDocumentTypeFormatSchema,
        z
          .any()
          .meta({
            description:
              'The type of input documents for training the model. Provide plain-text documents to create a plain-text model, and provide semi-structured documents to create a native model.',
          }),
      )
      .exactOptional(),
    Documents: z
      .intersection(
        DocumentClassifierDocumentsSchema,
        z
          .any()
          .meta({
            description:
              'The S3 location of the training documents. This parameter is required in a request to create a native classifier model.',
          }),
      )
      .exactOptional(),
    DocumentReaderConfig: DocumentReaderConfigSchema.exactOptional(),
  })
  .meta({
    description:
      '<p>The input properties for training a document classifier. </p> <p>For more information on how the input file is formatted, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/prep-classifier-data.html">Preparing training data</a> in the Comprehend Developer Guide. </p>',
  })

export type DocumentClassifierInputDataConfigSchema = z.infer<
  typeof DocumentClassifierInputDataConfigSchema
>

export const KmsKeyIdSchema = z
  .string()
  .regex(/^\p{ASCII}+$/u)
  .max(2048)

export type KmsKeyIdSchema = z.infer<typeof KmsKeyIdSchema>

export const DocumentClassifierOutputDataConfigSchema = z
  .object({
    S3Uri: z
      .intersection(
        S3UriSchema,
        z
          .any()
          .meta({
            description:
              '<p>When you use the <code>OutputDataConfig</code> object while creating a custom classifier, you specify the Amazon S3 location where you want to write the confusion matrix and other output files. The URI must be in the same Region as the API endpoint that you are calling. The location is used as the prefix for the actual location of this output file.</p> <p>When the custom classifier job is finished, the service creates the output file in a directory specific to the job. The <code>S3Uri</code> field contains the location of the output file, called <code>output.tar.gz</code>. It is a compressed archive that contains the confusion matrix.</p>',
          }),
      )
      .exactOptional(),
    KmsKeyId: z
      .intersection(
        KmsKeyIdSchema,
        z
          .any()
          .meta({
            description:
              '<p>ID for the Amazon Web Services Key Management Service (KMS) key that Amazon Comprehend uses to encrypt the output results from an analysis job. The KmsKeyId can be one of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>KMS Key Alias: <code>"alias/ExampleAlias"</code> </p> </li> <li> <p>ARN of a KMS Key Alias: <code>"arn:aws:kms:us-west-2:111122223333:alias/ExampleAlias"</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    FlywheelStatsS3Prefix: z
      .intersection(
        S3UriSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon S3 prefix for the data lake location of the flywheel statistics.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provide the location for output data from a custom classifier job. This field is mandatory if you are training a native classifier model.',
  })

export type DocumentClassifierOutputDataConfigSchema = z.infer<
  typeof DocumentClassifierOutputDataConfigSchema
>

export const SecurityGroupIdSchema = z
  .string()
  .regex(/[-0-9a-zA-Z]+/)
  .min(1)
  .max(32)

export type SecurityGroupIdSchema = z.infer<typeof SecurityGroupIdSchema>

export const SecurityGroupIdsSchema = z.array(SecurityGroupIdSchema).min(1).max(5)

export type SecurityGroupIdsSchema = z.infer<typeof SecurityGroupIdsSchema>

export const SubnetIdSchema = z
  .string()
  .regex(/[-0-9a-zA-Z]+/)
  .min(1)
  .max(32)

export type SubnetIdSchema = z.infer<typeof SubnetIdSchema>

export const SubnetsSchema = z.array(SubnetIdSchema).min(1).max(16)

export type SubnetsSchema = z.infer<typeof SubnetsSchema>

export const VpcConfigSchema = z
  .object({
    SecurityGroupIds: z.intersection(
      SecurityGroupIdsSchema,
      z
        .any()
        .meta({
          description:
            'The ID number for a security group on an instance of your private VPC. Security groups on your VPC function serve as a virtual firewall to control inbound and outbound traffic and provides security for the resources that you’ll be accessing on the VPC. This ID number is preceded by "sg-", for instance: "sg-03b388029b0a285ea". For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/VPC_SecurityGroups.html">Security Groups for your VPC</a>. ',
        }),
    ),
    Subnets: z.intersection(
      SubnetsSchema,
      z
        .any()
        .meta({
          description:
            'The ID for each subnet being used in your private VPC. This subnet is a subset of the a range of IPv4 addresses used by the VPC and is specific to a given availability zone in the VPC’s Region. This ID number is preceded by "subnet-", for instance: "subnet-04ccf456919e69055". For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Subnets.html">VPCs and Subnets</a>. ',
        }),
    ),
  })
  .meta({
    description:
      ' Configuration parameters for an optional private Virtual Private Cloud (VPC) containing the resources you are using for the job. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html">Amazon VPC</a>. ',
  })

export type VpcConfigSchema = z.infer<typeof VpcConfigSchema>

export const DocumentClassifierModeSchema = z.enum(['MULTI_CLASS', 'MULTI_LABEL'])

export type DocumentClassifierModeSchema = z.infer<typeof DocumentClassifierModeSchema>

export const PolicySchema = z
  .string()
  .regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/)
  .min(1)
  .max(20000)

export type PolicySchema = z.infer<typeof PolicySchema>

export const CreateDocumentClassifierRequestSchema = z.object({
  DocumentClassifierName: z.intersection(
    ComprehendArnNameSchema,
    z.any().meta({ description: 'The name of the document classifier.' }),
  ),
  VersionName: z
    .intersection(
      VersionNameSchema,
      z
        .any()
        .meta({
          description:
            'The version name given to the newly created classifier. Version names can have a maximum of 256 characters. Alphanumeric characters, hyphens (-) and underscores (_) are allowed. The version name must be unique among all models with the same classifier name in the Amazon Web Services account/Amazon Web Services Region.',
        }),
    )
    .exactOptional(),
  DataAccessRoleArn: z.intersection(
    IamRoleArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend read access to your input data.',
      }),
  ),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            'Tags to associate with the document classifier. A tag is a key-value pair that adds as a metadata to a resource used by Amazon Comprehend. For example, a tag with "Sales" as the key might be added to a resource to indicate its use by the sales department. ',
        }),
    )
    .exactOptional(),
  InputDataConfig: z.intersection(
    DocumentClassifierInputDataConfigSchema,
    z
      .any()
      .meta({ description: 'Specifies the format and location of the input data for the job.' }),
  ),
  OutputDataConfig: z
    .intersection(
      DocumentClassifierOutputDataConfigSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the location for the output files from a custom classifier job. This parameter is required for a request that creates a native classifier model.',
        }),
    )
    .exactOptional(),
  ClientRequestToken: z
    .intersection(
      ClientRequestTokenStringSchema,
      z
        .any()
        .meta({
          description:
            "A unique identifier for the request. If you don't set the client request token, Amazon Comprehend generates one.",
        }),
    )
    .exactOptional(),
  LanguageCode: z.intersection(
    LanguageCodeSchema,
    z
      .any()
      .meta({
        description:
          'The language of the input documents. You can specify any of the languages supported by Amazon Comprehend. All documents must be in the same language.',
      }),
  ),
  VolumeKmsKeyId: z
    .intersection(
      KmsKeyIdSchema,
      z
        .any()
        .meta({
          description:
            '<p>ID for the Amazon Web Services Key Management Service (KMS) key that Amazon Comprehend uses to encrypt data on the storage volume attached to the ML compute instance(s) that process the analysis job. The VolumeKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
        }),
    )
    .exactOptional(),
  VpcConfig: z
    .intersection(
      VpcConfigSchema,
      z
        .any()
        .meta({
          description:
            'Configuration parameters for an optional private Virtual Private Cloud (VPC) containing the resources you are using for your custom classifier. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html">Amazon VPC</a>. ',
        }),
    )
    .exactOptional(),
  Mode: z
    .intersection(
      DocumentClassifierModeSchema,
      z
        .any()
        .meta({
          description:
            'Indicates the mode in which the classifier will be trained. The classifier can be trained in multi-class mode, which identifies one and only one class for each document, or multi-label mode, which identifies one or more labels for each document. In multi-label mode, multiple labels for an individual document are separated by a delimiter. The default delimiter between labels is a pipe (|).',
        }),
    )
    .exactOptional(),
  ModelKmsKeyId: z
    .intersection(
      KmsKeyIdSchema,
      z
        .any()
        .meta({
          description:
            '<p>ID for the KMS key that Amazon Comprehend uses to encrypt trained custom models. The ModelKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
        }),
    )
    .exactOptional(),
  ModelPolicy: z
    .intersection(
      PolicySchema,
      z
        .any()
        .meta({
          description:
            '<p>The resource-based policy to attach to your custom document classifier model. You can use this policy to allow another Amazon Web Services account to import your custom model.</p> <p>Provide your policy as a JSON body that you enter as a UTF-8 encoded string without line breaks. To provide valid JSON, enclose the attribute names and values in double quotes. If the JSON body is also enclosed in double quotes, then you must escape the double quotes that are inside the policy:</p> <p> <code>"{\\"attribute\\": \\"value\\", \\"attribute\\": [\\"value\\"]}"</code> </p> <p>To avoid escaping quotes, you can use single quotes to enclose the policy and double quotes to enclose the JSON names and values:</p> <p> <code>\'{"attribute": "value", "attribute": ["value"]}\'</code> </p>',
        }),
    )
    .exactOptional(),
})

export type CreateDocumentClassifierRequestSchema = z.infer<
  typeof CreateDocumentClassifierRequestSchema
>

export const KmsKeyValidationExceptionSchema = z.any()

export type KmsKeyValidationExceptionSchema = z.infer<typeof KmsKeyValidationExceptionSchema>

export const ComprehendEndpointArnSchema = z
  .string()
  .regex(
    /arn:aws(-[^:]+)?:comprehend:[a-zA-Z0-9-]*:[0-9]{12}:(document-classifier-endpoint|entity-recognizer-endpoint)\/[a-zA-Z0-9](-*[a-zA-Z0-9])*/,
  )
  .max(256)

export type ComprehendEndpointArnSchema = z.infer<typeof ComprehendEndpointArnSchema>

export const ComprehendModelArnSchema = z
  .string()
  .regex(
    /arn:aws(-[^:]+)?:comprehend:[a-zA-Z0-9-]*:[0-9]{12}:(document-classifier|entity-recognizer)\/[a-zA-Z0-9](-*[a-zA-Z0-9])*(\/version\/[a-zA-Z0-9](-*[a-zA-Z0-9])*)?/,
  )
  .max(256)

export type ComprehendModelArnSchema = z.infer<typeof ComprehendModelArnSchema>

export const CreateEndpointResponseSchema = z.object({
  EndpointArn: z
    .intersection(
      ComprehendEndpointArnSchema,
      z
        .any()
        .meta({ description: 'The Amazon Resource Number (ARN) of the endpoint being created.' }),
    )
    .exactOptional(),
  ModelArn: z
    .intersection(
      ComprehendModelArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Number (ARN) of the model to which the endpoint is attached.',
        }),
    )
    .exactOptional(),
})

export type CreateEndpointResponseSchema = z.infer<typeof CreateEndpointResponseSchema>

export const ComprehendEndpointNameSchema = z
  .string()
  .regex(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*$/)
  .max(40)

export type ComprehendEndpointNameSchema = z.infer<typeof ComprehendEndpointNameSchema>

export const InferenceUnitsIntegerSchema = z.int().min(1)

export type InferenceUnitsIntegerSchema = z.infer<typeof InferenceUnitsIntegerSchema>

export const CreateEndpointRequestSchema = z.object({
  EndpointName: z.intersection(
    ComprehendEndpointNameSchema,
    z
      .any()
      .meta({
        description:
          'This is the descriptive suffix that becomes part of the <code>EndpointArn</code> used for all subsequent requests to this resource. ',
      }),
  ),
  ModelArn: z
    .intersection(
      ComprehendModelArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Number (ARN) of the model to which the endpoint will be attached.',
        }),
    )
    .exactOptional(),
  DesiredInferenceUnits: z.intersection(
    InferenceUnitsIntegerSchema,
    z
      .any()
      .meta({
        description:
          ' The desired number of inference units to be used by the model using this endpoint. Each inference unit represents of a throughput of 100 characters per second.',
      }),
  ),
  ClientRequestToken: z
    .intersection(
      ClientRequestTokenStringSchema,
      z
        .any()
        .meta({
          description:
            'An idempotency token provided by the customer. If this token matches a previous endpoint creation request, Amazon Comprehend will not return a <code>ResourceInUseException</code>. ',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            'Tags to associate with the endpoint. A tag is a key-value pair that adds metadata to the endpoint. For example, a tag with "Sales" as the key might be added to an endpoint to indicate its use by the sales department. ',
        }),
    )
    .exactOptional(),
  DataAccessRoleArn: z
    .intersection(
      IamRoleArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend read access to trained custom models encrypted with a customer managed key (ModelKmsKeyId).',
        }),
    )
    .exactOptional(),
  FlywheelArn: z
    .intersection(
      ComprehendFlywheelArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Number (ARN) of the flywheel to which the endpoint will be attached.',
        }),
    )
    .exactOptional(),
})

export type CreateEndpointRequestSchema = z.infer<typeof CreateEndpointRequestSchema>

export const EntityRecognizerArnSchema = z
  .string()
  .regex(
    /arn:aws(-[^:]+)?:comprehend:[a-zA-Z0-9-]*:[0-9]{12}:entity-recognizer\/[a-zA-Z0-9](-*[a-zA-Z0-9])*(\/version\/[a-zA-Z0-9](-*[a-zA-Z0-9])*)?/,
  )
  .max(256)

export type EntityRecognizerArnSchema = z.infer<typeof EntityRecognizerArnSchema>

export const CreateEntityRecognizerResponseSchema = z.object({
  EntityRecognizerArn: z
    .intersection(
      EntityRecognizerArnSchema,
      z
        .any()
        .meta({
          description: 'The Amazon Resource Name (ARN) that identifies the entity recognizer.',
        }),
    )
    .exactOptional(),
})

export type CreateEntityRecognizerResponseSchema = z.infer<
  typeof CreateEntityRecognizerResponseSchema
>

export const EntityRecognizerDataFormatSchema = z.enum(['COMPREHEND_CSV', 'AUGMENTED_MANIFEST'])

export type EntityRecognizerDataFormatSchema = z.infer<typeof EntityRecognizerDataFormatSchema>

export const EntityTypeNameSchema = z
  .string()
  .regex(/^(?![^\n\r\t,]*\\n|\\r|\\t)[^\n\r\t,]+$/)
  .max(64)

export type EntityTypeNameSchema = z.infer<typeof EntityTypeNameSchema>

export const EntityTypesListItemSchema = z
  .object({
    Type: z.intersection(
      EntityTypeNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>An entity type within a labeled training dataset that Amazon Comprehend uses to train a custom entity recognizer.</p> <p>Entity types must not contain the following invalid characters: \\n (line break), \\\\n (escaped line break, \\r (carriage return), \\\\r (escaped carriage return), \\t (tab), \\\\t (escaped tab), space, and , (comma).</p>',
        }),
    ),
  })
  .meta({
    description:
      'An entity type within a labeled training dataset that Amazon Comprehend uses to train a custom entity recognizer.',
  })

export type EntityTypesListItemSchema = z.infer<typeof EntityTypesListItemSchema>

export const EntityTypesListSchema = z.array(EntityTypesListItemSchema)

export type EntityTypesListSchema = z.infer<typeof EntityTypesListSchema>

export const EntityRecognizerDocumentsSchema = z
  .object({
    S3Uri: z.intersection(
      S3UriSchema,
      z
        .any()
        .meta({
          description:
            ' Specifies the Amazon S3 location where the training documents for an entity recognizer are located. The URI must be in the same Region as the API endpoint that you are calling.',
        }),
    ),
    TestS3Uri: z
      .intersection(
        S3UriSchema,
        z
          .any()
          .meta({
            description:
              ' Specifies the Amazon S3 location where the test documents for an entity recognizer are located. The URI must be in the same Amazon Web Services Region as the API endpoint that you are calling.',
          }),
      )
      .exactOptional(),
    InputFormat: z
      .intersection(
        InputFormatSchema,
        z
          .any()
          .meta({
            description:
              ' Specifies how the text in an input file should be processed. This is optional, and the default is ONE_DOC_PER_LINE. ONE_DOC_PER_FILE - Each file is considered a separate document. Use this option when you are processing large documents, such as newspaper articles or scientific papers. ONE_DOC_PER_LINE - Each line in a file is considered a separate document. Use this option when you are processing many short documents, such as text messages.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the training documents submitted with an entity recognizer.' })

export type EntityRecognizerDocumentsSchema = z.infer<typeof EntityRecognizerDocumentsSchema>

export const EntityRecognizerAnnotationsSchema = z
  .object({
    S3Uri: z.intersection(
      S3UriSchema,
      z
        .any()
        .meta({
          description:
            ' Specifies the Amazon S3 location where the annotations for an entity recognizer are located. The URI must be in the same Region as the API endpoint that you are calling.',
        }),
    ),
    TestS3Uri: z
      .intersection(
        S3UriSchema,
        z
          .any()
          .meta({
            description:
              ' Specifies the Amazon S3 location where the test annotations for an entity recognizer are located. The URI must be in the same Region as the API endpoint that you are calling.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the annotations associated with a entity recognizer.' })

export type EntityRecognizerAnnotationsSchema = z.infer<typeof EntityRecognizerAnnotationsSchema>

export const EntityRecognizerEntityListSchema = z
  .object({
    S3Uri: z.intersection(
      S3UriSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the Amazon S3 location where the entity list is located. The URI must be in the same Region as the API endpoint that you are calling.',
        }),
    ),
  })
  .meta({ description: 'Describes the entity list submitted with an entity recognizer.' })

export type EntityRecognizerEntityListSchema = z.infer<typeof EntityRecognizerEntityListSchema>

export const EntityRecognizerAugmentedManifestsListSchema = z.array(
  AugmentedManifestsListItemSchema,
)

export type EntityRecognizerAugmentedManifestsListSchema = z.infer<
  typeof EntityRecognizerAugmentedManifestsListSchema
>

export const EntityRecognizerInputDataConfigSchema = z
  .object({
    DataFormat: z
      .intersection(
        EntityRecognizerDataFormatSchema,
        z
          .any()
          .meta({
            description:
              "<p>The format of your training data:</p> <ul> <li> <p> <code>COMPREHEND_CSV</code>: A CSV file that supplements your training documents. The CSV file contains information about the custom entities that your trained model will detect. The required format of the file depends on whether you are providing annotations or an entity list.</p> <p>If you use this value, you must provide your CSV file by using either the <code>Annotations</code> or <code>EntityList</code> parameters. You must provide your training documents by using the <code>Documents</code> parameter.</p> </li> <li> <p> <code>AUGMENTED_MANIFEST</code>: A labeled dataset that is produced by Amazon SageMaker Ground Truth. This file is in JSON lines format. Each line is a complete JSON object that contains a training document and its labels. Each label annotates a named entity in the training document. </p> <p>If you use this value, you must provide the <code>AugmentedManifests</code> parameter in your request.</p> </li> </ul> <p>If you don't specify a value, Amazon Comprehend uses <code>COMPREHEND_CSV</code> as the default.</p>",
          }),
      )
      .exactOptional(),
    EntityTypes: z.intersection(
      EntityTypesListSchema,
      z
        .any()
        .meta({
          description:
            "<p>The entity types in the labeled training data that Amazon Comprehend uses to train the custom entity recognizer. Any entity types that you don't specify are ignored.</p> <p>A maximum of 25 entity types can be used at one time to train an entity recognizer. Entity types must not contain the following invalid characters: \\n (line break), \\\\n (escaped line break), \\r (carriage return), \\\\r (escaped carriage return), \\t (tab), \\\\t (escaped tab), space, and , (comma). </p>",
        }),
    ),
    Documents: z
      .intersection(
        EntityRecognizerDocumentsSchema,
        z
          .any()
          .meta({
            description:
              '<p>The S3 location of the folder that contains the training documents for your custom entity recognizer.</p> <p>This parameter is required if you set <code>DataFormat</code> to <code>COMPREHEND_CSV</code>.</p>',
          }),
      )
      .exactOptional(),
    Annotations: z
      .intersection(
        EntityRecognizerAnnotationsSchema,
        z
          .any()
          .meta({
            description: 'The S3 location of the CSV file that annotates your training documents.',
          }),
      )
      .exactOptional(),
    EntityList: z
      .intersection(
        EntityRecognizerEntityListSchema,
        z
          .any()
          .meta({
            description:
              'The S3 location of the CSV file that has the entity list for your custom entity recognizer.',
          }),
      )
      .exactOptional(),
    AugmentedManifests: z
      .intersection(
        EntityRecognizerAugmentedManifestsListSchema,
        z
          .any()
          .meta({
            description:
              '<p>A list of augmented manifest files that provide training data for your custom model. An augmented manifest file is a labeled dataset that is produced by Amazon SageMaker Ground Truth.</p> <p>This parameter is required if you set <code>DataFormat</code> to <code>AUGMENTED_MANIFEST</code>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies the format and location of the input data.' })

export type EntityRecognizerInputDataConfigSchema = z.infer<
  typeof EntityRecognizerInputDataConfigSchema
>

export const CreateEntityRecognizerRequestSchema = z.object({
  RecognizerName: z.intersection(
    ComprehendArnNameSchema,
    z
      .any()
      .meta({
        description:
          'The name given to the newly created recognizer. Recognizer names can be a maximum of 256 characters. Alphanumeric characters, hyphens (-) and underscores (_) are allowed. The name must be unique in the account/Region.',
      }),
  ),
  VersionName: z
    .intersection(
      VersionNameSchema,
      z
        .any()
        .meta({
          description:
            'The version name given to the newly created recognizer. Version names can be a maximum of 256 characters. Alphanumeric characters, hyphens (-) and underscores (_) are allowed. The version name must be unique among all models with the same recognizer name in the account/Region.',
        }),
    )
    .exactOptional(),
  DataAccessRoleArn: z.intersection(
    IamRoleArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend read access to your input data.',
      }),
  ),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            'Tags to associate with the entity recognizer. A tag is a key-value pair that adds as a metadata to a resource used by Amazon Comprehend. For example, a tag with "Sales" as the key might be added to a resource to indicate its use by the sales department. ',
        }),
    )
    .exactOptional(),
  InputDataConfig: z.intersection(
    EntityRecognizerInputDataConfigSchema,
    z
      .any()
      .meta({
        description:
          'Specifies the format and location of the input data. The S3 bucket containing the input data must be located in the same Region as the entity recognizer being created. ',
      }),
  ),
  ClientRequestToken: z
    .intersection(
      ClientRequestTokenStringSchema,
      z
        .any()
        .meta({
          description:
            " A unique identifier for the request. If you don't set the client request token, Amazon Comprehend generates one.",
        }),
    )
    .exactOptional(),
  LanguageCode: z.intersection(
    LanguageCodeSchema,
    z
      .any()
      .meta({
        description:
          ' You can specify any of the following languages: English ("en"), Spanish ("es"), French ("fr"), Italian ("it"), German ("de"), or Portuguese ("pt"). If you plan to use this entity recognizer with PDF, Word, or image input files, you must specify English as the language. All training documents must be in the same language.',
      }),
  ),
  VolumeKmsKeyId: z
    .intersection(
      KmsKeyIdSchema,
      z
        .any()
        .meta({
          description:
            '<p>ID for the Amazon Web Services Key Management Service (KMS) key that Amazon Comprehend uses to encrypt data on the storage volume attached to the ML compute instance(s) that process the analysis job. The VolumeKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
        }),
    )
    .exactOptional(),
  VpcConfig: z
    .intersection(
      VpcConfigSchema,
      z
        .any()
        .meta({
          description:
            'Configuration parameters for an optional private Virtual Private Cloud (VPC) containing the resources you are using for your custom entity recognizer. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html">Amazon VPC</a>. ',
        }),
    )
    .exactOptional(),
  ModelKmsKeyId: z
    .intersection(
      KmsKeyIdSchema,
      z
        .any()
        .meta({
          description:
            '<p>ID for the KMS key that Amazon Comprehend uses to encrypt trained custom models. The ModelKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
        }),
    )
    .exactOptional(),
  ModelPolicy: z
    .intersection(
      PolicySchema,
      z
        .any()
        .meta({
          description:
            '<p>The JSON resource-based policy to attach to your custom entity recognizer model. You can use this policy to allow another Amazon Web Services account to import your custom model.</p> <p>Provide your JSON as a UTF-8 encoded string without line breaks. To provide valid JSON for your policy, enclose the attribute names and values in double quotes. If the JSON body is also enclosed in double quotes, then you must escape the double quotes that are inside the policy:</p> <p> <code>"{\\"attribute\\": \\"value\\", \\"attribute\\": [\\"value\\"]}"</code> </p> <p>To avoid escaping quotes, you can use single quotes to enclose the policy and double quotes to enclose the JSON names and values:</p> <p> <code>\'{"attribute": "value", "attribute": ["value"]}\'</code> </p>',
        }),
    )
    .exactOptional(),
})

export type CreateEntityRecognizerRequestSchema = z.infer<
  typeof CreateEntityRecognizerRequestSchema
>

export const CreateFlywheelResponseSchema = z.object({
  FlywheelArn: z
    .intersection(
      ComprehendFlywheelArnSchema,
      z.any().meta({ description: 'The Amazon Resource Number (ARN) of the flywheel.' }),
    )
    .exactOptional(),
  ActiveModelArn: z
    .intersection(
      ComprehendModelArnSchema,
      z
        .any()
        .meta({ description: 'The Amazon Resource Number (ARN) of the active model version.' }),
    )
    .exactOptional(),
})

export type CreateFlywheelResponseSchema = z.infer<typeof CreateFlywheelResponseSchema>

export const LabelListItemSchema = z
  .string()
  .regex(/^\P{C}*$/u)
  .max(5000)

export type LabelListItemSchema = z.infer<typeof LabelListItemSchema>

export const LabelsListSchema = z.array(LabelListItemSchema).max(1000)

export type LabelsListSchema = z.infer<typeof LabelsListSchema>

export const DocumentClassificationConfigSchema = z
  .object({
    Mode: z.intersection(
      DocumentClassifierModeSchema,
      z
        .any()
        .meta({
          description:
            'Classification mode indicates whether the documents are <code>MULTI_CLASS</code> or <code>MULTI_LABEL</code>.',
        }),
    ),
    Labels: z
      .intersection(
        LabelsListSchema,
        z
          .any()
          .meta({ description: 'One or more labels to associate with the custom classifier.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Configuration required for a custom classification model.' })

export type DocumentClassificationConfigSchema = z.infer<typeof DocumentClassificationConfigSchema>

export const EntityRecognitionConfigSchema = z
  .object({
    EntityTypes: z.intersection(
      EntityTypesListSchema,
      z
        .any()
        .meta({ description: 'Up to 25 entity types that the model is trained to recognize.' }),
    ),
  })
  .meta({ description: 'Configuration required for an entity recognition model.' })

export type EntityRecognitionConfigSchema = z.infer<typeof EntityRecognitionConfigSchema>

export const TaskConfigSchema = z
  .object({
    LanguageCode: z.intersection(
      LanguageCodeSchema,
      z.any().meta({ description: 'Language code for the language that the model supports.' }),
    ),
    DocumentClassificationConfig: z
      .intersection(
        DocumentClassificationConfigSchema,
        z.any().meta({ description: 'Configuration required for a classification model.' }),
      )
      .exactOptional(),
    EntityRecognitionConfig: z
      .intersection(
        EntityRecognitionConfigSchema,
        z.any().meta({ description: 'Configuration required for an entity recognition model.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Configuration about the custom classifier associated with the flywheel.' })

export type TaskConfigSchema = z.infer<typeof TaskConfigSchema>

export const ModelTypeSchema = z.enum(['DOCUMENT_CLASSIFIER', 'ENTITY_RECOGNIZER'])

export type ModelTypeSchema = z.infer<typeof ModelTypeSchema>

export const FlywheelS3UriSchema = z
  .string()
  .regex(/s3:\/\/[a-z0-9][\.\-a-z0-9]{1,61}[a-z0-9](\/.*)?/)
  .max(512)

export type FlywheelS3UriSchema = z.infer<typeof FlywheelS3UriSchema>

export const DataSecurityConfigSchema = z
  .object({
    ModelKmsKeyId: z
      .intersection(
        KmsKeyIdSchema,
        z
          .any()
          .meta({
            description:
              '<p>ID for the KMS key that Amazon Comprehend uses to encrypt trained custom models. The ModelKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    VolumeKmsKeyId: z
      .intersection(
        KmsKeyIdSchema,
        z
          .any()
          .meta({
            description: 'ID for the KMS key that Amazon Comprehend uses to encrypt the volume.',
          }),
      )
      .exactOptional(),
    DataLakeKmsKeyId: z
      .intersection(
        KmsKeyIdSchema,
        z
          .any()
          .meta({
            description:
              'ID for the KMS key that Amazon Comprehend uses to encrypt the data in the data lake.',
          }),
      )
      .exactOptional(),
    VpcConfig: VpcConfigSchema.exactOptional(),
  })
  .meta({ description: 'Data security configuration.' })

export type DataSecurityConfigSchema = z.infer<typeof DataSecurityConfigSchema>

export const CreateFlywheelRequestSchema = z.object({
  FlywheelName: z.intersection(
    ComprehendArnNameSchema,
    z.any().meta({ description: 'Name for the flywheel.' }),
  ),
  ActiveModelArn: z
    .intersection(
      ComprehendModelArnSchema,
      z
        .any()
        .meta({
          description:
            'To associate an existing model with the flywheel, specify the Amazon Resource Number (ARN) of the model version.',
        }),
    )
    .exactOptional(),
  DataAccessRoleArn: z.intersection(
    IamRoleArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend the permissions required to access the flywheel data in the data lake.',
      }),
  ),
  TaskConfig: z
    .intersection(
      TaskConfigSchema,
      z
        .any()
        .meta({
          description: 'Configuration about the custom classifier associated with the flywheel.',
        }),
    )
    .exactOptional(),
  ModelType: z
    .intersection(ModelTypeSchema, z.any().meta({ description: 'The model type.' }))
    .exactOptional(),
  DataLakeS3Uri: z.intersection(
    FlywheelS3UriSchema,
    z
      .any()
      .meta({
        description:
          'Enter the S3 location for the data lake. You can specify a new S3 bucket or a new folder of an existing S3 bucket. The flywheel creates the data lake at this location.',
      }),
  ),
  DataSecurityConfig: z
    .intersection(
      DataSecurityConfigSchema,
      z.any().meta({ description: 'Data security configurations.' }),
    )
    .exactOptional(),
  ClientRequestToken: z
    .intersection(
      ClientRequestTokenStringSchema,
      z
        .any()
        .meta({
          description:
            "A unique identifier for the request. If you don't set the client request token, Amazon Comprehend generates one.",
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'The tags to associate with this flywheel.' }),
    )
    .exactOptional(),
})

export type CreateFlywheelRequestSchema = z.infer<typeof CreateFlywheelRequestSchema>

export const DeleteDocumentClassifierResponseSchema = z.object({})

export type DeleteDocumentClassifierResponseSchema = z.infer<
  typeof DeleteDocumentClassifierResponseSchema
>

export const DeleteDocumentClassifierRequestSchema = z.object({
  DocumentClassifierArn: z.intersection(
    DocumentClassifierArnSchema,
    z
      .any()
      .meta({
        description: 'The Amazon Resource Name (ARN) that identifies the document classifier. ',
      }),
  ),
})

export type DeleteDocumentClassifierRequestSchema = z.infer<
  typeof DeleteDocumentClassifierRequestSchema
>

export const DeleteEndpointResponseSchema = z.object({})

export type DeleteEndpointResponseSchema = z.infer<typeof DeleteEndpointResponseSchema>

export const DeleteEndpointRequestSchema = z.object({
  EndpointArn: z.intersection(
    ComprehendEndpointArnSchema,
    z
      .any()
      .meta({ description: 'The Amazon Resource Number (ARN) of the endpoint being deleted.' }),
  ),
})

export type DeleteEndpointRequestSchema = z.infer<typeof DeleteEndpointRequestSchema>

export const DeleteEntityRecognizerResponseSchema = z.object({})

export type DeleteEntityRecognizerResponseSchema = z.infer<
  typeof DeleteEntityRecognizerResponseSchema
>

export const DeleteEntityRecognizerRequestSchema = z.object({
  EntityRecognizerArn: z.intersection(
    EntityRecognizerArnSchema,
    z
      .any()
      .meta({
        description: 'The Amazon Resource Name (ARN) that identifies the entity recognizer.',
      }),
  ),
})

export type DeleteEntityRecognizerRequestSchema = z.infer<
  typeof DeleteEntityRecognizerRequestSchema
>

export const DeleteFlywheelResponseSchema = z.object({})

export type DeleteFlywheelResponseSchema = z.infer<typeof DeleteFlywheelResponseSchema>

export const DeleteFlywheelRequestSchema = z.object({
  FlywheelArn: z.intersection(
    ComprehendFlywheelArnSchema,
    z.any().meta({ description: 'The Amazon Resource Number (ARN) of the flywheel to delete.' }),
  ),
})

export type DeleteFlywheelRequestSchema = z.infer<typeof DeleteFlywheelRequestSchema>

export const DeleteResourcePolicyResponseSchema = z.object({})

export type DeleteResourcePolicyResponseSchema = z.infer<typeof DeleteResourcePolicyResponseSchema>

export const PolicyRevisionIdSchema = z
  .string()
  .regex(/[0-9A-Fa-f]+/)
  .max(64)

export type PolicyRevisionIdSchema = z.infer<typeof PolicyRevisionIdSchema>

export const DeleteResourcePolicyRequestSchema = z.object({
  ResourceArn: z.intersection(
    ComprehendModelArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the custom model version that has the policy to delete.',
      }),
  ),
  PolicyRevisionId: z
    .intersection(
      PolicyRevisionIdSchema,
      z.any().meta({ description: 'The revision ID of the policy to delete.' }),
    )
    .exactOptional(),
})

export type DeleteResourcePolicyRequestSchema = z.infer<typeof DeleteResourcePolicyRequestSchema>

export const DatasetStatusSchema = z.enum(['CREATING', 'COMPLETED', 'FAILED'])

export type DatasetStatusSchema = z.infer<typeof DatasetStatusSchema>

export const AnyLengthStringSchema = z.string()

export type AnyLengthStringSchema = z.infer<typeof AnyLengthStringSchema>

export const NumberOfDocumentsSchema = z.int()

export type NumberOfDocumentsSchema = z.infer<typeof NumberOfDocumentsSchema>

export const TimestampSchema = z.iso.datetime({ offset: true })

export type TimestampSchema = z.infer<typeof TimestampSchema>

export const DatasetPropertiesSchema = z
  .object({
    DatasetArn: z
      .intersection(
        ComprehendDatasetArnSchema,
        z.any().meta({ description: 'The ARN of the dataset.' }),
      )
      .exactOptional(),
    DatasetName: z
      .intersection(
        ComprehendArnNameSchema,
        z.any().meta({ description: 'The name of the dataset.' }),
      )
      .exactOptional(),
    DatasetType: z
      .intersection(
        DatasetTypeSchema,
        z.any().meta({ description: 'The dataset type (training data or test data).' }),
      )
      .exactOptional(),
    DatasetS3Uri: z
      .intersection(
        S3UriSchema,
        z.any().meta({ description: 'The S3 URI where the dataset is stored.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(DescriptionSchema, z.any().meta({ description: 'Description of the dataset.' }))
      .exactOptional(),
    Status: z
      .intersection(
        DatasetStatusSchema,
        z
          .any()
          .meta({
            description:
              'The dataset status. While the system creates the dataset, the status is <code>CREATING</code>. When the dataset is ready to use, the status changes to <code>COMPLETED</code>. ',
          }),
      )
      .exactOptional(),
    Message: z
      .intersection(
        AnyLengthStringSchema,
        z.any().meta({ description: 'A description of the status of the dataset.' }),
      )
      .exactOptional(),
    NumberOfDocuments: z
      .intersection(
        NumberOfDocumentsSchema,
        z.any().meta({ description: 'The number of documents in the dataset.' }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(TimestampSchema, z.any().meta({ description: 'Creation time of the dataset.' }))
      .exactOptional(),
    EndTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'Time when the data from the dataset becomes available in the data lake.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Properties associated with the dataset.' })

export type DatasetPropertiesSchema = z.infer<typeof DatasetPropertiesSchema>

export const DescribeDatasetResponseSchema = z.object({
  DatasetProperties: z
    .intersection(DatasetPropertiesSchema, z.any().meta({ description: 'The dataset properties.' }))
    .exactOptional(),
})

export type DescribeDatasetResponseSchema = z.infer<typeof DescribeDatasetResponseSchema>

export const DescribeDatasetRequestSchema = z.object({
  DatasetArn: z.intersection(
    ComprehendDatasetArnSchema,
    z.any().meta({ description: 'The ARN of the dataset.' }),
  ),
})

export type DescribeDatasetRequestSchema = z.infer<typeof DescribeDatasetRequestSchema>

export const JobIdSchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-%@]*)$/u)
  .min(1)
  .max(32)

export type JobIdSchema = z.infer<typeof JobIdSchema>

export const ComprehendArnSchema = z
  .string()
  .regex(
    /arn:aws(-[^:]+)?:comprehend:[a-zA-Z0-9-]*:[0-9]{12}:[a-zA-Z0-9-]{1,64}\/[a-zA-Z0-9](-*[a-zA-Z0-9])*((\/dataset\/[a-zA-Z0-9](-*[a-zA-Z0-9])*)|(\/version\/[a-zA-Z0-9](-*[a-zA-Z0-9])*))?/,
  )
  .max(256)

export type ComprehendArnSchema = z.infer<typeof ComprehendArnSchema>

export const JobNameSchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-%@]*)$/u)
  .min(1)
  .max(256)

export type JobNameSchema = z.infer<typeof JobNameSchema>

export const JobStatusSchema = z.enum([
  'SUBMITTED',
  'IN_PROGRESS',
  'COMPLETED',
  'FAILED',
  'STOP_REQUESTED',
  'STOPPED',
])

export type JobStatusSchema = z.infer<typeof JobStatusSchema>

export const InputDataConfigSchema = z
  .object({
    S3Uri: z.intersection(
      S3UriSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon S3 URI for the input data. The URI must be in same Region as the API endpoint that you are calling. The URI can point to a single input file or it can provide the prefix for a collection of data files. </p> <p>For example, if you use the URI <code>S3://bucketName/prefix</code>, if the prefix is a single file, Amazon Comprehend uses that file as input. If more than one file begins with the prefix, Amazon Comprehend uses all of them as input.</p>',
        }),
    ),
    InputFormat: z
      .intersection(
        InputFormatSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies how the text in an input file should be processed:</p> <ul> <li> <p> <code>ONE_DOC_PER_FILE</code> - Each file is considered a separate document. Use this option when you are processing large documents, such as newspaper articles or scientific papers.</p> </li> <li> <p> <code>ONE_DOC_PER_LINE</code> - Each line in a file is considered a separate document. Use this option when you are processing many short documents, such as text messages.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    DocumentReaderConfig: z
      .intersection(
        DocumentReaderConfigSchema,
        z
          .any()
          .meta({
            description:
              'Provides configuration parameters to override the default actions for extracting text from PDF documents and image files.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The input properties for an inference job. The document reader config field applies only to non-text inputs for custom analysis.',
  })

export type InputDataConfigSchema = z.infer<typeof InputDataConfigSchema>

export const OutputDataConfigSchema = z
  .object({
    S3Uri: z.intersection(
      S3UriSchema,
      z
        .any()
        .meta({
          description:
            '<p>When you use the <code>OutputDataConfig</code> object with asynchronous operations, you specify the Amazon S3 location where you want to write the output data. The URI must be in the same Region as the API endpoint that you are calling. The location is used as the prefix for the actual location of the output file.</p> <p>When the topic detection job is finished, the service creates an output file in a directory specific to the job. The <code>S3Uri</code> field contains the location of the output file, called <code>output.tar.gz</code>. It is a compressed archive that contains the ouput of the operation.</p> <p> For a PII entity detection job, the output file is plain text, not a compressed archive. The output file name is the same as the input file, with <code>.out</code> appended at the end. </p>',
        }),
    ),
    KmsKeyId: z
      .intersection(
        KmsKeyIdSchema,
        z
          .any()
          .meta({
            description:
              '<p>ID for the Amazon Web Services Key Management Service (KMS) key that Amazon Comprehend uses to encrypt the output results from an analysis job. The KmsKeyId can be one of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>KMS Key Alias: <code>"alias/ExampleAlias"</code> </p> </li> <li> <p>ARN of a KMS Key Alias: <code>"arn:aws:kms:us-west-2:111122223333:alias/ExampleAlias"</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: '<p>Provides configuration parameters for the output of inference jobs.</p> <p/>',
  })

export type OutputDataConfigSchema = z.infer<typeof OutputDataConfigSchema>

export const DocumentClassificationJobPropertiesSchema = z
  .object({
    JobId: z
      .intersection(
        JobIdSchema,
        z
          .any()
          .meta({ description: 'The identifier assigned to the document classification job.' }),
      )
      .exactOptional(),
    JobArn: z
      .intersection(
        ComprehendArnSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Amazon Resource Name (ARN) of the document classification job. It is a unique, fully qualified identifier for the job. It includes the Amazon Web Services account, Amazon Web Services Region, and the job ID. The format of the ARN is as follows:</p> <p> <code>arn:&lt;partition&gt;:comprehend:&lt;region&gt;:&lt;account-id&gt;:document-classification-job/&lt;job-id&gt;</code> </p> <p>The following is an example job ARN:</p> <p> <code>arn:aws:comprehend:us-west-2:111122223333:document-classification-job/1234abcd12ab34cd56ef1234567890ab</code> </p>',
          }),
      )
      .exactOptional(),
    JobName: z
      .intersection(
        JobNameSchema,
        z
          .any()
          .meta({ description: 'The name that you assigned to the document classification job.' }),
      )
      .exactOptional(),
    JobStatus: z
      .intersection(
        JobStatusSchema,
        z
          .any()
          .meta({
            description:
              'The current status of the document classification job. If the status is <code>FAILED</code>, the <code>Message</code> field shows the reason for the failure.',
          }),
      )
      .exactOptional(),
    Message: z
      .intersection(
        AnyLengthStringSchema,
        z.any().meta({ description: 'A description of the status of the job.' }),
      )
      .exactOptional(),
    SubmitTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The time that the document classification job was submitted for processing.',
          }),
      )
      .exactOptional(),
    EndTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time that the document classification job completed.' }),
      )
      .exactOptional(),
    DocumentClassifierArn: z
      .intersection(
        DocumentClassifierArnSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) that identifies the document classifier. ',
          }),
      )
      .exactOptional(),
    InputDataConfig: z
      .intersection(
        InputDataConfigSchema,
        z
          .any()
          .meta({
            description:
              'The input data configuration that you supplied when you created the document classification job.',
          }),
      )
      .exactOptional(),
    OutputDataConfig: z
      .intersection(
        OutputDataConfigSchema,
        z
          .any()
          .meta({
            description:
              'The output data configuration that you supplied when you created the document classification job.',
          }),
      )
      .exactOptional(),
    DataAccessRoleArn: z
      .intersection(
        IamRoleArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend read access to your input data.',
          }),
      )
      .exactOptional(),
    VolumeKmsKeyId: z
      .intersection(
        KmsKeyIdSchema,
        z
          .any()
          .meta({
            description:
              '<p>ID for the Amazon Web Services Key Management Service (KMS) key that Amazon Comprehend uses to encrypt data on the storage volume attached to the ML compute instance(s) that process the analysis job. The VolumeKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    VpcConfig: z
      .intersection(
        VpcConfigSchema,
        z
          .any()
          .meta({
            description:
              ' Configuration parameters for a private Virtual Private Cloud (VPC) containing the resources you are using for your document classification job. For more information, see <a href="https://docs.aws.amazon.com/vppc/latest/userguide/what-is-amazon-vpc.html">Amazon VPC</a>. ',
          }),
      )
      .exactOptional(),
    FlywheelArn: z
      .intersection(
        ComprehendFlywheelArnSchema,
        z.any().meta({ description: 'The Amazon Resource Number (ARN) of the flywheel' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides information about a document classification job.' })

export type DocumentClassificationJobPropertiesSchema = z.infer<
  typeof DocumentClassificationJobPropertiesSchema
>

export const DescribeDocumentClassificationJobResponseSchema = z.object({
  DocumentClassificationJobProperties: z
    .intersection(
      DocumentClassificationJobPropertiesSchema,
      z
        .any()
        .meta({
          description:
            'An object that describes the properties associated with the document classification job.',
        }),
    )
    .exactOptional(),
})

export type DescribeDocumentClassificationJobResponseSchema = z.infer<
  typeof DescribeDocumentClassificationJobResponseSchema
>

export const DescribeDocumentClassificationJobRequestSchema = z.object({
  JobId: z.intersection(
    JobIdSchema,
    z
      .any()
      .meta({
        description:
          'The identifier that Amazon Comprehend generated for the job. The <code>StartDocumentClassificationJob</code> operation returns this identifier in its response.',
      }),
  ),
})

export type DescribeDocumentClassificationJobRequestSchema = z.infer<
  typeof DescribeDocumentClassificationJobRequestSchema
>

export const JobNotFoundExceptionSchema = z.any()

export type JobNotFoundExceptionSchema = z.infer<typeof JobNotFoundExceptionSchema>

export const ModelStatusSchema = z.enum([
  'SUBMITTED',
  'TRAINING',
  'DELETING',
  'STOP_REQUESTED',
  'STOPPED',
  'IN_ERROR',
  'TRAINED',
  'TRAINED_WITH_WARNING',
])

export type ModelStatusSchema = z.infer<typeof ModelStatusSchema>

export const DoubleSchema = z.number()

export type DoubleSchema = z.infer<typeof DoubleSchema>

export const ClassifierEvaluationMetricsSchema = z
  .object({
    Accuracy: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({
            description:
              'The fraction of the labels that were correct recognized. It is computed by dividing the number of labels in the test documents that were correctly recognized by the total number of labels in the test documents.',
          }),
      )
      .exactOptional(),
    Precision: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({
            description:
              'A measure of the usefulness of the classifier results in the test data. High precision means that the classifier returned substantially more relevant results than irrelevant ones.',
          }),
      )
      .exactOptional(),
    Recall: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({
            description:
              'A measure of how complete the classifier results are for the test data. High recall means that the classifier returned most of the relevant results. ',
          }),
      )
      .exactOptional(),
    F1Score: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({
            description:
              'A measure of how accurate the classifier results are for the test data. It is derived from the <code>Precision</code> and <code>Recall</code> values. The <code>F1Score</code> is the harmonic average of the two scores. The highest score is 1, and the worst score is 0. ',
          }),
      )
      .exactOptional(),
    MicroPrecision: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({
            description:
              'A measure of the usefulness of the recognizer results in the test data. High precision means that the recognizer returned substantially more relevant results than irrelevant ones. Unlike the Precision metric which comes from averaging the precision of all available labels, this is based on the overall score of all precision scores added together.',
          }),
      )
      .exactOptional(),
    MicroRecall: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({
            description:
              'A measure of how complete the classifier results are for the test data. High recall means that the classifier returned most of the relevant results. Specifically, this indicates how many of the correct categories in the text that the model can predict. It is a percentage of correct categories in the text that can found. Instead of averaging the recall scores of all labels (as with Recall), micro Recall is based on the overall score of all recall scores added together.',
          }),
      )
      .exactOptional(),
    MicroF1Score: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({
            description:
              'A measure of how accurate the classifier results are for the test data. It is a combination of the <code>Micro Precision</code> and <code>Micro Recall</code> values. The <code>Micro F1Score</code> is the harmonic mean of the two scores. The highest score is 1, and the worst score is 0.',
          }),
      )
      .exactOptional(),
    HammingLoss: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({
            description:
              'Indicates the fraction of labels that are incorrectly predicted. Also seen as the fraction of wrong labels compared to the total number of labels. Scores closer to zero are better.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the result metrics for the test data associated with an documentation classifier.',
  })

export type ClassifierEvaluationMetricsSchema = z.infer<typeof ClassifierEvaluationMetricsSchema>

export const ClassifierMetadataSchema = z
  .object({
    NumberOfLabels: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The number of labels in the input data. ' }),
      )
      .exactOptional(),
    NumberOfTrainedDocuments: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The number of documents in the input data that were used to train the classifier. Typically this is 80 to 90 percent of the input documents.',
          }),
      )
      .exactOptional(),
    NumberOfTestDocuments: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The number of documents in the input data that were used to test the classifier. Typically this is 10 to 20 percent of the input documents, up to 10,000 documents.',
          }),
      )
      .exactOptional(),
    EvaluationMetrics: z
      .intersection(
        ClassifierEvaluationMetricsSchema,
        z
          .any()
          .meta({
            description:
              ' Describes the result metrics for the test data associated with an documentation classifier.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides information about a document classifier.' })

export type ClassifierMetadataSchema = z.infer<typeof ClassifierMetadataSchema>

export const DocumentClassifierPropertiesSchema = z
  .object({
    DocumentClassifierArn: z
      .intersection(
        DocumentClassifierArnSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) that identifies the document classifier.',
          }),
      )
      .exactOptional(),
    LanguageCode: z
      .intersection(
        LanguageCodeSchema,
        z
          .any()
          .meta({
            description:
              'The language code for the language of the documents that the classifier was trained on.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        ModelStatusSchema,
        z
          .any()
          .meta({
            description:
              "<p>The status of the document classifier. If the status is <code>TRAINED</code> the classifier is ready to use. If the status is <code>TRAINED_WITH_WARNINGS</code> the classifier training succeeded, but you should review the warnings returned in the <code>CreateDocumentClassifier</code> response.</p> <p> If the status is <code>FAILED</code> you can see additional information about why the classifier wasn't trained in the <code>Message</code> field.</p>",
          }),
      )
      .exactOptional(),
    Message: z
      .intersection(
        AnyLengthStringSchema,
        z.any().meta({ description: 'Additional information about the status of the classifier.' }),
      )
      .exactOptional(),
    SubmitTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'The time that the document classifier was submitted for training.',
          }),
      )
      .exactOptional(),
    EndTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time that training the document classifier completed.' }),
      )
      .exactOptional(),
    TrainingStartTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'Indicates the time when the training starts on documentation classifiers. You are billed for the time interval between this time and the value of TrainingEndTime. ',
          }),
      )
      .exactOptional(),
    TrainingEndTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The time that training of the document classifier was completed. Indicates the time when the training completes on documentation classifiers. You are billed for the time interval between this time and the value of TrainingStartTime.',
          }),
      )
      .exactOptional(),
    InputDataConfig: z
      .intersection(
        DocumentClassifierInputDataConfigSchema,
        z
          .any()
          .meta({
            description:
              'The input data configuration that you supplied when you created the document classifier for training.',
          }),
      )
      .exactOptional(),
    OutputDataConfig: z
      .intersection(
        DocumentClassifierOutputDataConfigSchema,
        z
          .any()
          .meta({
            description:
              ' Provides output results configuration parameters for custom classifier jobs.',
          }),
      )
      .exactOptional(),
    ClassifierMetadata: z
      .intersection(
        ClassifierMetadataSchema,
        z
          .any()
          .meta({
            description:
              'Information about the document classifier, including the number of documents used for training the classifier, the number of documents used for test the classifier, and an accuracy rating.',
          }),
      )
      .exactOptional(),
    DataAccessRoleArn: z
      .intersection(
        IamRoleArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend read access to your input data.',
          }),
      )
      .exactOptional(),
    VolumeKmsKeyId: z
      .intersection(
        KmsKeyIdSchema,
        z
          .any()
          .meta({
            description:
              '<p>ID for the Amazon Web Services Key Management Service (KMS) key that Amazon Comprehend uses to encrypt data on the storage volume attached to the ML compute instance(s) that process the analysis job. The VolumeKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    VpcConfig: z
      .intersection(
        VpcConfigSchema,
        z
          .any()
          .meta({
            description:
              ' Configuration parameters for a private Virtual Private Cloud (VPC) containing the resources you are using for your custom classifier. For more information, see <a href="https://docs.aws.amazon.com/vppc/latest/userguide/what-is-amazon-vpc.html">Amazon VPC</a>. ',
          }),
      )
      .exactOptional(),
    Mode: z
      .intersection(
        DocumentClassifierModeSchema,
        z
          .any()
          .meta({
            description:
              'Indicates the mode in which the specific classifier was trained. This also indicates the format of input documents and the format of the confusion matrix. Each classifier can only be trained in one mode and this cannot be changed once the classifier is trained.',
          }),
      )
      .exactOptional(),
    ModelKmsKeyId: z
      .intersection(
        KmsKeyIdSchema,
        z
          .any()
          .meta({
            description:
              '<p>ID for the KMS key that Amazon Comprehend uses to encrypt trained custom models. The ModelKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    VersionName: z
      .intersection(
        VersionNameSchema,
        z
          .any()
          .meta({ description: 'The version name that you assigned to the document classifier.' }),
      )
      .exactOptional(),
    SourceModelArn: z
      .intersection(
        DocumentClassifierArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the source model. This model was imported from a different Amazon Web Services account to create the document classifier model in your Amazon Web Services account.',
          }),
      )
      .exactOptional(),
    FlywheelArn: z
      .intersection(
        ComprehendFlywheelArnSchema,
        z.any().meta({ description: 'The Amazon Resource Number (ARN) of the flywheel' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides information about a document classifier.' })

export type DocumentClassifierPropertiesSchema = z.infer<typeof DocumentClassifierPropertiesSchema>

export const DescribeDocumentClassifierResponseSchema = z.object({
  DocumentClassifierProperties: z
    .intersection(
      DocumentClassifierPropertiesSchema,
      z
        .any()
        .meta({
          description:
            'An object that contains the properties associated with a document classifier.',
        }),
    )
    .exactOptional(),
})

export type DescribeDocumentClassifierResponseSchema = z.infer<
  typeof DescribeDocumentClassifierResponseSchema
>

export const DescribeDocumentClassifierRequestSchema = z.object({
  DocumentClassifierArn: z.intersection(
    DocumentClassifierArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) that identifies the document classifier. The <code>CreateDocumentClassifier</code> operation returns this identifier in its response.',
      }),
  ),
})

export type DescribeDocumentClassifierRequestSchema = z.infer<
  typeof DescribeDocumentClassifierRequestSchema
>

export const DominantLanguageDetectionJobPropertiesSchema = z
  .object({
    JobId: z
      .intersection(
        JobIdSchema,
        z
          .any()
          .meta({ description: 'The identifier assigned to the dominant language detection job.' }),
      )
      .exactOptional(),
    JobArn: z
      .intersection(
        ComprehendArnSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Amazon Resource Name (ARN) of the dominant language detection job. It is a unique, fully qualified identifier for the job. It includes the Amazon Web Services account, Amazon Web Services Region, and the job ID. The format of the ARN is as follows:</p> <p> <code>arn:&lt;partition&gt;:comprehend:&lt;region&gt;:&lt;account-id&gt;:dominant-language-detection-job/&lt;job-id&gt;</code> </p> <p>The following is an example job ARN:</p> <p> <code>arn:aws:comprehend:us-west-2:111122223333:dominant-language-detection-job/1234abcd12ab34cd56ef1234567890ab</code> </p>',
          }),
      )
      .exactOptional(),
    JobName: z
      .intersection(
        JobNameSchema,
        z
          .any()
          .meta({
            description: 'The name that you assigned to the dominant language detection job.',
          }),
      )
      .exactOptional(),
    JobStatus: z
      .intersection(
        JobStatusSchema,
        z
          .any()
          .meta({
            description:
              'The current status of the dominant language detection job. If the status is <code>FAILED</code>, the <code>Message</code> field shows the reason for the failure.',
          }),
      )
      .exactOptional(),
    Message: z
      .intersection(
        AnyLengthStringSchema,
        z.any().meta({ description: 'A description for the status of a job.' }),
      )
      .exactOptional(),
    SubmitTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The time that the dominant language detection job was submitted for processing.',
          }),
      )
      .exactOptional(),
    EndTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({ description: 'The time that the dominant language detection job completed.' }),
      )
      .exactOptional(),
    InputDataConfig: z
      .intersection(
        InputDataConfigSchema,
        z
          .any()
          .meta({
            description:
              'The input data configuration that you supplied when you created the dominant language detection job.',
          }),
      )
      .exactOptional(),
    OutputDataConfig: z
      .intersection(
        OutputDataConfigSchema,
        z
          .any()
          .meta({
            description:
              'The output data configuration that you supplied when you created the dominant language detection job.',
          }),
      )
      .exactOptional(),
    DataAccessRoleArn: z
      .intersection(
        IamRoleArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend read access to your input data.',
          }),
      )
      .exactOptional(),
    VolumeKmsKeyId: z
      .intersection(
        KmsKeyIdSchema,
        z
          .any()
          .meta({
            description:
              '<p>ID for the Amazon Web Services Key Management Service (KMS) key that Amazon Comprehend uses to encrypt data on the storage volume attached to the ML compute instance(s) that process the analysis job. The VolumeKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    VpcConfig: z
      .intersection(
        VpcConfigSchema,
        z
          .any()
          .meta({
            description:
              ' Configuration parameters for a private Virtual Private Cloud (VPC) containing the resources you are using for your dominant language detection job. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html">Amazon VPC</a>. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides information about a dominant language detection job.' })

export type DominantLanguageDetectionJobPropertiesSchema = z.infer<
  typeof DominantLanguageDetectionJobPropertiesSchema
>

export const DescribeDominantLanguageDetectionJobResponseSchema = z.object({
  DominantLanguageDetectionJobProperties: z
    .intersection(
      DominantLanguageDetectionJobPropertiesSchema,
      z
        .any()
        .meta({
          description:
            'An object that contains the properties associated with a dominant language detection job.',
        }),
    )
    .exactOptional(),
})

export type DescribeDominantLanguageDetectionJobResponseSchema = z.infer<
  typeof DescribeDominantLanguageDetectionJobResponseSchema
>

export const DescribeDominantLanguageDetectionJobRequestSchema = z.object({
  JobId: z.intersection(
    JobIdSchema,
    z
      .any()
      .meta({
        description:
          'The identifier that Amazon Comprehend generated for the job. The <code>StartDominantLanguageDetectionJob</code> operation returns this identifier in its response.',
      }),
  ),
})

export type DescribeDominantLanguageDetectionJobRequestSchema = z.infer<
  typeof DescribeDominantLanguageDetectionJobRequestSchema
>

export const EndpointStatusSchema = z.enum([
  'CREATING',
  'DELETING',
  'FAILED',
  'IN_SERVICE',
  'UPDATING',
])

export type EndpointStatusSchema = z.infer<typeof EndpointStatusSchema>

export const EndpointPropertiesSchema = z
  .object({
    EndpointArn: z
      .intersection(
        ComprehendEndpointArnSchema,
        z.any().meta({ description: 'The Amazon Resource Number (ARN) of the endpoint.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        EndpointStatusSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the status of the endpoint. Because the endpoint updates and creation are asynchronous, so customers will need to wait for the endpoint to be <code>Ready</code> status before making inference requests.',
          }),
      )
      .exactOptional(),
    Message: z
      .intersection(
        AnyLengthStringSchema,
        z
          .any()
          .meta({
            description: 'Specifies a reason for failure in cases of <code>Failed</code> status.',
          }),
      )
      .exactOptional(),
    ModelArn: z
      .intersection(
        ComprehendModelArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Number (ARN) of the model to which the endpoint is attached.',
          }),
      )
      .exactOptional(),
    DesiredModelArn: z
      .intersection(
        ComprehendModelArnSchema,
        z
          .any()
          .meta({
            description:
              'ARN of the new model to use for updating an existing endpoint. This ARN is going to be different from the model ARN when the update is in progress',
          }),
      )
      .exactOptional(),
    DesiredInferenceUnits: z
      .intersection(
        InferenceUnitsIntegerSchema,
        z
          .any()
          .meta({
            description:
              'The desired number of inference units to be used by the model using this endpoint. Each inference unit represents of a throughput of 100 characters per second.',
          }),
      )
      .exactOptional(),
    CurrentInferenceUnits: z
      .intersection(
        InferenceUnitsIntegerSchema,
        z
          .any()
          .meta({
            description:
              'The number of inference units currently used by the model using this endpoint.',
          }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The creation date and time of the endpoint.' }),
      )
      .exactOptional(),
    LastModifiedTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date and time that the endpoint was last modified.' }),
      )
      .exactOptional(),
    DataAccessRoleArn: z
      .intersection(
        IamRoleArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend read access to trained custom models encrypted with a customer managed key (ModelKmsKeyId).',
          }),
      )
      .exactOptional(),
    DesiredDataAccessRoleArn: z
      .intersection(
        IamRoleArnSchema,
        z
          .any()
          .meta({
            description:
              'Data access role ARN to use in case the new model is encrypted with a customer KMS key.',
          }),
      )
      .exactOptional(),
    FlywheelArn: z
      .intersection(
        ComprehendFlywheelArnSchema,
        z.any().meta({ description: 'The Amazon Resource Number (ARN) of the flywheel' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies information about the specified endpoint. For information about endpoints, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/manage-endpoints.html">Managing endpoints</a>.',
  })

export type EndpointPropertiesSchema = z.infer<typeof EndpointPropertiesSchema>

export const DescribeEndpointResponseSchema = z.object({
  EndpointProperties: z
    .intersection(
      EndpointPropertiesSchema,
      z.any().meta({ description: 'Describes information associated with the specific endpoint.' }),
    )
    .exactOptional(),
})

export type DescribeEndpointResponseSchema = z.infer<typeof DescribeEndpointResponseSchema>

export const DescribeEndpointRequestSchema = z.object({
  EndpointArn: z.intersection(
    ComprehendEndpointArnSchema,
    z
      .any()
      .meta({ description: 'The Amazon Resource Number (ARN) of the endpoint being described.' }),
  ),
})

export type DescribeEndpointRequestSchema = z.infer<typeof DescribeEndpointRequestSchema>

export const EntitiesDetectionJobPropertiesSchema = z
  .object({
    JobId: z
      .intersection(
        JobIdSchema,
        z.any().meta({ description: 'The identifier assigned to the entities detection job.' }),
      )
      .exactOptional(),
    JobArn: z
      .intersection(
        ComprehendArnSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Amazon Resource Name (ARN) of the entities detection job. It is a unique, fully qualified identifier for the job. It includes the Amazon Web Services account, Amazon Web Services Region, and the job ID. The format of the ARN is as follows:</p> <p> <code>arn:&lt;partition&gt;:comprehend:&lt;region&gt;:&lt;account-id&gt;:entities-detection-job/&lt;job-id&gt;</code> </p> <p>The following is an example job ARN:</p> <p> <code>arn:aws:comprehend:us-west-2:111122223333:entities-detection-job/1234abcd12ab34cd56ef1234567890ab</code> </p>',
          }),
      )
      .exactOptional(),
    JobName: z
      .intersection(
        JobNameSchema,
        z.any().meta({ description: 'The name that you assigned the entities detection job.' }),
      )
      .exactOptional(),
    JobStatus: z
      .intersection(
        JobStatusSchema,
        z
          .any()
          .meta({
            description:
              'The current status of the entities detection job. If the status is <code>FAILED</code>, the <code>Message</code> field shows the reason for the failure.',
          }),
      )
      .exactOptional(),
    Message: z
      .intersection(
        AnyLengthStringSchema,
        z.any().meta({ description: 'A description of the status of a job.' }),
      )
      .exactOptional(),
    SubmitTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'The time that the entities detection job was submitted for processing.',
          }),
      )
      .exactOptional(),
    EndTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time that the entities detection job completed' }),
      )
      .exactOptional(),
    EntityRecognizerArn: z
      .intersection(
        EntityRecognizerArnSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) that identifies the entity recognizer.',
          }),
      )
      .exactOptional(),
    InputDataConfig: z
      .intersection(
        InputDataConfigSchema,
        z
          .any()
          .meta({
            description:
              'The input data configuration that you supplied when you created the entities detection job.',
          }),
      )
      .exactOptional(),
    OutputDataConfig: z
      .intersection(
        OutputDataConfigSchema,
        z
          .any()
          .meta({
            description:
              'The output data configuration that you supplied when you created the entities detection job. ',
          }),
      )
      .exactOptional(),
    LanguageCode: z
      .intersection(
        LanguageCodeSchema,
        z.any().meta({ description: 'The language code of the input documents.' }),
      )
      .exactOptional(),
    DataAccessRoleArn: z
      .intersection(
        IamRoleArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend read access to your input data.',
          }),
      )
      .exactOptional(),
    VolumeKmsKeyId: z
      .intersection(
        KmsKeyIdSchema,
        z
          .any()
          .meta({
            description:
              '<p>ID for the Amazon Web Services Key Management Service (KMS) key that Amazon Comprehend uses to encrypt data on the storage volume attached to the ML compute instance(s) that process the analysis job. The VolumeKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    VpcConfig: z
      .intersection(
        VpcConfigSchema,
        z
          .any()
          .meta({
            description:
              ' Configuration parameters for a private Virtual Private Cloud (VPC) containing the resources you are using for your entity detection job. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html">Amazon VPC</a>. ',
          }),
      )
      .exactOptional(),
    FlywheelArn: z
      .intersection(
        ComprehendFlywheelArnSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) of the flywheel associated with this job.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides information about an entities detection job.' })

export type EntitiesDetectionJobPropertiesSchema = z.infer<
  typeof EntitiesDetectionJobPropertiesSchema
>

export const DescribeEntitiesDetectionJobResponseSchema = z.object({
  EntitiesDetectionJobProperties: z
    .intersection(
      EntitiesDetectionJobPropertiesSchema,
      z
        .any()
        .meta({
          description:
            'An object that contains the properties associated with an entities detection job.',
        }),
    )
    .exactOptional(),
})

export type DescribeEntitiesDetectionJobResponseSchema = z.infer<
  typeof DescribeEntitiesDetectionJobResponseSchema
>

export const DescribeEntitiesDetectionJobRequestSchema = z.object({
  JobId: z.intersection(
    JobIdSchema,
    z
      .any()
      .meta({
        description:
          'The identifier that Amazon Comprehend generated for the job. The <code>StartEntitiesDetectionJob</code> operation returns this identifier in its response.',
      }),
  ),
})

export type DescribeEntitiesDetectionJobRequestSchema = z.infer<
  typeof DescribeEntitiesDetectionJobRequestSchema
>

export const EntityRecognizerEvaluationMetricsSchema = z
  .object({
    Precision: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({
            description:
              'A measure of the usefulness of the recognizer results in the test data. High precision means that the recognizer returned substantially more relevant results than irrelevant ones. ',
          }),
      )
      .exactOptional(),
    Recall: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({
            description:
              'A measure of how complete the recognizer results are for the test data. High recall means that the recognizer returned most of the relevant results.',
          }),
      )
      .exactOptional(),
    F1Score: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({
            description:
              'A measure of how accurate the recognizer results are for the test data. It is derived from the <code>Precision</code> and <code>Recall</code> values. The <code>F1Score</code> is the harmonic average of the two scores. For plain text entity recognizer models, the range is 0 to 100, where 100 is the best score. For PDF/Word entity recognizer models, the range is 0 to 1, where 1 is the best score. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Detailed information about the accuracy of an entity recognizer. ' })

export type EntityRecognizerEvaluationMetricsSchema = z.infer<
  typeof EntityRecognizerEvaluationMetricsSchema
>

export const EntityTypesEvaluationMetricsSchema = z
  .object({
    Precision: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({
            description:
              'A measure of the usefulness of the recognizer results for a specific entity type in the test data. High precision means that the recognizer returned substantially more relevant results than irrelevant ones. ',
          }),
      )
      .exactOptional(),
    Recall: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({
            description:
              'A measure of how complete the recognizer results are for a specific entity type in the test data. High recall means that the recognizer returned most of the relevant results.',
          }),
      )
      .exactOptional(),
    F1Score: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({
            description:
              'A measure of how accurate the recognizer results are for a specific entity type in the test data. It is derived from the <code>Precision</code> and <code>Recall</code> values. The <code>F1Score</code> is the harmonic average of the two scores. The highest score is 1, and the worst score is 0. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Detailed information about the accuracy of an entity recognizer for a specific entity type. ',
  })

export type EntityTypesEvaluationMetricsSchema = z.infer<typeof EntityTypesEvaluationMetricsSchema>

export const EntityRecognizerMetadataEntityTypesListItemSchema = z
  .object({
    Type: z
      .intersection(
        AnyLengthStringSchema,
        z
          .any()
          .meta({
            description:
              'Type of entity from the list of entity types in the metadata of an entity recognizer. ',
          }),
      )
      .exactOptional(),
    EvaluationMetrics: z
      .intersection(
        EntityTypesEvaluationMetricsSchema,
        z
          .any()
          .meta({
            description:
              'Detailed information about the accuracy of the entity recognizer for a specific item on the list of entity types. ',
          }),
      )
      .exactOptional(),
    NumberOfTrainMentions: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'Indicates the number of times the given entity type was seen in the training data. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Individual item from the list of entity types in the metadata of an entity recognizer.',
  })

export type EntityRecognizerMetadataEntityTypesListItemSchema = z.infer<
  typeof EntityRecognizerMetadataEntityTypesListItemSchema
>

export const EntityRecognizerMetadataEntityTypesListSchema = z.array(
  EntityRecognizerMetadataEntityTypesListItemSchema,
)

export type EntityRecognizerMetadataEntityTypesListSchema = z.infer<
  typeof EntityRecognizerMetadataEntityTypesListSchema
>

export const EntityRecognizerMetadataSchema = z
  .object({
    NumberOfTrainedDocuments: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              ' The number of documents in the input data that were used to train the entity recognizer. Typically this is 80 to 90 percent of the input documents.',
          }),
      )
      .exactOptional(),
    NumberOfTestDocuments: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              ' The number of documents in the input data that were used to test the entity recognizer. Typically this is 10 to 20 percent of the input documents.',
          }),
      )
      .exactOptional(),
    EvaluationMetrics: z
      .intersection(
        EntityRecognizerEvaluationMetricsSchema,
        z
          .any()
          .meta({
            description: 'Detailed information about the accuracy of an entity recognizer.',
          }),
      )
      .exactOptional(),
    EntityTypes: z
      .intersection(
        EntityRecognizerMetadataEntityTypesListSchema,
        z.any().meta({ description: 'Entity types from the metadata of an entity recognizer.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Detailed information about an entity recognizer.' })

export type EntityRecognizerMetadataSchema = z.infer<typeof EntityRecognizerMetadataSchema>

export const EntityRecognizerOutputDataConfigSchema = z
  .object({
    FlywheelStatsS3Prefix: z
      .intersection(
        S3UriSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon S3 prefix for the data lake location of the flywheel statistics.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Output data configuration.' })

export type EntityRecognizerOutputDataConfigSchema = z.infer<
  typeof EntityRecognizerOutputDataConfigSchema
>

export const EntityRecognizerPropertiesSchema = z
  .object({
    EntityRecognizerArn: z
      .intersection(
        EntityRecognizerArnSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) that identifies the entity recognizer.',
          }),
      )
      .exactOptional(),
    LanguageCode: z
      .intersection(
        LanguageCodeSchema,
        z
          .any()
          .meta({
            description:
              ' The language of the input documents. All documents must be in the same language. Only English ("en") is currently supported.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        ModelStatusSchema,
        z.any().meta({ description: 'Provides the status of the entity recognizer.' }),
      )
      .exactOptional(),
    Message: z
      .intersection(
        AnyLengthStringSchema,
        z.any().meta({ description: ' A description of the status of the recognizer.' }),
      )
      .exactOptional(),
    SubmitTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time that the recognizer was submitted for processing.' }),
      )
      .exactOptional(),
    EndTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time that the recognizer creation completed.' }),
      )
      .exactOptional(),
    TrainingStartTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time that training of the entity recognizer started.' }),
      )
      .exactOptional(),
    TrainingEndTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({ description: 'The time that training of the entity recognizer was completed.' }),
      )
      .exactOptional(),
    InputDataConfig: z
      .intersection(
        EntityRecognizerInputDataConfigSchema,
        z.any().meta({ description: 'The input data properties of an entity recognizer.' }),
      )
      .exactOptional(),
    RecognizerMetadata: z
      .intersection(
        EntityRecognizerMetadataSchema,
        z.any().meta({ description: ' Provides information about an entity recognizer.' }),
      )
      .exactOptional(),
    DataAccessRoleArn: z
      .intersection(
        IamRoleArnSchema,
        z
          .any()
          .meta({
            description:
              ' The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend read access to your input data.',
          }),
      )
      .exactOptional(),
    VolumeKmsKeyId: z
      .intersection(
        KmsKeyIdSchema,
        z
          .any()
          .meta({
            description:
              '<p>ID for the Amazon Web Services Key Management Service (KMS) key that Amazon Comprehend uses to encrypt data on the storage volume attached to the ML compute instance(s) that process the analysis job. The VolumeKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    VpcConfig: z
      .intersection(
        VpcConfigSchema,
        z
          .any()
          .meta({
            description:
              ' Configuration parameters for a private Virtual Private Cloud (VPC) containing the resources you are using for your custom entity recognizer. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html">Amazon VPC</a>. ',
          }),
      )
      .exactOptional(),
    ModelKmsKeyId: z
      .intersection(
        KmsKeyIdSchema,
        z
          .any()
          .meta({
            description:
              '<p>ID for the KMS key that Amazon Comprehend uses to encrypt trained custom models. The ModelKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    VersionName: z
      .intersection(
        VersionNameSchema,
        z.any().meta({ description: 'The version name you assigned to the entity recognizer.' }),
      )
      .exactOptional(),
    SourceModelArn: z
      .intersection(
        EntityRecognizerArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the source model. This model was imported from a different Amazon Web Services account to create the entity recognizer model in your Amazon Web Services account.',
          }),
      )
      .exactOptional(),
    FlywheelArn: z
      .intersection(
        ComprehendFlywheelArnSchema,
        z.any().meta({ description: 'The Amazon Resource Number (ARN) of the flywheel' }),
      )
      .exactOptional(),
    OutputDataConfig: z
      .intersection(
        EntityRecognizerOutputDataConfigSchema,
        z.any().meta({ description: 'Output data configuration.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes information about an entity recognizer.' })

export type EntityRecognizerPropertiesSchema = z.infer<typeof EntityRecognizerPropertiesSchema>

export const DescribeEntityRecognizerResponseSchema = z.object({
  EntityRecognizerProperties: z
    .intersection(
      EntityRecognizerPropertiesSchema,
      z.any().meta({ description: 'Describes information associated with an entity recognizer.' }),
    )
    .exactOptional(),
})

export type DescribeEntityRecognizerResponseSchema = z.infer<
  typeof DescribeEntityRecognizerResponseSchema
>

export const DescribeEntityRecognizerRequestSchema = z.object({
  EntityRecognizerArn: z.intersection(
    EntityRecognizerArnSchema,
    z
      .any()
      .meta({
        description: 'The Amazon Resource Name (ARN) that identifies the entity recognizer.',
      }),
  ),
})

export type DescribeEntityRecognizerRequestSchema = z.infer<
  typeof DescribeEntityRecognizerRequestSchema
>

export const EventTypeStringSchema = z
  .string()
  .regex(/[A-Z_]*/)
  .min(1)
  .max(40)

export type EventTypeStringSchema = z.infer<typeof EventTypeStringSchema>

export const TargetEventTypesSchema = z.array(EventTypeStringSchema).min(1)

export type TargetEventTypesSchema = z.infer<typeof TargetEventTypesSchema>

export const EventsDetectionJobPropertiesSchema = z
  .object({
    JobId: z
      .intersection(
        JobIdSchema,
        z.any().meta({ description: 'The identifier assigned to the events detection job.' }),
      )
      .exactOptional(),
    JobArn: z
      .intersection(
        ComprehendArnSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Amazon Resource Name (ARN) of the events detection job. It is a unique, fully qualified identifier for the job. It includes the Amazon Web Services account, Amazon Web Services Region, and the job ID. The format of the ARN is as follows:</p> <p> <code>arn:&lt;partition&gt;:comprehend:&lt;region&gt;:&lt;account-id&gt;:events-detection-job/&lt;job-id&gt;</code> </p> <p>The following is an example job ARN:</p> <p> <code>arn:aws:comprehend:us-west-2:111122223333:events-detection-job/1234abcd12ab34cd56ef1234567890ab</code> </p>',
          }),
      )
      .exactOptional(),
    JobName: z
      .intersection(
        JobNameSchema,
        z.any().meta({ description: 'The name you assigned the events detection job.' }),
      )
      .exactOptional(),
    JobStatus: z
      .intersection(
        JobStatusSchema,
        z.any().meta({ description: 'The current status of the events detection job.' }),
      )
      .exactOptional(),
    Message: z
      .intersection(
        AnyLengthStringSchema,
        z.any().meta({ description: 'A description of the status of the events detection job.' }),
      )
      .exactOptional(),
    SubmitTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'The time that the events detection job was submitted for processing.',
          }),
      )
      .exactOptional(),
    EndTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time that the events detection job completed.' }),
      )
      .exactOptional(),
    InputDataConfig: z
      .intersection(
        InputDataConfigSchema,
        z
          .any()
          .meta({
            description:
              'The input data configuration that you supplied when you created the events detection job.',
          }),
      )
      .exactOptional(),
    OutputDataConfig: z
      .intersection(
        OutputDataConfigSchema,
        z
          .any()
          .meta({
            description:
              'The output data configuration that you supplied when you created the events detection job.',
          }),
      )
      .exactOptional(),
    LanguageCode: z
      .intersection(
        LanguageCodeSchema,
        z.any().meta({ description: 'The language code of the input documents.' }),
      )
      .exactOptional(),
    DataAccessRoleArn: z
      .intersection(
        IamRoleArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend read access to your input data.',
          }),
      )
      .exactOptional(),
    TargetEventTypes: z
      .intersection(
        TargetEventTypesSchema,
        z.any().meta({ description: 'The types of events that are detected by the job.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides information about an events detection job.' })

export type EventsDetectionJobPropertiesSchema = z.infer<typeof EventsDetectionJobPropertiesSchema>

export const DescribeEventsDetectionJobResponseSchema = z.object({
  EventsDetectionJobProperties: z
    .intersection(
      EventsDetectionJobPropertiesSchema,
      z
        .any()
        .meta({
          description:
            'An object that contains the properties associated with an event detection job.',
        }),
    )
    .exactOptional(),
})

export type DescribeEventsDetectionJobResponseSchema = z.infer<
  typeof DescribeEventsDetectionJobResponseSchema
>

export const DescribeEventsDetectionJobRequestSchema = z.object({
  JobId: z.intersection(
    JobIdSchema,
    z.any().meta({ description: 'The identifier of the events detection job.' }),
  ),
})

export type DescribeEventsDetectionJobRequestSchema = z.infer<
  typeof DescribeEventsDetectionJobRequestSchema
>

export const FlywheelStatusSchema = z.enum(['CREATING', 'ACTIVE', 'UPDATING', 'DELETING', 'FAILED'])

export type FlywheelStatusSchema = z.infer<typeof FlywheelStatusSchema>

export const FlywheelIterationIdSchema = z
  .string()
  .regex(/[0-9]{8}T[0-9]{6}Z/)
  .max(63)

export type FlywheelIterationIdSchema = z.infer<typeof FlywheelIterationIdSchema>

export const FlywheelPropertiesSchema = z
  .object({
    FlywheelArn: z
      .intersection(
        ComprehendFlywheelArnSchema,
        z.any().meta({ description: 'The Amazon Resource Number (ARN) of the flywheel.' }),
      )
      .exactOptional(),
    ActiveModelArn: z
      .intersection(
        ComprehendModelArnSchema,
        z
          .any()
          .meta({ description: 'The Amazon Resource Number (ARN) of the active model version.' }),
      )
      .exactOptional(),
    DataAccessRoleArn: z
      .intersection(
        IamRoleArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend permission to access the flywheel data.',
          }),
      )
      .exactOptional(),
    TaskConfig: z
      .intersection(
        TaskConfigSchema,
        z
          .any()
          .meta({
            description: 'Configuration about the custom classifier associated with the flywheel.',
          }),
      )
      .exactOptional(),
    DataLakeS3Uri: z
      .intersection(
        S3UriSchema,
        z.any().meta({ description: 'Amazon S3 URI of the data lake location. ' }),
      )
      .exactOptional(),
    DataSecurityConfig: z
      .intersection(
        DataSecurityConfigSchema,
        z.any().meta({ description: 'Data security configuration.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        FlywheelStatusSchema,
        z.any().meta({ description: 'The status of the flywheel.' }),
      )
      .exactOptional(),
    ModelType: z
      .intersection(
        ModelTypeSchema,
        z.any().meta({ description: "Model type of the flywheel's model." }),
      )
      .exactOptional(),
    Message: z
      .intersection(
        AnyLengthStringSchema,
        z.any().meta({ description: 'A description of the status of the flywheel.' }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'Creation time of the flywheel.' }),
      )
      .exactOptional(),
    LastModifiedTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'Last modified time for the flywheel.' }),
      )
      .exactOptional(),
    LatestFlywheelIteration: z
      .intersection(
        FlywheelIterationIdSchema,
        z.any().meta({ description: 'The most recent flywheel iteration.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The flywheel properties.' })

export type FlywheelPropertiesSchema = z.infer<typeof FlywheelPropertiesSchema>

export const DescribeFlywheelResponseSchema = z.object({
  FlywheelProperties: z
    .intersection(
      FlywheelPropertiesSchema,
      z.any().meta({ description: 'The flywheel properties.' }),
    )
    .exactOptional(),
})

export type DescribeFlywheelResponseSchema = z.infer<typeof DescribeFlywheelResponseSchema>

export const DescribeFlywheelRequestSchema = z.object({
  FlywheelArn: z.intersection(
    ComprehendFlywheelArnSchema,
    z.any().meta({ description: 'The Amazon Resource Number (ARN) of the flywheel.' }),
  ),
})

export type DescribeFlywheelRequestSchema = z.infer<typeof DescribeFlywheelRequestSchema>

export const FlywheelIterationStatusSchema = z.enum([
  'TRAINING',
  'EVALUATING',
  'COMPLETED',
  'FAILED',
  'STOP_REQUESTED',
  'STOPPED',
])

export type FlywheelIterationStatusSchema = z.infer<typeof FlywheelIterationStatusSchema>

export const FlywheelModelEvaluationMetricsSchema = z
  .object({
    AverageF1Score: z
      .intersection(
        DoubleSchema,
        z.any().meta({ description: 'The average F1 score from the evaluation metrics.' }),
      )
      .exactOptional(),
    AveragePrecision: z
      .intersection(
        DoubleSchema,
        z.any().meta({ description: 'Average precision metric for the model.' }),
      )
      .exactOptional(),
    AverageRecall: z
      .intersection(
        DoubleSchema,
        z.any().meta({ description: 'Average recall metric for the model.' }),
      )
      .exactOptional(),
    AverageAccuracy: z
      .intersection(
        DoubleSchema,
        z.any().meta({ description: 'Average accuracy metric for the model.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The evaluation metrics associated with the evaluated model.' })

export type FlywheelModelEvaluationMetricsSchema = z.infer<
  typeof FlywheelModelEvaluationMetricsSchema
>

export const FlywheelIterationPropertiesSchema = z
  .object({
    FlywheelArn: z
      .intersection(ComprehendFlywheelArnSchema, z.any().meta({ description: '<p/>' }))
      .exactOptional(),
    FlywheelIterationId: z
      .intersection(FlywheelIterationIdSchema, z.any().meta({ description: '<p/>' }))
      .exactOptional(),
    CreationTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The creation start time of the flywheel iteration.' }),
      )
      .exactOptional(),
    EndTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The completion time of this flywheel iteration.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        FlywheelIterationStatusSchema,
        z.any().meta({ description: 'The status of the flywheel iteration.' }),
      )
      .exactOptional(),
    Message: z
      .intersection(
        AnyLengthStringSchema,
        z.any().meta({ description: 'A description of the status of the flywheel iteration.' }),
      )
      .exactOptional(),
    EvaluatedModelArn: z
      .intersection(
        ComprehendModelArnSchema,
        z
          .any()
          .meta({
            description: 'The ARN of the evaluated model associated with this flywheel iteration.',
          }),
      )
      .exactOptional(),
    EvaluatedModelMetrics: FlywheelModelEvaluationMetricsSchema.exactOptional(),
    TrainedModelArn: z
      .intersection(
        ComprehendModelArnSchema,
        z
          .any()
          .meta({
            description: 'The ARN of the trained model associated with this flywheel iteration.',
          }),
      )
      .exactOptional(),
    TrainedModelMetrics: z
      .intersection(
        FlywheelModelEvaluationMetricsSchema,
        z.any().meta({ description: 'The metrics associated with the trained model.' }),
      )
      .exactOptional(),
    EvaluationManifestS3Prefix: z
      .intersection(S3UriSchema, z.any().meta({ description: '<p/>' }))
      .exactOptional(),
  })
  .meta({ description: 'The configuration properties of a flywheel iteration.' })

export type FlywheelIterationPropertiesSchema = z.infer<typeof FlywheelIterationPropertiesSchema>

export const DescribeFlywheelIterationResponseSchema = z.object({
  FlywheelIterationProperties: z
    .intersection(
      FlywheelIterationPropertiesSchema,
      z.any().meta({ description: 'The configuration properties of a flywheel iteration.' }),
    )
    .exactOptional(),
})

export type DescribeFlywheelIterationResponseSchema = z.infer<
  typeof DescribeFlywheelIterationResponseSchema
>

export const DescribeFlywheelIterationRequestSchema = z.object({
  FlywheelArn: z.intersection(ComprehendFlywheelArnSchema, z.any().meta({ description: '<p/>' })),
  FlywheelIterationId: z.intersection(
    FlywheelIterationIdSchema,
    z.any().meta({ description: '<p/>' }),
  ),
})

export type DescribeFlywheelIterationRequestSchema = z.infer<
  typeof DescribeFlywheelIterationRequestSchema
>

export const KeyPhrasesDetectionJobPropertiesSchema = z
  .object({
    JobId: z
      .intersection(
        JobIdSchema,
        z.any().meta({ description: 'The identifier assigned to the key phrases detection job.' }),
      )
      .exactOptional(),
    JobArn: z
      .intersection(
        ComprehendArnSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Amazon Resource Name (ARN) of the key phrases detection job. It is a unique, fully qualified identifier for the job. It includes the Amazon Web Services account, Amazon Web Services Region, and the job ID. The format of the ARN is as follows:</p> <p> <code>arn:&lt;partition&gt;:comprehend:&lt;region&gt;:&lt;account-id&gt;:key-phrases-detection-job/&lt;job-id&gt;</code> </p> <p>The following is an example job ARN:</p> <p> <code>arn:aws:comprehend:us-west-2:111122223333:key-phrases-detection-job/1234abcd12ab34cd56ef1234567890ab</code> </p>',
          }),
      )
      .exactOptional(),
    JobName: z
      .intersection(
        JobNameSchema,
        z.any().meta({ description: 'The name that you assigned the key phrases detection job.' }),
      )
      .exactOptional(),
    JobStatus: z
      .intersection(
        JobStatusSchema,
        z
          .any()
          .meta({
            description:
              'The current status of the key phrases detection job. If the status is <code>FAILED</code>, the <code>Message</code> field shows the reason for the failure.',
          }),
      )
      .exactOptional(),
    Message: z
      .intersection(
        AnyLengthStringSchema,
        z.any().meta({ description: 'A description of the status of a job.' }),
      )
      .exactOptional(),
    SubmitTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The time that the key phrases detection job was submitted for processing.',
          }),
      )
      .exactOptional(),
    EndTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time that the key phrases detection job completed.' }),
      )
      .exactOptional(),
    InputDataConfig: z
      .intersection(
        InputDataConfigSchema,
        z
          .any()
          .meta({
            description:
              'The input data configuration that you supplied when you created the key phrases detection job.',
          }),
      )
      .exactOptional(),
    OutputDataConfig: z
      .intersection(
        OutputDataConfigSchema,
        z
          .any()
          .meta({
            description:
              'The output data configuration that you supplied when you created the key phrases detection job.',
          }),
      )
      .exactOptional(),
    LanguageCode: z
      .intersection(
        LanguageCodeSchema,
        z.any().meta({ description: 'The language code of the input documents.' }),
      )
      .exactOptional(),
    DataAccessRoleArn: z
      .intersection(
        IamRoleArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend read access to your input data.',
          }),
      )
      .exactOptional(),
    VolumeKmsKeyId: z
      .intersection(
        KmsKeyIdSchema,
        z
          .any()
          .meta({
            description:
              '<p>ID for the KMS key that Amazon Comprehend uses to encrypt data on the storage volume attached to the ML compute instance(s) that process the analysis job. The VolumeKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    VpcConfig: z
      .intersection(
        VpcConfigSchema,
        z
          .any()
          .meta({
            description:
              ' Configuration parameters for a private Virtual Private Cloud (VPC) containing the resources you are using for your key phrases detection job. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html">Amazon VPC</a>. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides information about a key phrases detection job.' })

export type KeyPhrasesDetectionJobPropertiesSchema = z.infer<
  typeof KeyPhrasesDetectionJobPropertiesSchema
>

export const DescribeKeyPhrasesDetectionJobResponseSchema = z.object({
  KeyPhrasesDetectionJobProperties: z
    .intersection(
      KeyPhrasesDetectionJobPropertiesSchema,
      z
        .any()
        .meta({
          description:
            'An object that contains the properties associated with a key phrases detection job. ',
        }),
    )
    .exactOptional(),
})

export type DescribeKeyPhrasesDetectionJobResponseSchema = z.infer<
  typeof DescribeKeyPhrasesDetectionJobResponseSchema
>

export const DescribeKeyPhrasesDetectionJobRequestSchema = z.object({
  JobId: z.intersection(
    JobIdSchema,
    z
      .any()
      .meta({
        description:
          'The identifier that Amazon Comprehend generated for the job. The <code>StartKeyPhrasesDetectionJob</code> operation returns this identifier in its response.',
      }),
  ),
})

export type DescribeKeyPhrasesDetectionJobRequestSchema = z.infer<
  typeof DescribeKeyPhrasesDetectionJobRequestSchema
>

export const PiiOutputDataConfigSchema = z
  .object({
    S3Uri: z.intersection(
      S3UriSchema,
      z
        .any()
        .meta({
          description:
            '<p>When you use the <code>PiiOutputDataConfig</code> object with asynchronous operations, you specify the Amazon S3 location where you want to write the output data. </p> <p> For a PII entity detection job, the output file is plain text, not a compressed archive. The output file name is the same as the input file, with <code>.out</code> appended at the end. </p>',
        }),
    ),
    KmsKeyId: z
      .intersection(
        KmsKeyIdSchema,
        z
          .any()
          .meta({
            description:
              'ID for the Amazon Web Services Key Management Service (KMS) key that Amazon Comprehend uses to encrypt the output results from an analysis job.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Provides configuration parameters for the output of PII entity detection jobs.',
  })

export type PiiOutputDataConfigSchema = z.infer<typeof PiiOutputDataConfigSchema>

export const ListOfPiiEntityTypesSchema = z.array(PiiEntityTypeSchema)

export type ListOfPiiEntityTypesSchema = z.infer<typeof ListOfPiiEntityTypesSchema>

export const PiiEntitiesDetectionMaskModeSchema = z.enum(['MASK', 'REPLACE_WITH_PII_ENTITY_TYPE'])

export type PiiEntitiesDetectionMaskModeSchema = z.infer<typeof PiiEntitiesDetectionMaskModeSchema>

export const MaskCharacterSchema = z
  .string()
  .regex(/[!@#$%&*]/)
  .length(1)

export type MaskCharacterSchema = z.infer<typeof MaskCharacterSchema>

export const RedactionConfigSchema = z
  .object({
    PiiEntityTypes: z
      .intersection(
        ListOfPiiEntityTypesSchema,
        z
          .any()
          .meta({
            description:
              'An array of the types of PII entities that Amazon Comprehend detects in the input text for your request.',
          }),
      )
      .exactOptional(),
    MaskMode: z
      .intersection(
        PiiEntitiesDetectionMaskModeSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether the PII entity is redacted with the mask character or the entity type.',
          }),
      )
      .exactOptional(),
    MaskCharacter: z
      .intersection(
        MaskCharacterSchema,
        z
          .any()
          .meta({
            description: 'A character that replaces each character in the redacted PII entity.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides configuration parameters for PII entity redaction.' })

export type RedactionConfigSchema = z.infer<typeof RedactionConfigSchema>

export const PiiEntitiesDetectionModeSchema = z.enum(['ONLY_REDACTION', 'ONLY_OFFSETS'])

export type PiiEntitiesDetectionModeSchema = z.infer<typeof PiiEntitiesDetectionModeSchema>

export const PiiEntitiesDetectionJobPropertiesSchema = z
  .object({
    JobId: z
      .intersection(
        JobIdSchema,
        z.any().meta({ description: 'The identifier assigned to the PII entities detection job.' }),
      )
      .exactOptional(),
    JobArn: z
      .intersection(
        ComprehendArnSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Amazon Resource Name (ARN) of the PII entities detection job. It is a unique, fully qualified identifier for the job. It includes the Amazon Web Services account, Amazon Web Services Region, and the job ID. The format of the ARN is as follows:</p> <p> <code>arn:&lt;partition&gt;:comprehend:&lt;region&gt;:&lt;account-id&gt;:pii-entities-detection-job/&lt;job-id&gt;</code> </p> <p>The following is an example job ARN:</p> <p> <code>arn:aws:comprehend:us-west-2:111122223333:pii-entities-detection-job/1234abcd12ab34cd56ef1234567890ab</code> </p>',
          }),
      )
      .exactOptional(),
    JobName: z
      .intersection(
        JobNameSchema,
        z.any().meta({ description: 'The name that you assigned the PII entities detection job.' }),
      )
      .exactOptional(),
    JobStatus: z
      .intersection(
        JobStatusSchema,
        z
          .any()
          .meta({
            description:
              'The current status of the PII entities detection job. If the status is <code>FAILED</code>, the <code>Message</code> field shows the reason for the failure.',
          }),
      )
      .exactOptional(),
    Message: z
      .intersection(
        AnyLengthStringSchema,
        z.any().meta({ description: 'A description of the status of a job.' }),
      )
      .exactOptional(),
    SubmitTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The time that the PII entities detection job was submitted for processing.',
          }),
      )
      .exactOptional(),
    EndTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time that the PII entities detection job completed.' }),
      )
      .exactOptional(),
    InputDataConfig: z
      .intersection(
        InputDataConfigSchema,
        z.any().meta({ description: 'The input properties for a PII entities detection job.' }),
      )
      .exactOptional(),
    OutputDataConfig: z
      .intersection(
        PiiOutputDataConfigSchema,
        z
          .any()
          .meta({
            description:
              'The output data configuration that you supplied when you created the PII entities detection job.',
          }),
      )
      .exactOptional(),
    RedactionConfig: z
      .intersection(
        RedactionConfigSchema,
        z
          .any()
          .meta({
            description:
              '<p>Provides configuration parameters for PII entity redaction.</p> <p>This parameter is required if you set the <code>Mode</code> parameter to <code>ONLY_REDACTION</code>. In that case, you must provide a <code>RedactionConfig</code> definition that includes the <code>PiiEntityTypes</code> parameter.</p>',
          }),
      )
      .exactOptional(),
    LanguageCode: z
      .intersection(
        LanguageCodeSchema,
        z.any().meta({ description: 'The language code of the input documents' }),
      )
      .exactOptional(),
    DataAccessRoleArn: z
      .intersection(
        IamRoleArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend read access to your input data.',
          }),
      )
      .exactOptional(),
    Mode: z
      .intersection(
        PiiEntitiesDetectionModeSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether the output provides the locations (offsets) of PII entities or a file in which PII entities are redacted.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides information about a PII entities detection job.' })

export type PiiEntitiesDetectionJobPropertiesSchema = z.infer<
  typeof PiiEntitiesDetectionJobPropertiesSchema
>

export const DescribePiiEntitiesDetectionJobResponseSchema = z.object({
  PiiEntitiesDetectionJobProperties: PiiEntitiesDetectionJobPropertiesSchema.exactOptional(),
})

export type DescribePiiEntitiesDetectionJobResponseSchema = z.infer<
  typeof DescribePiiEntitiesDetectionJobResponseSchema
>

export const DescribePiiEntitiesDetectionJobRequestSchema = z.object({
  JobId: z.intersection(
    JobIdSchema,
    z
      .any()
      .meta({
        description:
          'The identifier that Amazon Comprehend generated for the job. The operation returns this identifier in its response.',
      }),
  ),
})

export type DescribePiiEntitiesDetectionJobRequestSchema = z.infer<
  typeof DescribePiiEntitiesDetectionJobRequestSchema
>

export const DescribeResourcePolicyResponseSchema = z.object({
  ResourcePolicy: z
    .intersection(
      PolicySchema,
      z.any().meta({ description: 'The JSON body of the resource-based policy.' }),
    )
    .exactOptional(),
  CreationTime: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'The time at which the policy was created.' }),
    )
    .exactOptional(),
  LastModifiedTime: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'The time at which the policy was last modified.' }),
    )
    .exactOptional(),
  PolicyRevisionId: z
    .intersection(
      PolicyRevisionIdSchema,
      z
        .any()
        .meta({
          description:
            'The revision ID of the policy. Each time you modify a policy, Amazon Comprehend assigns a new revision ID, and it deletes the prior version of the policy.',
        }),
    )
    .exactOptional(),
})

export type DescribeResourcePolicyResponseSchema = z.infer<
  typeof DescribeResourcePolicyResponseSchema
>

export const DescribeResourcePolicyRequestSchema = z.object({
  ResourceArn: z.intersection(
    ComprehendModelArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the custom model version that has the resource policy.',
      }),
  ),
})

export type DescribeResourcePolicyRequestSchema = z.infer<
  typeof DescribeResourcePolicyRequestSchema
>

export const SentimentDetectionJobPropertiesSchema = z
  .object({
    JobId: z
      .intersection(
        JobIdSchema,
        z.any().meta({ description: 'The identifier assigned to the sentiment detection job.' }),
      )
      .exactOptional(),
    JobArn: z
      .intersection(
        ComprehendArnSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Amazon Resource Name (ARN) of the sentiment detection job. It is a unique, fully qualified identifier for the job. It includes the Amazon Web Services account, Amazon Web Services Region, and the job ID. The format of the ARN is as follows:</p> <p> <code>arn:&lt;partition&gt;:comprehend:&lt;region&gt;:&lt;account-id&gt;:sentiment-detection-job/&lt;job-id&gt;</code> </p> <p>The following is an example job ARN:</p> <p> <code>arn:aws:comprehend:us-west-2:111122223333:sentiment-detection-job/1234abcd12ab34cd56ef1234567890ab</code> </p>',
          }),
      )
      .exactOptional(),
    JobName: z
      .intersection(
        JobNameSchema,
        z.any().meta({ description: 'The name that you assigned to the sentiment detection job' }),
      )
      .exactOptional(),
    JobStatus: z
      .intersection(
        JobStatusSchema,
        z
          .any()
          .meta({
            description:
              'The current status of the sentiment detection job. If the status is <code>FAILED</code>, the <code>Messages</code> field shows the reason for the failure.',
          }),
      )
      .exactOptional(),
    Message: z
      .intersection(
        AnyLengthStringSchema,
        z.any().meta({ description: 'A description of the status of a job.' }),
      )
      .exactOptional(),
    SubmitTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'The time that the sentiment detection job was submitted for processing.',
          }),
      )
      .exactOptional(),
    EndTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time that the sentiment detection job ended.' }),
      )
      .exactOptional(),
    InputDataConfig: z
      .intersection(
        InputDataConfigSchema,
        z
          .any()
          .meta({
            description:
              'The input data configuration that you supplied when you created the sentiment detection job.',
          }),
      )
      .exactOptional(),
    OutputDataConfig: z
      .intersection(
        OutputDataConfigSchema,
        z
          .any()
          .meta({
            description:
              'The output data configuration that you supplied when you created the sentiment detection job.',
          }),
      )
      .exactOptional(),
    LanguageCode: z
      .intersection(
        LanguageCodeSchema,
        z.any().meta({ description: 'The language code of the input documents.' }),
      )
      .exactOptional(),
    DataAccessRoleArn: z
      .intersection(
        IamRoleArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend read access to your input data.',
          }),
      )
      .exactOptional(),
    VolumeKmsKeyId: z
      .intersection(
        KmsKeyIdSchema,
        z
          .any()
          .meta({
            description:
              '<p>ID for the Amazon Web Services Key Management Service (KMS) key that Amazon Comprehend uses to encrypt data on the storage volume attached to the ML compute instance(s) that process the analysis job. The VolumeKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    VpcConfig: z
      .intersection(
        VpcConfigSchema,
        z
          .any()
          .meta({
            description:
              ' Configuration parameters for a private Virtual Private Cloud (VPC) containing the resources you are using for your sentiment detection job. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html">Amazon VPC</a>. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides information about a sentiment detection job.' })

export type SentimentDetectionJobPropertiesSchema = z.infer<
  typeof SentimentDetectionJobPropertiesSchema
>

export const DescribeSentimentDetectionJobResponseSchema = z.object({
  SentimentDetectionJobProperties: z
    .intersection(
      SentimentDetectionJobPropertiesSchema,
      z
        .any()
        .meta({
          description:
            'An object that contains the properties associated with a sentiment detection job.',
        }),
    )
    .exactOptional(),
})

export type DescribeSentimentDetectionJobResponseSchema = z.infer<
  typeof DescribeSentimentDetectionJobResponseSchema
>

export const DescribeSentimentDetectionJobRequestSchema = z.object({
  JobId: z.intersection(
    JobIdSchema,
    z
      .any()
      .meta({
        description:
          'The identifier that Amazon Comprehend generated for the job. The operation returns this identifier in its response.',
      }),
  ),
})

export type DescribeSentimentDetectionJobRequestSchema = z.infer<
  typeof DescribeSentimentDetectionJobRequestSchema
>

export const TargetedSentimentDetectionJobPropertiesSchema = z
  .object({
    JobId: z
      .intersection(
        JobIdSchema,
        z
          .any()
          .meta({
            description: 'The identifier assigned to the targeted sentiment detection job.',
          }),
      )
      .exactOptional(),
    JobArn: z
      .intersection(
        ComprehendArnSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Amazon Resource Name (ARN) of the targeted sentiment detection job. It is a unique, fully qualified identifier for the job. It includes the Amazon Web Services account, Amazon Web Services Region, and the job ID. The format of the ARN is as follows:</p> <p> <code>arn:&lt;partition&gt;:comprehend:&lt;region&gt;:&lt;account-id&gt;:targeted-sentiment-detection-job/&lt;job-id&gt;</code> </p> <p>The following is an example job ARN:</p> <p> <code>arn:aws:comprehend:us-west-2:111122223333:targeted-sentiment-detection-job/1234abcd12ab34cd56ef1234567890ab</code> </p>',
          }),
      )
      .exactOptional(),
    JobName: z
      .intersection(
        JobNameSchema,
        z
          .any()
          .meta({
            description: 'The name that you assigned to the targeted sentiment detection job.',
          }),
      )
      .exactOptional(),
    JobStatus: z
      .intersection(
        JobStatusSchema,
        z
          .any()
          .meta({
            description:
              'The current status of the targeted sentiment detection job. If the status is <code>FAILED</code>, the <code>Messages</code> field shows the reason for the failure.',
          }),
      )
      .exactOptional(),
    Message: z
      .intersection(
        AnyLengthStringSchema,
        z.any().meta({ description: 'A description of the status of a job.' }),
      )
      .exactOptional(),
    SubmitTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The time that the targeted sentiment detection job was submitted for processing.',
          }),
      )
      .exactOptional(),
    EndTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time that the targeted sentiment detection job ended.' }),
      )
      .exactOptional(),
    InputDataConfig: InputDataConfigSchema.exactOptional(),
    OutputDataConfig: OutputDataConfigSchema.exactOptional(),
    LanguageCode: z
      .intersection(
        LanguageCodeSchema,
        z.any().meta({ description: 'The language code of the input documents.' }),
      )
      .exactOptional(),
    DataAccessRoleArn: z
      .intersection(
        IamRoleArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend read access to your input data.',
          }),
      )
      .exactOptional(),
    VolumeKmsKeyId: z
      .intersection(
        KmsKeyIdSchema,
        z
          .any()
          .meta({
            description:
              '<p>ID for the KMS key that Amazon Comprehend uses to encrypt the data on the storage volume attached to the ML compute instance(s) that process the targeted sentiment detection job. The VolumeKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    VpcConfig: VpcConfigSchema.exactOptional(),
  })
  .meta({ description: 'Provides information about a targeted sentiment detection job.' })

export type TargetedSentimentDetectionJobPropertiesSchema = z.infer<
  typeof TargetedSentimentDetectionJobPropertiesSchema
>

export const DescribeTargetedSentimentDetectionJobResponseSchema = z.object({
  TargetedSentimentDetectionJobProperties: z
    .intersection(
      TargetedSentimentDetectionJobPropertiesSchema,
      z
        .any()
        .meta({
          description:
            'An object that contains the properties associated with a targeted sentiment detection job.',
        }),
    )
    .exactOptional(),
})

export type DescribeTargetedSentimentDetectionJobResponseSchema = z.infer<
  typeof DescribeTargetedSentimentDetectionJobResponseSchema
>

export const DescribeTargetedSentimentDetectionJobRequestSchema = z.object({
  JobId: z.intersection(
    JobIdSchema,
    z
      .any()
      .meta({
        description:
          'The identifier that Amazon Comprehend generated for the job. The <code>StartTargetedSentimentDetectionJob</code> operation returns this identifier in its response.',
      }),
  ),
})

export type DescribeTargetedSentimentDetectionJobRequestSchema = z.infer<
  typeof DescribeTargetedSentimentDetectionJobRequestSchema
>

export const TopicsDetectionJobPropertiesSchema = z
  .object({
    JobId: z
      .intersection(
        JobIdSchema,
        z.any().meta({ description: 'The identifier assigned to the topic detection job.' }),
      )
      .exactOptional(),
    JobArn: z
      .intersection(
        ComprehendArnSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Amazon Resource Name (ARN) of the topics detection job. It is a unique, fully qualified identifier for the job. It includes the Amazon Web Services account, Amazon Web Services Region, and the job ID. The format of the ARN is as follows:</p> <p> <code>arn:&lt;partition&gt;:comprehend:&lt;region&gt;:&lt;account-id&gt;:topics-detection-job/&lt;job-id&gt;</code> </p> <p>The following is an example job ARN:</p> <p> <code>arn:aws:comprehend:us-west-2:111122223333:topics-detection-job/1234abcd12ab34cd56ef1234567890ab</code> </p>',
          }),
      )
      .exactOptional(),
    JobName: z
      .intersection(
        JobNameSchema,
        z.any().meta({ description: 'The name of the topic detection job.' }),
      )
      .exactOptional(),
    JobStatus: z
      .intersection(
        JobStatusSchema,
        z
          .any()
          .meta({
            description:
              'The current status of the topic detection job. If the status is <code>Failed</code>, the reason for the failure is shown in the <code>Message</code> field.',
          }),
      )
      .exactOptional(),
    Message: z
      .intersection(
        AnyLengthStringSchema,
        z.any().meta({ description: 'A description for the status of a job.' }),
      )
      .exactOptional(),
    SubmitTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'The time that the topic detection job was submitted for processing.',
          }),
      )
      .exactOptional(),
    EndTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time that the topic detection job was completed.' }),
      )
      .exactOptional(),
    InputDataConfig: z
      .intersection(
        InputDataConfigSchema,
        z
          .any()
          .meta({
            description:
              'The input data configuration supplied when you created the topic detection job.',
          }),
      )
      .exactOptional(),
    OutputDataConfig: z
      .intersection(
        OutputDataConfigSchema,
        z
          .any()
          .meta({
            description:
              'The output data configuration supplied when you created the topic detection job.',
          }),
      )
      .exactOptional(),
    NumberOfTopics: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The number of topics to detect supplied when you created the topic detection job. The default is 10. ',
          }),
      )
      .exactOptional(),
    DataAccessRoleArn: z
      .intersection(
        IamRoleArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend read access to your job data. ',
          }),
      )
      .exactOptional(),
    VolumeKmsKeyId: z
      .intersection(
        KmsKeyIdSchema,
        z
          .any()
          .meta({
            description:
              '<p>ID for the Amazon Web Services Key Management Service (KMS) key that Amazon Comprehend uses to encrypt data on the storage volume attached to the ML compute instance(s) that process the analysis job. The VolumeKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    VpcConfig: z
      .intersection(
        VpcConfigSchema,
        z
          .any()
          .meta({
            description:
              'Configuration parameters for a private Virtual Private Cloud (VPC) containing the resources you are using for your topic detection job. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html">Amazon VPC</a>. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides information about a topic detection job.' })

export type TopicsDetectionJobPropertiesSchema = z.infer<typeof TopicsDetectionJobPropertiesSchema>

export const DescribeTopicsDetectionJobResponseSchema = z.object({
  TopicsDetectionJobProperties: z
    .intersection(
      TopicsDetectionJobPropertiesSchema,
      z.any().meta({ description: 'The list of properties for the requested job.' }),
    )
    .exactOptional(),
})

export type DescribeTopicsDetectionJobResponseSchema = z.infer<
  typeof DescribeTopicsDetectionJobResponseSchema
>

export const DescribeTopicsDetectionJobRequestSchema = z.object({
  JobId: z.intersection(
    JobIdSchema,
    z.any().meta({ description: 'The identifier assigned by the user to the detection job.' }),
  ),
})

export type DescribeTopicsDetectionJobRequestSchema = z.infer<
  typeof DescribeTopicsDetectionJobRequestSchema
>

export const DetectDominantLanguageResponseSchema = z.object({
  Languages: z
    .intersection(
      ListOfDominantLanguagesSchema,
      z
        .any()
        .meta({
          description:
            '<p>Array of languages that Amazon Comprehend detected in the input text. The array is sorted in descending order of the score (the dominant language is always the first element in the array).</p> <p>For each language, the response returns the RFC 5646 language code and the level of confidence that Amazon Comprehend has in the accuracy of its inference. For more information about RFC 5646, see <a href="https://tools.ietf.org/html/rfc5646">Tags for Identifying Languages</a> on the <i>IETF Tools</i> web site.</p>',
        }),
    )
    .exactOptional(),
})

export type DetectDominantLanguageResponseSchema = z.infer<
  typeof DetectDominantLanguageResponseSchema
>

export const DetectDominantLanguageRequestSchema = z.object({
  Text: z.intersection(
    CustomerInputStringSchema,
    z
      .any()
      .meta({
        description:
          'A UTF-8 text string. The string must contain at least 20 characters. The maximum string size is 100 KB.',
      }),
  ),
})

export type DetectDominantLanguageRequestSchema = z.infer<
  typeof DetectDominantLanguageRequestSchema
>

export const BlockTypeSchema = z.enum(['LINE', 'WORD'])

export type BlockTypeSchema = z.infer<typeof BlockTypeSchema>

export const BoundingBoxSchema = z
  .object({
    Height: z
      .intersection(
        FloatSchema,
        z
          .any()
          .meta({
            description:
              'The height of the bounding box as a ratio of the overall document page height.',
          }),
      )
      .exactOptional(),
    Left: z
      .intersection(
        FloatSchema,
        z
          .any()
          .meta({
            description:
              'The left coordinate of the bounding box as a ratio of overall document page width.',
          }),
      )
      .exactOptional(),
    Top: z
      .intersection(
        FloatSchema,
        z
          .any()
          .meta({
            description:
              'The top coordinate of the bounding box as a ratio of overall document page height.',
          }),
      )
      .exactOptional(),
    Width: z
      .intersection(
        FloatSchema,
        z
          .any()
          .meta({
            description:
              'The width of the bounding box as a ratio of the overall document page width.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The bounding box around the detected page or around an element on a document page. The left (x-coordinate) and top (y-coordinate) are coordinates that represent the top and left sides of the bounding box. Note that the upper-left corner of the image is the origin (0,0). </p> <p>For additional information, see <a href="https://docs.aws.amazon.com/textract/latest/dg/API_BoundingBox.html">BoundingBox</a> in the Amazon Textract API reference.</p>',
  })

export type BoundingBoxSchema = z.infer<typeof BoundingBoxSchema>

export const PointSchema = z
  .object({
    X: z
      .intersection(
        FloatSchema,
        z.any().meta({ description: 'The value of the X coordinate for a point on a polygon' }),
      )
      .exactOptional(),
    Y: z
      .intersection(
        FloatSchema,
        z.any().meta({ description: 'The value of the Y coordinate for a point on a polygon' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The X and Y coordinates of a point on a document page.</p> <p>For additional information, see <a href="https://docs.aws.amazon.com/textract/latest/dg/API_Point.html">Point</a> in the Amazon Textract API reference.</p>',
  })

export type PointSchema = z.infer<typeof PointSchema>

export const PolygonSchema = z.array(PointSchema)

export type PolygonSchema = z.infer<typeof PolygonSchema>

export const GeometrySchema = z
  .object({
    BoundingBox: z
      .intersection(
        BoundingBoxSchema,
        z
          .any()
          .meta({
            description:
              'An axis-aligned coarse representation of the location of the recognized item on the document page.',
          }),
      )
      .exactOptional(),
    Polygon: z
      .intersection(
        PolygonSchema,
        z
          .any()
          .meta({
            description:
              'Within the bounding box, a fine-grained polygon around the recognized item.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Information about the location of items on a document page.</p> <p>For additional information, see <a href="https://docs.aws.amazon.com/textract/latest/dg/API_Geometry.html">Geometry</a> in the Amazon Textract API reference.</p>',
  })

export type GeometrySchema = z.infer<typeof GeometrySchema>

export const StringListSchema = z.array(StringSchema)

export type StringListSchema = z.infer<typeof StringListSchema>

export const RelationshipTypeSchema = z.literal('CHILD')

export type RelationshipTypeSchema = z.infer<typeof RelationshipTypeSchema>

export const RelationshipsListItemSchema = z
  .object({
    Ids: z
      .intersection(
        StringListSchema,
        z.any().meta({ description: 'Identifers of the child blocks.' }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        RelationshipTypeSchema,
        z.any().meta({ description: 'Only supported relationship is a child relationship.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'List of child blocks for the current block.' })

export type RelationshipsListItemSchema = z.infer<typeof RelationshipsListItemSchema>

export const ListOfRelationshipsSchema = z.array(RelationshipsListItemSchema)

export type ListOfRelationshipsSchema = z.infer<typeof ListOfRelationshipsSchema>

export const BlockSchema = z
  .object({
    Id: z
      .intersection(StringSchema, z.any().meta({ description: 'Unique identifier for the block.' }))
      .exactOptional(),
    BlockType: z
      .intersection(
        BlockTypeSchema,
        z
          .any()
          .meta({
            description:
              "<p>The block represents a line of text or one word of text.</p> <ul> <li> <p>WORD - A word that's detected on a document page. A word is one or more ISO basic Latin script characters that aren't separated by spaces.</p> </li> <li> <p>LINE - A string of tab-delimited, contiguous words that are detected on a document page</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    Text: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The word or line of text extracted from the block.' }),
      )
      .exactOptional(),
    Page: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'Page number where the block appears.' }),
      )
      .exactOptional(),
    Geometry: z
      .intersection(
        GeometrySchema,
        z
          .any()
          .meta({
            description: 'Co-ordinates of the rectangle or polygon that contains the text.',
          }),
      )
      .exactOptional(),
    Relationships: z
      .intersection(
        ListOfRelationshipsSchema,
        z
          .any()
          .meta({
            description:
              "A list of child blocks of the current block. For example, a LINE object has child blocks for each WORD block that's part of the line of text. ",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Information about each word or line of text in the input document.</p> <p>For additional information, see <a href="https://docs.aws.amazon.com/textract/latest/dg/API_Block.html">Block</a> in the Amazon Textract API reference.</p>',
  })

export type BlockSchema = z.infer<typeof BlockSchema>

export const ListOfBlocksSchema = z.array(BlockSchema)

export type ListOfBlocksSchema = z.infer<typeof ListOfBlocksSchema>

export const DetectEntitiesResponseSchema = z.object({
  Entities: z
    .intersection(
      ListOfEntitiesSchema,
      z
        .any()
        .meta({
          description:
            '<p>A collection of entities identified in the input text. For each entity, the response provides the entity text, entity type, where the entity text begins and ends, and the level of confidence that Amazon Comprehend has in the detection. </p> <p>If your request uses a custom entity recognition model, Amazon Comprehend detects the entities that the model is trained to recognize. Otherwise, it detects the default entity types. For a list of default entity types, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/how-entities.html">Entities</a> in the Comprehend Developer Guide. </p>',
        }),
    )
    .exactOptional(),
  DocumentMetadata: z
    .intersection(
      DocumentMetadataSchema,
      z
        .any()
        .meta({
          description:
            'Information about the document, discovered during text extraction. This field is present in the response only if your request used the <code>Byte</code> parameter. ',
        }),
    )
    .exactOptional(),
  DocumentType: z
    .intersection(
      ListOfDocumentTypeSchema,
      z
        .any()
        .meta({
          description:
            'The document type for each page in the input document. This field is present in the response only if your request used the <code>Byte</code> parameter. ',
        }),
    )
    .exactOptional(),
  Blocks: z
    .intersection(
      ListOfBlocksSchema,
      z
        .any()
        .meta({
          description:
            '<p>Information about each block of text in the input document. Blocks are nested. A page block contains a block for each line of text, which contains a block for each word. </p> <p>The <code>Block</code> content for a Word input document does not include a <code>Geometry</code> field.</p> <p>The <code>Block</code> field is not present in the response for plain-text inputs.</p>',
        }),
    )
    .exactOptional(),
  Errors: z
    .intersection(
      ListOfErrorsSchema,
      z
        .any()
        .meta({
          description:
            'Page-level errors that the system detected while processing the input document. The field is empty if the system encountered no errors.',
        }),
    )
    .exactOptional(),
})

export type DetectEntitiesResponseSchema = z.infer<typeof DetectEntitiesResponseSchema>

export const EntityRecognizerEndpointArnSchema = z
  .string()
  .regex(
    /arn:aws(-[^:]+)?:comprehend:[a-zA-Z0-9-]*:[0-9]{12}:entity-recognizer-endpoint\/[a-zA-Z0-9](-*[a-zA-Z0-9])*/,
  )
  .max(256)

export type EntityRecognizerEndpointArnSchema = z.infer<typeof EntityRecognizerEndpointArnSchema>

export const DetectEntitiesRequestSchema = z.object({
  Text: z
    .intersection(
      CustomerInputStringSchema,
      z
        .any()
        .meta({
          description:
            'A UTF-8 text string. The maximum string size is 100 KB. If you enter text using this parameter, do not use the <code>Bytes</code> parameter.',
        }),
    )
    .exactOptional(),
  LanguageCode: z
    .intersection(
      LanguageCodeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The language of the input documents. You can specify any of the primary languages supported by Amazon Comprehend. If your request includes the endpoint for a custom entity recognition model, Amazon Comprehend uses the language of your custom model, and it ignores any language code that you specify here.</p> <p>All input documents must be in the same language.</p>',
        }),
    )
    .exactOptional(),
  EndpointArn: z
    .intersection(
      EntityRecognizerEndpointArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name of an endpoint that is associated with a custom entity recognition model. Provide an endpoint if you want to detect entities by using your own custom model instead of the default model that is used by Amazon Comprehend.</p> <p>If you specify an endpoint, Amazon Comprehend uses the language of your custom model, and it ignores any language code that you provide in your request.</p> <p>For information about endpoints, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/manage-endpoints.html">Managing endpoints</a>.</p>',
        }),
    )
    .exactOptional(),
  Bytes: z
    .intersection(
      SemiStructuredDocumentBlobSchema,
      z
        .any()
        .meta({
          description:
            '<p>This field applies only when you use a custom entity recognition model that was trained with PDF annotations. For other cases, enter your text input in the <code>Text</code> field.</p> <p> Use the <code>Bytes</code> parameter to input a text, PDF, Word or image file. Using a plain-text file in the <code>Bytes</code> parameter is equivelent to using the <code>Text</code> parameter (the <code>Entities</code> field in the response is identical).</p> <p>You can also use the <code>Bytes</code> parameter to input an Amazon Textract <code>DetectDocumentText</code> or <code>AnalyzeDocument</code> output file.</p> <p>Provide the input document as a sequence of base64-encoded bytes. If your code uses an Amazon Web Services SDK to detect entities, the SDK may encode the document file bytes for you. </p> <p>The maximum length of this field depends on the input document type. For details, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/idp-inputs-sync.html"> Inputs for real-time custom analysis</a> in the Comprehend Developer Guide. </p> <p>If you use the <code>Bytes</code> parameter, do not use the <code>Text</code> parameter.</p>',
        }),
    )
    .exactOptional(),
  DocumentReaderConfig: z
    .intersection(
      DocumentReaderConfigSchema,
      z
        .any()
        .meta({
          description:
            'Provides configuration parameters to override the default actions for extracting text from PDF documents and image files.',
        }),
    )
    .exactOptional(),
})

export type DetectEntitiesRequestSchema = z.infer<typeof DetectEntitiesRequestSchema>

export const DetectKeyPhrasesResponseSchema = z.object({
  KeyPhrases: z
    .intersection(
      ListOfKeyPhrasesSchema,
      z
        .any()
        .meta({
          description:
            'A collection of key phrases that Amazon Comprehend identified in the input text. For each key phrase, the response provides the text of the key phrase, where the key phrase begins and ends, and the level of confidence that Amazon Comprehend has in the accuracy of the detection. ',
        }),
    )
    .exactOptional(),
})

export type DetectKeyPhrasesResponseSchema = z.infer<typeof DetectKeyPhrasesResponseSchema>

export const DetectKeyPhrasesRequestSchema = z.object({
  Text: z.intersection(
    CustomerInputStringSchema,
    z
      .any()
      .meta({
        description:
          'A UTF-8 text string. The string must contain less than 100 KB of UTF-8 encoded characters.',
      }),
  ),
  LanguageCode: z.intersection(
    LanguageCodeSchema,
    z
      .any()
      .meta({
        description:
          'The language of the input documents. You can specify any of the primary languages supported by Amazon Comprehend. All documents must be in the same language.',
      }),
  ),
})

export type DetectKeyPhrasesRequestSchema = z.infer<typeof DetectKeyPhrasesRequestSchema>

export const PiiEntitySchema = z
  .object({
    Score: z
      .intersection(
        FloatSchema,
        z
          .any()
          .meta({
            description:
              'The level of confidence that Amazon Comprehend has in the accuracy of the detection.',
          }),
      )
      .exactOptional(),
    Type: z
      .intersection(PiiEntityTypeSchema, z.any().meta({ description: "The entity's type." }))
      .exactOptional(),
    BeginOffset: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The zero-based offset from the beginning of the source text to the first character in the entity.',
          }),
      )
      .exactOptional(),
    EndOffset: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The zero-based offset from the beginning of the source text to the last character in the entity.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides information about a PII entity.' })

export type PiiEntitySchema = z.infer<typeof PiiEntitySchema>

export const ListOfPiiEntitiesSchema = z.array(PiiEntitySchema)

export type ListOfPiiEntitiesSchema = z.infer<typeof ListOfPiiEntitiesSchema>

export const DetectPiiEntitiesResponseSchema = z.object({
  Entities: z
    .intersection(
      ListOfPiiEntitiesSchema,
      z
        .any()
        .meta({
          description:
            'A collection of PII entities identified in the input text. For each entity, the response provides the entity type, where the entity text begins and ends, and the level of confidence that Amazon Comprehend has in the detection.',
        }),
    )
    .exactOptional(),
})

export type DetectPiiEntitiesResponseSchema = z.infer<typeof DetectPiiEntitiesResponseSchema>

export const DetectPiiEntitiesRequestSchema = z.object({
  Text: z.intersection(
    StringSchema,
    z.any().meta({ description: 'A UTF-8 text string. The maximum string size is 100 KB.' }),
  ),
  LanguageCode: z.intersection(
    LanguageCodeSchema,
    z
      .any()
      .meta({
        description:
          'The language of the input documents. Currently, English is the only valid language.',
      }),
  ),
})

export type DetectPiiEntitiesRequestSchema = z.infer<typeof DetectPiiEntitiesRequestSchema>

export const DetectSentimentResponseSchema = z.object({
  Sentiment: z
    .intersection(
      SentimentTypeSchema,
      z
        .any()
        .meta({
          description:
            'The inferred sentiment that Amazon Comprehend has the highest level of confidence in.',
        }),
    )
    .exactOptional(),
  SentimentScore: z
    .intersection(
      SentimentScoreSchema,
      z
        .any()
        .meta({
          description:
            'An object that lists the sentiments, and their corresponding confidence levels.',
        }),
    )
    .exactOptional(),
})

export type DetectSentimentResponseSchema = z.infer<typeof DetectSentimentResponseSchema>

export const DetectSentimentRequestSchema = z.object({
  Text: z.intersection(
    CustomerInputStringSchema,
    z.any().meta({ description: 'A UTF-8 text string. The maximum string size is 5 KB.' }),
  ),
  LanguageCode: z.intersection(
    LanguageCodeSchema,
    z
      .any()
      .meta({
        description:
          'The language of the input documents. You can specify any of the primary languages supported by Amazon Comprehend. All documents must be in the same language.',
      }),
  ),
})

export type DetectSentimentRequestSchema = z.infer<typeof DetectSentimentRequestSchema>

export const DetectSyntaxResponseSchema = z.object({
  SyntaxTokens: z
    .intersection(
      ListOfSyntaxTokensSchema,
      z
        .any()
        .meta({
          description:
            'A collection of syntax tokens describing the text. For each token, the response provides the text, the token type, where the text begins and ends, and the level of confidence that Amazon Comprehend has that the token is correct. For a list of token types, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/how-syntax.html">Syntax</a> in the Comprehend Developer Guide. ',
        }),
    )
    .exactOptional(),
})

export type DetectSyntaxResponseSchema = z.infer<typeof DetectSyntaxResponseSchema>

export const DetectSyntaxRequestSchema = z.object({
  Text: z.intersection(
    CustomerInputStringSchema,
    z.any().meta({ description: 'A UTF-8 string. The maximum string size is 5 KB.' }),
  ),
  LanguageCode: z.intersection(
    SyntaxLanguageCodeSchema,
    z
      .any()
      .meta({
        description:
          'The language code of the input documents. You can specify any of the following languages supported by Amazon Comprehend: German ("de"), English ("en"), Spanish ("es"), French ("fr"), Italian ("it"), or Portuguese ("pt").',
      }),
  ),
})

export type DetectSyntaxRequestSchema = z.infer<typeof DetectSyntaxRequestSchema>

export const DetectTargetedSentimentResponseSchema = z.object({
  Entities: z
    .intersection(
      ListOfTargetedSentimentEntitiesSchema,
      z
        .any()
        .meta({
          description:
            'Targeted sentiment analysis for each of the entities identified in the input text.',
        }),
    )
    .exactOptional(),
})

export type DetectTargetedSentimentResponseSchema = z.infer<
  typeof DetectTargetedSentimentResponseSchema
>

export const DetectTargetedSentimentRequestSchema = z.object({
  Text: z.intersection(
    CustomerInputStringSchema,
    z.any().meta({ description: 'A UTF-8 text string. The maximum string length is 5 KB.' }),
  ),
  LanguageCode: z.intersection(
    LanguageCodeSchema,
    z
      .any()
      .meta({
        description:
          'The language of the input documents. Currently, English is the only supported language.',
      }),
  ),
})

export type DetectTargetedSentimentRequestSchema = z.infer<
  typeof DetectTargetedSentimentRequestSchema
>

export const ImportModelResponseSchema = z.object({
  ModelArn: z
    .intersection(
      ComprehendModelArnSchema,
      z
        .any()
        .meta({
          description: 'The Amazon Resource Name (ARN) of the custom model being imported.',
        }),
    )
    .exactOptional(),
})

export type ImportModelResponseSchema = z.infer<typeof ImportModelResponseSchema>

export const ImportModelRequestSchema = z.object({
  SourceModelArn: z.intersection(
    ComprehendModelArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the custom model to import.' }),
  ),
  ModelName: z
    .intersection(
      ComprehendArnNameSchema,
      z
        .any()
        .meta({
          description:
            'The name to assign to the custom model that is created in Amazon Comprehend by this import.',
        }),
    )
    .exactOptional(),
  VersionName: z
    .intersection(
      VersionNameSchema,
      z
        .any()
        .meta({
          description:
            'The version name given to the custom model that is created by this import. Version names can have a maximum of 256 characters. Alphanumeric characters, hyphens (-) and underscores (_) are allowed. The version name must be unique among all models with the same classifier name in the account/Region.',
        }),
    )
    .exactOptional(),
  ModelKmsKeyId: z
    .intersection(
      KmsKeyIdSchema,
      z
        .any()
        .meta({
          description:
            '<p>ID for the KMS key that Amazon Comprehend uses to encrypt trained custom models. The ModelKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
        }),
    )
    .exactOptional(),
  DataAccessRoleArn: z
    .intersection(
      IamRoleArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend permission to use Amazon Key Management Service (KMS) to encrypt or decrypt the custom model.',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            'Tags to associate with the custom model that is created by this import. A tag is a key-value pair that adds as a metadata to a resource used by Amazon Comprehend. For example, a tag with "Sales" as the key might be added to a resource to indicate its use by the sales department.',
        }),
    )
    .exactOptional(),
})

export type ImportModelRequestSchema = z.infer<typeof ImportModelRequestSchema>

export const DatasetPropertiesListSchema = z.array(DatasetPropertiesSchema)

export type DatasetPropertiesListSchema = z.infer<typeof DatasetPropertiesListSchema>

export const ListDatasetsResponseSchema = z.object({
  DatasetPropertiesList: z
    .intersection(
      DatasetPropertiesListSchema,
      z.any().meta({ description: 'The dataset properties list.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'Identifies the next page of results to return.' }),
    )
    .exactOptional(),
})

export type ListDatasetsResponseSchema = z.infer<typeof ListDatasetsResponseSchema>

export const DatasetFilterSchema = z
  .object({
    Status: z
      .intersection(
        DatasetStatusSchema,
        z.any().meta({ description: 'Filter the datasets based on the dataset status.' }),
      )
      .exactOptional(),
    DatasetType: z
      .intersection(
        DatasetTypeSchema,
        z.any().meta({ description: 'Filter the datasets based on the dataset type.' }),
      )
      .exactOptional(),
    CreationTimeAfter: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'Filter the datasets to include datasets created after the specified time.',
          }),
      )
      .exactOptional(),
    CreationTimeBefore: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'Filter the datasets to include datasets created before the specified time.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Filter the datasets based on creation time or dataset status.' })

export type DatasetFilterSchema = z.infer<typeof DatasetFilterSchema>

export const MaxResultsIntegerSchema = z.int().min(1).max(500)

export type MaxResultsIntegerSchema = z.infer<typeof MaxResultsIntegerSchema>

export const ListDatasetsRequestSchema = z.object({
  FlywheelArn: z
    .intersection(
      ComprehendFlywheelArnSchema,
      z.any().meta({ description: 'The Amazon Resource Number (ARN) of the flywheel.' }),
    )
    .exactOptional(),
  Filter: z
    .intersection(
      DatasetFilterSchema,
      z.any().meta({ description: 'Filters the datasets to be returned in the response.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'Identifies the next page of results to return.' }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsIntegerSchema,
      z
        .any()
        .meta({
          description: 'Maximum number of results to return in a response. The default is 100.',
        }),
    )
    .exactOptional(),
})

export type ListDatasetsRequestSchema = z.infer<typeof ListDatasetsRequestSchema>

export const InvalidFilterExceptionSchema = z.any()

export type InvalidFilterExceptionSchema = z.infer<typeof InvalidFilterExceptionSchema>

export const DocumentClassificationJobPropertiesListSchema = z.array(
  DocumentClassificationJobPropertiesSchema,
)

export type DocumentClassificationJobPropertiesListSchema = z.infer<
  typeof DocumentClassificationJobPropertiesListSchema
>

export const ListDocumentClassificationJobsResponseSchema = z.object({
  DocumentClassificationJobPropertiesList: z
    .intersection(
      DocumentClassificationJobPropertiesListSchema,
      z.any().meta({ description: 'A list containing the properties of each job returned.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'Identifies the next page of results to return.' }),
    )
    .exactOptional(),
})

export type ListDocumentClassificationJobsResponseSchema = z.infer<
  typeof ListDocumentClassificationJobsResponseSchema
>

export const DocumentClassificationJobFilterSchema = z
  .object({
    JobName: z
      .intersection(JobNameSchema, z.any().meta({ description: 'Filters on the name of the job.' }))
      .exactOptional(),
    JobStatus: z
      .intersection(
        JobStatusSchema,
        z
          .any()
          .meta({
            description:
              'Filters the list based on job status. Returns only jobs with the specified status.',
          }),
      )
      .exactOptional(),
    SubmitTimeBefore: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'Filters the list of jobs based on the time that the job was submitted for processing. Returns only jobs submitted before the specified time. Jobs are returned in ascending order, oldest to newest.',
          }),
      )
      .exactOptional(),
    SubmitTimeAfter: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'Filters the list of jobs based on the time that the job was submitted for processing. Returns only jobs submitted after the specified time. Jobs are returned in descending order, newest to oldest.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information for filtering a list of document classification jobs. For more information, see the operation. You can provide only one filter parameter in each request.',
  })

export type DocumentClassificationJobFilterSchema = z.infer<
  typeof DocumentClassificationJobFilterSchema
>

export const ListDocumentClassificationJobsRequestSchema = z.object({
  Filter: z
    .intersection(
      DocumentClassificationJobFilterSchema,
      z
        .any()
        .meta({
          description:
            'Filters the jobs that are returned. You can filter jobs on their names, status, or the date and time that they were submitted. You can only set one filter at a time.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'Identifies the next page of results to return.' }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsIntegerSchema,
      z
        .any()
        .meta({
          description: 'The maximum number of results to return in each page. The default is 100.',
        }),
    )
    .exactOptional(),
})

export type ListDocumentClassificationJobsRequestSchema = z.infer<
  typeof ListDocumentClassificationJobsRequestSchema
>

export const DocumentClassifierSummarySchema = z
  .object({
    DocumentClassifierName: z
      .intersection(
        ComprehendArnNameSchema,
        z.any().meta({ description: 'The name that you assigned the document classifier.' }),
      )
      .exactOptional(),
    NumberOfVersions: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The number of versions you created.' }),
      )
      .exactOptional(),
    LatestVersionCreatedAt: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The time that the latest document classifier version was submitted for processing.',
          }),
      )
      .exactOptional(),
    LatestVersionName: z
      .intersection(
        VersionNameSchema,
        z
          .any()
          .meta({
            description: 'The version name you assigned to the latest document classifier version.',
          }),
      )
      .exactOptional(),
    LatestVersionStatus: z
      .intersection(
        ModelStatusSchema,
        z
          .any()
          .meta({ description: 'Provides the status of the latest document classifier version.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes information about a document classifier and its versions.' })

export type DocumentClassifierSummarySchema = z.infer<typeof DocumentClassifierSummarySchema>

export const DocumentClassifierSummariesListSchema = z.array(DocumentClassifierSummarySchema)

export type DocumentClassifierSummariesListSchema = z.infer<
  typeof DocumentClassifierSummariesListSchema
>

export const ListDocumentClassifierSummariesResponseSchema = z.object({
  DocumentClassifierSummariesList: z
    .intersection(
      DocumentClassifierSummariesListSchema,
      z.any().meta({ description: 'The list of summaries of document classifiers.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'Identifies the next page of results to return.' }),
    )
    .exactOptional(),
})

export type ListDocumentClassifierSummariesResponseSchema = z.infer<
  typeof ListDocumentClassifierSummariesResponseSchema
>

export const ListDocumentClassifierSummariesRequestSchema = z.object({
  NextToken: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'Identifies the next page of results to return.' }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsIntegerSchema,
      z
        .any()
        .meta({
          description: 'The maximum number of results to return on each page. The default is 100.',
        }),
    )
    .exactOptional(),
})

export type ListDocumentClassifierSummariesRequestSchema = z.infer<
  typeof ListDocumentClassifierSummariesRequestSchema
>

export const DocumentClassifierPropertiesListSchema = z.array(DocumentClassifierPropertiesSchema)

export type DocumentClassifierPropertiesListSchema = z.infer<
  typeof DocumentClassifierPropertiesListSchema
>

export const ListDocumentClassifiersResponseSchema = z.object({
  DocumentClassifierPropertiesList: z
    .intersection(
      DocumentClassifierPropertiesListSchema,
      z.any().meta({ description: 'A list containing the properties of each job returned.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'Identifies the next page of results to return.' }),
    )
    .exactOptional(),
})

export type ListDocumentClassifiersResponseSchema = z.infer<
  typeof ListDocumentClassifiersResponseSchema
>

export const DocumentClassifierFilterSchema = z
  .object({
    Status: z
      .intersection(
        ModelStatusSchema,
        z.any().meta({ description: 'Filters the list of classifiers based on status.' }),
      )
      .exactOptional(),
    DocumentClassifierName: z
      .intersection(
        ComprehendArnNameSchema,
        z.any().meta({ description: 'The name that you assigned to the document classifier' }),
      )
      .exactOptional(),
    SubmitTimeBefore: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'Filters the list of classifiers based on the time that the classifier was submitted for processing. Returns only classifiers submitted before the specified time. Classifiers are returned in ascending order, oldest to newest.',
          }),
      )
      .exactOptional(),
    SubmitTimeAfter: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'Filters the list of classifiers based on the time that the classifier was submitted for processing. Returns only classifiers submitted after the specified time. Classifiers are returned in descending order, newest to oldest.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information for filtering a list of document classifiers. You can only specify one filtering parameter in a request. For more information, see the <code>ListDocumentClassifiers</code> operation.',
  })

export type DocumentClassifierFilterSchema = z.infer<typeof DocumentClassifierFilterSchema>

export const ListDocumentClassifiersRequestSchema = z.object({
  Filter: z
    .intersection(
      DocumentClassifierFilterSchema,
      z
        .any()
        .meta({
          description:
            'Filters the jobs that are returned. You can filter jobs on their name, status, or the date and time that they were submitted. You can only set one filter at a time.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'Identifies the next page of results to return.' }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsIntegerSchema,
      z
        .any()
        .meta({
          description: 'The maximum number of results to return in each page. The default is 100.',
        }),
    )
    .exactOptional(),
})

export type ListDocumentClassifiersRequestSchema = z.infer<
  typeof ListDocumentClassifiersRequestSchema
>

export const DominantLanguageDetectionJobPropertiesListSchema = z.array(
  DominantLanguageDetectionJobPropertiesSchema,
)

export type DominantLanguageDetectionJobPropertiesListSchema = z.infer<
  typeof DominantLanguageDetectionJobPropertiesListSchema
>

export const ListDominantLanguageDetectionJobsResponseSchema = z.object({
  DominantLanguageDetectionJobPropertiesList: z
    .intersection(
      DominantLanguageDetectionJobPropertiesListSchema,
      z
        .any()
        .meta({ description: 'A list containing the properties of each job that is returned.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'Identifies the next page of results to return.' }),
    )
    .exactOptional(),
})

export type ListDominantLanguageDetectionJobsResponseSchema = z.infer<
  typeof ListDominantLanguageDetectionJobsResponseSchema
>

export const DominantLanguageDetectionJobFilterSchema = z
  .object({
    JobName: z
      .intersection(JobNameSchema, z.any().meta({ description: 'Filters on the name of the job.' }))
      .exactOptional(),
    JobStatus: z
      .intersection(
        JobStatusSchema,
        z
          .any()
          .meta({
            description:
              'Filters the list of jobs based on job status. Returns only jobs with the specified status.',
          }),
      )
      .exactOptional(),
    SubmitTimeBefore: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'Filters the list of jobs based on the time that the job was submitted for processing. Returns only jobs submitted before the specified time. Jobs are returned in ascending order, oldest to newest.',
          }),
      )
      .exactOptional(),
    SubmitTimeAfter: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'Filters the list of jobs based on the time that the job was submitted for processing. Returns only jobs submitted after the specified time. Jobs are returned in descending order, newest to oldest.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information for filtering a list of dominant language detection jobs. For more information, see the operation.',
  })

export type DominantLanguageDetectionJobFilterSchema = z.infer<
  typeof DominantLanguageDetectionJobFilterSchema
>

export const ListDominantLanguageDetectionJobsRequestSchema = z.object({
  Filter: z
    .intersection(
      DominantLanguageDetectionJobFilterSchema,
      z
        .any()
        .meta({
          description:
            'Filters that jobs that are returned. You can filter jobs on their name, status, or the date and time that they were submitted. You can only set one filter at a time.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'Identifies the next page of results to return.' }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsIntegerSchema,
      z
        .any()
        .meta({
          description: 'The maximum number of results to return in each page. The default is 100.',
        }),
    )
    .exactOptional(),
})

export type ListDominantLanguageDetectionJobsRequestSchema = z.infer<
  typeof ListDominantLanguageDetectionJobsRequestSchema
>

export const EndpointPropertiesListSchema = z.array(EndpointPropertiesSchema)

export type EndpointPropertiesListSchema = z.infer<typeof EndpointPropertiesListSchema>

export const ListEndpointsResponseSchema = z.object({
  EndpointPropertiesList: z
    .intersection(
      EndpointPropertiesListSchema,
      z
        .any()
        .meta({
          description:
            'Displays a list of endpoint properties being retrieved by the service in response to the request.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'Identifies the next page of results to return.' }),
    )
    .exactOptional(),
})

export type ListEndpointsResponseSchema = z.infer<typeof ListEndpointsResponseSchema>

export const EndpointFilterSchema = z
  .object({
    ModelArn: z
      .intersection(
        ComprehendModelArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Number (ARN) of the model to which the endpoint is attached.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        EndpointStatusSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the status of the endpoint being returned. Possible values are: Creating, Ready, Updating, Deleting, Failed.',
          }),
      )
      .exactOptional(),
    CreationTimeBefore: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'Specifies a date before which the returned endpoint or endpoints were created.',
          }),
      )
      .exactOptional(),
    CreationTimeAfter: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'Specifies a date after which the returned endpoint or endpoints were created.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The filter used to determine which endpoints are returned. You can filter jobs on their name, model, status, or the date and time that they were created. You can only set one filter at a time. ',
  })

export type EndpointFilterSchema = z.infer<typeof EndpointFilterSchema>

export const ListEndpointsRequestSchema = z.object({
  Filter: z
    .intersection(
      EndpointFilterSchema,
      z
        .any()
        .meta({
          description:
            'Filters the endpoints that are returned. You can filter endpoints on their name, model, status, or the date and time that they were created. You can only set one filter at a time. ',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'Identifies the next page of results to return.' }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsIntegerSchema,
      z
        .any()
        .meta({
          description: 'The maximum number of results to return in each page. The default is 100.',
        }),
    )
    .exactOptional(),
})

export type ListEndpointsRequestSchema = z.infer<typeof ListEndpointsRequestSchema>

export const EntitiesDetectionJobPropertiesListSchema = z.array(
  EntitiesDetectionJobPropertiesSchema,
)

export type EntitiesDetectionJobPropertiesListSchema = z.infer<
  typeof EntitiesDetectionJobPropertiesListSchema
>

export const ListEntitiesDetectionJobsResponseSchema = z.object({
  EntitiesDetectionJobPropertiesList: z
    .intersection(
      EntitiesDetectionJobPropertiesListSchema,
      z
        .any()
        .meta({ description: 'A list containing the properties of each job that is returned.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'Identifies the next page of results to return.' }),
    )
    .exactOptional(),
})

export type ListEntitiesDetectionJobsResponseSchema = z.infer<
  typeof ListEntitiesDetectionJobsResponseSchema
>

export const EntitiesDetectionJobFilterSchema = z
  .object({
    JobName: z
      .intersection(JobNameSchema, z.any().meta({ description: 'Filters on the name of the job.' }))
      .exactOptional(),
    JobStatus: z
      .intersection(
        JobStatusSchema,
        z
          .any()
          .meta({
            description:
              'Filters the list of jobs based on job status. Returns only jobs with the specified status.',
          }),
      )
      .exactOptional(),
    SubmitTimeBefore: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'Filters the list of jobs based on the time that the job was submitted for processing. Returns only jobs submitted before the specified time. Jobs are returned in ascending order, oldest to newest.',
          }),
      )
      .exactOptional(),
    SubmitTimeAfter: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'Filters the list of jobs based on the time that the job was submitted for processing. Returns only jobs submitted after the specified time. Jobs are returned in descending order, newest to oldest.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information for filtering a list of dominant language detection jobs. For more information, see the operation.',
  })

export type EntitiesDetectionJobFilterSchema = z.infer<typeof EntitiesDetectionJobFilterSchema>

export const ListEntitiesDetectionJobsRequestSchema = z.object({
  Filter: z
    .intersection(
      EntitiesDetectionJobFilterSchema,
      z
        .any()
        .meta({
          description:
            'Filters the jobs that are returned. You can filter jobs on their name, status, or the date and time that they were submitted. You can only set one filter at a time.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'Identifies the next page of results to return.' }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsIntegerSchema,
      z
        .any()
        .meta({
          description: 'The maximum number of results to return in each page. The default is 100.',
        }),
    )
    .exactOptional(),
})

export type ListEntitiesDetectionJobsRequestSchema = z.infer<
  typeof ListEntitiesDetectionJobsRequestSchema
>

export const EntityRecognizerSummarySchema = z
  .object({
    RecognizerName: z
      .intersection(
        ComprehendArnNameSchema,
        z.any().meta({ description: ' The name that you assigned the entity recognizer.' }),
      )
      .exactOptional(),
    NumberOfVersions: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: ' The number of versions you created.' }),
      )
      .exactOptional(),
    LatestVersionCreatedAt: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              ' The time that the latest entity recognizer version was submitted for processing.',
          }),
      )
      .exactOptional(),
    LatestVersionName: z
      .intersection(
        VersionNameSchema,
        z
          .any()
          .meta({
            description: ' The version name you assigned to the latest entity recognizer version.',
          }),
      )
      .exactOptional(),
    LatestVersionStatus: z
      .intersection(
        ModelStatusSchema,
        z
          .any()
          .meta({ description: ' Provides the status of the latest entity recognizer version.' }),
      )
      .exactOptional(),
  })
  .meta({ description: ' Describes the information about an entity recognizer and its versions.' })

export type EntityRecognizerSummarySchema = z.infer<typeof EntityRecognizerSummarySchema>

export const EntityRecognizerSummariesListSchema = z.array(EntityRecognizerSummarySchema)

export type EntityRecognizerSummariesListSchema = z.infer<
  typeof EntityRecognizerSummariesListSchema
>

export const ListEntityRecognizerSummariesResponseSchema = z.object({
  EntityRecognizerSummariesList: z
    .intersection(
      EntityRecognizerSummariesListSchema,
      z.any().meta({ description: 'The list entity recognizer summaries.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'Identifies the next page of results to return.' }),
    )
    .exactOptional(),
})

export type ListEntityRecognizerSummariesResponseSchema = z.infer<
  typeof ListEntityRecognizerSummariesResponseSchema
>

export const ListEntityRecognizerSummariesRequestSchema = z.object({
  NextToken: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'Identifies the next page of results to return.' }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsIntegerSchema,
      z
        .any()
        .meta({
          description: 'The maximum number of results to return on each page. The default is 100.',
        }),
    )
    .exactOptional(),
})

export type ListEntityRecognizerSummariesRequestSchema = z.infer<
  typeof ListEntityRecognizerSummariesRequestSchema
>

export const EntityRecognizerPropertiesListSchema = z.array(EntityRecognizerPropertiesSchema)

export type EntityRecognizerPropertiesListSchema = z.infer<
  typeof EntityRecognizerPropertiesListSchema
>

export const ListEntityRecognizersResponseSchema = z.object({
  EntityRecognizerPropertiesList: z
    .intersection(
      EntityRecognizerPropertiesListSchema,
      z.any().meta({ description: 'The list of properties of an entity recognizer.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'Identifies the next page of results to return.' }),
    )
    .exactOptional(),
})

export type ListEntityRecognizersResponseSchema = z.infer<
  typeof ListEntityRecognizersResponseSchema
>

export const EntityRecognizerFilterSchema = z
  .object({
    Status: z
      .intersection(
        ModelStatusSchema,
        z.any().meta({ description: 'The status of an entity recognizer.' }),
      )
      .exactOptional(),
    RecognizerName: z
      .intersection(
        ComprehendArnNameSchema,
        z.any().meta({ description: 'The name that you assigned the entity recognizer.' }),
      )
      .exactOptional(),
    SubmitTimeBefore: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'Filters the list of entities based on the time that the list was submitted for processing. Returns only jobs submitted before the specified time. Jobs are returned in descending order, newest to oldest.',
          }),
      )
      .exactOptional(),
    SubmitTimeAfter: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'Filters the list of entities based on the time that the list was submitted for processing. Returns only jobs submitted after the specified time. Jobs are returned in ascending order, oldest to newest.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information for filtering a list of entity recognizers. You can only specify one filtering parameter in a request. For more information, see the <code>ListEntityRecognizers</code> operation./&gt;',
  })

export type EntityRecognizerFilterSchema = z.infer<typeof EntityRecognizerFilterSchema>

export const ListEntityRecognizersRequestSchema = z.object({
  Filter: z
    .intersection(
      EntityRecognizerFilterSchema,
      z
        .any()
        .meta({
          description:
            'Filters the list of entities returned. You can filter on <code>Status</code>, <code>SubmitTimeBefore</code>, or <code>SubmitTimeAfter</code>. You can only set one filter at a time.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'Identifies the next page of results to return.' }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsIntegerSchema,
      z
        .any()
        .meta({
          description: ' The maximum number of results to return on each page. The default is 100.',
        }),
    )
    .exactOptional(),
})

export type ListEntityRecognizersRequestSchema = z.infer<typeof ListEntityRecognizersRequestSchema>

export const EventsDetectionJobPropertiesListSchema = z.array(EventsDetectionJobPropertiesSchema)

export type EventsDetectionJobPropertiesListSchema = z.infer<
  typeof EventsDetectionJobPropertiesListSchema
>

export const ListEventsDetectionJobsResponseSchema = z.object({
  EventsDetectionJobPropertiesList: z
    .intersection(
      EventsDetectionJobPropertiesListSchema,
      z
        .any()
        .meta({ description: 'A list containing the properties of each job that is returned.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'Identifies the next page of results to return.' }),
    )
    .exactOptional(),
})

export type ListEventsDetectionJobsResponseSchema = z.infer<
  typeof ListEventsDetectionJobsResponseSchema
>

export const EventsDetectionJobFilterSchema = z
  .object({
    JobName: z
      .intersection(
        JobNameSchema,
        z.any().meta({ description: 'Filters on the name of the events detection job.' }),
      )
      .exactOptional(),
    JobStatus: z
      .intersection(
        JobStatusSchema,
        z
          .any()
          .meta({
            description:
              'Filters the list of jobs based on job status. Returns only jobs with the specified status.',
          }),
      )
      .exactOptional(),
    SubmitTimeBefore: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'Filters the list of jobs based on the time that the job was submitted for processing. Returns only jobs submitted before the specified time. Jobs are returned in ascending order, oldest to newest.',
          }),
      )
      .exactOptional(),
    SubmitTimeAfter: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'Filters the list of jobs based on the time that the job was submitted for processing. Returns only jobs submitted after the specified time. Jobs are returned in descending order, newest to oldest.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides information for filtering a list of event detection jobs.' })

export type EventsDetectionJobFilterSchema = z.infer<typeof EventsDetectionJobFilterSchema>

export const ListEventsDetectionJobsRequestSchema = z.object({
  Filter: z
    .intersection(
      EventsDetectionJobFilterSchema,
      z
        .any()
        .meta({
          description:
            'Filters the jobs that are returned. You can filter jobs on their name, status, or the date and time that they were submitted. You can only set one filter at a time.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'Identifies the next page of results to return.' }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsIntegerSchema,
      z.any().meta({ description: 'The maximum number of results to return in each page.' }),
    )
    .exactOptional(),
})

export type ListEventsDetectionJobsRequestSchema = z.infer<
  typeof ListEventsDetectionJobsRequestSchema
>

export const FlywheelIterationPropertiesListSchema = z.array(FlywheelIterationPropertiesSchema)

export type FlywheelIterationPropertiesListSchema = z.infer<
  typeof FlywheelIterationPropertiesListSchema
>

export const ListFlywheelIterationHistoryResponseSchema = z.object({
  FlywheelIterationPropertiesList: z
    .intersection(
      FlywheelIterationPropertiesListSchema,
      z.any().meta({ description: 'List of flywheel iteration properties' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(StringSchema, z.any().meta({ description: 'Next token' }))
    .exactOptional(),
})

export type ListFlywheelIterationHistoryResponseSchema = z.infer<
  typeof ListFlywheelIterationHistoryResponseSchema
>

export const FlywheelIterationFilterSchema = z
  .object({
    CreationTimeAfter: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'Filter the flywheel iterations to include iterations created after the specified time.',
          }),
      )
      .exactOptional(),
    CreationTimeBefore: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'Filter the flywheel iterations to include iterations created before the specified time.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Filter the flywheel iterations based on creation time.' })

export type FlywheelIterationFilterSchema = z.infer<typeof FlywheelIterationFilterSchema>

export const ListFlywheelIterationHistoryRequestSchema = z.object({
  FlywheelArn: z.intersection(
    ComprehendFlywheelArnSchema,
    z.any().meta({ description: 'The ARN of the flywheel.' }),
  ),
  Filter: z
    .intersection(
      FlywheelIterationFilterSchema,
      z
        .any()
        .meta({ description: 'Filter the flywheel iteration history based on creation time.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(StringSchema, z.any().meta({ description: 'Next token' }))
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsIntegerSchema,
      z.any().meta({ description: 'Maximum number of iteration history results to return' }),
    )
    .exactOptional(),
})

export type ListFlywheelIterationHistoryRequestSchema = z.infer<
  typeof ListFlywheelIterationHistoryRequestSchema
>

export const FlywheelSummarySchema = z
  .object({
    FlywheelArn: z
      .intersection(
        ComprehendFlywheelArnSchema,
        z.any().meta({ description: 'The Amazon Resource Number (ARN) of the flywheel' }),
      )
      .exactOptional(),
    ActiveModelArn: z
      .intersection(
        ComprehendModelArnSchema,
        z.any().meta({ description: 'ARN of the active model version for the flywheel.' }),
      )
      .exactOptional(),
    DataLakeS3Uri: z
      .intersection(
        S3UriSchema,
        z.any().meta({ description: 'Amazon S3 URI of the data lake location. ' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        FlywheelStatusSchema,
        z.any().meta({ description: 'The status of the flywheel.' }),
      )
      .exactOptional(),
    ModelType: z
      .intersection(
        ModelTypeSchema,
        z.any().meta({ description: "Model type of the flywheel's model." }),
      )
      .exactOptional(),
    Message: z
      .intersection(
        AnyLengthStringSchema,
        z.any().meta({ description: 'A description of the status of the flywheel.' }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'Creation time of the flywheel.' }),
      )
      .exactOptional(),
    LastModifiedTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'Last modified time for the flywheel.' }),
      )
      .exactOptional(),
    LatestFlywheelIteration: z
      .intersection(
        FlywheelIterationIdSchema,
        z.any().meta({ description: 'The most recent flywheel iteration.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Flywheel summary information.' })

export type FlywheelSummarySchema = z.infer<typeof FlywheelSummarySchema>

export const FlywheelSummaryListSchema = z.array(FlywheelSummarySchema)

export type FlywheelSummaryListSchema = z.infer<typeof FlywheelSummaryListSchema>

export const ListFlywheelsResponseSchema = z.object({
  FlywheelSummaryList: z
    .intersection(
      FlywheelSummaryListSchema,
      z
        .any()
        .meta({
          description:
            'A list of flywheel properties retrieved by the service in response to the request. ',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'Identifies the next page of results to return.' }),
    )
    .exactOptional(),
})

export type ListFlywheelsResponseSchema = z.infer<typeof ListFlywheelsResponseSchema>

export const FlywheelFilterSchema = z
  .object({
    Status: z
      .intersection(
        FlywheelStatusSchema,
        z.any().meta({ description: 'Filter the flywheels based on the flywheel status.' }),
      )
      .exactOptional(),
    CreationTimeAfter: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'Filter the flywheels to include flywheels created after the specified time.',
          }),
      )
      .exactOptional(),
    CreationTimeBefore: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'Filter the flywheels to include flywheels created before the specified time.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Filter the flywheels based on creation time or flywheel status.' })

export type FlywheelFilterSchema = z.infer<typeof FlywheelFilterSchema>

export const ListFlywheelsRequestSchema = z.object({
  Filter: z
    .intersection(
      FlywheelFilterSchema,
      z
        .any()
        .meta({
          description:
            'Filters the flywheels that are returned. You can filter flywheels on their status, or the date and time that they were submitted. You can only set one filter at a time. ',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'Identifies the next page of results to return.' }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsIntegerSchema,
      z
        .any()
        .meta({
          description: 'Maximum number of results to return in a response. The default is 100.',
        }),
    )
    .exactOptional(),
})

export type ListFlywheelsRequestSchema = z.infer<typeof ListFlywheelsRequestSchema>

export const KeyPhrasesDetectionJobPropertiesListSchema = z.array(
  KeyPhrasesDetectionJobPropertiesSchema,
)

export type KeyPhrasesDetectionJobPropertiesListSchema = z.infer<
  typeof KeyPhrasesDetectionJobPropertiesListSchema
>

export const ListKeyPhrasesDetectionJobsResponseSchema = z.object({
  KeyPhrasesDetectionJobPropertiesList: z
    .intersection(
      KeyPhrasesDetectionJobPropertiesListSchema,
      z
        .any()
        .meta({ description: 'A list containing the properties of each job that is returned.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'Identifies the next page of results to return.' }),
    )
    .exactOptional(),
})

export type ListKeyPhrasesDetectionJobsResponseSchema = z.infer<
  typeof ListKeyPhrasesDetectionJobsResponseSchema
>

export const KeyPhrasesDetectionJobFilterSchema = z
  .object({
    JobName: z
      .intersection(JobNameSchema, z.any().meta({ description: 'Filters on the name of the job.' }))
      .exactOptional(),
    JobStatus: z
      .intersection(
        JobStatusSchema,
        z
          .any()
          .meta({
            description:
              'Filters the list of jobs based on job status. Returns only jobs with the specified status.',
          }),
      )
      .exactOptional(),
    SubmitTimeBefore: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'Filters the list of jobs based on the time that the job was submitted for processing. Returns only jobs submitted before the specified time. Jobs are returned in ascending order, oldest to newest.',
          }),
      )
      .exactOptional(),
    SubmitTimeAfter: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'Filters the list of jobs based on the time that the job was submitted for processing. Returns only jobs submitted after the specified time. Jobs are returned in descending order, newest to oldest.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information for filtering a list of dominant language detection jobs. For more information, see the operation.',
  })

export type KeyPhrasesDetectionJobFilterSchema = z.infer<typeof KeyPhrasesDetectionJobFilterSchema>

export const ListKeyPhrasesDetectionJobsRequestSchema = z.object({
  Filter: z
    .intersection(
      KeyPhrasesDetectionJobFilterSchema,
      z
        .any()
        .meta({
          description:
            'Filters the jobs that are returned. You can filter jobs on their name, status, or the date and time that they were submitted. You can only set one filter at a time.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'Identifies the next page of results to return.' }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsIntegerSchema,
      z
        .any()
        .meta({
          description: 'The maximum number of results to return in each page. The default is 100.',
        }),
    )
    .exactOptional(),
})

export type ListKeyPhrasesDetectionJobsRequestSchema = z.infer<
  typeof ListKeyPhrasesDetectionJobsRequestSchema
>

export const PiiEntitiesDetectionJobPropertiesListSchema = z.array(
  PiiEntitiesDetectionJobPropertiesSchema,
)

export type PiiEntitiesDetectionJobPropertiesListSchema = z.infer<
  typeof PiiEntitiesDetectionJobPropertiesListSchema
>

export const ListPiiEntitiesDetectionJobsResponseSchema = z.object({
  PiiEntitiesDetectionJobPropertiesList: z
    .intersection(
      PiiEntitiesDetectionJobPropertiesListSchema,
      z
        .any()
        .meta({ description: 'A list containing the properties of each job that is returned.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'Identifies the next page of results to return.' }),
    )
    .exactOptional(),
})

export type ListPiiEntitiesDetectionJobsResponseSchema = z.infer<
  typeof ListPiiEntitiesDetectionJobsResponseSchema
>

export const PiiEntitiesDetectionJobFilterSchema = z
  .object({
    JobName: z
      .intersection(JobNameSchema, z.any().meta({ description: 'Filters on the name of the job.' }))
      .exactOptional(),
    JobStatus: z
      .intersection(
        JobStatusSchema,
        z
          .any()
          .meta({
            description:
              'Filters the list of jobs based on job status. Returns only jobs with the specified status.',
          }),
      )
      .exactOptional(),
    SubmitTimeBefore: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'Filters the list of jobs based on the time that the job was submitted for processing. Returns only jobs submitted before the specified time. Jobs are returned in ascending order, oldest to newest.',
          }),
      )
      .exactOptional(),
    SubmitTimeAfter: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'Filters the list of jobs based on the time that the job was submitted for processing. Returns only jobs submitted after the specified time. Jobs are returned in descending order, newest to oldest.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides information for filtering a list of PII entity detection jobs.' })

export type PiiEntitiesDetectionJobFilterSchema = z.infer<
  typeof PiiEntitiesDetectionJobFilterSchema
>

export const ListPiiEntitiesDetectionJobsRequestSchema = z.object({
  Filter: z
    .intersection(
      PiiEntitiesDetectionJobFilterSchema,
      z
        .any()
        .meta({
          description:
            'Filters the jobs that are returned. You can filter jobs on their name, status, or the date and time that they were submitted. You can only set one filter at a time.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'Identifies the next page of results to return.' }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsIntegerSchema,
      z.any().meta({ description: 'The maximum number of results to return in each page.' }),
    )
    .exactOptional(),
})

export type ListPiiEntitiesDetectionJobsRequestSchema = z.infer<
  typeof ListPiiEntitiesDetectionJobsRequestSchema
>

export const SentimentDetectionJobPropertiesListSchema = z.array(
  SentimentDetectionJobPropertiesSchema,
)

export type SentimentDetectionJobPropertiesListSchema = z.infer<
  typeof SentimentDetectionJobPropertiesListSchema
>

export const ListSentimentDetectionJobsResponseSchema = z.object({
  SentimentDetectionJobPropertiesList: z
    .intersection(
      SentimentDetectionJobPropertiesListSchema,
      z
        .any()
        .meta({ description: 'A list containing the properties of each job that is returned.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'Identifies the next page of results to return.' }),
    )
    .exactOptional(),
})

export type ListSentimentDetectionJobsResponseSchema = z.infer<
  typeof ListSentimentDetectionJobsResponseSchema
>

export const SentimentDetectionJobFilterSchema = z
  .object({
    JobName: z
      .intersection(JobNameSchema, z.any().meta({ description: 'Filters on the name of the job.' }))
      .exactOptional(),
    JobStatus: z
      .intersection(
        JobStatusSchema,
        z
          .any()
          .meta({
            description:
              'Filters the list of jobs based on job status. Returns only jobs with the specified status.',
          }),
      )
      .exactOptional(),
    SubmitTimeBefore: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'Filters the list of jobs based on the time that the job was submitted for processing. Returns only jobs submitted before the specified time. Jobs are returned in ascending order, oldest to newest.',
          }),
      )
      .exactOptional(),
    SubmitTimeAfter: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'Filters the list of jobs based on the time that the job was submitted for processing. Returns only jobs submitted after the specified time. Jobs are returned in descending order, newest to oldest.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information for filtering a list of dominant language detection jobs. For more information, see the operation.',
  })

export type SentimentDetectionJobFilterSchema = z.infer<typeof SentimentDetectionJobFilterSchema>

export const ListSentimentDetectionJobsRequestSchema = z.object({
  Filter: z
    .intersection(
      SentimentDetectionJobFilterSchema,
      z
        .any()
        .meta({
          description:
            'Filters the jobs that are returned. You can filter jobs on their name, status, or the date and time that they were submitted. You can only set one filter at a time.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'Identifies the next page of results to return.' }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsIntegerSchema,
      z
        .any()
        .meta({
          description: 'The maximum number of results to return in each page. The default is 100.',
        }),
    )
    .exactOptional(),
})

export type ListSentimentDetectionJobsRequestSchema = z.infer<
  typeof ListSentimentDetectionJobsRequestSchema
>

export const ListTagsForResourceResponseSchema = z.object({
  ResourceArn: z
    .intersection(
      ComprehendArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the given Amazon Comprehend resource you are querying.',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            'Tags associated with the Amazon Comprehend resource being queried. A tag is a key-value pair that adds as a metadata to a resource used by Amazon Comprehend. For example, a tag with "Sales" as the key might be added to a resource to indicate its use by the sales department. ',
        }),
    )
    .exactOptional(),
})

export type ListTagsForResourceResponseSchema = z.infer<typeof ListTagsForResourceResponseSchema>

export const ListTagsForResourceRequestSchema = z.object({
  ResourceArn: z.intersection(
    ComprehendArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the given Amazon Comprehend resource you are querying. ',
      }),
  ),
})

export type ListTagsForResourceRequestSchema = z.infer<typeof ListTagsForResourceRequestSchema>

export const TargetedSentimentDetectionJobPropertiesListSchema = z.array(
  TargetedSentimentDetectionJobPropertiesSchema,
)

export type TargetedSentimentDetectionJobPropertiesListSchema = z.infer<
  typeof TargetedSentimentDetectionJobPropertiesListSchema
>

export const ListTargetedSentimentDetectionJobsResponseSchema = z.object({
  TargetedSentimentDetectionJobPropertiesList: z
    .intersection(
      TargetedSentimentDetectionJobPropertiesListSchema,
      z
        .any()
        .meta({ description: 'A list containing the properties of each job that is returned.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'Identifies the next page of results to return.' }),
    )
    .exactOptional(),
})

export type ListTargetedSentimentDetectionJobsResponseSchema = z.infer<
  typeof ListTargetedSentimentDetectionJobsResponseSchema
>

export const TargetedSentimentDetectionJobFilterSchema = z
  .object({
    JobName: z
      .intersection(JobNameSchema, z.any().meta({ description: 'Filters on the name of the job.' }))
      .exactOptional(),
    JobStatus: z
      .intersection(
        JobStatusSchema,
        z
          .any()
          .meta({
            description:
              'Filters the list of jobs based on job status. Returns only jobs with the specified status.',
          }),
      )
      .exactOptional(),
    SubmitTimeBefore: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'Filters the list of jobs based on the time that the job was submitted for processing. Returns only jobs submitted before the specified time. Jobs are returned in ascending order, oldest to newest.',
          }),
      )
      .exactOptional(),
    SubmitTimeAfter: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'Filters the list of jobs based on the time that the job was submitted for processing. Returns only jobs submitted after the specified time. Jobs are returned in descending order, newest to oldest.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information for filtering a list of dominant language detection jobs. For more information, see the <code>ListTargetedSentimentDetectionJobs</code> operation.',
  })

export type TargetedSentimentDetectionJobFilterSchema = z.infer<
  typeof TargetedSentimentDetectionJobFilterSchema
>

export const ListTargetedSentimentDetectionJobsRequestSchema = z.object({
  Filter: z
    .intersection(
      TargetedSentimentDetectionJobFilterSchema,
      z
        .any()
        .meta({
          description:
            'Filters the jobs that are returned. You can filter jobs on their name, status, or the date and time that they were submitted. You can only set one filter at a time.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'Identifies the next page of results to return.' }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsIntegerSchema,
      z
        .any()
        .meta({
          description: 'The maximum number of results to return in each page. The default is 100.',
        }),
    )
    .exactOptional(),
})

export type ListTargetedSentimentDetectionJobsRequestSchema = z.infer<
  typeof ListTargetedSentimentDetectionJobsRequestSchema
>

export const TopicsDetectionJobPropertiesListSchema = z.array(TopicsDetectionJobPropertiesSchema)

export type TopicsDetectionJobPropertiesListSchema = z.infer<
  typeof TopicsDetectionJobPropertiesListSchema
>

export const ListTopicsDetectionJobsResponseSchema = z.object({
  TopicsDetectionJobPropertiesList: z
    .intersection(
      TopicsDetectionJobPropertiesListSchema,
      z
        .any()
        .meta({ description: 'A list containing the properties of each job that is returned.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'Identifies the next page of results to return.' }),
    )
    .exactOptional(),
})

export type ListTopicsDetectionJobsResponseSchema = z.infer<
  typeof ListTopicsDetectionJobsResponseSchema
>

export const TopicsDetectionJobFilterSchema = z
  .object({
    JobName: z.intersection(JobNameSchema, z.any().meta({ description: '<p/>' })).exactOptional(),
    JobStatus: z
      .intersection(
        JobStatusSchema,
        z
          .any()
          .meta({
            description:
              'Filters the list of topic detection jobs based on job status. Returns only jobs with the specified status.',
          }),
      )
      .exactOptional(),
    SubmitTimeBefore: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'Filters the list of jobs based on the time that the job was submitted for processing. Only returns jobs submitted before the specified time. Jobs are returned in descending order, newest to oldest.',
          }),
      )
      .exactOptional(),
    SubmitTimeAfter: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'Filters the list of jobs based on the time that the job was submitted for processing. Only returns jobs submitted after the specified time. Jobs are returned in ascending order, oldest to newest.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information for filtering topic detection jobs. For more information, see .',
  })

export type TopicsDetectionJobFilterSchema = z.infer<typeof TopicsDetectionJobFilterSchema>

export const ListTopicsDetectionJobsRequestSchema = z.object({
  Filter: z
    .intersection(
      TopicsDetectionJobFilterSchema,
      z
        .any()
        .meta({
          description:
            'Filters the jobs that are returned. Jobs can be filtered on their name, status, or the date and time that they were submitted. You can set only one filter at a time.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'Identifies the next page of results to return.' }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsIntegerSchema,
      z
        .any()
        .meta({
          description: 'The maximum number of results to return in each page. The default is 100.',
        }),
    )
    .exactOptional(),
})

export type ListTopicsDetectionJobsRequestSchema = z.infer<
  typeof ListTopicsDetectionJobsRequestSchema
>

export const PutResourcePolicyResponseSchema = z.object({
  PolicyRevisionId: z
    .intersection(
      PolicyRevisionIdSchema,
      z
        .any()
        .meta({
          description:
            'The revision ID of the policy. Each time you modify a policy, Amazon Comprehend assigns a new revision ID, and it deletes the prior version of the policy.',
        }),
    )
    .exactOptional(),
})

export type PutResourcePolicyResponseSchema = z.infer<typeof PutResourcePolicyResponseSchema>

export const PutResourcePolicyRequestSchema = z.object({
  ResourceArn: z.intersection(
    ComprehendModelArnSchema,
    z
      .any()
      .meta({
        description: 'The Amazon Resource Name (ARN) of the custom model to attach the policy to.',
      }),
  ),
  ResourcePolicy: z.intersection(
    PolicySchema,
    z
      .any()
      .meta({
        description:
          '<p>The JSON resource-based policy to attach to your custom model. Provide your JSON as a UTF-8 encoded string without line breaks. To provide valid JSON for your policy, enclose the attribute names and values in double quotes. If the JSON body is also enclosed in double quotes, then you must escape the double quotes that are inside the policy:</p> <p> <code>"{\\"attribute\\": \\"value\\", \\"attribute\\": [\\"value\\"]}"</code> </p> <p>To avoid escaping quotes, you can use single quotes to enclose the policy and double quotes to enclose the JSON names and values:</p> <p> <code>\'{"attribute": "value", "attribute": ["value"]}\'</code> </p>',
      }),
  ),
  PolicyRevisionId: z
    .intersection(
      PolicyRevisionIdSchema,
      z
        .any()
        .meta({
          description:
            "The revision ID that Amazon Comprehend assigned to the policy that you are updating. If you are creating a new policy that has no prior version, don't use this parameter. Amazon Comprehend creates the revision ID for you.",
        }),
    )
    .exactOptional(),
})

export type PutResourcePolicyRequestSchema = z.infer<typeof PutResourcePolicyRequestSchema>

export const StartDocumentClassificationJobResponseSchema = z.object({
  JobId: z
    .intersection(
      JobIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier generated for the job. To get the status of the job, use this identifier with the <code>DescribeDocumentClassificationJob</code> operation.',
        }),
    )
    .exactOptional(),
  JobArn: z
    .intersection(
      ComprehendArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of the document classification job. It is a unique, fully qualified identifier for the job. It includes the Amazon Web Services account, Amazon Web Services Region, and the job ID. The format of the ARN is as follows:</p> <p> <code>arn:&lt;partition&gt;:comprehend:&lt;region&gt;:&lt;account-id&gt;:document-classification-job/&lt;job-id&gt;</code> </p> <p>The following is an example job ARN:</p> <p> <code>arn:aws:comprehend:us-west-2:111122223333:document-classification-job/1234abcd12ab34cd56ef1234567890ab</code> </p>',
        }),
    )
    .exactOptional(),
  JobStatus: z
    .intersection(
      JobStatusSchema,
      z
        .any()
        .meta({
          description:
            '<p>The status of the job:</p> <ul> <li> <p>SUBMITTED - The job has been received and queued for processing.</p> </li> <li> <p>IN_PROGRESS - Amazon Comprehend is processing the job.</p> </li> <li> <p>COMPLETED - The job was successfully completed and the output is available.</p> </li> <li> <p>FAILED - The job did not complete. For details, use the <code>DescribeDocumentClassificationJob</code> operation.</p> </li> <li> <p>STOP_REQUESTED - Amazon Comprehend has received a stop request for the job and is processing the request.</p> </li> <li> <p>STOPPED - The job was successfully stopped without completing.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  DocumentClassifierArn: z
    .intersection(
      DocumentClassifierArnSchema,
      z.any().meta({ description: 'The ARN of the custom classification model.' }),
    )
    .exactOptional(),
})

export type StartDocumentClassificationJobResponseSchema = z.infer<
  typeof StartDocumentClassificationJobResponseSchema
>

export const StartDocumentClassificationJobRequestSchema = z.object({
  JobName: z
    .intersection(JobNameSchema, z.any().meta({ description: 'The identifier of the job.' }))
    .exactOptional(),
  DocumentClassifierArn: z
    .intersection(
      DocumentClassifierArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the document classifier to use to process the job.',
        }),
    )
    .exactOptional(),
  InputDataConfig: z.intersection(
    InputDataConfigSchema,
    z
      .any()
      .meta({ description: 'Specifies the format and location of the input data for the job.' }),
  ),
  OutputDataConfig: z.intersection(
    OutputDataConfigSchema,
    z.any().meta({ description: 'Specifies where to send the output files.' }),
  ),
  DataAccessRoleArn: z.intersection(
    IamRoleArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend read access to your input data.',
      }),
  ),
  ClientRequestToken: z
    .intersection(
      ClientRequestTokenStringSchema,
      z
        .any()
        .meta({
          description:
            'A unique identifier for the request. If you do not set the client request token, Amazon Comprehend generates one.',
        }),
    )
    .exactOptional(),
  VolumeKmsKeyId: z
    .intersection(
      KmsKeyIdSchema,
      z
        .any()
        .meta({
          description:
            '<p>ID for the Amazon Web Services Key Management Service (KMS) key that Amazon Comprehend uses to encrypt data on the storage volume attached to the ML compute instance(s) that process the analysis job. The VolumeKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
        }),
    )
    .exactOptional(),
  VpcConfig: z
    .intersection(
      VpcConfigSchema,
      z
        .any()
        .meta({
          description:
            'Configuration parameters for an optional private Virtual Private Cloud (VPC) containing the resources you are using for your document classification job. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html">Amazon VPC</a>. ',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            'Tags to associate with the document classification job. A tag is a key-value pair that adds metadata to a resource used by Amazon Comprehend. For example, a tag with "Sales" as the key might be added to a resource to indicate its use by the sales department.',
        }),
    )
    .exactOptional(),
  FlywheelArn: z
    .intersection(
      ComprehendFlywheelArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Number (ARN) of the flywheel associated with the model to use.',
        }),
    )
    .exactOptional(),
})

export type StartDocumentClassificationJobRequestSchema = z.infer<
  typeof StartDocumentClassificationJobRequestSchema
>

export const StartDominantLanguageDetectionJobResponseSchema = z.object({
  JobId: z
    .intersection(
      JobIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier generated for the job. To get the status of a job, use this identifier with the operation.',
        }),
    )
    .exactOptional(),
  JobArn: z
    .intersection(
      ComprehendArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of the dominant language detection job. It is a unique, fully qualified identifier for the job. It includes the Amazon Web Services account, Amazon Web Services Region, and the job ID. The format of the ARN is as follows:</p> <p> <code>arn:&lt;partition&gt;:comprehend:&lt;region&gt;:&lt;account-id&gt;:dominant-language-detection-job/&lt;job-id&gt;</code> </p> <p>The following is an example job ARN:</p> <p> <code>arn:aws:comprehend:us-west-2:111122223333:dominant-language-detection-job/1234abcd12ab34cd56ef1234567890ab</code> </p>',
        }),
    )
    .exactOptional(),
  JobStatus: z
    .intersection(
      JobStatusSchema,
      z
        .any()
        .meta({
          description:
            '<p>The status of the job. </p> <ul> <li> <p>SUBMITTED - The job has been received and is queued for processing.</p> </li> <li> <p>IN_PROGRESS - Amazon Comprehend is processing the job.</p> </li> <li> <p>COMPLETED - The job was successfully completed and the output is available.</p> </li> <li> <p>FAILED - The job did not complete. To get details, use the operation.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type StartDominantLanguageDetectionJobResponseSchema = z.infer<
  typeof StartDominantLanguageDetectionJobResponseSchema
>

export const StartDominantLanguageDetectionJobRequestSchema = z.object({
  InputDataConfig: z.intersection(
    InputDataConfigSchema,
    z
      .any()
      .meta({ description: 'Specifies the format and location of the input data for the job.' }),
  ),
  OutputDataConfig: z.intersection(
    OutputDataConfigSchema,
    z.any().meta({ description: 'Specifies where to send the output files.' }),
  ),
  DataAccessRoleArn: z.intersection(
    IamRoleArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend read access to your input data. For more information, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/security_iam_id-based-policy-examples.html#auth-role-permissions">Role-based permissions</a>.',
      }),
  ),
  JobName: z
    .intersection(JobNameSchema, z.any().meta({ description: 'An identifier for the job.' }))
    .exactOptional(),
  ClientRequestToken: z
    .intersection(
      ClientRequestTokenStringSchema,
      z
        .any()
        .meta({
          description:
            'A unique identifier for the request. If you do not set the client request token, Amazon Comprehend generates one.',
        }),
    )
    .exactOptional(),
  VolumeKmsKeyId: z
    .intersection(
      KmsKeyIdSchema,
      z
        .any()
        .meta({
          description:
            '<p>ID for the Amazon Web Services Key Management Service (KMS) key that Amazon Comprehend uses to encrypt data on the storage volume attached to the ML compute instance(s) that process the analysis job. The VolumeKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
        }),
    )
    .exactOptional(),
  VpcConfig: z
    .intersection(
      VpcConfigSchema,
      z
        .any()
        .meta({
          description:
            'Configuration parameters for an optional private Virtual Private Cloud (VPC) containing the resources you are using for your dominant language detection job. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html">Amazon VPC</a>. ',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            'Tags to associate with the dominant language detection job. A tag is a key-value pair that adds metadata to a resource used by Amazon Comprehend. For example, a tag with "Sales" as the key might be added to a resource to indicate its use by the sales department.',
        }),
    )
    .exactOptional(),
})

export type StartDominantLanguageDetectionJobRequestSchema = z.infer<
  typeof StartDominantLanguageDetectionJobRequestSchema
>

export const StartEntitiesDetectionJobResponseSchema = z.object({
  JobId: z
    .intersection(
      JobIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier generated for the job. To get the status of job, use this identifier with the operation.',
        }),
    )
    .exactOptional(),
  JobArn: z
    .intersection(
      ComprehendArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of the entities detection job. It is a unique, fully qualified identifier for the job. It includes the Amazon Web Services account, Amazon Web Services Region, and the job ID. The format of the ARN is as follows:</p> <p> <code>arn:&lt;partition&gt;:comprehend:&lt;region&gt;:&lt;account-id&gt;:entities-detection-job/&lt;job-id&gt;</code> </p> <p>The following is an example job ARN:</p> <p> <code>arn:aws:comprehend:us-west-2:111122223333:entities-detection-job/1234abcd12ab34cd56ef1234567890ab</code> </p>',
        }),
    )
    .exactOptional(),
  JobStatus: z
    .intersection(
      JobStatusSchema,
      z
        .any()
        .meta({
          description:
            '<p>The status of the job. </p> <ul> <li> <p>SUBMITTED - The job has been received and is queued for processing.</p> </li> <li> <p>IN_PROGRESS - Amazon Comprehend is processing the job.</p> </li> <li> <p>COMPLETED - The job was successfully completed and the output is available.</p> </li> <li> <p>FAILED - The job did not complete. To get details, use the operation.</p> </li> <li> <p>STOP_REQUESTED - Amazon Comprehend has received a stop request for the job and is processing the request.</p> </li> <li> <p>STOPPED - The job was successfully stopped without completing.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  EntityRecognizerArn: z
    .intersection(
      EntityRecognizerArnSchema,
      z.any().meta({ description: 'The ARN of the custom entity recognition model.' }),
    )
    .exactOptional(),
})

export type StartEntitiesDetectionJobResponseSchema = z.infer<
  typeof StartEntitiesDetectionJobResponseSchema
>

export const StartEntitiesDetectionJobRequestSchema = z.object({
  InputDataConfig: z.intersection(
    InputDataConfigSchema,
    z
      .any()
      .meta({ description: 'Specifies the format and location of the input data for the job.' }),
  ),
  OutputDataConfig: z.intersection(
    OutputDataConfigSchema,
    z.any().meta({ description: 'Specifies where to send the output files.' }),
  ),
  DataAccessRoleArn: z.intersection(
    IamRoleArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend read access to your input data. For more information, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/security_iam_id-based-policy-examples.html#auth-role-permissions">Role-based permissions</a>.',
      }),
  ),
  JobName: z
    .intersection(JobNameSchema, z.any().meta({ description: 'The identifier of the job.' }))
    .exactOptional(),
  EntityRecognizerArn: z
    .intersection(
      EntityRecognizerArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) that identifies the specific entity recognizer to be used by the <code>StartEntitiesDetectionJob</code>. This ARN is optional and is only used for a custom entity recognition job.',
        }),
    )
    .exactOptional(),
  LanguageCode: z.intersection(
    LanguageCodeSchema,
    z
      .any()
      .meta({
        description:
          'The language of the input documents. All documents must be in the same language. You can specify any of the languages supported by Amazon Comprehend. If custom entities recognition is used, this parameter is ignored and the language used for training the model is used instead.',
      }),
  ),
  ClientRequestToken: z
    .intersection(
      ClientRequestTokenStringSchema,
      z
        .any()
        .meta({
          description:
            "A unique identifier for the request. If you don't set the client request token, Amazon Comprehend generates one.",
        }),
    )
    .exactOptional(),
  VolumeKmsKeyId: z
    .intersection(
      KmsKeyIdSchema,
      z
        .any()
        .meta({
          description:
            '<p>ID for the Amazon Web Services Key Management Service (KMS) key that Amazon Comprehend uses to encrypt data on the storage volume attached to the ML compute instance(s) that process the analysis job. The VolumeKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
        }),
    )
    .exactOptional(),
  VpcConfig: z
    .intersection(
      VpcConfigSchema,
      z
        .any()
        .meta({
          description:
            'Configuration parameters for an optional private Virtual Private Cloud (VPC) containing the resources you are using for your entity detection job. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html">Amazon VPC</a>. ',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            'Tags to associate with the entities detection job. A tag is a key-value pair that adds metadata to a resource used by Amazon Comprehend. For example, a tag with "Sales" as the key might be added to a resource to indicate its use by the sales department.',
        }),
    )
    .exactOptional(),
  FlywheelArn: z
    .intersection(
      ComprehendFlywheelArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Number (ARN) of the flywheel associated with the model to use.',
        }),
    )
    .exactOptional(),
})

export type StartEntitiesDetectionJobRequestSchema = z.infer<
  typeof StartEntitiesDetectionJobRequestSchema
>

export const StartEventsDetectionJobResponseSchema = z.object({
  JobId: z
    .intersection(
      JobIdSchema,
      z
        .any()
        .meta({
          description:
            "An unique identifier for the request. If you don't set the client request token, Amazon Comprehend generates one.",
        }),
    )
    .exactOptional(),
  JobArn: z
    .intersection(
      ComprehendArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of the events detection job. It is a unique, fully qualified identifier for the job. It includes the Amazon Web Services account, Amazon Web Services Region, and the job ID. The format of the ARN is as follows:</p> <p> <code>arn:&lt;partition&gt;:comprehend:&lt;region&gt;:&lt;account-id&gt;:events-detection-job/&lt;job-id&gt;</code> </p> <p>The following is an example job ARN:</p> <p> <code>arn:aws:comprehend:us-west-2:111122223333:events-detection-job/1234abcd12ab34cd56ef1234567890ab</code> </p>',
        }),
    )
    .exactOptional(),
  JobStatus: z
    .intersection(
      JobStatusSchema,
      z.any().meta({ description: 'The status of the events detection job.' }),
    )
    .exactOptional(),
})

export type StartEventsDetectionJobResponseSchema = z.infer<
  typeof StartEventsDetectionJobResponseSchema
>

export const StartEventsDetectionJobRequestSchema = z.object({
  InputDataConfig: z.intersection(
    InputDataConfigSchema,
    z
      .any()
      .meta({ description: 'Specifies the format and location of the input data for the job.' }),
  ),
  OutputDataConfig: z.intersection(
    OutputDataConfigSchema,
    z.any().meta({ description: 'Specifies where to send the output files.' }),
  ),
  DataAccessRoleArn: z.intersection(
    IamRoleArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend read access to your input data.',
      }),
  ),
  JobName: z
    .intersection(
      JobNameSchema,
      z.any().meta({ description: 'The identifier of the events detection job.' }),
    )
    .exactOptional(),
  LanguageCode: z.intersection(
    LanguageCodeSchema,
    z.any().meta({ description: 'The language code of the input documents.' }),
  ),
  ClientRequestToken: z
    .intersection(
      ClientRequestTokenStringSchema,
      z
        .any()
        .meta({
          description:
            "An unique identifier for the request. If you don't set the client request token, Amazon Comprehend generates one.",
        }),
    )
    .exactOptional(),
  TargetEventTypes: z.intersection(
    TargetEventTypesSchema,
    z.any().meta({ description: 'The types of events to detect in the input documents.' }),
  ),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            'Tags to associate with the events detection job. A tag is a key-value pair that adds metadata to a resource used by Amazon Comprehend. For example, a tag with "Sales" as the key might be added to a resource to indicate its use by the sales department.',
        }),
    )
    .exactOptional(),
})

export type StartEventsDetectionJobRequestSchema = z.infer<
  typeof StartEventsDetectionJobRequestSchema
>

export const StartFlywheelIterationResponseSchema = z.object({
  FlywheelArn: z
    .intersection(ComprehendFlywheelArnSchema, z.any().meta({ description: '<p/>' }))
    .exactOptional(),
  FlywheelIterationId: z
    .intersection(FlywheelIterationIdSchema, z.any().meta({ description: '<p/>' }))
    .exactOptional(),
})

export type StartFlywheelIterationResponseSchema = z.infer<
  typeof StartFlywheelIterationResponseSchema
>

export const StartFlywheelIterationRequestSchema = z.object({
  FlywheelArn: z.intersection(
    ComprehendFlywheelArnSchema,
    z.any().meta({ description: 'The ARN of the flywheel.' }),
  ),
  ClientRequestToken: z
    .intersection(
      ClientRequestTokenStringSchema,
      z
        .any()
        .meta({
          description:
            "A unique identifier for the request. If you don't set the client request token, Amazon Comprehend generates one.",
        }),
    )
    .exactOptional(),
})

export type StartFlywheelIterationRequestSchema = z.infer<
  typeof StartFlywheelIterationRequestSchema
>

export const StartKeyPhrasesDetectionJobResponseSchema = z.object({
  JobId: z
    .intersection(
      JobIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier generated for the job. To get the status of a job, use this identifier with the operation.',
        }),
    )
    .exactOptional(),
  JobArn: z
    .intersection(
      ComprehendArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of the key phrase detection job. It is a unique, fully qualified identifier for the job. It includes the Amazon Web Services account, Amazon Web Services Region, and the job ID. The format of the ARN is as follows:</p> <p> <code>arn:&lt;partition&gt;:comprehend:&lt;region&gt;:&lt;account-id&gt;:key-phrases-detection-job/&lt;job-id&gt;</code> </p> <p>The following is an example job ARN:</p> <p> <code>arn:aws:comprehend:us-west-2:111122223333:key-phrases-detection-job/1234abcd12ab34cd56ef1234567890ab</code> </p>',
        }),
    )
    .exactOptional(),
  JobStatus: z
    .intersection(
      JobStatusSchema,
      z
        .any()
        .meta({
          description:
            '<p>The status of the job. </p> <ul> <li> <p>SUBMITTED - The job has been received and is queued for processing.</p> </li> <li> <p>IN_PROGRESS - Amazon Comprehend is processing the job.</p> </li> <li> <p>COMPLETED - The job was successfully completed and the output is available.</p> </li> <li> <p>FAILED - The job did not complete. To get details, use the operation.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type StartKeyPhrasesDetectionJobResponseSchema = z.infer<
  typeof StartKeyPhrasesDetectionJobResponseSchema
>

export const StartKeyPhrasesDetectionJobRequestSchema = z.object({
  InputDataConfig: z.intersection(
    InputDataConfigSchema,
    z
      .any()
      .meta({ description: 'Specifies the format and location of the input data for the job.' }),
  ),
  OutputDataConfig: z.intersection(
    OutputDataConfigSchema,
    z.any().meta({ description: 'Specifies where to send the output files.' }),
  ),
  DataAccessRoleArn: z.intersection(
    IamRoleArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend read access to your input data. For more information, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/security_iam_id-based-policy-examples.html#auth-role-permissions">Role-based permissions</a>.',
      }),
  ),
  JobName: z
    .intersection(JobNameSchema, z.any().meta({ description: 'The identifier of the job.' }))
    .exactOptional(),
  LanguageCode: z.intersection(
    LanguageCodeSchema,
    z
      .any()
      .meta({
        description:
          'The language of the input documents. You can specify any of the primary languages supported by Amazon Comprehend. All documents must be in the same language.',
      }),
  ),
  ClientRequestToken: z
    .intersection(
      ClientRequestTokenStringSchema,
      z
        .any()
        .meta({
          description:
            "A unique identifier for the request. If you don't set the client request token, Amazon Comprehend generates one.",
        }),
    )
    .exactOptional(),
  VolumeKmsKeyId: z
    .intersection(
      KmsKeyIdSchema,
      z
        .any()
        .meta({
          description:
            '<p>ID for the Amazon Web Services Key Management Service (KMS) key that Amazon Comprehend uses to encrypt data on the storage volume attached to the ML compute instance(s) that process the analysis job. The VolumeKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
        }),
    )
    .exactOptional(),
  VpcConfig: z
    .intersection(
      VpcConfigSchema,
      z
        .any()
        .meta({
          description:
            ' Configuration parameters for an optional private Virtual Private Cloud (VPC) containing the resources you are using for your key phrases detection job. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html">Amazon VPC</a>. ',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            'Tags to associate with the key phrases detection job. A tag is a key-value pair that adds metadata to a resource used by Amazon Comprehend. For example, a tag with "Sales" as the key might be added to a resource to indicate its use by the sales department.',
        }),
    )
    .exactOptional(),
})

export type StartKeyPhrasesDetectionJobRequestSchema = z.infer<
  typeof StartKeyPhrasesDetectionJobRequestSchema
>

export const StartPiiEntitiesDetectionJobResponseSchema = z.object({
  JobId: z
    .intersection(
      JobIdSchema,
      z.any().meta({ description: 'The identifier generated for the job.' }),
    )
    .exactOptional(),
  JobArn: z
    .intersection(
      ComprehendArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of the PII entity detection job. It is a unique, fully qualified identifier for the job. It includes the Amazon Web Services account, Amazon Web Services Region, and the job ID. The format of the ARN is as follows:</p> <p> <code>arn:&lt;partition&gt;:comprehend:&lt;region&gt;:&lt;account-id&gt;:pii-entities-detection-job/&lt;job-id&gt;</code> </p> <p>The following is an example job ARN:</p> <p> <code>arn:aws:comprehend:us-west-2:111122223333:pii-entities-detection-job/1234abcd12ab34cd56ef1234567890ab</code> </p>',
        }),
    )
    .exactOptional(),
  JobStatus: z
    .intersection(JobStatusSchema, z.any().meta({ description: 'The status of the job.' }))
    .exactOptional(),
})

export type StartPiiEntitiesDetectionJobResponseSchema = z.infer<
  typeof StartPiiEntitiesDetectionJobResponseSchema
>

export const StartPiiEntitiesDetectionJobRequestSchema = z.object({
  InputDataConfig: z.intersection(
    InputDataConfigSchema,
    z.any().meta({ description: 'The input properties for a PII entities detection job.' }),
  ),
  OutputDataConfig: z.intersection(
    OutputDataConfigSchema,
    z
      .any()
      .meta({
        description:
          'Provides conﬁguration parameters for the output of PII entity detection jobs.',
      }),
  ),
  Mode: z.intersection(
    PiiEntitiesDetectionModeSchema,
    z
      .any()
      .meta({
        description:
          'Specifies whether the output provides the locations (offsets) of PII entities or a file in which PII entities are redacted.',
      }),
  ),
  RedactionConfig: z
    .intersection(
      RedactionConfigSchema,
      z
        .any()
        .meta({
          description:
            '<p>Provides configuration parameters for PII entity redaction.</p> <p>This parameter is required if you set the <code>Mode</code> parameter to <code>ONLY_REDACTION</code>. In that case, you must provide a <code>RedactionConfig</code> definition that includes the <code>PiiEntityTypes</code> parameter.</p>',
        }),
    )
    .exactOptional(),
  DataAccessRoleArn: z.intersection(
    IamRoleArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend read access to your input data.',
      }),
  ),
  JobName: z
    .intersection(JobNameSchema, z.any().meta({ description: 'The identifier of the job.' }))
    .exactOptional(),
  LanguageCode: z.intersection(
    LanguageCodeSchema,
    z
      .any()
      .meta({
        description:
          'The language of the input documents. Currently, English is the only valid language.',
      }),
  ),
  ClientRequestToken: z
    .intersection(
      ClientRequestTokenStringSchema,
      z
        .any()
        .meta({
          description:
            "A unique identifier for the request. If you don't set the client request token, Amazon Comprehend generates one.",
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            'Tags to associate with the PII entities detection job. A tag is a key-value pair that adds metadata to a resource used by Amazon Comprehend. For example, a tag with "Sales" as the key might be added to a resource to indicate its use by the sales department.',
        }),
    )
    .exactOptional(),
})

export type StartPiiEntitiesDetectionJobRequestSchema = z.infer<
  typeof StartPiiEntitiesDetectionJobRequestSchema
>

export const StartSentimentDetectionJobResponseSchema = z.object({
  JobId: z
    .intersection(
      JobIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier generated for the job. To get the status of a job, use this identifier with the operation.',
        }),
    )
    .exactOptional(),
  JobArn: z
    .intersection(
      ComprehendArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of the sentiment detection job. It is a unique, fully qualified identifier for the job. It includes the Amazon Web Services account, Amazon Web Services Region, and the job ID. The format of the ARN is as follows:</p> <p> <code>arn:&lt;partition&gt;:comprehend:&lt;region&gt;:&lt;account-id&gt;:sentiment-detection-job/&lt;job-id&gt;</code> </p> <p>The following is an example job ARN:</p> <p> <code>arn:aws:comprehend:us-west-2:111122223333:sentiment-detection-job/1234abcd12ab34cd56ef1234567890ab</code> </p>',
        }),
    )
    .exactOptional(),
  JobStatus: z
    .intersection(
      JobStatusSchema,
      z
        .any()
        .meta({
          description:
            '<p>The status of the job. </p> <ul> <li> <p>SUBMITTED - The job has been received and is queued for processing.</p> </li> <li> <p>IN_PROGRESS - Amazon Comprehend is processing the job.</p> </li> <li> <p>COMPLETED - The job was successfully completed and the output is available.</p> </li> <li> <p>FAILED - The job did not complete. To get details, use the operation.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type StartSentimentDetectionJobResponseSchema = z.infer<
  typeof StartSentimentDetectionJobResponseSchema
>

export const StartSentimentDetectionJobRequestSchema = z.object({
  InputDataConfig: z.intersection(
    InputDataConfigSchema,
    z
      .any()
      .meta({ description: 'Specifies the format and location of the input data for the job.' }),
  ),
  OutputDataConfig: z.intersection(
    OutputDataConfigSchema,
    z.any().meta({ description: 'Specifies where to send the output files. ' }),
  ),
  DataAccessRoleArn: z.intersection(
    IamRoleArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend read access to your input data. For more information, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/security_iam_id-based-policy-examples.html#auth-role-permissions">Role-based permissions</a>.',
      }),
  ),
  JobName: z
    .intersection(JobNameSchema, z.any().meta({ description: 'The identifier of the job.' }))
    .exactOptional(),
  LanguageCode: z.intersection(
    LanguageCodeSchema,
    z
      .any()
      .meta({
        description:
          'The language of the input documents. You can specify any of the primary languages supported by Amazon Comprehend. All documents must be in the same language.',
      }),
  ),
  ClientRequestToken: z
    .intersection(
      ClientRequestTokenStringSchema,
      z
        .any()
        .meta({
          description:
            "A unique identifier for the request. If you don't set the client request token, Amazon Comprehend generates one.",
        }),
    )
    .exactOptional(),
  VolumeKmsKeyId: z
    .intersection(
      KmsKeyIdSchema,
      z
        .any()
        .meta({
          description:
            '<p>ID for the Amazon Web Services Key Management Service (KMS) key that Amazon Comprehend uses to encrypt data on the storage volume attached to the ML compute instance(s) that process the analysis job. The VolumeKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
        }),
    )
    .exactOptional(),
  VpcConfig: z
    .intersection(
      VpcConfigSchema,
      z
        .any()
        .meta({
          description:
            'Configuration parameters for an optional private Virtual Private Cloud (VPC) containing the resources you are using for your sentiment detection job. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html">Amazon VPC</a>. ',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            'Tags to associate with the sentiment detection job. A tag is a key-value pair that adds metadata to a resource used by Amazon Comprehend. For example, a tag with "Sales" as the key might be added to a resource to indicate its use by the sales department.',
        }),
    )
    .exactOptional(),
})

export type StartSentimentDetectionJobRequestSchema = z.infer<
  typeof StartSentimentDetectionJobRequestSchema
>

export const StartTargetedSentimentDetectionJobResponseSchema = z.object({
  JobId: z
    .intersection(
      JobIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier generated for the job. To get the status of a job, use this identifier with the <code>DescribeTargetedSentimentDetectionJob</code> operation.',
        }),
    )
    .exactOptional(),
  JobArn: z
    .intersection(
      ComprehendArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of the targeted sentiment detection job. It is a unique, fully qualified identifier for the job. It includes the Amazon Web Services account, Amazon Web Services Region, and the job ID. The format of the ARN is as follows:</p> <p> <code>arn:&lt;partition&gt;:comprehend:&lt;region&gt;:&lt;account-id&gt;:targeted-sentiment-detection-job/&lt;job-id&gt;</code> </p> <p>The following is an example job ARN:</p> <p> <code>arn:aws:comprehend:us-west-2:111122223333:targeted-sentiment-detection-job/1234abcd12ab34cd56ef1234567890ab</code> </p>',
        }),
    )
    .exactOptional(),
  JobStatus: z
    .intersection(
      JobStatusSchema,
      z
        .any()
        .meta({
          description:
            '<p>The status of the job. </p> <ul> <li> <p>SUBMITTED - The job has been received and is queued for processing.</p> </li> <li> <p>IN_PROGRESS - Amazon Comprehend is processing the job.</p> </li> <li> <p>COMPLETED - The job was successfully completed and the output is available.</p> </li> <li> <p>FAILED - The job did not complete. To get details, use the <code>DescribeTargetedSentimentDetectionJob</code> operation.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type StartTargetedSentimentDetectionJobResponseSchema = z.infer<
  typeof StartTargetedSentimentDetectionJobResponseSchema
>

export const StartTargetedSentimentDetectionJobRequestSchema = z.object({
  InputDataConfig: InputDataConfigSchema,
  OutputDataConfig: z.intersection(
    OutputDataConfigSchema,
    z.any().meta({ description: 'Specifies where to send the output files. ' }),
  ),
  DataAccessRoleArn: z.intersection(
    IamRoleArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend read access to your input data. For more information, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/access-control-managing-permissions.html#auth-role-permissions">Role-based permissions</a>.',
      }),
  ),
  JobName: z
    .intersection(JobNameSchema, z.any().meta({ description: 'The identifier of the job.' }))
    .exactOptional(),
  LanguageCode: z.intersection(
    LanguageCodeSchema,
    z
      .any()
      .meta({
        description:
          'The language of the input documents. Currently, English is the only supported language.',
      }),
  ),
  ClientRequestToken: z
    .intersection(
      ClientRequestTokenStringSchema,
      z
        .any()
        .meta({
          description:
            "A unique identifier for the request. If you don't set the client request token, Amazon Comprehend generates one.",
        }),
    )
    .exactOptional(),
  VolumeKmsKeyId: z
    .intersection(
      KmsKeyIdSchema,
      z
        .any()
        .meta({
          description:
            '<p>ID for the KMS key that Amazon Comprehend uses to encrypt data on the storage volume attached to the ML compute instance(s) that process the analysis job. The VolumeKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
        }),
    )
    .exactOptional(),
  VpcConfig: VpcConfigSchema.exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            'Tags to associate with the targeted sentiment detection job. A tag is a key-value pair that adds metadata to a resource used by Amazon Comprehend. For example, a tag with "Sales" as the key might be added to a resource to indicate its use by the sales department.',
        }),
    )
    .exactOptional(),
})

export type StartTargetedSentimentDetectionJobRequestSchema = z.infer<
  typeof StartTargetedSentimentDetectionJobRequestSchema
>

export const StartTopicsDetectionJobResponseSchema = z.object({
  JobId: z
    .intersection(
      JobIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier generated for the job. To get the status of the job, use this identifier with the <code>DescribeTopicDetectionJob</code> operation.',
        }),
    )
    .exactOptional(),
  JobArn: z
    .intersection(
      ComprehendArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of the topics detection job. It is a unique, fully qualified identifier for the job. It includes the Amazon Web Services account, Amazon Web Services Region, and the job ID. The format of the ARN is as follows:</p> <p> <code>arn:&lt;partition&gt;:comprehend:&lt;region&gt;:&lt;account-id&gt;:topics-detection-job/&lt;job-id&gt;</code> </p> <p>The following is an example job ARN:</p> <p> <code>arn:aws:comprehend:us-west-2:111122223333:document-classification-job/1234abcd12ab34cd56ef1234567890ab</code> </p>',
        }),
    )
    .exactOptional(),
  JobStatus: z
    .intersection(
      JobStatusSchema,
      z
        .any()
        .meta({
          description:
            '<p>The status of the job: </p> <ul> <li> <p>SUBMITTED - The job has been received and is queued for processing.</p> </li> <li> <p>IN_PROGRESS - Amazon Comprehend is processing the job.</p> </li> <li> <p>COMPLETED - The job was successfully completed and the output is available.</p> </li> <li> <p>FAILED - The job did not complete. To get details, use the <code>DescribeTopicDetectionJob</code> operation.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type StartTopicsDetectionJobResponseSchema = z.infer<
  typeof StartTopicsDetectionJobResponseSchema
>

export const NumberOfTopicsIntegerSchema = z.int().min(1).max(100)

export type NumberOfTopicsIntegerSchema = z.infer<typeof NumberOfTopicsIntegerSchema>

export const StartTopicsDetectionJobRequestSchema = z.object({
  InputDataConfig: z.intersection(
    InputDataConfigSchema,
    z
      .any()
      .meta({ description: 'Specifies the format and location of the input data for the job.' }),
  ),
  OutputDataConfig: z.intersection(
    OutputDataConfigSchema,
    z
      .any()
      .meta({
        description:
          'Specifies where to send the output files. The output is a compressed archive with two files, <code>topic-terms.csv</code> that lists the terms associated with each topic, and <code>doc-topics.csv</code> that lists the documents associated with each topic',
      }),
  ),
  DataAccessRoleArn: z.intersection(
    IamRoleArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend read access to your input data. For more information, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/security_iam_id-based-policy-examples.html#auth-role-permissions">Role-based permissions</a>.',
      }),
  ),
  JobName: z
    .intersection(JobNameSchema, z.any().meta({ description: 'The identifier of the job.' }))
    .exactOptional(),
  NumberOfTopics: z
    .intersection(
      NumberOfTopicsIntegerSchema,
      z.any().meta({ description: 'The number of topics to detect.' }),
    )
    .exactOptional(),
  ClientRequestToken: z
    .intersection(
      ClientRequestTokenStringSchema,
      z
        .any()
        .meta({
          description:
            'A unique identifier for the request. If you do not set the client request token, Amazon Comprehend generates one.',
        }),
    )
    .exactOptional(),
  VolumeKmsKeyId: z
    .intersection(
      KmsKeyIdSchema,
      z
        .any()
        .meta({
          description:
            '<p>ID for the Amazon Web Services Key Management Service (KMS) key that Amazon Comprehend uses to encrypt data on the storage volume attached to the ML compute instance(s) that process the analysis job. The VolumeKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
        }),
    )
    .exactOptional(),
  VpcConfig: z
    .intersection(
      VpcConfigSchema,
      z
        .any()
        .meta({
          description:
            'Configuration parameters for an optional private Virtual Private Cloud (VPC) containing the resources you are using for your topic detection job. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html">Amazon VPC</a>. ',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            'Tags to associate with the topics detection job. A tag is a key-value pair that adds metadata to a resource used by Amazon Comprehend. For example, a tag with "Sales" as the key might be added to a resource to indicate its use by the sales department.',
        }),
    )
    .exactOptional(),
})

export type StartTopicsDetectionJobRequestSchema = z.infer<
  typeof StartTopicsDetectionJobRequestSchema
>

export const StopDominantLanguageDetectionJobResponseSchema = z.object({
  JobId: z
    .intersection(
      JobIdSchema,
      z
        .any()
        .meta({ description: 'The identifier of the dominant language detection job to stop.' }),
    )
    .exactOptional(),
  JobStatus: z
    .intersection(
      JobStatusSchema,
      z
        .any()
        .meta({
          description:
            'Either <code>STOP_REQUESTED</code> if the job is currently running, or <code>STOPPED</code> if the job was previously stopped with the <code>StopDominantLanguageDetectionJob</code> operation.',
        }),
    )
    .exactOptional(),
})

export type StopDominantLanguageDetectionJobResponseSchema = z.infer<
  typeof StopDominantLanguageDetectionJobResponseSchema
>

export const StopDominantLanguageDetectionJobRequestSchema = z.object({
  JobId: z.intersection(
    JobIdSchema,
    z.any().meta({ description: 'The identifier of the dominant language detection job to stop.' }),
  ),
})

export type StopDominantLanguageDetectionJobRequestSchema = z.infer<
  typeof StopDominantLanguageDetectionJobRequestSchema
>

export const StopEntitiesDetectionJobResponseSchema = z.object({
  JobId: z
    .intersection(
      JobIdSchema,
      z.any().meta({ description: 'The identifier of the entities detection job to stop.' }),
    )
    .exactOptional(),
  JobStatus: z
    .intersection(
      JobStatusSchema,
      z
        .any()
        .meta({
          description:
            'Either <code>STOP_REQUESTED</code> if the job is currently running, or <code>STOPPED</code> if the job was previously stopped with the <code>StopEntitiesDetectionJob</code> operation.',
        }),
    )
    .exactOptional(),
})

export type StopEntitiesDetectionJobResponseSchema = z.infer<
  typeof StopEntitiesDetectionJobResponseSchema
>

export const StopEntitiesDetectionJobRequestSchema = z.object({
  JobId: z.intersection(
    JobIdSchema,
    z.any().meta({ description: 'The identifier of the entities detection job to stop.' }),
  ),
})

export type StopEntitiesDetectionJobRequestSchema = z.infer<
  typeof StopEntitiesDetectionJobRequestSchema
>

export const StopEventsDetectionJobResponseSchema = z.object({
  JobId: z
    .intersection(
      JobIdSchema,
      z.any().meta({ description: 'The identifier of the events detection job to stop.' }),
    )
    .exactOptional(),
  JobStatus: z
    .intersection(
      JobStatusSchema,
      z.any().meta({ description: 'The status of the events detection job.' }),
    )
    .exactOptional(),
})

export type StopEventsDetectionJobResponseSchema = z.infer<
  typeof StopEventsDetectionJobResponseSchema
>

export const StopEventsDetectionJobRequestSchema = z.object({
  JobId: z.intersection(
    JobIdSchema,
    z.any().meta({ description: 'The identifier of the events detection job to stop.' }),
  ),
})

export type StopEventsDetectionJobRequestSchema = z.infer<
  typeof StopEventsDetectionJobRequestSchema
>

export const StopKeyPhrasesDetectionJobResponseSchema = z.object({
  JobId: z
    .intersection(
      JobIdSchema,
      z.any().meta({ description: 'The identifier of the key phrases detection job to stop.' }),
    )
    .exactOptional(),
  JobStatus: z
    .intersection(
      JobStatusSchema,
      z
        .any()
        .meta({
          description:
            'Either <code>STOP_REQUESTED</code> if the job is currently running, or <code>STOPPED</code> if the job was previously stopped with the <code>StopKeyPhrasesDetectionJob</code> operation.',
        }),
    )
    .exactOptional(),
})

export type StopKeyPhrasesDetectionJobResponseSchema = z.infer<
  typeof StopKeyPhrasesDetectionJobResponseSchema
>

export const StopKeyPhrasesDetectionJobRequestSchema = z.object({
  JobId: z.intersection(
    JobIdSchema,
    z.any().meta({ description: 'The identifier of the key phrases detection job to stop.' }),
  ),
})

export type StopKeyPhrasesDetectionJobRequestSchema = z.infer<
  typeof StopKeyPhrasesDetectionJobRequestSchema
>

export const StopPiiEntitiesDetectionJobResponseSchema = z.object({
  JobId: z
    .intersection(
      JobIdSchema,
      z.any().meta({ description: 'The identifier of the PII entities detection job to stop.' }),
    )
    .exactOptional(),
  JobStatus: z
    .intersection(
      JobStatusSchema,
      z.any().meta({ description: 'The status of the PII entities detection job.' }),
    )
    .exactOptional(),
})

export type StopPiiEntitiesDetectionJobResponseSchema = z.infer<
  typeof StopPiiEntitiesDetectionJobResponseSchema
>

export const StopPiiEntitiesDetectionJobRequestSchema = z.object({
  JobId: z.intersection(
    JobIdSchema,
    z.any().meta({ description: 'The identifier of the PII entities detection job to stop.' }),
  ),
})

export type StopPiiEntitiesDetectionJobRequestSchema = z.infer<
  typeof StopPiiEntitiesDetectionJobRequestSchema
>

export const StopSentimentDetectionJobResponseSchema = z.object({
  JobId: z
    .intersection(
      JobIdSchema,
      z.any().meta({ description: 'The identifier of the sentiment detection job to stop.' }),
    )
    .exactOptional(),
  JobStatus: z
    .intersection(
      JobStatusSchema,
      z
        .any()
        .meta({
          description:
            'Either <code>STOP_REQUESTED</code> if the job is currently running, or <code>STOPPED</code> if the job was previously stopped with the <code>StopSentimentDetectionJob</code> operation.',
        }),
    )
    .exactOptional(),
})

export type StopSentimentDetectionJobResponseSchema = z.infer<
  typeof StopSentimentDetectionJobResponseSchema
>

export const StopSentimentDetectionJobRequestSchema = z.object({
  JobId: z.intersection(
    JobIdSchema,
    z.any().meta({ description: 'The identifier of the sentiment detection job to stop.' }),
  ),
})

export type StopSentimentDetectionJobRequestSchema = z.infer<
  typeof StopSentimentDetectionJobRequestSchema
>

export const StopTargetedSentimentDetectionJobResponseSchema = z.object({
  JobId: z
    .intersection(
      JobIdSchema,
      z
        .any()
        .meta({ description: 'The identifier of the targeted sentiment detection job to stop.' }),
    )
    .exactOptional(),
  JobStatus: z
    .intersection(
      JobStatusSchema,
      z
        .any()
        .meta({
          description:
            'Either <code>STOP_REQUESTED</code> if the job is currently running, or <code>STOPPED</code> if the job was previously stopped with the <code>StopSentimentDetectionJob</code> operation.',
        }),
    )
    .exactOptional(),
})

export type StopTargetedSentimentDetectionJobResponseSchema = z.infer<
  typeof StopTargetedSentimentDetectionJobResponseSchema
>

export const StopTargetedSentimentDetectionJobRequestSchema = z.object({
  JobId: z.intersection(
    JobIdSchema,
    z
      .any()
      .meta({ description: 'The identifier of the targeted sentiment detection job to stop.' }),
  ),
})

export type StopTargetedSentimentDetectionJobRequestSchema = z.infer<
  typeof StopTargetedSentimentDetectionJobRequestSchema
>

export const StopTrainingDocumentClassifierResponseSchema = z.object({})

export type StopTrainingDocumentClassifierResponseSchema = z.infer<
  typeof StopTrainingDocumentClassifierResponseSchema
>

export const StopTrainingDocumentClassifierRequestSchema = z.object({
  DocumentClassifierArn: z.intersection(
    DocumentClassifierArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) that identifies the document classifier currently being trained.',
      }),
  ),
})

export type StopTrainingDocumentClassifierRequestSchema = z.infer<
  typeof StopTrainingDocumentClassifierRequestSchema
>

export const StopTrainingEntityRecognizerResponseSchema = z.object({})

export type StopTrainingEntityRecognizerResponseSchema = z.infer<
  typeof StopTrainingEntityRecognizerResponseSchema
>

export const StopTrainingEntityRecognizerRequestSchema = z.object({
  EntityRecognizerArn: z.intersection(
    EntityRecognizerArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) that identifies the entity recognizer currently being trained.',
      }),
  ),
})

export type StopTrainingEntityRecognizerRequestSchema = z.infer<
  typeof StopTrainingEntityRecognizerRequestSchema
>

export const TagResourceResponseSchema = z.object({})

export type TagResourceResponseSchema = z.infer<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = z.object({
  ResourceArn: z.intersection(
    ComprehendArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the given Amazon Comprehend resource to which you want to associate the tags. ',
      }),
  ),
  Tags: z.intersection(
    TagListSchema,
    z
      .any()
      .meta({
        description:
          'Tags being associated with a specific Amazon Comprehend resource. There can be a maximum of 50 tags (both existing and pending) associated with a specific resource. ',
      }),
  ),
})

export type TagResourceRequestSchema = z.infer<typeof TagResourceRequestSchema>

export const ConcurrentModificationExceptionSchema = z.any()

export type ConcurrentModificationExceptionSchema = z.infer<
  typeof ConcurrentModificationExceptionSchema
>

export const UntagResourceResponseSchema = z.object({})

export type UntagResourceResponseSchema = z.infer<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = z.array(TagKeySchema)

export type TagKeyListSchema = z.infer<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = z.object({
  ResourceArn: z.intersection(
    ComprehendArnSchema,
    z
      .any()
      .meta({
        description:
          ' The Amazon Resource Name (ARN) of the given Amazon Comprehend resource from which you want to remove the tags. ',
      }),
  ),
  TagKeys: z.intersection(
    TagKeyListSchema,
    z
      .any()
      .meta({
        description:
          'The initial part of a key-value pair that forms a tag being removed from a given resource. For example, a tag with "Sales" as the key might be added to a resource to indicate its use by the sales department. Keys must be unique and cannot be duplicated for a particular resource. ',
      }),
  ),
})

export type UntagResourceRequestSchema = z.infer<typeof UntagResourceRequestSchema>

export const TooManyTagKeysExceptionSchema = z.any()

export type TooManyTagKeysExceptionSchema = z.infer<typeof TooManyTagKeysExceptionSchema>

export const UpdateEndpointResponseSchema = z.object({
  DesiredModelArn: z
    .intersection(
      ComprehendModelArnSchema,
      z.any().meta({ description: 'The Amazon Resource Number (ARN) of the new model.' }),
    )
    .exactOptional(),
})

export type UpdateEndpointResponseSchema = z.infer<typeof UpdateEndpointResponseSchema>

export const UpdateEndpointRequestSchema = z.object({
  EndpointArn: z.intersection(
    ComprehendEndpointArnSchema,
    z
      .any()
      .meta({ description: 'The Amazon Resource Number (ARN) of the endpoint being updated.' }),
  ),
  DesiredModelArn: z
    .intersection(
      ComprehendModelArnSchema,
      z
        .any()
        .meta({
          description: 'The ARN of the new model to use when updating an existing endpoint.',
        }),
    )
    .exactOptional(),
  DesiredInferenceUnits: z
    .intersection(
      InferenceUnitsIntegerSchema,
      z
        .any()
        .meta({
          description:
            ' The desired number of inference units to be used by the model using this endpoint. Each inference unit represents of a throughput of 100 characters per second.',
        }),
    )
    .exactOptional(),
  DesiredDataAccessRoleArn: z
    .intersection(
      IamRoleArnSchema,
      z
        .any()
        .meta({
          description:
            'Data access role ARN to use in case the new model is encrypted with a customer CMK.',
        }),
    )
    .exactOptional(),
  FlywheelArn: z
    .intersection(
      ComprehendFlywheelArnSchema,
      z.any().meta({ description: 'The Amazon Resource Number (ARN) of the flywheel' }),
    )
    .exactOptional(),
})

export type UpdateEndpointRequestSchema = z.infer<typeof UpdateEndpointRequestSchema>

export const UpdateFlywheelResponseSchema = z.object({
  FlywheelProperties: z
    .intersection(
      FlywheelPropertiesSchema,
      z.any().meta({ description: 'The flywheel properties.' }),
    )
    .exactOptional(),
})

export type UpdateFlywheelResponseSchema = z.infer<typeof UpdateFlywheelResponseSchema>

export const UpdateDataSecurityConfigSchema = z
  .object({
    ModelKmsKeyId: z
      .intersection(
        KmsKeyIdSchema,
        z
          .any()
          .meta({
            description:
              '<p>ID for the KMS key that Amazon Comprehend uses to encrypt trained custom models. The ModelKmsKeyId can be either of the following formats:</p> <ul> <li> <p>KMS Key ID: <code>"1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> <li> <p>Amazon Resource Name (ARN) of a KMS Key: <code>"arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab"</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    VolumeKmsKeyId: z
      .intersection(
        KmsKeyIdSchema,
        z
          .any()
          .meta({
            description: 'ID for the KMS key that Amazon Comprehend uses to encrypt the volume.',
          }),
      )
      .exactOptional(),
    VpcConfig: VpcConfigSchema.exactOptional(),
  })
  .meta({ description: 'Data security configuration.' })

export type UpdateDataSecurityConfigSchema = z.infer<typeof UpdateDataSecurityConfigSchema>

export const UpdateFlywheelRequestSchema = z.object({
  FlywheelArn: z.intersection(
    ComprehendFlywheelArnSchema,
    z.any().meta({ description: 'The Amazon Resource Number (ARN) of the flywheel to update.' }),
  ),
  ActiveModelArn: z
    .intersection(
      ComprehendModelArnSchema,
      z
        .any()
        .meta({ description: 'The Amazon Resource Number (ARN) of the active model version.' }),
    )
    .exactOptional(),
  DataAccessRoleArn: z
    .intersection(
      IamRoleArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend permission to access the flywheel data.',
        }),
    )
    .exactOptional(),
  DataSecurityConfig: z
    .intersection(
      UpdateDataSecurityConfigSchema,
      z.any().meta({ description: 'Flywheel data security configuration.' }),
    )
    .exactOptional(),
})

export type UpdateFlywheelRequestSchema = z.infer<typeof UpdateFlywheelRequestSchema>
