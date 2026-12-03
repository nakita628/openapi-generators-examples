import { os } from '@orpc/server'
import * as v from 'valibot'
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
      v.object({
        botId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
        botVersion: v.pipe(
          v.string(),
          v.regex(/^(DRAFT|[0-9]+)$/),
          v.minCodePoints(1),
          v.maxCodePoints(5),
        ),
        localeId: v.string(),
        customVocabularyItemList: v.pipe(
          v.pipe(v.array(NewCustomVocabularyItemSchema), v.minLength(1), v.maxLength(10)),
          v.description(
            'A list of new custom vocabulary items. Each entry must contain a phrase and can optionally contain a displayAs and/or a weight.',
          ),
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
      v.object({
        botId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
        botVersion: v.pipe(
          v.string(),
          v.regex(/^(DRAFT|[0-9]+)$/),
          v.minCodePoints(1),
          v.maxCodePoints(5),
        ),
        localeId: v.string(),
        customVocabularyItemList: v.pipe(
          v.pipe(v.array(CustomVocabularyEntryIdSchema), v.minLength(1), v.maxLength(10)),
          v.description(
            'A list of custom vocabulary items requested to be deleted. Each entry must contain the unique custom vocabulary entry identifier.',
          ),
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
      v.object({
        botId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
        botVersion: v.pipe(
          v.string(),
          v.regex(/^(DRAFT|[0-9]+)$/),
          v.minCodePoints(1),
          v.maxCodePoints(5),
        ),
        localeId: v.string(),
        customVocabularyItemList: v.pipe(
          v.pipe(v.array(CustomVocabularyItemSchema), v.minLength(1), v.maxLength(10)),
          v.description(
            'A list of custom vocabulary items with updated fields. Each entry must contain a phrase and can optionally contain a displayAs and/or a weight.',
          ),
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
    v.object({
      botId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
      botVersion: v.pipe(
        v.string(),
        v.regex(/^(DRAFT|[0-9]+)$/),
        v.minCodePoints(1),
        v.maxCodePoints(5),
      ),
      localeId: v.string(),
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
    v.object({
      botId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
      botVersion: v.pipe(v.string(), v.regex(/^DRAFT$/), v.codePoints(5)),
      localeId: v.string(),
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
    v.object({
      botId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
      botVersion: v.pipe(v.string(), v.regex(/^DRAFT$/), v.codePoints(5)),
      localeId: v.string(),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(200)),
          v.description('The new description of the locale.'),
        ),
      ),
      nluIntentConfidenceThreshold: v.pipe(
        v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
        v.description(
          'The new confidence threshold where Amazon Lex inserts the <code>AMAZON.FallbackIntent</code> and <code>AMAZON.KendraSearchIntent</code> intents in the list of possible intents for an utterance.',
        ),
      ),
      voiceSettings: v.optional(
        v.pipe(
          v.partial(
            v.object({
              voiceId: v.intersect([
                VoiceIdSchema,
                v.pipe(v.any(), v.description('The identifier of the Amazon Polly voice to use.')),
              ]),
              engine: v.intersect([
                VoiceEngineSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>Indicates the type of Amazon Polly voice that Amazon Lex should use for voice interaction with the user. For more information, see the <a href="https://docs.aws.amazon.com/polly/latest/dg/API_SynthesizeSpeech.html#polly-SynthesizeSpeech-request-Engine"> <code>engine</code> parameter of the <code>SynthesizeSpeech</code> operation</a> in the <i>Amazon Polly developer guide</i>.</p> <p>If you do not specify a value, the default is <code>standard</code>.</p>',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'Defines settings for using an Amazon Polly voice to communicate with a user.',
          ),
        ),
      ),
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
    v.object({
      botId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
      botVersion: v.pipe(v.string(), v.regex(/^DRAFT$/), v.codePoints(5)),
      localeId: v.string(),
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
    v.object({
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      sortBy: v.optional(
        v.pipe(
          v.partial(
            v.object({
              attribute: v.intersect([
                BotSortAttributeSchema,
                v.pipe(v.any(), v.description('The attribute to use to sort the list of bots.')),
              ]),
              order: v.intersect([
                SortOrderSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The order to sort the list. You can choose ascending or descending.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('Specifies attributes for sorting a list of bots.'),
        ),
      ),
      filters: v.optional(
        v.pipe(
          v.pipe(v.array(BotFilterSchema), v.minLength(1), v.maxLength(2)),
          v.description(
            'Provides the specification of a filter used to limit the bots in the response to only those that match the filter specification. You can only specify one filter and one string to filter on.',
          ),
        ),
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
    v.object({
      botName: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^([0-9a-zA-Z][_-]?)+$/),
          v.minCodePoints(1),
          v.maxCodePoints(100),
        ),
        v.description(
          'The name of the bot. The bot name must be unique in the account that creates the bot.',
        ),
      ),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(200)),
          v.description(
            'A description of the bot. It appears in lists to help you identify a particular bot.',
          ),
        ),
      ),
      roleArn: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^arn:aws:iam::[0-9]{12}:role\/.*$/),
          v.minCodePoints(32),
          v.maxCodePoints(2048),
        ),
        v.description(
          'The Amazon Resource Name (ARN) of an IAM role that has permission to access the bot.',
        ),
      ),
      dataPrivacy: v.pipe(
        v.partial(
          v.object({
            childDirected: v.intersect([
              ChildDirectedSchema,
              v.pipe(
                v.any(),
                v.description(
                  'For each Amazon Lex bot created with the Amazon Lex Model Building Service, you must specify whether your use of Amazon Lex is related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to the Children\'s Online Privacy Protection Act (COPPA) by specifying <code>true</code> or <code>false</code> in the <code>childDirected</code> field. By specifying <code>true</code> in the <code>childDirected</code> field, you confirm that your use of Amazon Lex <b>is</b> related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA. By specifying <code>false</code> in the <code>childDirected</code> field, you confirm that your use of Amazon Lex <b>is not</b> related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA. You may not specify a default value for the <code>childDirected</code> field that does not accurately reflect whether your use of Amazon Lex is related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA. If your use of Amazon Lex relates to a website, program, or other application that is directed in whole or in part, to children under age 13, you must obtain any required verifiable parental consent under COPPA. For information regarding the use of Amazon Lex in connection with websites, programs, or other applications that are directed or targeted, in whole or in part, to children under age 13, see the <a href="https://aws.amazon.com/lex/faqs#data-security">Amazon Lex FAQ</a>.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'By default, data stored by Amazon Lex is encrypted. The <code>DataPrivacy</code> structure provides settings that determine how Amazon Lex handles special cases of securing the data for your bot. ',
        ),
      ),
      idleSessionTTLInSeconds: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(60), v.maxValue(86400)),
        v.description(
          "<p>The time, in seconds, that Amazon Lex should keep information about a user's conversation with the bot. </p> <p>A user interaction remains active for the amount of time specified. If no conversation occurs during this time, the session expires and Amazon Lex deletes any data provided before the timeout.</p> <p>You can specify between 60 (1 minute) and 86,400 (24 hours) seconds.</p>",
        ),
      ),
      botTags: v.optional(
        v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description(
            "A list of tags to add to the bot. You can only add tags when you create a bot. You can't use the <code>UpdateBot</code> operation to update tags. To update tags, use the <code>TagResource</code> operation.",
          ),
        ),
      ),
      testBotAliasTags: v.optional(
        v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description(
            "A list of tags to add to the test alias for a bot. You can only add tags when you create a bot. You can't use the <code>UpdateAlias</code> operation to update tags. To update tags on the test alias, use the <code>TagResource</code> operation.",
          ),
        ),
      ),
      botType: v.optional(
        v.pipe(v.picklist(['Bot', 'BotNetwork']), v.description('The type of a bot to create.')),
      ),
      botMembers: v.optional(
        v.pipe(
          v.pipe(v.array(BotMemberSchema), v.minLength(0), v.maxLength(10)),
          v.description('The list of bot members in a network to be created.'),
        ),
      ),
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
    v.object({
      botId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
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
    v.object({
      botId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
      botAliasName: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^([0-9a-zA-Z][_-]?)+$/),
          v.minCodePoints(1),
          v.maxCodePoints(100),
        ),
        v.description('The alias to create. The name must be unique for the bot.'),
      ),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(200)),
          v.description(
            'A description of the alias. Use this description to help identify the alias.',
          ),
        ),
      ),
      botVersion: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9]+$/), v.minCodePoints(1), v.maxCodePoints(5)),
          v.description(
            'The version of the bot that this alias points to. You can use the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_UpdateBotAlias.html">UpdateBotAlias</a> operation to change the bot version associated with the alias.',
          ),
        ),
      ),
      botAliasLocaleSettings: v.optional(
        v.pipe(
          v.record(v.string(), BotAliasLocaleSettingsSchema),
          v.description(
            'Maps configuration information to a specific locale. You can use this parameter to specify a specific Lambda function to run different functions in different locales.',
          ),
        ),
      ),
      conversationLogSettings: v.optional(
        v.pipe(
          v.partial(
            v.object({
              textLogSettings: v.intersect([
                TextLogSettingsListSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The Amazon CloudWatch Logs settings for logging text and metadata.',
                  ),
                ),
              ]),
              audioLogSettings: v.intersect([
                AudioLogSettingsListSchema,
                v.pipe(
                  v.any(),
                  v.description('The Amazon S3 settings for logging audio to an S3 bucket.'),
                ),
              ]),
            }),
          ),
          v.description(
            'Configures conversation logging that saves audio, text, and metadata for the conversations with your users.',
          ),
        ),
      ),
      sentimentAnalysisSettings: v.optional(
        v.pipe(
          v.partial(
            v.object({
              detectSentiment: v.intersect([
                BooleanSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Sets whether Amazon Lex uses Amazon Comprehend to detect the sentiment of user utterances.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'Determines whether Amazon Lex will use Amazon Comprehend to detect the sentiment of user utterances.',
          ),
        ),
      ),
      tags: v.optional(
        v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description(
            "A list of tags to add to the bot alias. You can only add tags when you create an alias, you can't use the <code>UpdateBotAlias</code> operation to update the tags on a bot alias. To update tags, use the <code>TagResource</code> operation.",
          ),
        ),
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
    v.object({
      botId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
      botVersion: v.pipe(
        v.string(),
        v.regex(/^(DRAFT|[0-9]+)$/),
        v.minCodePoints(1),
        v.maxCodePoints(5),
      ),
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      sortBy: v.optional(
        v.pipe(
          v.partial(
            v.object({
              attribute: v.intersect([
                BotLocaleSortAttributeSchema,
                v.pipe(v.any(), v.description('The bot locale attribute to sort by.')),
              ]),
              order: v.intersect([
                SortOrderSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Specifies whether to sort the bot locales in ascending or descending order.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('Specifies attributes for sorting a list of bot locales.'),
        ),
      ),
      filters: v.optional(
        v.pipe(
          v.pipe(v.array(BotLocaleFilterSchema), v.length(1)),
          v.description(
            'Provides the specification for a filter used to limit the response to only those locales that match the filter specification. You can only specify one filter and one value to filter on.',
          ),
        ),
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
    v.object({
      botId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
      botVersion: v.pipe(v.string(), v.regex(/^DRAFT$/), v.codePoints(5)),
      localeId: v.pipe(
        v.string(),
        v.description(
          'The identifier of the language and locale that the bot will be used in. The string must match one of the supported locales. All of the intents, slot types, and slots used in the bot must have the same locale. For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/how-languages.html">Supported languages</a>.',
        ),
      ),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(200)),
          v.description(
            'A description of the bot locale. Use this to help identify the bot locale in lists.',
          ),
        ),
      ),
      nluIntentConfidenceThreshold: v.pipe(
        v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
        v.description(
          '<p>Determines the threshold where Amazon Lex will insert the <code>AMAZON.FallbackIntent</code>, <code>AMAZON.KendraSearchIntent</code>, or both when returning alternative intents. <code>AMAZON.FallbackIntent</code> and <code>AMAZON.KendraSearchIntent</code> are only inserted if they are configured for the bot.</p> <p>For example, suppose a bot is configured with the confidence threshold of 0.80 and the <code>AMAZON.FallbackIntent</code>. Amazon Lex returns three alternative intents with the following confidence scores: IntentA (0.70), IntentB (0.60), IntentC (0.50). The response from the <code>RecognizeText</code> operation would be:</p> <ul> <li> <p>AMAZON.FallbackIntent</p> </li> <li> <p>IntentA</p> </li> <li> <p>IntentB</p> </li> <li> <p>IntentC</p> </li> </ul>',
        ),
      ),
      voiceSettings: v.optional(
        v.pipe(
          v.partial(
            v.object({
              voiceId: v.intersect([
                VoiceIdSchema,
                v.pipe(v.any(), v.description('The identifier of the Amazon Polly voice to use.')),
              ]),
              engine: v.intersect([
                VoiceEngineSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>Indicates the type of Amazon Polly voice that Amazon Lex should use for voice interaction with the user. For more information, see the <a href="https://docs.aws.amazon.com/polly/latest/dg/API_SynthesizeSpeech.html#polly-SynthesizeSpeech-request-Engine"> <code>engine</code> parameter of the <code>SynthesizeSpeech</code> operation</a> in the <i>Amazon Polly developer guide</i>.</p> <p>If you do not specify a value, the default is <code>standard</code>.</p>',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'Defines settings for using an Amazon Polly voice to communicate with a user.',
          ),
        ),
      ),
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
    v.object({
      botId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      sortBy: v.optional(
        v.pipe(
          v.partial(
            v.object({
              attribute: v.intersect([
                BotVersionSortAttributeSchema,
                v.pipe(
                  v.any(),
                  v.description('The attribute to use to sort the list of versions.'),
                ),
              ]),
              order: v.intersect([
                SortOrderSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The order to sort the list. You can specify ascending or descending order.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('Specifies attributes for sorting a list of bot versions.'),
        ),
      ),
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
    v.object({
      botId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(200)),
          v.description(
            'A description of the version. Use the description to help identify the version in lists.',
          ),
        ),
      ),
      botVersionLocaleSpecification: v.pipe(
        v.record(v.string(), BotVersionLocaleDetailsSchema),
        v.description(
          'Specifies the locales that Amazon Lex adds to this version. You can choose the <code>Draft</code> version or any other previously published version for each locale. When you specify a source version, the locale data is copied from the source version to the new version.',
        ),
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
    v.object({
      botId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
      botVersion: v.pipe(
        v.string(),
        v.regex(/^(DRAFT|[0-9]+)$/),
        v.minCodePoints(1),
        v.maxCodePoints(5),
      ),
      localeId: v.string(),
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      sortBy: v.optional(
        v.pipe(
          v.partial(
            v.object({
              attribute: v.intersect([
                IntentSortAttributeSchema,
                v.pipe(v.any(), v.description('The attribute to use to sort the list of intents.')),
              ]),
              order: v.intersect([
                SortOrderSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The order to sort the list. You can choose ascending or descending.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('Specifies attributes for sorting a list of intents.'),
        ),
      ),
      filters: v.optional(
        v.pipe(
          v.pipe(v.array(IntentFilterSchema), v.length(1)),
          v.description(
            'Provides the specification of a filter used to limit the intents in the response to only those that match the filter specification. You can only specify one filter and only one string to filter on.',
          ),
        ),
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
    v.object({
      botId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
      botVersion: v.pipe(v.string(), v.regex(/^DRAFT$/), v.codePoints(5)),
      localeId: v.string(),
      intentName: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^([0-9a-zA-Z][_-]?)+$/),
          v.minCodePoints(1),
          v.maxCodePoints(100),
        ),
        v.description(
          'The name of the intent. Intent names must be unique in the locale that contains the intent and cannot match the name of any built-in intent.',
        ),
      ),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(200)),
          v.description(
            'A description of the intent. Use the description to help identify the intent in lists.',
          ),
        ),
      ),
      parentIntentSignature: v.optional(
        v.pipe(
          v.string(),
          v.description('A unique identifier for the built-in intent to base this intent on.'),
        ),
      ),
      sampleUtterances: v.optional(
        v.pipe(
          v.array(SampleUtteranceSchema),
          v.description(
            '<p>An array of strings that a user might say to signal the intent. For example, "I want a pizza", or "I want a {PizzaSize} pizza". </p> <p>In an utterance, slot names are enclosed in curly braces ("{", "}") to indicate where they should be displayed in the utterance shown to the user.. </p>',
          ),
        ),
      ),
      dialogCodeHook: v.optional(
        v.pipe(
          v.partial(
            v.object({
              enabled: v.intersect([
                BooleanSchema,
                v.pipe(
                  v.any(),
                  v.description('Enables the dialog code hook so that it processes user requests.'),
                ),
              ]),
            }),
          ),
          v.description(
            'Settings that determine the Lambda function that Amazon Lex uses for processing user responses.',
          ),
        ),
      ),
      fulfillmentCodeHook: v.optional(
        v.pipe(
          v.partial(
            v.object({
              enabled: v.intersect([
                BooleanSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Indicates whether a Lambda function should be invoked to fulfill a specific intent.',
                  ),
                ),
              ]),
              postFulfillmentStatusSpecification: v.intersect([
                PostFulfillmentStatusSpecificationSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Provides settings for messages sent to the user for after the Lambda fulfillment function completes. Post-fulfillment messages can be sent for both streaming and non-streaming conversations.',
                  ),
                ),
              ]),
              fulfillmentUpdatesSpecification: v.intersect([
                FulfillmentUpdatesSpecificationSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Provides settings for update messages sent to the user for long-running Lambda fulfillment functions. Fulfillment updates can be used only with streaming conversations.',
                  ),
                ),
              ]),
              active: v.intersect([
                BoxedBooleanSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    "Determines whether the fulfillment code hook is used. When <code>active</code> is false, the code hook doesn't run.",
                  ),
                ),
              ]),
            }),
          ),
          v.description('Determines if a Lambda function should be invoked for a specific intent.'),
        ),
      ),
      intentConfirmationSetting: v.optional(
        v.pipe(
          v.partial(
            v.object({
              promptSpecification: v.intersect([
                PromptSpecificationSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>Prompts the user to confirm the intent. This question should have a yes or no answer.</p> <p>Amazon Lex uses this prompt to ensure that the user acknowledges that the intent is ready for fulfillment. For example, with the <code>OrderPizza</code> intent, you might want to confirm that the order is correct before placing it. For other intents, such as intents that simply respond to user questions, you might not need to ask the user for confirmation before providing the information. </p>',
                  ),
                ),
              ]),
              declinationResponse: v.intersect([
                ResponseSpecificationSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'When the user answers "no" to the question defined in <code>promptSpecification</code>, Amazon Lex responds with this response to acknowledge that the intent was canceled. ',
                  ),
                ),
              ]),
              active: v.intersect([
                BoxedBooleanSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    "Specifies whether the intent's confirmation is sent to the user. When this field is false, confirmation and declination responses aren't sent. If the <code>active</code> field isn't specified, the default is true.",
                  ),
                ),
              ]),
              confirmationResponse: ResponseSpecificationSchema,
              confirmationNextStep: v.intersect([
                DialogStateSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Specifies the next step that the bot executes when the customer confirms the intent.',
                  ),
                ),
              ]),
              confirmationConditional: v.intersect([
                ConditionalSpecificationSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'A list of conditional branches to evaluate after the intent is closed.',
                  ),
                ),
              ]),
              declinationNextStep: v.intersect([
                DialogStateSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Specifies the next step that the bot executes when the customer declines the intent.',
                  ),
                ),
              ]),
              declinationConditional: v.intersect([
                ConditionalSpecificationSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'A list of conditional branches to evaluate after the intent is declined.',
                  ),
                ),
              ]),
              failureResponse: ResponseSpecificationSchema,
              failureNextStep: v.intersect([
                DialogStateSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The next step to take in the conversation if the confirmation step fails.',
                  ),
                ),
              ]),
              failureConditional: ConditionalSpecificationSchema,
              codeHook: v.intersect([
                DialogCodeHookInvocationSettingSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    "The <code>DialogCodeHookInvocationSetting</code> object associated with intent's confirmation step. The dialog code hook is triggered based on these invocation settings when the confirmation next step or declination next step or failure next step is <code>InvokeDialogCodeHook</code>. ",
                  ),
                ),
              ]),
              elicitationCodeHook: v.intersect([
                ElicitationCodeHookInvocationSettingSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The <code>DialogCodeHookInvocationSetting</code> used when the code hook is invoked during confirmation prompt retries.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'Provides a prompt for making sure that the user is ready for the intent to be fulfilled.',
          ),
        ),
      ),
      intentClosingSetting: v.optional(
        v.pipe(
          v.partial(
            v.object({
              closingResponse: v.intersect([
                ResponseSpecificationSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The response that Amazon Lex sends to the user when the intent is complete.',
                  ),
                ),
              ]),
              active: v.intersect([
                BoxedBooleanSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    "Specifies whether an intent's closing response is used. When this field is false, the closing response isn't sent to the user. If the <code>active</code> field isn't specified, the default is true.",
                  ),
                ),
              ]),
              nextStep: v.intersect([
                DialogStateSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    "Specifies the next step that the bot executes after playing the intent's closing response.",
                  ),
                ),
              ]),
              conditional: v.intersect([
                ConditionalSpecificationSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    "A list of conditional branches associated with the intent's closing response. These branches are executed when the <code>nextStep</code> attribute is set to <code>EvalutateConditional</code>.",
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'Provides a statement the Amazon Lex conveys to the user when the intent is successfully fulfilled.',
          ),
        ),
      ),
      inputContexts: v.optional(
        v.pipe(
          v.pipe(v.array(InputContextSchema), v.minLength(0), v.maxLength(5)),
          v.description(
            '<p>A list of contexts that must be active for this intent to be considered by Amazon Lex.</p> <p>When an intent has an input context list, Amazon Lex only considers using the intent in an interaction with the user when the specified contexts are included in the active context list for the session. If the contexts are not active, then Amazon Lex will not use the intent.</p> <p>A context can be automatically activated using the <code>outputContexts</code> property or it can be set at runtime.</p> <p> For example, if there are two intents with different input contexts that respond to the same utterances, only the intent with the active context will respond.</p> <p>An intent may have up to 5 input contexts. If an intent has multiple input contexts, all of the contexts must be active to consider the intent.</p>',
          ),
        ),
      ),
      outputContexts: v.optional(
        v.pipe(
          v.pipe(v.array(OutputContextSchema), v.minLength(0), v.maxLength(10)),
          v.description(
            '<p>A lists of contexts that the intent activates when it is fulfilled.</p> <p>You can use an output context to indicate the intents that Amazon Lex should consider for the next turn of the conversation with a customer. </p> <p>When you use the <code>outputContextsList</code> property, all of the contexts specified in the list are activated when the intent is fulfilled. You can set up to 10 output contexts. You can also set the number of conversation turns that the context should be active, or the length of time that the context should be active.</p>',
          ),
        ),
      ),
      kendraConfiguration: v.optional(
        v.pipe(
          v.partial(
            v.object({
              kendraIndex: v.intersect([
                KendraIndexArnSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The Amazon Resource Name (ARN) of the Amazon Kendra index that you want the AMAZON.KendraSearchIntent intent to search. The index must be in the same account and Region as the Amazon Lex bot.',
                  ),
                ),
              ]),
              queryFilterStringEnabled: v.intersect([
                BooleanSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Determines whether the AMAZON.KendraSearchIntent intent uses a custom query string to query the Amazon Kendra index.',
                  ),
                ),
              ]),
              queryFilterString: v.intersect([
                QueryFilterStringSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'A query filter that Amazon Lex sends to Amazon Kendra to filter the response from a query. The filter is in the format defined by Amazon Kendra. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/filtering.html">Filtering queries</a>.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            "Provides configuration information for the AMAZON.KendraSearchIntent intent. When you use this intent, Amazon Lex searches the specified Amazon Kendra index and returns documents from the index that match the user's utterance.",
          ),
        ),
      ),
      initialResponseSetting: v.optional(
        v.pipe(
          v.partial(
            v.object({
              initialResponse: ResponseSpecificationSchema,
              nextStep: v.intersect([
                DialogStateSchema,
                v.pipe(v.any(), v.description('The next step in the conversation.')),
              ]),
              conditional: ConditionalSpecificationSchema,
              codeHook: DialogCodeHookInvocationSettingSchema,
            }),
          ),
          v.description(
            'Configuration setting for a response sent to the user before Amazon Lex starts eliciting slots.',
          ),
        ),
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
    v.object({
      botId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
      botVersion: v.pipe(
        v.string(),
        v.regex(/^(DRAFT|[0-9]+)$/),
        v.minCodePoints(1),
        v.maxCodePoints(5),
      ),
      localeId: v.string(),
      intentId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      sortBy: v.optional(
        v.pipe(
          v.partial(
            v.object({
              attribute: v.intersect([
                SlotSortAttributeSchema,
                v.pipe(v.any(), v.description('The attribute to use to sort the list.')),
              ]),
              order: v.intersect([
                SortOrderSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The order to sort the list. You can choose ascending or descending.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('Specifies attributes for sorting a list of bots.'),
        ),
      ),
      filters: v.optional(
        v.pipe(
          v.pipe(v.array(SlotFilterSchema), v.length(1)),
          v.description(
            'Provides the specification of a filter used to limit the slots in the response to only those that match the filter specification. You can only specify one filter and only one string to filter on.',
          ),
        ),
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
    v.object({
      botId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
      botVersion: v.pipe(v.string(), v.regex(/^DRAFT$/), v.codePoints(5)),
      localeId: v.string(),
      intentId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
      slotName: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^([0-9a-zA-Z][_-]?)+$/),
          v.minCodePoints(1),
          v.maxCodePoints(100),
        ),
        v.description(
          'The name of the slot. Slot names must be unique within the bot that contains the slot.',
        ),
      ),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(200)),
          v.description('A description of the slot. Use this to help identify the slot in lists.'),
        ),
      ),
      slotTypeId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^((AMAZON\.)[a-zA-Z_]+?|[0-9a-zA-Z]+)$/),
            v.minCodePoints(1),
            v.maxCodePoints(25),
          ),
          v.description(
            'The unique identifier for the slot type associated with this slot. The slot type determines the values that can be entered into the slot.',
          ),
        ),
      ),
      valueElicitationSetting: v.pipe(
        v.partial(
          v.object({
            defaultValueSpecification: v.intersect([
              SlotDefaultValueSpecificationSchema,
              v.pipe(
                v.any(),
                v.description(
                  "A list of default values for a slot. Default values are used when Amazon Lex hasn't determined a value for a slot. You can specify default values from context variables, session attributes, and defined values.",
                ),
              ),
            ]),
            slotConstraint: v.intersect([
              SlotConstraintSchema,
              v.pipe(v.any(), v.description('Specifies whether the slot is required or optional.')),
            ]),
            promptSpecification: v.intersect([
              PromptSpecificationSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The prompt that Amazon Lex uses to elicit the slot value from the user.',
                ),
              ),
            ]),
            sampleUtterances: v.intersect([
              SampleUtterancesListSchema,
              v.pipe(
                v.any(),
                v.description(
                  'If you know a specific pattern that users might respond to an Amazon Lex request for a slot value, you can provide those utterances to improve accuracy. This is optional. In most cases, Amazon Lex is capable of understanding user utterances.',
                ),
              ),
            ]),
            waitAndContinueSpecification: WaitAndContinueSpecificationSchema,
            slotCaptureSetting: v.intersect([
              SlotCaptureSettingSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Specifies the settings that Amazon Lex uses when a slot value is successfully entered by a user.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Specifies the elicitation setting details for constituent sub slots of a composite slot.',
        ),
      ),
      obfuscationSetting: v.optional(
        v.pipe(
          v.partial(
            v.object({
              obfuscationSettingType: v.intersect([
                ObfuscationSettingTypeSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Value that determines whether Amazon Lex obscures slot values in conversation logs. The default is to obscure the values.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'Determines whether Amazon Lex obscures slot values in conversation logs. ',
          ),
        ),
      ),
      multipleValuesSetting: v.optional(
        v.pipe(
          v.partial(
            v.object({
              allowMultipleValues: v.intersect([
                BooleanSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>Indicates whether a slot can return multiple values. When <code>true</code>, the slot may return more than one value in a response. When <code>false</code>, the slot returns only a single value.</p> <p>Multi-value slots are only available in the en-US locale. If you set this value to <code>true</code> in any other locale, Amazon Lex throws a <code>ValidationException</code>.</p> <p>If the <code>allowMutlipleValues</code> is not set, the default value is <code>false</code>.</p>',
                  ),
                ),
              ]),
            }),
          ),
          v.description('Indicates whether a slot can return multiple values.'),
        ),
      ),
      subSlotSetting: v.optional(
        v.pipe(
          v.partial(
            v.object({
              expression: v.intersect([
                SubSlotExpressionSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The expression text for defining the constituent sub slots in the composite slot using logical AND and OR operators.',
                  ),
                ),
              ]),
              slotSpecifications: v.intersect([
                SubSlotSpecificationMapSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Specifications for the constituent sub slots of a composite slot.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'Specifications for the constituent sub slots and the expression for the composite slot.',
          ),
        ),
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
    v.object({
      botId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
      botVersion: v.pipe(
        v.string(),
        v.regex(/^(DRAFT|[0-9]+)$/),
        v.minCodePoints(1),
        v.maxCodePoints(5),
      ),
      localeId: v.string(),
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      sortBy: v.optional(
        v.pipe(
          v.partial(
            v.object({
              attribute: v.intersect([
                SlotTypeSortAttributeSchema,
                v.pipe(
                  v.any(),
                  v.description('The attribute to use to sort the list of slot types.'),
                ),
              ]),
              order: v.intersect([
                SortOrderSchema,
                v.pipe(
                  v.any(),
                  v.description('The order to sort the list. You can say ascending or descending.'),
                ),
              ]),
            }),
          ),
          v.description('Specifies attributes for sorting a list of slot types.'),
        ),
      ),
      filters: v.optional(
        v.pipe(
          v.pipe(v.array(SlotTypeFilterSchema), v.length(1)),
          v.description(
            'Provides the specification of a filter used to limit the slot types in the response to only those that match the filter specification. You can only specify one filter and only one string to filter on.',
          ),
        ),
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
    v.object({
      botId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
      botVersion: v.pipe(v.string(), v.regex(/^DRAFT$/), v.codePoints(5)),
      localeId: v.string(),
      slotTypeName: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^([0-9a-zA-Z][_-]?)+$/),
          v.minCodePoints(1),
          v.maxCodePoints(100),
        ),
        v.description('The name for the slot. A slot type name must be unique within the account.'),
      ),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(200)),
          v.description(
            'A description of the slot type. Use the description to help identify the slot type in lists.',
          ),
        ),
      ),
      slotTypeValues: v.optional(
        v.pipe(
          v.pipe(v.array(SlotTypeValueSchema), v.minLength(1), v.maxLength(10000)),
          v.description(
            'A list of <code>SlotTypeValue</code> objects that defines the values that the slot type can take. Each value can have a list of synonyms, additional values that help train the machine learning model about the values that it resolves for a slot.',
          ),
        ),
      ),
      valueSelectionSetting: v.optional(
        v.pipe(
          v.partial(
            v.object({
              resolutionStrategy: v.intersect([
                SlotValueResolutionStrategySchema,
                v.pipe(
                  v.any(),
                  v.description(
                    "<p>Determines the slot resolution strategy that Amazon Lex uses to return slot type values. The field can be set to one of the following values:</p> <ul> <li> <p>OriginalValue - Returns the value entered by the user, if the user value is similar to the slot value.</p> </li> <li> <p>TopResolution - If there is a resolution list for the slot, return the first value in the resolution list as the slot type value. If there is no resolution list, null is returned.</p> </li> </ul> <p>If you don't specify the valueSelectionStrategy, the default is OriginalValue. </p>",
                  ),
                ),
              ]),
              regexFilter: v.intersect([
                SlotValueRegexFilterSchema,
                v.pipe(
                  v.any(),
                  v.description('A regular expression used to validate the value of a slot.'),
                ),
              ]),
              advancedRecognitionSetting: v.intersect([
                AdvancedRecognitionSettingSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Provides settings that enable advanced recognition settings for slot values.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('Contains settings used by Amazon Lex to select a slot value.'),
        ),
      ),
      parentSlotTypeSignature: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '<p>The built-in slot type used as a parent of this slot type. When you define a parent slot type, the new slot type has the configuration of the parent slot type.</p> <p>Only <code>AMAZON.AlphaNumeric</code> is supported.</p>',
          ),
        ),
      ),
      externalSourceSetting: v.optional(
        v.pipe(
          v.partial(
            v.object({
              grammarSlotTypeSetting: v.intersect([
                GrammarSlotTypeSettingSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Settings required for a slot type based on a grammar that you provide.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            "Provides information about the external source of the slot type's definition.",
          ),
        ),
      ),
      compositeSlotTypeSetting: v.optional(
        v.pipe(
          v.partial(
            v.object({
              subSlots: v.intersect([
                SubSlotTypeListSchema,
                v.pipe(v.any(), v.description('Subslots in the composite slot.')),
              ]),
            }),
          ),
          v.description(
            'A composite slot is a combination of two or more slots that capture multiple pieces of information in a single user input.',
          ),
        ),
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
  .input(v.object({ botId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)) }))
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
    v.object({
      botId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
      botName: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^([0-9a-zA-Z][_-]?)+$/),
          v.minCodePoints(1),
          v.maxCodePoints(100),
        ),
        v.description(
          'The new name of the bot. The name must be unique in the account that creates the bot.',
        ),
      ),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(200)),
          v.description('A description of the bot.'),
        ),
      ),
      roleArn: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^arn:aws:iam::[0-9]{12}:role\/.*$/),
          v.minCodePoints(32),
          v.maxCodePoints(2048),
        ),
        v.description(
          'The Amazon Resource Name (ARN) of an IAM role that has permissions to access the bot.',
        ),
      ),
      dataPrivacy: v.pipe(
        v.partial(
          v.object({
            childDirected: v.intersect([
              ChildDirectedSchema,
              v.pipe(
                v.any(),
                v.description(
                  'For each Amazon Lex bot created with the Amazon Lex Model Building Service, you must specify whether your use of Amazon Lex is related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to the Children\'s Online Privacy Protection Act (COPPA) by specifying <code>true</code> or <code>false</code> in the <code>childDirected</code> field. By specifying <code>true</code> in the <code>childDirected</code> field, you confirm that your use of Amazon Lex <b>is</b> related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA. By specifying <code>false</code> in the <code>childDirected</code> field, you confirm that your use of Amazon Lex <b>is not</b> related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA. You may not specify a default value for the <code>childDirected</code> field that does not accurately reflect whether your use of Amazon Lex is related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA. If your use of Amazon Lex relates to a website, program, or other application that is directed in whole or in part, to children under age 13, you must obtain any required verifiable parental consent under COPPA. For information regarding the use of Amazon Lex in connection with websites, programs, or other applications that are directed or targeted, in whole or in part, to children under age 13, see the <a href="https://aws.amazon.com/lex/faqs#data-security">Amazon Lex FAQ</a>.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'By default, data stored by Amazon Lex is encrypted. The <code>DataPrivacy</code> structure provides settings that determine how Amazon Lex handles special cases of securing the data for your bot. ',
        ),
      ),
      idleSessionTTLInSeconds: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(60), v.maxValue(86400)),
        v.description(
          "<p>The time, in seconds, that Amazon Lex should keep information about a user's conversation with the bot.</p> <p>A user interaction remains active for the amount of time specified. If no conversation occurs during this time, the session expires and Amazon Lex deletes any data provided before the timeout.</p> <p>You can specify between 60 (1 minute) and 86,400 (24 hours) seconds.</p>",
        ),
      ),
      botType: v.optional(
        v.pipe(
          v.picklist(['Bot', 'BotNetwork']),
          v.description('The type of the bot to be updated.'),
        ),
      ),
      botMembers: v.optional(
        v.pipe(
          v.pipe(v.array(BotMemberSchema), v.minLength(0), v.maxLength(10)),
          v.description(
            'The list of bot members in the network associated with the update action.',
          ),
        ),
      ),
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
    v.object({
      botId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
      skipResourceInUseCheck: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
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
    v.object({
      botAliasId: v.pipe(v.string(), v.regex(/^(\bTSTALIASID\b|[0-9a-zA-Z]+)$/), v.codePoints(10)),
      botId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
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
    v.object({
      botAliasId: v.pipe(v.string(), v.regex(/^(\bTSTALIASID\b|[0-9a-zA-Z]+)$/), v.codePoints(10)),
      botId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
      botAliasName: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^([0-9a-zA-Z][_-]?)+$/),
          v.minCodePoints(1),
          v.maxCodePoints(100),
        ),
        v.description('The new name to assign to the bot alias.'),
      ),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(200)),
          v.description('The new description to assign to the bot alias.'),
        ),
      ),
      botVersion: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^(DRAFT|[0-9]+)$/), v.minCodePoints(1), v.maxCodePoints(5)),
          v.description('The new bot version to assign to the bot alias.'),
        ),
      ),
      botAliasLocaleSettings: v.optional(
        v.pipe(
          v.record(v.string(), BotAliasLocaleSettingsSchema),
          v.description('The new Lambda functions to use in each locale for the bot alias.'),
        ),
      ),
      conversationLogSettings: v.optional(
        v.pipe(
          v.partial(
            v.object({
              textLogSettings: v.intersect([
                TextLogSettingsListSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The Amazon CloudWatch Logs settings for logging text and metadata.',
                  ),
                ),
              ]),
              audioLogSettings: v.intersect([
                AudioLogSettingsListSchema,
                v.pipe(
                  v.any(),
                  v.description('The Amazon S3 settings for logging audio to an S3 bucket.'),
                ),
              ]),
            }),
          ),
          v.description(
            'Configures conversation logging that saves audio, text, and metadata for the conversations with your users.',
          ),
        ),
      ),
      sentimentAnalysisSettings: v.optional(
        v.pipe(
          v.partial(
            v.object({
              detectSentiment: v.intersect([
                BooleanSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Sets whether Amazon Lex uses Amazon Comprehend to detect the sentiment of user utterances.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'Determines whether Amazon Lex will use Amazon Comprehend to detect the sentiment of user utterances.',
          ),
        ),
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
    v.object({
      botAliasId: v.pipe(v.string(), v.regex(/^(\bTSTALIASID\b|[0-9a-zA-Z]+)$/), v.codePoints(10)),
      botId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
      skipResourceInUseCheck: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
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
    v.object({
      botId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
      botVersion: v.pipe(v.string(), v.regex(/^[0-9]+$/), v.minCodePoints(1), v.maxCodePoints(5)),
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
    v.object({
      botId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
      botVersion: v.pipe(v.string(), v.regex(/^[0-9]+$/), v.minCodePoints(1), v.maxCodePoints(5)),
      skipResourceInUseCheck: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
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
    v.object({
      botId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
      botVersion: v.pipe(v.string(), v.regex(/^DRAFT$/), v.codePoints(5)),
      localeId: v.string(),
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
    v.object({
      intentId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
      botId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
      botVersion: v.pipe(
        v.string(),
        v.regex(/^(DRAFT|[0-9]+)$/),
        v.minCodePoints(1),
        v.maxCodePoints(5),
      ),
      localeId: v.string(),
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
    v.object({
      intentId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
      botId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
      botVersion: v.pipe(v.string(), v.regex(/^DRAFT$/), v.codePoints(5)),
      localeId: v.string(),
      intentName: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^([0-9a-zA-Z][_-]?)+$/),
          v.minCodePoints(1),
          v.maxCodePoints(100),
        ),
        v.description('The new name for the intent.'),
      ),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(200)),
          v.description('The new description of the intent.'),
        ),
      ),
      parentIntentSignature: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The signature of the new built-in intent to use as the parent of this intent.',
          ),
        ),
      ),
      sampleUtterances: v.optional(
        v.pipe(
          v.array(SampleUtteranceSchema),
          v.description('New utterances used to invoke the intent.'),
        ),
      ),
      dialogCodeHook: v.optional(
        v.pipe(
          v.partial(
            v.object({
              enabled: v.intersect([
                BooleanSchema,
                v.pipe(
                  v.any(),
                  v.description('Enables the dialog code hook so that it processes user requests.'),
                ),
              ]),
            }),
          ),
          v.description(
            'Settings that determine the Lambda function that Amazon Lex uses for processing user responses.',
          ),
        ),
      ),
      fulfillmentCodeHook: v.optional(
        v.pipe(
          v.partial(
            v.object({
              enabled: v.intersect([
                BooleanSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Indicates whether a Lambda function should be invoked to fulfill a specific intent.',
                  ),
                ),
              ]),
              postFulfillmentStatusSpecification: v.intersect([
                PostFulfillmentStatusSpecificationSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Provides settings for messages sent to the user for after the Lambda fulfillment function completes. Post-fulfillment messages can be sent for both streaming and non-streaming conversations.',
                  ),
                ),
              ]),
              fulfillmentUpdatesSpecification: v.intersect([
                FulfillmentUpdatesSpecificationSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Provides settings for update messages sent to the user for long-running Lambda fulfillment functions. Fulfillment updates can be used only with streaming conversations.',
                  ),
                ),
              ]),
              active: v.intersect([
                BoxedBooleanSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    "Determines whether the fulfillment code hook is used. When <code>active</code> is false, the code hook doesn't run.",
                  ),
                ),
              ]),
            }),
          ),
          v.description('Determines if a Lambda function should be invoked for a specific intent.'),
        ),
      ),
      slotPriorities: v.optional(
        v.pipe(
          v.array(SlotPrioritySchema),
          v.description(
            'A new list of slots and their priorities that are contained by the intent.',
          ),
        ),
      ),
      intentConfirmationSetting: v.optional(
        v.pipe(
          v.partial(
            v.object({
              promptSpecification: v.intersect([
                PromptSpecificationSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>Prompts the user to confirm the intent. This question should have a yes or no answer.</p> <p>Amazon Lex uses this prompt to ensure that the user acknowledges that the intent is ready for fulfillment. For example, with the <code>OrderPizza</code> intent, you might want to confirm that the order is correct before placing it. For other intents, such as intents that simply respond to user questions, you might not need to ask the user for confirmation before providing the information. </p>',
                  ),
                ),
              ]),
              declinationResponse: v.intersect([
                ResponseSpecificationSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'When the user answers "no" to the question defined in <code>promptSpecification</code>, Amazon Lex responds with this response to acknowledge that the intent was canceled. ',
                  ),
                ),
              ]),
              active: v.intersect([
                BoxedBooleanSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    "Specifies whether the intent's confirmation is sent to the user. When this field is false, confirmation and declination responses aren't sent. If the <code>active</code> field isn't specified, the default is true.",
                  ),
                ),
              ]),
              confirmationResponse: ResponseSpecificationSchema,
              confirmationNextStep: v.intersect([
                DialogStateSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Specifies the next step that the bot executes when the customer confirms the intent.',
                  ),
                ),
              ]),
              confirmationConditional: v.intersect([
                ConditionalSpecificationSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'A list of conditional branches to evaluate after the intent is closed.',
                  ),
                ),
              ]),
              declinationNextStep: v.intersect([
                DialogStateSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Specifies the next step that the bot executes when the customer declines the intent.',
                  ),
                ),
              ]),
              declinationConditional: v.intersect([
                ConditionalSpecificationSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'A list of conditional branches to evaluate after the intent is declined.',
                  ),
                ),
              ]),
              failureResponse: ResponseSpecificationSchema,
              failureNextStep: v.intersect([
                DialogStateSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The next step to take in the conversation if the confirmation step fails.',
                  ),
                ),
              ]),
              failureConditional: ConditionalSpecificationSchema,
              codeHook: v.intersect([
                DialogCodeHookInvocationSettingSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    "The <code>DialogCodeHookInvocationSetting</code> object associated with intent's confirmation step. The dialog code hook is triggered based on these invocation settings when the confirmation next step or declination next step or failure next step is <code>InvokeDialogCodeHook</code>. ",
                  ),
                ),
              ]),
              elicitationCodeHook: v.intersect([
                ElicitationCodeHookInvocationSettingSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The <code>DialogCodeHookInvocationSetting</code> used when the code hook is invoked during confirmation prompt retries.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'Provides a prompt for making sure that the user is ready for the intent to be fulfilled.',
          ),
        ),
      ),
      intentClosingSetting: v.optional(
        v.pipe(
          v.partial(
            v.object({
              closingResponse: v.intersect([
                ResponseSpecificationSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The response that Amazon Lex sends to the user when the intent is complete.',
                  ),
                ),
              ]),
              active: v.intersect([
                BoxedBooleanSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    "Specifies whether an intent's closing response is used. When this field is false, the closing response isn't sent to the user. If the <code>active</code> field isn't specified, the default is true.",
                  ),
                ),
              ]),
              nextStep: v.intersect([
                DialogStateSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    "Specifies the next step that the bot executes after playing the intent's closing response.",
                  ),
                ),
              ]),
              conditional: v.intersect([
                ConditionalSpecificationSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    "A list of conditional branches associated with the intent's closing response. These branches are executed when the <code>nextStep</code> attribute is set to <code>EvalutateConditional</code>.",
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'Provides a statement the Amazon Lex conveys to the user when the intent is successfully fulfilled.',
          ),
        ),
      ),
      inputContexts: v.optional(
        v.pipe(
          v.pipe(v.array(InputContextSchema), v.minLength(0), v.maxLength(5)),
          v.description(
            'A new list of contexts that must be active in order for Amazon Lex to consider the intent.',
          ),
        ),
      ),
      outputContexts: v.optional(
        v.pipe(
          v.pipe(v.array(OutputContextSchema), v.minLength(0), v.maxLength(10)),
          v.description(
            'A new list of contexts that Amazon Lex activates when the intent is fulfilled.',
          ),
        ),
      ),
      kendraConfiguration: v.optional(
        v.pipe(
          v.partial(
            v.object({
              kendraIndex: v.intersect([
                KendraIndexArnSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The Amazon Resource Name (ARN) of the Amazon Kendra index that you want the AMAZON.KendraSearchIntent intent to search. The index must be in the same account and Region as the Amazon Lex bot.',
                  ),
                ),
              ]),
              queryFilterStringEnabled: v.intersect([
                BooleanSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Determines whether the AMAZON.KendraSearchIntent intent uses a custom query string to query the Amazon Kendra index.',
                  ),
                ),
              ]),
              queryFilterString: v.intersect([
                QueryFilterStringSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'A query filter that Amazon Lex sends to Amazon Kendra to filter the response from a query. The filter is in the format defined by Amazon Kendra. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/filtering.html">Filtering queries</a>.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            "Provides configuration information for the AMAZON.KendraSearchIntent intent. When you use this intent, Amazon Lex searches the specified Amazon Kendra index and returns documents from the index that match the user's utterance.",
          ),
        ),
      ),
      initialResponseSetting: v.optional(
        v.pipe(
          v.partial(
            v.object({
              initialResponse: ResponseSpecificationSchema,
              nextStep: v.intersect([
                DialogStateSchema,
                v.pipe(v.any(), v.description('The next step in the conversation.')),
              ]),
              conditional: ConditionalSpecificationSchema,
              codeHook: DialogCodeHookInvocationSettingSchema,
            }),
          ),
          v.description(
            'Configuration setting for a response sent to the user before Amazon Lex starts eliciting slots.',
          ),
        ),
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
    v.object({
      intentId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
      botId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
      botVersion: v.pipe(v.string(), v.regex(/^DRAFT$/), v.codePoints(5)),
      localeId: v.string(),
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
    v.object({
      slotId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
      botId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
      botVersion: v.pipe(
        v.string(),
        v.regex(/^(DRAFT|[0-9]+)$/),
        v.minCodePoints(1),
        v.maxCodePoints(5),
      ),
      localeId: v.string(),
      intentId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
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
    v.object({
      slotId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
      botId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
      botVersion: v.pipe(v.string(), v.regex(/^DRAFT$/), v.codePoints(5)),
      localeId: v.string(),
      intentId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
      slotName: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^([0-9a-zA-Z][_-]?)+$/),
          v.minCodePoints(1),
          v.maxCodePoints(100),
        ),
        v.description('The new name for the slot.'),
      ),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(200)),
          v.description('The new description for the slot.'),
        ),
      ),
      slotTypeId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^((AMAZON\.)[a-zA-Z_]+?|[0-9a-zA-Z]+)$/),
            v.minCodePoints(1),
            v.maxCodePoints(25),
          ),
          v.description('The unique identifier of the new slot type to associate with this slot. '),
        ),
      ),
      valueElicitationSetting: v.pipe(
        v.partial(
          v.object({
            defaultValueSpecification: v.intersect([
              SlotDefaultValueSpecificationSchema,
              v.pipe(
                v.any(),
                v.description(
                  "A list of default values for a slot. Default values are used when Amazon Lex hasn't determined a value for a slot. You can specify default values from context variables, session attributes, and defined values.",
                ),
              ),
            ]),
            slotConstraint: v.intersect([
              SlotConstraintSchema,
              v.pipe(v.any(), v.description('Specifies whether the slot is required or optional.')),
            ]),
            promptSpecification: v.intersect([
              PromptSpecificationSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The prompt that Amazon Lex uses to elicit the slot value from the user.',
                ),
              ),
            ]),
            sampleUtterances: v.intersect([
              SampleUtterancesListSchema,
              v.pipe(
                v.any(),
                v.description(
                  'If you know a specific pattern that users might respond to an Amazon Lex request for a slot value, you can provide those utterances to improve accuracy. This is optional. In most cases, Amazon Lex is capable of understanding user utterances.',
                ),
              ),
            ]),
            waitAndContinueSpecification: WaitAndContinueSpecificationSchema,
            slotCaptureSetting: v.intersect([
              SlotCaptureSettingSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Specifies the settings that Amazon Lex uses when a slot value is successfully entered by a user.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Specifies the elicitation setting details for constituent sub slots of a composite slot.',
        ),
      ),
      obfuscationSetting: v.optional(
        v.pipe(
          v.partial(
            v.object({
              obfuscationSettingType: v.intersect([
                ObfuscationSettingTypeSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Value that determines whether Amazon Lex obscures slot values in conversation logs. The default is to obscure the values.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'Determines whether Amazon Lex obscures slot values in conversation logs. ',
          ),
        ),
      ),
      multipleValuesSetting: v.optional(
        v.pipe(
          v.partial(
            v.object({
              allowMultipleValues: v.intersect([
                BooleanSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>Indicates whether a slot can return multiple values. When <code>true</code>, the slot may return more than one value in a response. When <code>false</code>, the slot returns only a single value.</p> <p>Multi-value slots are only available in the en-US locale. If you set this value to <code>true</code> in any other locale, Amazon Lex throws a <code>ValidationException</code>.</p> <p>If the <code>allowMutlipleValues</code> is not set, the default value is <code>false</code>.</p>',
                  ),
                ),
              ]),
            }),
          ),
          v.description('Indicates whether a slot can return multiple values.'),
        ),
      ),
      subSlotSetting: v.optional(
        v.pipe(
          v.partial(
            v.object({
              expression: v.intersect([
                SubSlotExpressionSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The expression text for defining the constituent sub slots in the composite slot using logical AND and OR operators.',
                  ),
                ),
              ]),
              slotSpecifications: v.intersect([
                SubSlotSpecificationMapSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Specifications for the constituent sub slots of a composite slot.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'Specifications for the constituent sub slots and the expression for the composite slot.',
          ),
        ),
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
    v.object({
      slotId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
      botId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
      botVersion: v.pipe(v.string(), v.regex(/^DRAFT$/), v.codePoints(5)),
      localeId: v.string(),
      intentId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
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
    v.object({
      slotTypeId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
      botId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
      botVersion: v.pipe(
        v.string(),
        v.regex(/^(DRAFT|[0-9]+)$/),
        v.minCodePoints(1),
        v.maxCodePoints(5),
      ),
      localeId: v.string(),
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
    v.object({
      slotTypeId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
      botId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
      botVersion: v.pipe(v.string(), v.regex(/^DRAFT$/), v.codePoints(5)),
      localeId: v.string(),
      slotTypeName: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^([0-9a-zA-Z][_-]?)+$/),
          v.minCodePoints(1),
          v.maxCodePoints(100),
        ),
        v.description('The new name of the slot type.'),
      ),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(200)),
          v.description('The new description of the slot type.'),
        ),
      ),
      slotTypeValues: v.optional(
        v.pipe(
          v.pipe(v.array(SlotTypeValueSchema), v.minLength(1), v.maxLength(10000)),
          v.description(
            'A new list of values and their optional synonyms that define the values that the slot type can take.',
          ),
        ),
      ),
      valueSelectionSetting: v.optional(
        v.pipe(
          v.partial(
            v.object({
              resolutionStrategy: v.intersect([
                SlotValueResolutionStrategySchema,
                v.pipe(
                  v.any(),
                  v.description(
                    "<p>Determines the slot resolution strategy that Amazon Lex uses to return slot type values. The field can be set to one of the following values:</p> <ul> <li> <p>OriginalValue - Returns the value entered by the user, if the user value is similar to the slot value.</p> </li> <li> <p>TopResolution - If there is a resolution list for the slot, return the first value in the resolution list as the slot type value. If there is no resolution list, null is returned.</p> </li> </ul> <p>If you don't specify the valueSelectionStrategy, the default is OriginalValue. </p>",
                  ),
                ),
              ]),
              regexFilter: v.intersect([
                SlotValueRegexFilterSchema,
                v.pipe(
                  v.any(),
                  v.description('A regular expression used to validate the value of a slot.'),
                ),
              ]),
              advancedRecognitionSetting: v.intersect([
                AdvancedRecognitionSettingSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Provides settings that enable advanced recognition settings for slot values.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('Contains settings used by Amazon Lex to select a slot value.'),
        ),
      ),
      parentSlotTypeSignature: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The new built-in slot type that should be used as the parent of this slot type.',
          ),
        ),
      ),
      externalSourceSetting: v.optional(
        v.pipe(
          v.partial(
            v.object({
              grammarSlotTypeSetting: v.intersect([
                GrammarSlotTypeSettingSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Settings required for a slot type based on a grammar that you provide.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            "Provides information about the external source of the slot type's definition.",
          ),
        ),
      ),
      compositeSlotTypeSetting: v.optional(
        v.pipe(
          v.partial(
            v.object({
              subSlots: v.intersect([
                SubSlotTypeListSchema,
                v.pipe(v.any(), v.description('Subslots in the composite slot.')),
              ]),
            }),
          ),
          v.description(
            'A composite slot is a combination of two or more slots that capture multiple pieces of information in a single user input.',
          ),
        ),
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
    v.object({
      slotTypeId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
      botId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
      botVersion: v.pipe(v.string(), v.regex(/^DRAFT$/), v.codePoints(5)),
      localeId: v.string(),
      skipResourceInUseCheck: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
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
    v.object({
      botId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
      localeId: v.optional(v.string()),
      sessionId: v.optional(
        v.pipe(v.string(), v.regex(/[0-9a-zA-Z._:-]+/), v.minCodePoints(2), v.maxCodePoints(100)),
      ),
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
      v.object({
        botId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
        botVersion: v.pipe(v.string(), v.regex(/^DRAFT$/), v.codePoints(5)),
        localeId: v.string(),
        botRecommendationId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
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
      v.object({
        botId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
        botVersion: v.pipe(v.string(), v.regex(/^DRAFT$/), v.codePoints(5)),
        localeId: v.string(),
        botRecommendationId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
        encryptionSetting: v.pipe(
          v.partial(
            v.object({
              kmsKeyArn: v.intersect([
                KmsKeyArnSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The KMS key ARN used to encrypt the metadata associated with the bot recommendation.',
                  ),
                ),
              ]),
              botLocaleExportPassword: v.intersect([
                FilePasswordSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The password used to encrypt the recommended bot recommendation file.',
                  ),
                ),
              ]),
              associatedTranscriptsPassword: v.intersect([
                FilePasswordSchema,
                v.pipe(
                  v.any(),
                  v.description('The password used to encrypt the associated transcript file.'),
                ),
              ]),
            }),
          ),
          v.description(
            'The object representing the passwords that were used to encrypt the data related to the bot recommendation, as well as the KMS key ARN used to encrypt the associated metadata.',
          ),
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
    v.object({
      botId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
      botVersion: v.pipe(
        v.string(),
        v.regex(/^(DRAFT|[0-9]+)$/),
        v.minCodePoints(1),
        v.maxCodePoints(5),
      ),
      localeId: v.string(),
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
    v.object({
      botId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      botAliasId: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^(\bTSTALIASID\b|[0-9a-zA-Z]+)$/), v.codePoints(10)),
          v.description(
            "The identifier of the bot alias associated with this request. If you specify the bot alias, you can't specify the bot version.",
          ),
        ),
      ),
      botVersion: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^(DRAFT|[0-9]+)$/), v.minCodePoints(1), v.maxCodePoints(5)),
          v.description(
            "The identifier of the bot version associated with this request. If you specify the bot version, you can't specify the bot alias.",
          ),
        ),
      ),
      localeId: v.pipe(
        v.string(),
        v.description(
          'The identifier of the language and locale where the utterances were collected. For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/how-languages.html">Supported languages</a>.',
        ),
      ),
      aggregationDuration: v.pipe(
        v.partial(
          v.object({
            relativeAggregationDuration: v.intersect([
              RelativeAggregationDurationSchema,
              v.pipe(
                v.any(),
                v.description('The desired time window for aggregating utterances. '),
              ),
            ]),
          }),
        ),
        v.description(
          'Provides parameters for setting the time window and duration for aggregating utterance data.',
        ),
      ),
      sortBy: v.optional(
        v.pipe(
          v.partial(
            v.object({
              attribute: v.intersect([
                AggregatedUtterancesSortAttributeSchema,
                v.pipe(v.any(), v.description('The utterance attribute to sort by.')),
              ]),
              order: v.intersect([
                SortOrderSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Specifies whether to sort the aggregated utterances in ascending or descending order.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('Specifies attributes for sorting a list of utterances.'),
        ),
      ),
      filters: v.optional(
        v.pipe(
          v.pipe(v.array(AggregatedUtterancesFilterSchema), v.length(1)),
          v.description(
            'Provides the specification of a filter used to limit the utterances in the response to only those that match the filter specification. You can only specify one filter and one string to filter on.',
          ),
        ),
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
    v.object({
      botId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
      botVersion: v.pipe(v.string(), v.regex(/^DRAFT$/), v.codePoints(5)),
      localeId: v.string(),
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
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
    v.object({
      botId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
      botVersion: v.pipe(v.string(), v.regex(/^DRAFT$/), v.codePoints(5)),
      localeId: v.string(),
      transcriptSourceSetting: v.pipe(
        v.partial(
          v.object({
            s3BucketTranscriptSource: v.intersect([
              S3BucketTranscriptSourceSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Indicates the setting of the Amazon S3 bucket where the transcript is stored.',
                ),
              ),
            ]),
          }),
        ),
        v.description('Indicates the setting of the location where the transcript is stored.'),
      ),
      encryptionSetting: v.optional(
        v.pipe(
          v.partial(
            v.object({
              kmsKeyArn: v.intersect([
                KmsKeyArnSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The KMS key ARN used to encrypt the metadata associated with the bot recommendation.',
                  ),
                ),
              ]),
              botLocaleExportPassword: v.intersect([
                FilePasswordSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The password used to encrypt the recommended bot recommendation file.',
                  ),
                ),
              ]),
              associatedTranscriptsPassword: v.intersect([
                FilePasswordSchema,
                v.pipe(
                  v.any(),
                  v.description('The password used to encrypt the associated transcript file.'),
                ),
              ]),
            }),
          ),
          v.description(
            'The object representing the passwords that were used to encrypt the data related to the bot recommendation, as well as the KMS key ARN used to encrypt the associated metadata.',
          ),
        ),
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
    v.object({
      botId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
      botVersion: v.pipe(
        v.string(),
        v.regex(/^(DRAFT|[0-9]+)$/),
        v.minCodePoints(1),
        v.maxCodePoints(5),
      ),
      localeId: v.string(),
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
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
      v.object({
        botId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
        botVersion: v.pipe(v.string(), v.regex(/^DRAFT$/), v.codePoints(5)),
        localeId: v.string(),
        botRecommendationId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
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
      v.object({
        botId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
        botVersion: v.pipe(
          v.string(),
          v.regex(/^(DRAFT|[0-9]+)$/),
          v.minCodePoints(1),
          v.maxCodePoints(5),
        ),
        localeId: v.string(),
        botRecommendationId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
        searchOrder: v.optional(
          v.pipe(
            v.picklist(['Ascending', 'Descending']),
            v.description(
              'How SearchResults are ordered. Valid values are Ascending or Descending. The default is Descending.',
            ),
          ),
        ),
        filters: v.pipe(
          v.pipe(v.array(AssociatedTranscriptFilterSchema), v.length(1)),
          v.description('A list of filter objects.'),
        ),
        maxResults: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
            v.description(
              'The maximum number of bot recommendations to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
            ),
          ),
        ),
        nextIndex: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(10000000)),
            v.description(
              'If the response from the SearchAssociatedTranscriptsRequest operation contains more results than specified in the maxResults parameter, an index is returned in the response. Use that index in the nextIndex parameter to return the next page of results.',
            ),
          ),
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
      v.object({
        botId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
        botVersion: v.pipe(v.string(), v.regex(/^DRAFT$/), v.codePoints(5)),
        localeId: v.string(),
        botRecommendationId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
      }),
    )
    .output(StopBotRecommendationResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })
