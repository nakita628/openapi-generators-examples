import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AdvancedRecognitionSettingSchema,
  AggregatedUtterancesFilterSchema,
  AggregatedUtterancesSortAttributeSchema,
  AssociatedTranscriptFilterSchema,
  AudioLogSettingsListSchema,
  BatchCreateCustomVocabularyItemResponseSchema,
  BatchDeleteCustomVocabularyItemResponseSchema,
  BatchUpdateCustomVocabularyItemResponseSchema,
  BooleanSchema,
  BotAliasLocaleSettingsSchema,
  BotFilterSchema,
  BotLocaleFilterSchema,
  BotLocaleSortAttributeSchema,
  BotMemberSchema,
  BotSortAttributeSchema,
  BotVersionLocaleDetailsSchema,
  BotVersionSortAttributeSchema,
  BoxedBooleanSchema,
  BuildBotLocaleResponseSchema,
  ChildDirectedSchema,
  ConditionalSpecificationSchema,
  CreateBotAliasResponseSchema,
  CreateBotLocaleResponseSchema,
  CreateBotResponseSchema,
  CreateBotVersionResponseSchema,
  CreateIntentResponseSchema,
  CreateSlotResponseSchema,
  CreateSlotTypeResponseSchema,
  CustomVocabularyEntryIdSchema,
  CustomVocabularyItemSchema,
  DeleteBotAliasResponseSchema,
  DeleteBotLocaleResponseSchema,
  DeleteBotResponseSchema,
  DeleteBotVersionResponseSchema,
  DeleteCustomVocabularyResponseSchema,
  DeleteUtterancesResponseSchema,
  DescribeBotAliasResponseSchema,
  DescribeBotLocaleResponseSchema,
  DescribeBotRecommendationResponseSchema,
  DescribeBotResponseSchema,
  DescribeBotVersionResponseSchema,
  DescribeCustomVocabularyMetadataResponseSchema,
  DescribeIntentResponseSchema,
  DescribeSlotResponseSchema,
  DescribeSlotTypeResponseSchema,
  DialogCodeHookInvocationSettingSchema,
  DialogStateSchema,
  ElicitationCodeHookInvocationSettingSchema,
  FilePasswordSchema,
  FulfillmentUpdatesSpecificationSchema,
  GrammarSlotTypeSettingSchema,
  InputContextSchema,
  IntentFilterSchema,
  IntentSortAttributeSchema,
  KendraIndexArnSchema,
  KmsKeyArnSchema,
  ListAggregatedUtterancesResponseSchema,
  ListBotAliasesResponseSchema,
  ListBotLocalesResponseSchema,
  ListBotRecommendationsResponseSchema,
  ListBotVersionsResponseSchema,
  ListBotsResponseSchema,
  ListCustomVocabularyItemsResponseSchema,
  ListIntentsResponseSchema,
  ListRecommendedIntentsResponseSchema,
  ListSlotTypesResponseSchema,
  ListSlotsResponseSchema,
  NewCustomVocabularyItemSchema,
  ObfuscationSettingTypeSchema,
  OutputContextSchema,
  PostFulfillmentStatusSpecificationSchema,
  PromptSpecificationSchema,
  QueryFilterStringSchema,
  RelativeAggregationDurationSchema,
  ResponseSpecificationSchema,
  S3BucketTranscriptSourceSchema,
  SampleUtteranceSchema,
  SampleUtterancesListSchema,
  SearchAssociatedTranscriptsResponseSchema,
  SlotCaptureSettingSchema,
  SlotConstraintSchema,
  SlotDefaultValueSpecificationSchema,
  SlotFilterSchema,
  SlotPrioritySchema,
  SlotSortAttributeSchema,
  SlotTypeFilterSchema,
  SlotTypeSortAttributeSchema,
  SlotTypeValueSchema,
  SlotValueRegexFilterSchema,
  SlotValueResolutionStrategySchema,
  SortOrderSchema,
  StartBotRecommendationResponseSchema,
  StopBotRecommendationResponseSchema,
  SubSlotExpressionSchema,
  SubSlotSpecificationMapSchema,
  SubSlotTypeListSchema,
  TagValueSchema,
  TextLogSettingsListSchema,
  UpdateBotAliasResponseSchema,
  UpdateBotLocaleResponseSchema,
  UpdateBotRecommendationResponseSchema,
  UpdateBotResponseSchema,
  UpdateIntentResponseSchema,
  UpdateSlotResponseSchema,
  UpdateSlotTypeResponseSchema,
  VoiceEngineSchema,
  VoiceIdSchema,
  WaitAndContinueSpecificationSchema,
} from '../components'

export const putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabularyDEFAULTBatchcreate =
  os
    .route({
      method: 'PUT',
      path: '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/customvocabulary/DEFAULT/batchcreate',
      description:
        "Create a batch of custom vocabulary items for a given bot locale's custom vocabulary.",
      successDescription: 'Success',
    })
    .input(
      type({
        botId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
        botVersion: type('string')
          .and(/^(DRAFT|[0-9]+)$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters')),
        localeId: type('string'),
        customVocabularyItemList: type(type(NewCustomVocabularyItemSchema).array())
          .and(type('1 <= unknown[] <= 10'))
          .describe(
            'A list of new custom vocabulary items. Each entry must contain a phrase and can optionally contain a displayAs and/or a weight.',
          ),
      }),
    )
    .output(BatchCreateCustomVocabularyItemResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabularyDEFAULTBatchdelete =
  os
    .route({
      method: 'POST',
      path: '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/customvocabulary/DEFAULT/batchdelete',
      description:
        "Delete a batch of custom vocabulary items for a given bot locale's custom vocabulary.",
      successDescription: 'Success',
    })
    .input(
      type({
        botId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
        botVersion: type('string')
          .and(/^(DRAFT|[0-9]+)$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters')),
        localeId: type('string'),
        customVocabularyItemList: type(type(CustomVocabularyEntryIdSchema).array())
          .and(type('1 <= unknown[] <= 10'))
          .describe(
            'A list of custom vocabulary items requested to be deleted. Each entry must contain the unique custom vocabulary entry identifier.',
          ),
      }),
    )
    .output(BatchDeleteCustomVocabularyItemResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabularyDEFAULTBatchupdate =
  os
    .route({
      method: 'PUT',
      path: '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/customvocabulary/DEFAULT/batchupdate',
      description:
        "Update a batch of custom vocabulary items for a given bot locale's custom vocabulary.",
      successDescription: 'Success',
    })
    .input(
      type({
        botId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
        botVersion: type('string')
          .and(/^(DRAFT|[0-9]+)$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters')),
        localeId: type('string'),
        customVocabularyItemList: type(type(CustomVocabularyItemSchema).array())
          .and(type('1 <= unknown[] <= 10'))
          .describe(
            'A list of custom vocabulary items with updated fields. Each entry must contain a phrase and can optionally contain a displayAs and/or a weight.',
          ),
      }),
    )
    .output(BatchUpdateCustomVocabularyItemResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBotsBotIdBotversionsBotVersionBotlocalesLocaleId = os
  .route({
    method: 'GET',
    path: '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/',
    description: 'Describes the settings that a bot has for a specific locale. ',
    successDescription: 'Success',
  })
  .input(
    type({
      botId: type('string')
        .and(/^[0-9a-zA-Z]+$/)
        .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
      botVersion: type('string')
        .and(/^(DRAFT|[0-9]+)$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters')),
      localeId: type('string'),
    }),
  )
  .output(DescribeBotLocaleResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBotsBotIdBotversionsBotVersionBotlocalesLocaleId = os
  .route({
    method: 'POST',
    path: '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/',
    description:
      'Builds a bot, its intents, and its slot types into a specific locale. A bot can be built into multiple locales. At runtime the locale is used to choose a specific build of the bot.',
    successStatus: 202,
    successDescription: 'Success',
  })
  .input(
    type({
      botId: type('string')
        .and(/^[0-9a-zA-Z]+$/)
        .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
      botVersion: type('string')
        .and(/^DRAFT$/)
        .narrow((data, ctx) => [...data].length === 5 || ctx.mustBe('exactly 5 characters')),
      localeId: type('string'),
    }),
  )
  .output(BuildBotLocaleResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBotsBotIdBotversionsBotVersionBotlocalesLocaleId = os
  .route({
    method: 'PUT',
    path: '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/',
    description: 'Updates the settings that a bot has for a specific locale.',
    successStatus: 202,
    successDescription: 'Success',
  })
  .input(
    type({
      botId: type('string')
        .and(/^[0-9a-zA-Z]+$/)
        .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
      botVersion: type('string')
        .and(/^DRAFT$/)
        .narrow((data, ctx) => [...data].length === 5 || ctx.mustBe('exactly 5 characters')),
      localeId: type('string'),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
        .describe('The new description of the locale.'),
      nluIntentConfidenceThreshold: type('number >= 0 & number <= 1').describe(
        'The new confidence threshold where Amazon Lex inserts the <code>AMAZON.FallbackIntent</code> and <code>AMAZON.KendraSearchIntent</code> intents in the list of possible intents for an utterance.',
      ),
      'voiceSettings?': type({
        'voiceId?': type(VoiceIdSchema).and(
          type('unknown').describe('The identifier of the Amazon Polly voice to use.'),
        ),
        'engine?': type(VoiceEngineSchema).and(
          type('unknown').describe(
            '<p>Indicates the type of Amazon Polly voice that Amazon Lex should use for voice interaction with the user. For more information, see the <a href="https://docs.aws.amazon.com/polly/latest/dg/API_SynthesizeSpeech.html#polly-SynthesizeSpeech-request-Engine"> <code>engine</code> parameter of the <code>SynthesizeSpeech</code> operation</a> in the <i>Amazon Polly developer guide</i>.</p> <p>If you do not specify a value, the default is <code>standard</code>.</p>',
          ),
        ),
      }).describe('Defines settings for using an Amazon Polly voice to communicate with a user.'),
    }),
  )
  .output(UpdateBotLocaleResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBotsBotIdBotversionsBotVersionBotlocalesLocaleId = os
  .route({
    method: 'DELETE',
    path: '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/',
    description:
      '<p>Removes a locale from a bot.</p> <p>When you delete a locale, all intents, slots, and slot types defined for the locale are also deleted.</p>',
    successStatus: 202,
    successDescription: 'Success',
  })
  .input(
    type({
      botId: type('string')
        .and(/^[0-9a-zA-Z]+$/)
        .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
      botVersion: type('string')
        .and(/^DRAFT$/)
        .narrow((data, ctx) => [...data].length === 5 || ctx.mustBe('exactly 5 characters')),
      localeId: type('string'),
    }),
  )
  .output(DeleteBotLocaleResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBots = os
  .route({
    method: 'POST',
    path: '/bots/',
    description: 'Gets a list of available bots.',
    successDescription: 'Success',
  })
  .input(
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      'sortBy?': type({
        'attribute?': type(BotSortAttributeSchema).and(
          type('unknown').describe('The attribute to use to sort the list of bots.'),
        ),
        'order?': type(SortOrderSchema).and(
          type('unknown').describe(
            'The order to sort the list. You can choose ascending or descending.',
          ),
        ),
      }).describe('Specifies attributes for sorting a list of bots.'),
      'filters?': type(type(BotFilterSchema).array())
        .and(type('1 <= unknown[] <= 2'))
        .describe(
          'Provides the specification of a filter used to limit the bots in the response to only those that match the filter specification. You can only specify one filter and one string to filter on.',
        ),
    }),
  )
  .output(ListBotsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBots = os
  .route({
    method: 'PUT',
    path: '/bots/',
    description: 'Creates an Amazon Lex conversational bot. ',
    successStatus: 202,
    successDescription: 'Success',
  })
  .input(
    type({
      botName: type('string')
        .and(/^([0-9a-zA-Z][_-]?)+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe(
          'The name of the bot. The bot name must be unique in the account that creates the bot.',
        ),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
        .describe(
          'A description of the bot. It appears in lists to help you identify a particular bot.',
        ),
      roleArn: type('string')
        .and(/^arn:aws:iam::[0-9]{12}:role\/.*$/)
        .narrow((data, ctx) => [...data].length >= 32 || ctx.mustBe('at least 32 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          'The Amazon Resource Name (ARN) of an IAM role that has permission to access the bot.',
        ),
      dataPrivacy: type({
        'childDirected?': type(ChildDirectedSchema).and(
          type('unknown').describe(
            'For each Amazon Lex bot created with the Amazon Lex Model Building Service, you must specify whether your use of Amazon Lex is related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to the Children\'s Online Privacy Protection Act (COPPA) by specifying <code>true</code> or <code>false</code> in the <code>childDirected</code> field. By specifying <code>true</code> in the <code>childDirected</code> field, you confirm that your use of Amazon Lex <b>is</b> related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA. By specifying <code>false</code> in the <code>childDirected</code> field, you confirm that your use of Amazon Lex <b>is not</b> related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA. You may not specify a default value for the <code>childDirected</code> field that does not accurately reflect whether your use of Amazon Lex is related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA. If your use of Amazon Lex relates to a website, program, or other application that is directed in whole or in part, to children under age 13, you must obtain any required verifiable parental consent under COPPA. For information regarding the use of Amazon Lex in connection with websites, programs, or other applications that are directed or targeted, in whole or in part, to children under age 13, see the <a href="https://aws.amazon.com/lex/faqs#data-security">Amazon Lex FAQ</a>.',
          ),
        ),
      }).describe(
        'By default, data stored by Amazon Lex is encrypted. The <code>DataPrivacy</code> structure provides settings that determine how Amazon Lex handles special cases of securing the data for your bot. ',
      ),
      idleSessionTTLInSeconds: type('number.integer >= 60 & number.integer <= 86400').describe(
        "<p>The time, in seconds, that Amazon Lex should keep information about a user's conversation with the bot. </p> <p>A user interaction remains active for the amount of time specified. If no conversation occurs during this time, the session expires and Amazon Lex deletes any data provided before the timeout.</p> <p>You can specify between 60 (1 minute) and 86,400 (24 hours) seconds.</p>",
      ),
      'botTags?': type({ '[string]': TagValueSchema }).describe(
        "A list of tags to add to the bot. You can only add tags when you create a bot. You can't use the <code>UpdateBot</code> operation to update tags. To update tags, use the <code>TagResource</code> operation.",
      ),
      'testBotAliasTags?': type({ '[string]': TagValueSchema }).describe(
        "A list of tags to add to the test alias for a bot. You can only add tags when you create a bot. You can't use the <code>UpdateAlias</code> operation to update tags. To update tags on the test alias, use the <code>TagResource</code> operation.",
      ),
      'botType?': type("'Bot' | 'BotNetwork'").describe('The type of a bot to create.'),
      'botMembers?': type(type(BotMemberSchema).array())
        .and(type('0 <= unknown[] <= 10'))
        .describe('The list of bot members in a network to be created.'),
    }),
  )
  .output(CreateBotResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBotsBotIdBotaliases = os
  .route({
    method: 'POST',
    path: '/bots/{botId}/botaliases/',
    description: 'Gets a list of aliases for the specified bot.',
    successDescription: 'Success',
  })
  .input(
    type({
      botId: type('string')
        .and(/^[0-9a-zA-Z]+$/)
        .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
      'maxResults?': type('string'),
      'nextToken?': type('string'),
    }),
  )
  .output(ListBotAliasesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBotsBotIdBotaliases = os
  .route({
    method: 'PUT',
    path: '/bots/{botId}/botaliases/',
    description:
      '<p>Creates an alias for the specified version of a bot. Use an alias to enable you to change the version of a bot without updating applications that use the bot.</p> <p>For example, you can create an alias called "PROD" that your applications use to call the Amazon Lex bot. </p>',
    successStatus: 202,
    successDescription: 'Success',
  })
  .input(
    type({
      botId: type('string')
        .and(/^[0-9a-zA-Z]+$/)
        .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
      botAliasName: type('string')
        .and(/^([0-9a-zA-Z][_-]?)+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('The alias to create. The name must be unique for the bot.'),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
        .describe('A description of the alias. Use this description to help identify the alias.'),
      'botVersion?': type('string')
        .and(/^[0-9]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters'))
        .describe(
          'The version of the bot that this alias points to. You can use the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_UpdateBotAlias.html">UpdateBotAlias</a> operation to change the bot version associated with the alias.',
        ),
      'botAliasLocaleSettings?': type({ '[string]': BotAliasLocaleSettingsSchema }).describe(
        'Maps configuration information to a specific locale. You can use this parameter to specify a specific Lambda function to run different functions in different locales.',
      ),
      'conversationLogSettings?': type({
        'textLogSettings?': type(TextLogSettingsListSchema).and(
          type('unknown').describe(
            'The Amazon CloudWatch Logs settings for logging text and metadata.',
          ),
        ),
        'audioLogSettings?': type(AudioLogSettingsListSchema).and(
          type('unknown').describe('The Amazon S3 settings for logging audio to an S3 bucket.'),
        ),
      }).describe(
        'Configures conversation logging that saves audio, text, and metadata for the conversations with your users.',
      ),
      'sentimentAnalysisSettings?': type({
        'detectSentiment?': type(BooleanSchema).and(
          type('unknown').describe(
            'Sets whether Amazon Lex uses Amazon Comprehend to detect the sentiment of user utterances.',
          ),
        ),
      }).describe(
        'Determines whether Amazon Lex will use Amazon Comprehend to detect the sentiment of user utterances.',
      ),
      'tags?': type({ '[string]': TagValueSchema }).describe(
        "A list of tags to add to the bot alias. You can only add tags when you create an alias, you can't use the <code>UpdateBotAlias</code> operation to update the tags on a bot alias. To update tags, use the <code>TagResource</code> operation.",
      ),
    }),
  )
  .output(CreateBotAliasResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBotsBotIdBotversionsBotVersionBotlocales = os
  .route({
    method: 'POST',
    path: '/bots/{botId}/botversions/{botVersion}/botlocales/',
    description: 'Gets a list of locales for the specified bot.',
    successDescription: 'Success',
  })
  .input(
    type({
      botId: type('string')
        .and(/^[0-9a-zA-Z]+$/)
        .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
      botVersion: type('string')
        .and(/^(DRAFT|[0-9]+)$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters')),
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      'sortBy?': type({
        'attribute?': type(BotLocaleSortAttributeSchema).and(
          type('unknown').describe('The bot locale attribute to sort by.'),
        ),
        'order?': type(SortOrderSchema).and(
          type('unknown').describe(
            'Specifies whether to sort the bot locales in ascending or descending order.',
          ),
        ),
      }).describe('Specifies attributes for sorting a list of bot locales.'),
      'filters?': type(type(BotLocaleFilterSchema).array())
        .and(type('unknown[] == 1'))
        .describe(
          'Provides the specification for a filter used to limit the response to only those locales that match the filter specification. You can only specify one filter and one value to filter on.',
        ),
    }),
  )
  .output(ListBotLocalesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBotsBotIdBotversionsBotVersionBotlocales = os
  .route({
    method: 'PUT',
    path: '/bots/{botId}/botversions/{botVersion}/botlocales/',
    description:
      'Creates a locale in the bot. The locale contains the intents and slot types that the bot uses in conversations with users in the specified language and locale. You must add a locale to a bot before you can add intents and slot types to the bot.',
    successStatus: 202,
    successDescription: 'Success',
  })
  .input(
    type({
      botId: type('string')
        .and(/^[0-9a-zA-Z]+$/)
        .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
      botVersion: type('string')
        .and(/^DRAFT$/)
        .narrow((data, ctx) => [...data].length === 5 || ctx.mustBe('exactly 5 characters')),
      localeId: type('string').describe(
        'The identifier of the language and locale that the bot will be used in. The string must match one of the supported locales. All of the intents, slot types, and slots used in the bot must have the same locale. For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/how-languages.html">Supported languages</a>.',
      ),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
        .describe(
          'A description of the bot locale. Use this to help identify the bot locale in lists.',
        ),
      nluIntentConfidenceThreshold: type('number >= 0 & number <= 1').describe(
        '<p>Determines the threshold where Amazon Lex will insert the <code>AMAZON.FallbackIntent</code>, <code>AMAZON.KendraSearchIntent</code>, or both when returning alternative intents. <code>AMAZON.FallbackIntent</code> and <code>AMAZON.KendraSearchIntent</code> are only inserted if they are configured for the bot.</p> <p>For example, suppose a bot is configured with the confidence threshold of 0.80 and the <code>AMAZON.FallbackIntent</code>. Amazon Lex returns three alternative intents with the following confidence scores: IntentA (0.70), IntentB (0.60), IntentC (0.50). The response from the <code>RecognizeText</code> operation would be:</p> <ul> <li> <p>AMAZON.FallbackIntent</p> </li> <li> <p>IntentA</p> </li> <li> <p>IntentB</p> </li> <li> <p>IntentC</p> </li> </ul>',
      ),
      'voiceSettings?': type({
        'voiceId?': type(VoiceIdSchema).and(
          type('unknown').describe('The identifier of the Amazon Polly voice to use.'),
        ),
        'engine?': type(VoiceEngineSchema).and(
          type('unknown').describe(
            '<p>Indicates the type of Amazon Polly voice that Amazon Lex should use for voice interaction with the user. For more information, see the <a href="https://docs.aws.amazon.com/polly/latest/dg/API_SynthesizeSpeech.html#polly-SynthesizeSpeech-request-Engine"> <code>engine</code> parameter of the <code>SynthesizeSpeech</code> operation</a> in the <i>Amazon Polly developer guide</i>.</p> <p>If you do not specify a value, the default is <code>standard</code>.</p>',
          ),
        ),
      }).describe('Defines settings for using an Amazon Polly voice to communicate with a user.'),
    }),
  )
  .output(CreateBotLocaleResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBotsBotIdBotversions = os
  .route({
    method: 'POST',
    path: '/bots/{botId}/botversions/',
    description:
      '<p>Gets information about all of the versions of a bot.</p> <p>The <code>ListBotVersions</code> operation returns a summary of each version of a bot. For example, if a bot has three numbered versions, the <code>ListBotVersions</code> operation returns for summaries, one for each numbered version and one for the <code>DRAFT</code> version.</p> <p>The <code>ListBotVersions</code> operation always returns at least one version, the <code>DRAFT</code> version.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      botId: type('string')
        .and(/^[0-9a-zA-Z]+$/)
        .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      'sortBy?': type({
        'attribute?': type(BotVersionSortAttributeSchema).and(
          type('unknown').describe('The attribute to use to sort the list of versions.'),
        ),
        'order?': type(SortOrderSchema).and(
          type('unknown').describe(
            'The order to sort the list. You can specify ascending or descending order.',
          ),
        ),
      }).describe('Specifies attributes for sorting a list of bot versions.'),
    }),
  )
  .output(ListBotVersionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBotsBotIdBotversions = os
  .route({
    method: 'PUT',
    path: '/bots/{botId}/botversions/',
    description:
      "<p>Creates a new version of the bot based on the <code>DRAFT</code> version. If the <code>DRAFT</code> version of this resource hasn't changed since you created the last version, Amazon Lex doesn't create a new version, it returns the last created version.</p> <p>When you create the first version of a bot, Amazon Lex sets the version to 1. Subsequent versions increment by 1.</p>",
    successStatus: 202,
    successDescription: 'Success',
  })
  .input(
    type({
      botId: type('string')
        .and(/^[0-9a-zA-Z]+$/)
        .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
        .describe(
          'A description of the version. Use the description to help identify the version in lists.',
        ),
      botVersionLocaleSpecification: type({ '[string]': BotVersionLocaleDetailsSchema }).describe(
        'Specifies the locales that Amazon Lex adds to this version. You can choose the <code>Draft</code> version or any other previously published version for each locale. When you specify a source version, the locale data is copied from the source version to the new version.',
      ),
    }),
  )
  .output(CreateBotVersionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntents = os
  .route({
    method: 'POST',
    path: '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/intents/',
    description: 'Get a list of intents that meet the specified criteria.',
    successDescription: 'Success',
  })
  .input(
    type({
      botId: type('string')
        .and(/^[0-9a-zA-Z]+$/)
        .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
      botVersion: type('string')
        .and(/^(DRAFT|[0-9]+)$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters')),
      localeId: type('string'),
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      'sortBy?': type({
        'attribute?': type(IntentSortAttributeSchema).and(
          type('unknown').describe('The attribute to use to sort the list of intents.'),
        ),
        'order?': type(SortOrderSchema).and(
          type('unknown').describe(
            'The order to sort the list. You can choose ascending or descending.',
          ),
        ),
      }).describe('Specifies attributes for sorting a list of intents.'),
      'filters?': type(type(IntentFilterSchema).array())
        .and(type('unknown[] == 1'))
        .describe(
          'Provides the specification of a filter used to limit the intents in the response to only those that match the filter specification. You can only specify one filter and only one string to filter on.',
        ),
    }),
  )
  .output(ListIntentsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntents = os
  .route({
    method: 'PUT',
    path: '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/intents/',
    description:
      '<p>Creates an intent.</p> <p>To define the interaction between the user and your bot, you define one or more intents. For example, for a pizza ordering bot you would create an <code>OrderPizza</code> intent.</p> <p>When you create an intent, you must provide a name. You can optionally provide the following:</p> <ul> <li> <p>Sample utterances. For example, "I want to order a pizza" and "Can I order a pizza." You can\'t provide utterances for built-in intents.</p> </li> <li> <p>Information to be gathered. You specify slots for the information that you bot requests from the user. You can specify standard slot types, such as date and time, or custom slot types for your application.</p> </li> <li> <p>How the intent is fulfilled. You can provide a Lambda function or configure the intent to return the intent information to your client application. If you use a Lambda function, Amazon Lex invokes the function when all of the intent information is available.</p> </li> <li> <p>A confirmation prompt to send to the user to confirm an intent. For example, "Shall I order your pizza?"</p> </li> <li> <p>A conclusion statement to send to the user after the intent is fulfilled. For example, "I ordered your pizza."</p> </li> <li> <p>A follow-up prompt that asks the user for additional activity. For example, "Do you want a drink with your pizza?"</p> </li> </ul>',
    successDescription: 'Success',
  })
  .input(
    type({
      botId: type('string')
        .and(/^[0-9a-zA-Z]+$/)
        .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
      botVersion: type('string')
        .and(/^DRAFT$/)
        .narrow((data, ctx) => [...data].length === 5 || ctx.mustBe('exactly 5 characters')),
      localeId: type('string'),
      intentName: type('string')
        .and(/^([0-9a-zA-Z][_-]?)+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe(
          'The name of the intent. Intent names must be unique in the locale that contains the intent and cannot match the name of any built-in intent.',
        ),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
        .describe(
          'A description of the intent. Use the description to help identify the intent in lists.',
        ),
      'parentIntentSignature?': type('string').describe(
        'A unique identifier for the built-in intent to base this intent on.',
      ),
      'sampleUtterances?': type(SampleUtteranceSchema)
        .array()
        .describe(
          '<p>An array of strings that a user might say to signal the intent. For example, "I want a pizza", or "I want a {PizzaSize} pizza". </p> <p>In an utterance, slot names are enclosed in curly braces ("{", "}") to indicate where they should be displayed in the utterance shown to the user.. </p>',
        ),
      'dialogCodeHook?': type({
        'enabled?': type(BooleanSchema).and(
          type('unknown').describe(
            'Enables the dialog code hook so that it processes user requests.',
          ),
        ),
      }).describe(
        'Settings that determine the Lambda function that Amazon Lex uses for processing user responses.',
      ),
      'fulfillmentCodeHook?': type({
        'enabled?': type(BooleanSchema).and(
          type('unknown').describe(
            'Indicates whether a Lambda function should be invoked to fulfill a specific intent.',
          ),
        ),
        'postFulfillmentStatusSpecification?': type(PostFulfillmentStatusSpecificationSchema).and(
          type('unknown').describe(
            'Provides settings for messages sent to the user for after the Lambda fulfillment function completes. Post-fulfillment messages can be sent for both streaming and non-streaming conversations.',
          ),
        ),
        'fulfillmentUpdatesSpecification?': type(FulfillmentUpdatesSpecificationSchema).and(
          type('unknown').describe(
            'Provides settings for update messages sent to the user for long-running Lambda fulfillment functions. Fulfillment updates can be used only with streaming conversations.',
          ),
        ),
        'active?': type(BoxedBooleanSchema).and(
          type('unknown').describe(
            "Determines whether the fulfillment code hook is used. When <code>active</code> is false, the code hook doesn't run.",
          ),
        ),
      }).describe('Determines if a Lambda function should be invoked for a specific intent.'),
      'intentConfirmationSetting?': type({
        'promptSpecification?': type(PromptSpecificationSchema).and(
          type('unknown').describe(
            '<p>Prompts the user to confirm the intent. This question should have a yes or no answer.</p> <p>Amazon Lex uses this prompt to ensure that the user acknowledges that the intent is ready for fulfillment. For example, with the <code>OrderPizza</code> intent, you might want to confirm that the order is correct before placing it. For other intents, such as intents that simply respond to user questions, you might not need to ask the user for confirmation before providing the information. </p>',
          ),
        ),
        'declinationResponse?': type(ResponseSpecificationSchema).and(
          type('unknown').describe(
            'When the user answers "no" to the question defined in <code>promptSpecification</code>, Amazon Lex responds with this response to acknowledge that the intent was canceled. ',
          ),
        ),
        'active?': type(BoxedBooleanSchema).and(
          type('unknown').describe(
            "Specifies whether the intent's confirmation is sent to the user. When this field is false, confirmation and declination responses aren't sent. If the <code>active</code> field isn't specified, the default is true.",
          ),
        ),
        'confirmationResponse?': ResponseSpecificationSchema,
        'confirmationNextStep?': type(DialogStateSchema).and(
          type('unknown').describe(
            'Specifies the next step that the bot executes when the customer confirms the intent.',
          ),
        ),
        'confirmationConditional?': type(ConditionalSpecificationSchema).and(
          type('unknown').describe(
            'A list of conditional branches to evaluate after the intent is closed.',
          ),
        ),
        'declinationNextStep?': type(DialogStateSchema).and(
          type('unknown').describe(
            'Specifies the next step that the bot executes when the customer declines the intent.',
          ),
        ),
        'declinationConditional?': type(ConditionalSpecificationSchema).and(
          type('unknown').describe(
            'A list of conditional branches to evaluate after the intent is declined.',
          ),
        ),
        'failureResponse?': ResponseSpecificationSchema,
        'failureNextStep?': type(DialogStateSchema).and(
          type('unknown').describe(
            'The next step to take in the conversation if the confirmation step fails.',
          ),
        ),
        'failureConditional?': ConditionalSpecificationSchema,
        'codeHook?': type(DialogCodeHookInvocationSettingSchema).and(
          type('unknown').describe(
            "The <code>DialogCodeHookInvocationSetting</code> object associated with intent's confirmation step. The dialog code hook is triggered based on these invocation settings when the confirmation next step or declination next step or failure next step is <code>InvokeDialogCodeHook</code>. ",
          ),
        ),
        'elicitationCodeHook?': type(ElicitationCodeHookInvocationSettingSchema).and(
          type('unknown').describe(
            'The <code>DialogCodeHookInvocationSetting</code> used when the code hook is invoked during confirmation prompt retries.',
          ),
        ),
      }).describe(
        'Provides a prompt for making sure that the user is ready for the intent to be fulfilled.',
      ),
      'intentClosingSetting?': type({
        'closingResponse?': type(ResponseSpecificationSchema).and(
          type('unknown').describe(
            'The response that Amazon Lex sends to the user when the intent is complete.',
          ),
        ),
        'active?': type(BoxedBooleanSchema).and(
          type('unknown').describe(
            "Specifies whether an intent's closing response is used. When this field is false, the closing response isn't sent to the user. If the <code>active</code> field isn't specified, the default is true.",
          ),
        ),
        'nextStep?': type(DialogStateSchema).and(
          type('unknown').describe(
            "Specifies the next step that the bot executes after playing the intent's closing response.",
          ),
        ),
        'conditional?': type(ConditionalSpecificationSchema).and(
          type('unknown').describe(
            "A list of conditional branches associated with the intent's closing response. These branches are executed when the <code>nextStep</code> attribute is set to <code>EvalutateConditional</code>.",
          ),
        ),
      }).describe(
        'Provides a statement the Amazon Lex conveys to the user when the intent is successfully fulfilled.',
      ),
      'inputContexts?': type(type(InputContextSchema).array())
        .and(type('0 <= unknown[] <= 5'))
        .describe(
          '<p>A list of contexts that must be active for this intent to be considered by Amazon Lex.</p> <p>When an intent has an input context list, Amazon Lex only considers using the intent in an interaction with the user when the specified contexts are included in the active context list for the session. If the contexts are not active, then Amazon Lex will not use the intent.</p> <p>A context can be automatically activated using the <code>outputContexts</code> property or it can be set at runtime.</p> <p> For example, if there are two intents with different input contexts that respond to the same utterances, only the intent with the active context will respond.</p> <p>An intent may have up to 5 input contexts. If an intent has multiple input contexts, all of the contexts must be active to consider the intent.</p>',
        ),
      'outputContexts?': type(type(OutputContextSchema).array())
        .and(type('0 <= unknown[] <= 10'))
        .describe(
          '<p>A lists of contexts that the intent activates when it is fulfilled.</p> <p>You can use an output context to indicate the intents that Amazon Lex should consider for the next turn of the conversation with a customer. </p> <p>When you use the <code>outputContextsList</code> property, all of the contexts specified in the list are activated when the intent is fulfilled. You can set up to 10 output contexts. You can also set the number of conversation turns that the context should be active, or the length of time that the context should be active.</p>',
        ),
      'kendraConfiguration?': type({
        'kendraIndex?': type(KendraIndexArnSchema).and(
          type('unknown').describe(
            'The Amazon Resource Name (ARN) of the Amazon Kendra index that you want the AMAZON.KendraSearchIntent intent to search. The index must be in the same account and Region as the Amazon Lex bot.',
          ),
        ),
        'queryFilterStringEnabled?': type(BooleanSchema).and(
          type('unknown').describe(
            'Determines whether the AMAZON.KendraSearchIntent intent uses a custom query string to query the Amazon Kendra index.',
          ),
        ),
        'queryFilterString?': type(QueryFilterStringSchema).and(
          type('unknown').describe(
            'A query filter that Amazon Lex sends to Amazon Kendra to filter the response from a query. The filter is in the format defined by Amazon Kendra. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/filtering.html">Filtering queries</a>.',
          ),
        ),
      }).describe(
        "Provides configuration information for the AMAZON.KendraSearchIntent intent. When you use this intent, Amazon Lex searches the specified Amazon Kendra index and returns documents from the index that match the user's utterance.",
      ),
      'initialResponseSetting?': type({
        'initialResponse?': ResponseSpecificationSchema,
        'nextStep?': type(DialogStateSchema).and(
          type('unknown').describe('The next step in the conversation.'),
        ),
        'conditional?': ConditionalSpecificationSchema,
        'codeHook?': DialogCodeHookInvocationSettingSchema,
      }).describe(
        'Configuration setting for a response sent to the user before Amazon Lex starts eliciting slots.',
      ),
    }),
  )
  .output(CreateIntentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdSlots = os
  .route({
    method: 'POST',
    path: '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/intents/{intentId}/slots/',
    description: 'Gets a list of slots that match the specified criteria.',
    successDescription: 'Success',
  })
  .input(
    type({
      botId: type('string')
        .and(/^[0-9a-zA-Z]+$/)
        .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
      botVersion: type('string')
        .and(/^(DRAFT|[0-9]+)$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters')),
      localeId: type('string'),
      intentId: type('string')
        .and(/^[0-9a-zA-Z]+$/)
        .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      'sortBy?': type({
        'attribute?': type(SlotSortAttributeSchema).and(
          type('unknown').describe('The attribute to use to sort the list.'),
        ),
        'order?': type(SortOrderSchema).and(
          type('unknown').describe(
            'The order to sort the list. You can choose ascending or descending.',
          ),
        ),
      }).describe('Specifies attributes for sorting a list of bots.'),
      'filters?': type(type(SlotFilterSchema).array())
        .and(type('unknown[] == 1'))
        .describe(
          'Provides the specification of a filter used to limit the slots in the response to only those that match the filter specification. You can only specify one filter and only one string to filter on.',
        ),
    }),
  )
  .output(ListSlotsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdSlots = os
  .route({
    method: 'PUT',
    path: '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/intents/{intentId}/slots/',
    description:
      'Creates a slot in an intent. A slot is a variable needed to fulfill an intent. For example, an <code>OrderPizza</code> intent might need slots for size, crust, and number of pizzas. For each slot, you define one or more utterances that Amazon Lex uses to elicit a response from the user. ',
    successDescription: 'Success',
  })
  .input(
    type({
      botId: type('string')
        .and(/^[0-9a-zA-Z]+$/)
        .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
      botVersion: type('string')
        .and(/^DRAFT$/)
        .narrow((data, ctx) => [...data].length === 5 || ctx.mustBe('exactly 5 characters')),
      localeId: type('string'),
      intentId: type('string')
        .and(/^[0-9a-zA-Z]+$/)
        .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
      slotName: type('string')
        .and(/^([0-9a-zA-Z][_-]?)+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe(
          'The name of the slot. Slot names must be unique within the bot that contains the slot.',
        ),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
        .describe('A description of the slot. Use this to help identify the slot in lists.'),
      'slotTypeId?': type('string')
        .and(/^((AMAZON\.)[a-zA-Z_]+?|[0-9a-zA-Z]+)$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters'))
        .describe(
          'The unique identifier for the slot type associated with this slot. The slot type determines the values that can be entered into the slot.',
        ),
      valueElicitationSetting: type({
        'defaultValueSpecification?': type(SlotDefaultValueSpecificationSchema).and(
          type('unknown').describe(
            "A list of default values for a slot. Default values are used when Amazon Lex hasn't determined a value for a slot. You can specify default values from context variables, session attributes, and defined values.",
          ),
        ),
        'slotConstraint?': type(SlotConstraintSchema).and(
          type('unknown').describe('Specifies whether the slot is required or optional.'),
        ),
        'promptSpecification?': type(PromptSpecificationSchema).and(
          type('unknown').describe(
            'The prompt that Amazon Lex uses to elicit the slot value from the user.',
          ),
        ),
        'sampleUtterances?': type(SampleUtterancesListSchema).and(
          type('unknown').describe(
            'If you know a specific pattern that users might respond to an Amazon Lex request for a slot value, you can provide those utterances to improve accuracy. This is optional. In most cases, Amazon Lex is capable of understanding user utterances.',
          ),
        ),
        'waitAndContinueSpecification?': WaitAndContinueSpecificationSchema,
        'slotCaptureSetting?': type(SlotCaptureSettingSchema).and(
          type('unknown').describe(
            'Specifies the settings that Amazon Lex uses when a slot value is successfully entered by a user.',
          ),
        ),
      }).describe(
        'Specifies the elicitation setting details for constituent sub slots of a composite slot.',
      ),
      'obfuscationSetting?': type({
        'obfuscationSettingType?': type(ObfuscationSettingTypeSchema).and(
          type('unknown').describe(
            'Value that determines whether Amazon Lex obscures slot values in conversation logs. The default is to obscure the values.',
          ),
        ),
      }).describe('Determines whether Amazon Lex obscures slot values in conversation logs. '),
      'multipleValuesSetting?': type({
        'allowMultipleValues?': type(BooleanSchema).and(
          type('unknown').describe(
            '<p>Indicates whether a slot can return multiple values. When <code>true</code>, the slot may return more than one value in a response. When <code>false</code>, the slot returns only a single value.</p> <p>Multi-value slots are only available in the en-US locale. If you set this value to <code>true</code> in any other locale, Amazon Lex throws a <code>ValidationException</code>.</p> <p>If the <code>allowMutlipleValues</code> is not set, the default value is <code>false</code>.</p>',
          ),
        ),
      }).describe('Indicates whether a slot can return multiple values.'),
      'subSlotSetting?': type({
        'expression?': type(SubSlotExpressionSchema).and(
          type('unknown').describe(
            'The expression text for defining the constituent sub slots in the composite slot using logical AND and OR operators.',
          ),
        ),
        'slotSpecifications?': type(SubSlotSpecificationMapSchema).and(
          type('unknown').describe(
            'Specifications for the constituent sub slots of a composite slot.',
          ),
        ),
      }).describe(
        'Specifications for the constituent sub slots and the expression for the composite slot.',
      ),
    }),
  )
  .output(CreateSlotResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBotsBotIdBotversionsBotVersionBotlocalesLocaleIdSlottypes = os
  .route({
    method: 'POST',
    path: '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/slottypes/',
    description: 'Gets a list of slot types that match the specified criteria.',
    successDescription: 'Success',
  })
  .input(
    type({
      botId: type('string')
        .and(/^[0-9a-zA-Z]+$/)
        .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
      botVersion: type('string')
        .and(/^(DRAFT|[0-9]+)$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters')),
      localeId: type('string'),
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      'sortBy?': type({
        'attribute?': type(SlotTypeSortAttributeSchema).and(
          type('unknown').describe('The attribute to use to sort the list of slot types.'),
        ),
        'order?': type(SortOrderSchema).and(
          type('unknown').describe(
            'The order to sort the list. You can say ascending or descending.',
          ),
        ),
      }).describe('Specifies attributes for sorting a list of slot types.'),
      'filters?': type(type(SlotTypeFilterSchema).array())
        .and(type('unknown[] == 1'))
        .describe(
          'Provides the specification of a filter used to limit the slot types in the response to only those that match the filter specification. You can only specify one filter and only one string to filter on.',
        ),
    }),
  )
  .output(ListSlotTypesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdSlottypes = os
  .route({
    method: 'PUT',
    path: '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/slottypes/',
    description:
      '<p>Creates a custom slot type</p> <p> To create a custom slot type, specify a name for the slot type and a set of enumeration values, the values that a slot of this type can assume. </p>',
    successDescription: 'Success',
  })
  .input(
    type({
      botId: type('string')
        .and(/^[0-9a-zA-Z]+$/)
        .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
      botVersion: type('string')
        .and(/^DRAFT$/)
        .narrow((data, ctx) => [...data].length === 5 || ctx.mustBe('exactly 5 characters')),
      localeId: type('string'),
      slotTypeName: type('string')
        .and(/^([0-9a-zA-Z][_-]?)+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('The name for the slot. A slot type name must be unique within the account.'),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
        .describe(
          'A description of the slot type. Use the description to help identify the slot type in lists.',
        ),
      'slotTypeValues?': type(type(SlotTypeValueSchema).array())
        .and(type('1 <= unknown[] <= 10000'))
        .describe(
          'A list of <code>SlotTypeValue</code> objects that defines the values that the slot type can take. Each value can have a list of synonyms, additional values that help train the machine learning model about the values that it resolves for a slot.',
        ),
      'valueSelectionSetting?': type({
        'resolutionStrategy?': type(SlotValueResolutionStrategySchema).and(
          type('unknown').describe(
            "<p>Determines the slot resolution strategy that Amazon Lex uses to return slot type values. The field can be set to one of the following values:</p> <ul> <li> <p>OriginalValue - Returns the value entered by the user, if the user value is similar to the slot value.</p> </li> <li> <p>TopResolution - If there is a resolution list for the slot, return the first value in the resolution list as the slot type value. If there is no resolution list, null is returned.</p> </li> </ul> <p>If you don't specify the valueSelectionStrategy, the default is OriginalValue. </p>",
          ),
        ),
        'regexFilter?': type(SlotValueRegexFilterSchema).and(
          type('unknown').describe('A regular expression used to validate the value of a slot.'),
        ),
        'advancedRecognitionSetting?': type(AdvancedRecognitionSettingSchema).and(
          type('unknown').describe(
            'Provides settings that enable advanced recognition settings for slot values.',
          ),
        ),
      }).describe('Contains settings used by Amazon Lex to select a slot value.'),
      'parentSlotTypeSignature?': type('string').describe(
        '<p>The built-in slot type used as a parent of this slot type. When you define a parent slot type, the new slot type has the configuration of the parent slot type.</p> <p>Only <code>AMAZON.AlphaNumeric</code> is supported.</p>',
      ),
      'externalSourceSetting?': type({
        'grammarSlotTypeSetting?': type(GrammarSlotTypeSettingSchema).and(
          type('unknown').describe(
            'Settings required for a slot type based on a grammar that you provide.',
          ),
        ),
      }).describe("Provides information about the external source of the slot type's definition."),
      'compositeSlotTypeSetting?': type({
        'subSlots?': type(SubSlotTypeListSchema).and(
          type('unknown').describe('Subslots in the composite slot.'),
        ),
      }).describe(
        'A composite slot is a combination of two or more slots that capture multiple pieces of information in a single user input.',
      ),
    }),
  )
  .output(CreateSlotTypeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBotsBotId = os
  .route({
    method: 'GET',
    path: '/bots/{botId}/',
    description: 'Provides metadata information about a bot. ',
    successDescription: 'Success',
  })
  .input(
    type({
      botId: type('string')
        .and(/^[0-9a-zA-Z]+$/)
        .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
    }),
  )
  .output(DescribeBotResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBotsBotId = os
  .route({
    method: 'PUT',
    path: '/bots/{botId}/',
    description: 'Updates the configuration of an existing bot. ',
    successStatus: 202,
    successDescription: 'Success',
  })
  .input(
    type({
      botId: type('string')
        .and(/^[0-9a-zA-Z]+$/)
        .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
      botName: type('string')
        .and(/^([0-9a-zA-Z][_-]?)+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe(
          'The new name of the bot. The name must be unique in the account that creates the bot.',
        ),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
        .describe('A description of the bot.'),
      roleArn: type('string')
        .and(/^arn:aws:iam::[0-9]{12}:role\/.*$/)
        .narrow((data, ctx) => [...data].length >= 32 || ctx.mustBe('at least 32 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          'The Amazon Resource Name (ARN) of an IAM role that has permissions to access the bot.',
        ),
      dataPrivacy: type({
        'childDirected?': type(ChildDirectedSchema).and(
          type('unknown').describe(
            'For each Amazon Lex bot created with the Amazon Lex Model Building Service, you must specify whether your use of Amazon Lex is related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to the Children\'s Online Privacy Protection Act (COPPA) by specifying <code>true</code> or <code>false</code> in the <code>childDirected</code> field. By specifying <code>true</code> in the <code>childDirected</code> field, you confirm that your use of Amazon Lex <b>is</b> related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA. By specifying <code>false</code> in the <code>childDirected</code> field, you confirm that your use of Amazon Lex <b>is not</b> related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA. You may not specify a default value for the <code>childDirected</code> field that does not accurately reflect whether your use of Amazon Lex is related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA. If your use of Amazon Lex relates to a website, program, or other application that is directed in whole or in part, to children under age 13, you must obtain any required verifiable parental consent under COPPA. For information regarding the use of Amazon Lex in connection with websites, programs, or other applications that are directed or targeted, in whole or in part, to children under age 13, see the <a href="https://aws.amazon.com/lex/faqs#data-security">Amazon Lex FAQ</a>.',
          ),
        ),
      }).describe(
        'By default, data stored by Amazon Lex is encrypted. The <code>DataPrivacy</code> structure provides settings that determine how Amazon Lex handles special cases of securing the data for your bot. ',
      ),
      idleSessionTTLInSeconds: type('number.integer >= 60 & number.integer <= 86400').describe(
        "<p>The time, in seconds, that Amazon Lex should keep information about a user's conversation with the bot.</p> <p>A user interaction remains active for the amount of time specified. If no conversation occurs during this time, the session expires and Amazon Lex deletes any data provided before the timeout.</p> <p>You can specify between 60 (1 minute) and 86,400 (24 hours) seconds.</p>",
      ),
      'botType?': type("'Bot' | 'BotNetwork'").describe('The type of the bot to be updated.'),
      'botMembers?': type(type(BotMemberSchema).array())
        .and(type('0 <= unknown[] <= 10'))
        .describe('The list of bot members in the network associated with the update action.'),
    }),
  )
  .output(UpdateBotResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBotsBotId = os
  .route({
    method: 'DELETE',
    path: '/bots/{botId}/',
    description:
      '<p>Deletes all versions of a bot, including the <code>Draft</code> version. To delete a specific version, use the <code>DeleteBotVersion</code> operation.</p> <p>When you delete a bot, all of the resources contained in the bot are also deleted. Deleting a bot removes all locales, intents, slot, and slot types defined for the bot.</p> <p>If a bot has an alias, the <code>DeleteBot</code> operation returns a <code>ResourceInUseException</code> exception. If you want to delete the bot and the alias, set the <code>skipResourceInUseCheck</code> parameter to <code>true</code>.</p>',
    successStatus: 202,
    successDescription: 'Success',
  })
  .input(
    type({
      botId: type('string')
        .and(/^[0-9a-zA-Z]+$/)
        .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
      'skipResourceInUseCheck?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    }),
  )
  .output(DeleteBotResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBotsBotIdBotaliasesBotAliasId = os
  .route({
    method: 'GET',
    path: '/bots/{botId}/botaliases/{botAliasId}/',
    description: 'Get information about a specific bot alias.',
    successDescription: 'Success',
  })
  .input(
    type({
      botAliasId: type('string')
        .and(/^(\bTSTALIASID\b|[0-9a-zA-Z]+)$/)
        .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
      botId: type('string')
        .and(/^[0-9a-zA-Z]+$/)
        .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
    }),
  )
  .output(DescribeBotAliasResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBotsBotIdBotaliasesBotAliasId = os
  .route({
    method: 'PUT',
    path: '/bots/{botId}/botaliases/{botAliasId}/',
    description: 'Updates the configuration of an existing bot alias.',
    successStatus: 202,
    successDescription: 'Success',
  })
  .input(
    type({
      botAliasId: type('string')
        .and(/^(\bTSTALIASID\b|[0-9a-zA-Z]+)$/)
        .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
      botId: type('string')
        .and(/^[0-9a-zA-Z]+$/)
        .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
      botAliasName: type('string')
        .and(/^([0-9a-zA-Z][_-]?)+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('The new name to assign to the bot alias.'),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
        .describe('The new description to assign to the bot alias.'),
      'botVersion?': type('string')
        .and(/^(DRAFT|[0-9]+)$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters'))
        .describe('The new bot version to assign to the bot alias.'),
      'botAliasLocaleSettings?': type({ '[string]': BotAliasLocaleSettingsSchema }).describe(
        'The new Lambda functions to use in each locale for the bot alias.',
      ),
      'conversationLogSettings?': type({
        'textLogSettings?': type(TextLogSettingsListSchema).and(
          type('unknown').describe(
            'The Amazon CloudWatch Logs settings for logging text and metadata.',
          ),
        ),
        'audioLogSettings?': type(AudioLogSettingsListSchema).and(
          type('unknown').describe('The Amazon S3 settings for logging audio to an S3 bucket.'),
        ),
      }).describe(
        'Configures conversation logging that saves audio, text, and metadata for the conversations with your users.',
      ),
      'sentimentAnalysisSettings?': type({
        'detectSentiment?': type(BooleanSchema).and(
          type('unknown').describe(
            'Sets whether Amazon Lex uses Amazon Comprehend to detect the sentiment of user utterances.',
          ),
        ),
      }).describe(
        'Determines whether Amazon Lex will use Amazon Comprehend to detect the sentiment of user utterances.',
      ),
    }),
  )
  .output(UpdateBotAliasResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBotsBotIdBotaliasesBotAliasId = os
  .route({
    method: 'DELETE',
    path: '/bots/{botId}/botaliases/{botAliasId}/',
    description: 'Deletes the specified bot alias.',
    successStatus: 202,
    successDescription: 'Success',
  })
  .input(
    type({
      botAliasId: type('string')
        .and(/^(\bTSTALIASID\b|[0-9a-zA-Z]+)$/)
        .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
      botId: type('string')
        .and(/^[0-9a-zA-Z]+$/)
        .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
      'skipResourceInUseCheck?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    }),
  )
  .output(DeleteBotAliasResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBotsBotIdBotversionsBotVersion = os
  .route({
    method: 'GET',
    path: '/bots/{botId}/botversions/{botVersion}/',
    description: 'Provides metadata about a version of a bot.',
    successDescription: 'Success',
  })
  .input(
    type({
      botId: type('string')
        .and(/^[0-9a-zA-Z]+$/)
        .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
      botVersion: type('string')
        .and(/^[0-9]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters')),
    }),
  )
  .output(DescribeBotVersionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBotsBotIdBotversionsBotVersion = os
  .route({
    method: 'DELETE',
    path: '/bots/{botId}/botversions/{botVersion}/',
    description:
      'Deletes a specific version of a bot. To delete all versions of a bot, use the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_DeleteBot.html">DeleteBot</a> operation.',
    successStatus: 202,
    successDescription: 'Success',
  })
  .input(
    type({
      botId: type('string')
        .and(/^[0-9a-zA-Z]+$/)
        .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
      botVersion: type('string')
        .and(/^[0-9]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters')),
      'skipResourceInUseCheck?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    }),
  )
  .output(DeleteBotVersionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabulary = os
  .route({
    method: 'DELETE',
    path: '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/customvocabulary',
    description: 'Removes a custom vocabulary from the specified locale in the specified bot.',
    successStatus: 202,
    successDescription: 'Success',
  })
  .input(
    type({
      botId: type('string')
        .and(/^[0-9a-zA-Z]+$/)
        .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
      botVersion: type('string')
        .and(/^DRAFT$/)
        .narrow((data, ctx) => [...data].length === 5 || ctx.mustBe('exactly 5 characters')),
      localeId: type('string'),
    }),
  )
  .output(DeleteCustomVocabularyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentId = os
  .route({
    method: 'GET',
    path: '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/intents/{intentId}/',
    description: 'Returns metadata about an intent.',
    successDescription: 'Success',
  })
  .input(
    type({
      intentId: type('string')
        .and(/^[0-9a-zA-Z]+$/)
        .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
      botId: type('string')
        .and(/^[0-9a-zA-Z]+$/)
        .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
      botVersion: type('string')
        .and(/^(DRAFT|[0-9]+)$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters')),
      localeId: type('string'),
    }),
  )
  .output(DescribeIntentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentId = os
  .route({
    method: 'PUT',
    path: '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/intents/{intentId}/',
    description: 'Updates the settings for an intent.',
    successDescription: 'Success',
  })
  .input(
    type({
      intentId: type('string')
        .and(/^[0-9a-zA-Z]+$/)
        .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
      botId: type('string')
        .and(/^[0-9a-zA-Z]+$/)
        .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
      botVersion: type('string')
        .and(/^DRAFT$/)
        .narrow((data, ctx) => [...data].length === 5 || ctx.mustBe('exactly 5 characters')),
      localeId: type('string'),
      intentName: type('string')
        .and(/^([0-9a-zA-Z][_-]?)+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('The new name for the intent.'),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
        .describe('The new description of the intent.'),
      'parentIntentSignature?': type('string').describe(
        'The signature of the new built-in intent to use as the parent of this intent.',
      ),
      'sampleUtterances?': type(SampleUtteranceSchema)
        .array()
        .describe('New utterances used to invoke the intent.'),
      'dialogCodeHook?': type({
        'enabled?': type(BooleanSchema).and(
          type('unknown').describe(
            'Enables the dialog code hook so that it processes user requests.',
          ),
        ),
      }).describe(
        'Settings that determine the Lambda function that Amazon Lex uses for processing user responses.',
      ),
      'fulfillmentCodeHook?': type({
        'enabled?': type(BooleanSchema).and(
          type('unknown').describe(
            'Indicates whether a Lambda function should be invoked to fulfill a specific intent.',
          ),
        ),
        'postFulfillmentStatusSpecification?': type(PostFulfillmentStatusSpecificationSchema).and(
          type('unknown').describe(
            'Provides settings for messages sent to the user for after the Lambda fulfillment function completes. Post-fulfillment messages can be sent for both streaming and non-streaming conversations.',
          ),
        ),
        'fulfillmentUpdatesSpecification?': type(FulfillmentUpdatesSpecificationSchema).and(
          type('unknown').describe(
            'Provides settings for update messages sent to the user for long-running Lambda fulfillment functions. Fulfillment updates can be used only with streaming conversations.',
          ),
        ),
        'active?': type(BoxedBooleanSchema).and(
          type('unknown').describe(
            "Determines whether the fulfillment code hook is used. When <code>active</code> is false, the code hook doesn't run.",
          ),
        ),
      }).describe('Determines if a Lambda function should be invoked for a specific intent.'),
      'slotPriorities?': type(SlotPrioritySchema)
        .array()
        .describe('A new list of slots and their priorities that are contained by the intent.'),
      'intentConfirmationSetting?': type({
        'promptSpecification?': type(PromptSpecificationSchema).and(
          type('unknown').describe(
            '<p>Prompts the user to confirm the intent. This question should have a yes or no answer.</p> <p>Amazon Lex uses this prompt to ensure that the user acknowledges that the intent is ready for fulfillment. For example, with the <code>OrderPizza</code> intent, you might want to confirm that the order is correct before placing it. For other intents, such as intents that simply respond to user questions, you might not need to ask the user for confirmation before providing the information. </p>',
          ),
        ),
        'declinationResponse?': type(ResponseSpecificationSchema).and(
          type('unknown').describe(
            'When the user answers "no" to the question defined in <code>promptSpecification</code>, Amazon Lex responds with this response to acknowledge that the intent was canceled. ',
          ),
        ),
        'active?': type(BoxedBooleanSchema).and(
          type('unknown').describe(
            "Specifies whether the intent's confirmation is sent to the user. When this field is false, confirmation and declination responses aren't sent. If the <code>active</code> field isn't specified, the default is true.",
          ),
        ),
        'confirmationResponse?': ResponseSpecificationSchema,
        'confirmationNextStep?': type(DialogStateSchema).and(
          type('unknown').describe(
            'Specifies the next step that the bot executes when the customer confirms the intent.',
          ),
        ),
        'confirmationConditional?': type(ConditionalSpecificationSchema).and(
          type('unknown').describe(
            'A list of conditional branches to evaluate after the intent is closed.',
          ),
        ),
        'declinationNextStep?': type(DialogStateSchema).and(
          type('unknown').describe(
            'Specifies the next step that the bot executes when the customer declines the intent.',
          ),
        ),
        'declinationConditional?': type(ConditionalSpecificationSchema).and(
          type('unknown').describe(
            'A list of conditional branches to evaluate after the intent is declined.',
          ),
        ),
        'failureResponse?': ResponseSpecificationSchema,
        'failureNextStep?': type(DialogStateSchema).and(
          type('unknown').describe(
            'The next step to take in the conversation if the confirmation step fails.',
          ),
        ),
        'failureConditional?': ConditionalSpecificationSchema,
        'codeHook?': type(DialogCodeHookInvocationSettingSchema).and(
          type('unknown').describe(
            "The <code>DialogCodeHookInvocationSetting</code> object associated with intent's confirmation step. The dialog code hook is triggered based on these invocation settings when the confirmation next step or declination next step or failure next step is <code>InvokeDialogCodeHook</code>. ",
          ),
        ),
        'elicitationCodeHook?': type(ElicitationCodeHookInvocationSettingSchema).and(
          type('unknown').describe(
            'The <code>DialogCodeHookInvocationSetting</code> used when the code hook is invoked during confirmation prompt retries.',
          ),
        ),
      }).describe(
        'Provides a prompt for making sure that the user is ready for the intent to be fulfilled.',
      ),
      'intentClosingSetting?': type({
        'closingResponse?': type(ResponseSpecificationSchema).and(
          type('unknown').describe(
            'The response that Amazon Lex sends to the user when the intent is complete.',
          ),
        ),
        'active?': type(BoxedBooleanSchema).and(
          type('unknown').describe(
            "Specifies whether an intent's closing response is used. When this field is false, the closing response isn't sent to the user. If the <code>active</code> field isn't specified, the default is true.",
          ),
        ),
        'nextStep?': type(DialogStateSchema).and(
          type('unknown').describe(
            "Specifies the next step that the bot executes after playing the intent's closing response.",
          ),
        ),
        'conditional?': type(ConditionalSpecificationSchema).and(
          type('unknown').describe(
            "A list of conditional branches associated with the intent's closing response. These branches are executed when the <code>nextStep</code> attribute is set to <code>EvalutateConditional</code>.",
          ),
        ),
      }).describe(
        'Provides a statement the Amazon Lex conveys to the user when the intent is successfully fulfilled.',
      ),
      'inputContexts?': type(type(InputContextSchema).array())
        .and(type('0 <= unknown[] <= 5'))
        .describe(
          'A new list of contexts that must be active in order for Amazon Lex to consider the intent.',
        ),
      'outputContexts?': type(type(OutputContextSchema).array())
        .and(type('0 <= unknown[] <= 10'))
        .describe('A new list of contexts that Amazon Lex activates when the intent is fulfilled.'),
      'kendraConfiguration?': type({
        'kendraIndex?': type(KendraIndexArnSchema).and(
          type('unknown').describe(
            'The Amazon Resource Name (ARN) of the Amazon Kendra index that you want the AMAZON.KendraSearchIntent intent to search. The index must be in the same account and Region as the Amazon Lex bot.',
          ),
        ),
        'queryFilterStringEnabled?': type(BooleanSchema).and(
          type('unknown').describe(
            'Determines whether the AMAZON.KendraSearchIntent intent uses a custom query string to query the Amazon Kendra index.',
          ),
        ),
        'queryFilterString?': type(QueryFilterStringSchema).and(
          type('unknown').describe(
            'A query filter that Amazon Lex sends to Amazon Kendra to filter the response from a query. The filter is in the format defined by Amazon Kendra. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/filtering.html">Filtering queries</a>.',
          ),
        ),
      }).describe(
        "Provides configuration information for the AMAZON.KendraSearchIntent intent. When you use this intent, Amazon Lex searches the specified Amazon Kendra index and returns documents from the index that match the user's utterance.",
      ),
      'initialResponseSetting?': type({
        'initialResponse?': ResponseSpecificationSchema,
        'nextStep?': type(DialogStateSchema).and(
          type('unknown').describe('The next step in the conversation.'),
        ),
        'conditional?': ConditionalSpecificationSchema,
        'codeHook?': DialogCodeHookInvocationSettingSchema,
      }).describe(
        'Configuration setting for a response sent to the user before Amazon Lex starts eliciting slots.',
      ),
    }),
  )
  .output(UpdateIntentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentId = os
  .route({
    method: 'DELETE',
    path: '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/intents/{intentId}/',
    description:
      '<p>Removes the specified intent.</p> <p>Deleting an intent also deletes the slots associated with the intent.</p>',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      intentId: type('string')
        .and(/^[0-9a-zA-Z]+$/)
        .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
      botId: type('string')
        .and(/^[0-9a-zA-Z]+$/)
        .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
      botVersion: type('string')
        .and(/^DRAFT$/)
        .narrow((data, ctx) => [...data].length === 5 || ctx.mustBe('exactly 5 characters')),
      localeId: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdSlotsSlotId = os
  .route({
    method: 'GET',
    path: '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/intents/{intentId}/slots/{slotId}/',
    description: 'Gets metadata information about a slot.',
    successDescription: 'Success',
  })
  .input(
    type({
      slotId: type('string')
        .and(/^[0-9a-zA-Z]+$/)
        .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
      botId: type('string')
        .and(/^[0-9a-zA-Z]+$/)
        .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
      botVersion: type('string')
        .and(/^(DRAFT|[0-9]+)$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters')),
      localeId: type('string'),
      intentId: type('string')
        .and(/^[0-9a-zA-Z]+$/)
        .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
    }),
  )
  .output(DescribeSlotResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdSlotsSlotId = os
  .route({
    method: 'PUT',
    path: '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/intents/{intentId}/slots/{slotId}/',
    description: 'Updates the settings for a slot.',
    successDescription: 'Success',
  })
  .input(
    type({
      slotId: type('string')
        .and(/^[0-9a-zA-Z]+$/)
        .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
      botId: type('string')
        .and(/^[0-9a-zA-Z]+$/)
        .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
      botVersion: type('string')
        .and(/^DRAFT$/)
        .narrow((data, ctx) => [...data].length === 5 || ctx.mustBe('exactly 5 characters')),
      localeId: type('string'),
      intentId: type('string')
        .and(/^[0-9a-zA-Z]+$/)
        .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
      slotName: type('string')
        .and(/^([0-9a-zA-Z][_-]?)+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('The new name for the slot.'),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
        .describe('The new description for the slot.'),
      'slotTypeId?': type('string')
        .and(/^((AMAZON\.)[a-zA-Z_]+?|[0-9a-zA-Z]+)$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters'))
        .describe('The unique identifier of the new slot type to associate with this slot. '),
      valueElicitationSetting: type({
        'defaultValueSpecification?': type(SlotDefaultValueSpecificationSchema).and(
          type('unknown').describe(
            "A list of default values for a slot. Default values are used when Amazon Lex hasn't determined a value for a slot. You can specify default values from context variables, session attributes, and defined values.",
          ),
        ),
        'slotConstraint?': type(SlotConstraintSchema).and(
          type('unknown').describe('Specifies whether the slot is required or optional.'),
        ),
        'promptSpecification?': type(PromptSpecificationSchema).and(
          type('unknown').describe(
            'The prompt that Amazon Lex uses to elicit the slot value from the user.',
          ),
        ),
        'sampleUtterances?': type(SampleUtterancesListSchema).and(
          type('unknown').describe(
            'If you know a specific pattern that users might respond to an Amazon Lex request for a slot value, you can provide those utterances to improve accuracy. This is optional. In most cases, Amazon Lex is capable of understanding user utterances.',
          ),
        ),
        'waitAndContinueSpecification?': WaitAndContinueSpecificationSchema,
        'slotCaptureSetting?': type(SlotCaptureSettingSchema).and(
          type('unknown').describe(
            'Specifies the settings that Amazon Lex uses when a slot value is successfully entered by a user.',
          ),
        ),
      }).describe(
        'Specifies the elicitation setting details for constituent sub slots of a composite slot.',
      ),
      'obfuscationSetting?': type({
        'obfuscationSettingType?': type(ObfuscationSettingTypeSchema).and(
          type('unknown').describe(
            'Value that determines whether Amazon Lex obscures slot values in conversation logs. The default is to obscure the values.',
          ),
        ),
      }).describe('Determines whether Amazon Lex obscures slot values in conversation logs. '),
      'multipleValuesSetting?': type({
        'allowMultipleValues?': type(BooleanSchema).and(
          type('unknown').describe(
            '<p>Indicates whether a slot can return multiple values. When <code>true</code>, the slot may return more than one value in a response. When <code>false</code>, the slot returns only a single value.</p> <p>Multi-value slots are only available in the en-US locale. If you set this value to <code>true</code> in any other locale, Amazon Lex throws a <code>ValidationException</code>.</p> <p>If the <code>allowMutlipleValues</code> is not set, the default value is <code>false</code>.</p>',
          ),
        ),
      }).describe('Indicates whether a slot can return multiple values.'),
      'subSlotSetting?': type({
        'expression?': type(SubSlotExpressionSchema).and(
          type('unknown').describe(
            'The expression text for defining the constituent sub slots in the composite slot using logical AND and OR operators.',
          ),
        ),
        'slotSpecifications?': type(SubSlotSpecificationMapSchema).and(
          type('unknown').describe(
            'Specifications for the constituent sub slots of a composite slot.',
          ),
        ),
      }).describe(
        'Specifications for the constituent sub slots and the expression for the composite slot.',
      ),
    }),
  )
  .output(UpdateSlotResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdSlotsSlotId = os
  .route({
    method: 'DELETE',
    path: '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/intents/{intentId}/slots/{slotId}/',
    description: 'Deletes the specified slot from an intent.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      slotId: type('string')
        .and(/^[0-9a-zA-Z]+$/)
        .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
      botId: type('string')
        .and(/^[0-9a-zA-Z]+$/)
        .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
      botVersion: type('string')
        .and(/^DRAFT$/)
        .narrow((data, ctx) => [...data].length === 5 || ctx.mustBe('exactly 5 characters')),
      localeId: type('string'),
      intentId: type('string')
        .and(/^[0-9a-zA-Z]+$/)
        .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBotsBotIdBotversionsBotVersionBotlocalesLocaleIdSlottypesSlotTypeId = os
  .route({
    method: 'GET',
    path: '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/slottypes/{slotTypeId}/',
    description: 'Gets metadata information about a slot type.',
    successDescription: 'Success',
  })
  .input(
    type({
      slotTypeId: type('string')
        .and(/^[0-9a-zA-Z]+$/)
        .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
      botId: type('string')
        .and(/^[0-9a-zA-Z]+$/)
        .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
      botVersion: type('string')
        .and(/^(DRAFT|[0-9]+)$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters')),
      localeId: type('string'),
    }),
  )
  .output(DescribeSlotTypeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdSlottypesSlotTypeId = os
  .route({
    method: 'PUT',
    path: '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/slottypes/{slotTypeId}/',
    description: 'Updates the configuration of an existing slot type.',
    successStatus: 202,
    successDescription: 'Success',
  })
  .input(
    type({
      slotTypeId: type('string')
        .and(/^[0-9a-zA-Z]+$/)
        .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
      botId: type('string')
        .and(/^[0-9a-zA-Z]+$/)
        .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
      botVersion: type('string')
        .and(/^DRAFT$/)
        .narrow((data, ctx) => [...data].length === 5 || ctx.mustBe('exactly 5 characters')),
      localeId: type('string'),
      slotTypeName: type('string')
        .and(/^([0-9a-zA-Z][_-]?)+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('The new name of the slot type.'),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
        .describe('The new description of the slot type.'),
      'slotTypeValues?': type(type(SlotTypeValueSchema).array())
        .and(type('1 <= unknown[] <= 10000'))
        .describe(
          'A new list of values and their optional synonyms that define the values that the slot type can take.',
        ),
      'valueSelectionSetting?': type({
        'resolutionStrategy?': type(SlotValueResolutionStrategySchema).and(
          type('unknown').describe(
            "<p>Determines the slot resolution strategy that Amazon Lex uses to return slot type values. The field can be set to one of the following values:</p> <ul> <li> <p>OriginalValue - Returns the value entered by the user, if the user value is similar to the slot value.</p> </li> <li> <p>TopResolution - If there is a resolution list for the slot, return the first value in the resolution list as the slot type value. If there is no resolution list, null is returned.</p> </li> </ul> <p>If you don't specify the valueSelectionStrategy, the default is OriginalValue. </p>",
          ),
        ),
        'regexFilter?': type(SlotValueRegexFilterSchema).and(
          type('unknown').describe('A regular expression used to validate the value of a slot.'),
        ),
        'advancedRecognitionSetting?': type(AdvancedRecognitionSettingSchema).and(
          type('unknown').describe(
            'Provides settings that enable advanced recognition settings for slot values.',
          ),
        ),
      }).describe('Contains settings used by Amazon Lex to select a slot value.'),
      'parentSlotTypeSignature?': type('string').describe(
        'The new built-in slot type that should be used as the parent of this slot type.',
      ),
      'externalSourceSetting?': type({
        'grammarSlotTypeSetting?': type(GrammarSlotTypeSettingSchema).and(
          type('unknown').describe(
            'Settings required for a slot type based on a grammar that you provide.',
          ),
        ),
      }).describe("Provides information about the external source of the slot type's definition."),
      'compositeSlotTypeSetting?': type({
        'subSlots?': type(SubSlotTypeListSchema).and(
          type('unknown').describe('Subslots in the composite slot.'),
        ),
      }).describe(
        'A composite slot is a combination of two or more slots that capture multiple pieces of information in a single user input.',
      ),
    }),
  )
  .output(UpdateSlotTypeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBotsBotIdBotversionsBotVersionBotlocalesLocaleIdSlottypesSlotTypeId = os
  .route({
    method: 'DELETE',
    path: '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/slottypes/{slotTypeId}/',
    description:
      '<p>Deletes a slot type from a bot locale.</p> <p>If a slot is using the slot type, Amazon Lex throws a <code>ResourceInUseException</code> exception. To avoid the exception, set the <code>skipResourceInUseCheck</code> parameter to <code>true</code>.</p>',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      slotTypeId: type('string')
        .and(/^[0-9a-zA-Z]+$/)
        .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
      botId: type('string')
        .and(/^[0-9a-zA-Z]+$/)
        .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
      botVersion: type('string')
        .and(/^DRAFT$/)
        .narrow((data, ctx) => [...data].length === 5 || ctx.mustBe('exactly 5 characters')),
      localeId: type('string'),
      'skipResourceInUseCheck?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBotsBotIdUtterances = os
  .route({
    method: 'DELETE',
    path: '/bots/{botId}/utterances/',
    description:
      '<p>Deletes stored utterances.</p> <p>Amazon Lex stores the utterances that users send to your bot. Utterances are stored for 15 days for use with the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_ListAggregatedUtterances.html">ListAggregatedUtterances</a> operation, and then stored indefinitely for use in improving the ability of your bot to respond to user input..</p> <p>Use the <code>DeleteUtterances</code> operation to manually delete utterances for a specific session. When you use the <code>DeleteUtterances</code> operation, utterances stored for improving your bot\'s ability to respond to user input are deleted immediately. Utterances stored for use with the <code>ListAggregatedUtterances</code> operation are deleted after 15 days.</p>',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      botId: type('string')
        .and(/^[0-9a-zA-Z]+$/)
        .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
      'localeId?': type('string'),
      'sessionId?': type('string')
        .and(/[0-9a-zA-Z._:-]+/)
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
    }),
  )
  .output(DeleteUtterancesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsBotRecommendationId =
  os
    .route({
      method: 'GET',
      path: '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/botrecommendations/{botRecommendationId}/',
      description:
        'Provides metadata information about a bot recommendation. This information will enable you to get a description on the request inputs, to download associated transcripts after processing is complete, and to download intents and slot-types generated by the bot recommendation.',
      successDescription: 'Success',
    })
    .input(
      type({
        botId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
        botVersion: type('string')
          .and(/^DRAFT$/)
          .narrow((data, ctx) => [...data].length === 5 || ctx.mustBe('exactly 5 characters')),
        localeId: type('string'),
        botRecommendationId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
      }),
    )
    .output(DescribeBotRecommendationResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsBotRecommendationId =
  os
    .route({
      method: 'PUT',
      path: '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/botrecommendations/{botRecommendationId}/',
      description: 'Updates an existing bot recommendation request.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(
      type({
        botId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
        botVersion: type('string')
          .and(/^DRAFT$/)
          .narrow((data, ctx) => [...data].length === 5 || ctx.mustBe('exactly 5 characters')),
        localeId: type('string'),
        botRecommendationId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
        encryptionSetting: type({
          'kmsKeyArn?': type(KmsKeyArnSchema).and(
            type('unknown').describe(
              'The KMS key ARN used to encrypt the metadata associated with the bot recommendation.',
            ),
          ),
          'botLocaleExportPassword?': type(FilePasswordSchema).and(
            type('unknown').describe(
              'The password used to encrypt the recommended bot recommendation file.',
            ),
          ),
          'associatedTranscriptsPassword?': type(FilePasswordSchema).and(
            type('unknown').describe(
              'The password used to encrypt the associated transcript file.',
            ),
          ),
        }).describe(
          'The object representing the passwords that were used to encrypt the data related to the bot recommendation, as well as the KMS key ARN used to encrypt the associated metadata.',
        ),
      }),
    )
    .output(UpdateBotRecommendationResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabularyDEFAULTMetadata = os
  .route({
    method: 'GET',
    path: '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/customvocabulary/DEFAULT/metadata',
    description: 'Provides metadata information about a custom vocabulary.',
    successDescription: 'Success',
  })
  .input(
    type({
      botId: type('string')
        .and(/^[0-9a-zA-Z]+$/)
        .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
      botVersion: type('string')
        .and(/^(DRAFT|[0-9]+)$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters')),
      localeId: type('string'),
    }),
  )
  .output(DescribeCustomVocabularyMetadataResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBotsBotIdAggregatedutterances = os
  .route({
    method: 'POST',
    path: '/bots/{botId}/aggregatedutterances/',
    description:
      '<p>Provides a list of utterances that users have sent to the bot.</p> <p>Utterances are aggregated by the text of the utterance. For example, all instances where customers used the phrase "I want to order pizza" are aggregated into the same line in the response.</p> <p>You can see both detected utterances and missed utterances. A detected utterance is where the bot properly recognized the utterance and activated the associated intent. A missed utterance was not recognized by the bot and didn\'t activate an intent.</p> <p>Utterances can be aggregated for a bot alias or for a bot version, but not both at the same time.</p> <p>Utterances statistics are not generated under the following conditions:</p> <ul> <li> <p>The <code>childDirected</code> field was set to true when the bot was created.</p> </li> <li> <p>You are using slot obfuscation with one or more slots.</p> </li> <li> <p>You opted out of participating in improving Amazon Lex.</p> </li> </ul>',
    successDescription: 'Success',
  })
  .input(
    type({
      botId: type('string')
        .and(/^[0-9a-zA-Z]+$/)
        .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      'botAliasId?': type('string')
        .and(/^(\bTSTALIASID\b|[0-9a-zA-Z]+)$/)
        .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters'))
        .describe(
          "The identifier of the bot alias associated with this request. If you specify the bot alias, you can't specify the bot version.",
        ),
      'botVersion?': type('string')
        .and(/^(DRAFT|[0-9]+)$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters'))
        .describe(
          "The identifier of the bot version associated with this request. If you specify the bot version, you can't specify the bot alias.",
        ),
      localeId: type('string').describe(
        'The identifier of the language and locale where the utterances were collected. For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/how-languages.html">Supported languages</a>.',
      ),
      aggregationDuration: type({
        'relativeAggregationDuration?': type(RelativeAggregationDurationSchema).and(
          type('unknown').describe('The desired time window for aggregating utterances. '),
        ),
      }).describe(
        'Provides parameters for setting the time window and duration for aggregating utterance data.',
      ),
      'sortBy?': type({
        'attribute?': type(AggregatedUtterancesSortAttributeSchema).and(
          type('unknown').describe('The utterance attribute to sort by.'),
        ),
        'order?': type(SortOrderSchema).and(
          type('unknown').describe(
            'Specifies whether to sort the aggregated utterances in ascending or descending order.',
          ),
        ),
      }).describe('Specifies attributes for sorting a list of utterances.'),
      'filters?': type(type(AggregatedUtterancesFilterSchema).array())
        .and(type('unknown[] == 1'))
        .describe(
          'Provides the specification of a filter used to limit the utterances in the response to only those that match the filter specification. You can only specify one filter and one string to filter on.',
        ),
    }),
  )
  .output(ListAggregatedUtterancesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendations = os
  .route({
    method: 'POST',
    path: '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/botrecommendations/',
    description: 'Get a list of bot recommendations that meet the specified criteria.',
    successDescription: 'Success',
  })
  .input(
    type({
      botId: type('string')
        .and(/^[0-9a-zA-Z]+$/)
        .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
      botVersion: type('string')
        .and(/^DRAFT$/)
        .narrow((data, ctx) => [...data].length === 5 || ctx.mustBe('exactly 5 characters')),
      localeId: type('string'),
      'maxResults?': type('string'),
      'nextToken?': type('string'),
    }),
  )
  .output(ListBotRecommendationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendations = os
  .route({
    method: 'PUT',
    path: '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/botrecommendations/',
    description:
      'Use this to provide your transcript data, and to start the bot recommendation process.',
    successStatus: 202,
    successDescription: 'Success',
  })
  .input(
    type({
      botId: type('string')
        .and(/^[0-9a-zA-Z]+$/)
        .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
      botVersion: type('string')
        .and(/^DRAFT$/)
        .narrow((data, ctx) => [...data].length === 5 || ctx.mustBe('exactly 5 characters')),
      localeId: type('string'),
      transcriptSourceSetting: type({
        's3BucketTranscriptSource?': type(S3BucketTranscriptSourceSchema).and(
          type('unknown').describe(
            'Indicates the setting of the Amazon S3 bucket where the transcript is stored.',
          ),
        ),
      }).describe('Indicates the setting of the location where the transcript is stored.'),
      'encryptionSetting?': type({
        'kmsKeyArn?': type(KmsKeyArnSchema).and(
          type('unknown').describe(
            'The KMS key ARN used to encrypt the metadata associated with the bot recommendation.',
          ),
        ),
        'botLocaleExportPassword?': type(FilePasswordSchema).and(
          type('unknown').describe(
            'The password used to encrypt the recommended bot recommendation file.',
          ),
        ),
        'associatedTranscriptsPassword?': type(FilePasswordSchema).and(
          type('unknown').describe('The password used to encrypt the associated transcript file.'),
        ),
      }).describe(
        'The object representing the passwords that were used to encrypt the data related to the bot recommendation, as well as the KMS key ARN used to encrypt the associated metadata.',
      ),
    }),
  )
  .output(StartBotRecommendationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabularyDEFAULTList = os
  .route({
    method: 'POST',
    path: '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/customvocabulary/DEFAULT/list',
    description:
      "Paginated list of custom vocabulary items for a given bot locale's custom vocabulary.",
    successDescription: 'Success',
  })
  .input(
    type({
      botId: type('string')
        .and(/^[0-9a-zA-Z]+$/)
        .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
      botVersion: type('string')
        .and(/^(DRAFT|[0-9]+)$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters')),
      localeId: type('string'),
      'maxResults?': type('string'),
      'nextToken?': type('string'),
    }),
  )
  .output(ListCustomVocabularyItemsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsBotRecommendationIdIntents =
  os
    .route({
      method: 'POST',
      path: '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/botrecommendations/{botRecommendationId}/intents',
      description:
        'Gets a list of recommended intents provided by the bot recommendation that you can use in your bot. Intents in the response are ordered by relevance.',
      successDescription: 'Success',
    })
    .input(
      type({
        botId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
        botVersion: type('string')
          .and(/^DRAFT$/)
          .narrow((data, ctx) => [...data].length === 5 || ctx.mustBe('exactly 5 characters')),
        localeId: type('string'),
        botRecommendationId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
        'maxResults?': type('string'),
        'nextToken?': type('string'),
      }),
    )
    .output(ListRecommendedIntentsResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsBotRecommendationIdAssociatedtranscripts =
  os
    .route({
      method: 'POST',
      path: '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/botrecommendations/{botRecommendationId}/associatedtranscripts',
      description: 'Search for associated transcripts that meet the specified criteria.',
      successDescription: 'Success',
    })
    .input(
      type({
        botId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
        botVersion: type('string')
          .and(/^(DRAFT|[0-9]+)$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters')),
        localeId: type('string'),
        botRecommendationId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
        'searchOrder?': type("'Ascending' | 'Descending'").describe(
          'How SearchResults are ordered. Valid values are Ascending or Descending. The default is Descending.',
        ),
        filters: type(type(AssociatedTranscriptFilterSchema).array())
          .and(type('unknown[] == 1'))
          .describe('A list of filter objects.'),
        'maxResults?': type('number.integer >= 1 & number.integer <= 1000').describe(
          'The maximum number of bot recommendations to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
        ),
        'nextIndex?': type('number.integer >= 0 & number.integer <= 10000000').describe(
          'If the response from the SearchAssociatedTranscriptsRequest operation contains more results than specified in the maxResults parameter, an index is returned in the response. Use that index in the nextIndex parameter to return the next page of results.',
        ),
      }),
    )
    .output(SearchAssociatedTranscriptsResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsBotRecommendationIdStopbotrecommendation =
  os
    .route({
      method: 'PUT',
      path: '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/botrecommendations/{botRecommendationId}/stopbotrecommendation',
      description: 'Stop an already running Bot Recommendation request.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(
      type({
        botId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
        botVersion: type('string')
          .and(/^DRAFT$/)
          .narrow((data, ctx) => [...data].length === 5 || ctx.mustBe('exactly 5 characters')),
        localeId: type('string'),
        botRecommendationId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
      }),
    )
    .output(StopBotRecommendationResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })
