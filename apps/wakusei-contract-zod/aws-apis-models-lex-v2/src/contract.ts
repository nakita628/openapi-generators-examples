import { oc } from '@orpc/contract'
import * as z from 'zod'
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
  BotExportSpecificationSchema,
  BotFilterSchema,
  BotImportSpecificationSchema,
  BotLocaleExportSpecificationSchema,
  BotLocaleFilterSchema,
  BotLocaleImportSpecificationSchema,
  BotLocaleSortAttributeSchema,
  BotMemberSchema,
  BotSortAttributeSchema,
  BotVersionLocaleDetailsSchema,
  BotVersionSortAttributeSchema,
  BoxedBooleanSchema,
  BuildBotLocaleResponseSchema,
  BuiltInIntentSortAttributeSchema,
  BuiltInSlotTypeSortAttributeSchema,
  ChildDirectedSchema,
  ConditionKeyValueMapSchema,
  ConditionalSpecificationSchema,
  CreateBotAliasResponseSchema,
  CreateBotLocaleResponseSchema,
  CreateBotResponseSchema,
  CreateBotVersionResponseSchema,
  CreateExportResponseSchema,
  CreateIntentResponseSchema,
  CreateResourcePolicyResponseSchema,
  CreateResourcePolicyStatementResponseSchema,
  CreateSlotResponseSchema,
  CreateSlotTypeResponseSchema,
  CreateUploadUrlResponseSchema,
  CustomVocabularyEntryIdSchema,
  CustomVocabularyExportSpecificationSchema,
  CustomVocabularyImportSpecificationSchema,
  CustomVocabularyItemSchema,
  DeleteBotAliasResponseSchema,
  DeleteBotLocaleResponseSchema,
  DeleteBotResponseSchema,
  DeleteBotVersionResponseSchema,
  DeleteCustomVocabularyResponseSchema,
  DeleteExportResponseSchema,
  DeleteImportResponseSchema,
  DeleteResourcePolicyResponseSchema,
  DeleteResourcePolicyStatementResponseSchema,
  DeleteUtterancesResponseSchema,
  DescribeBotAliasResponseSchema,
  DescribeBotLocaleResponseSchema,
  DescribeBotRecommendationResponseSchema,
  DescribeBotResponseSchema,
  DescribeBotVersionResponseSchema,
  DescribeCustomVocabularyMetadataResponseSchema,
  DescribeExportResponseSchema,
  DescribeImportResponseSchema,
  DescribeIntentResponseSchema,
  DescribeResourcePolicyResponseSchema,
  DescribeSlotResponseSchema,
  DescribeSlotTypeResponseSchema,
  DialogCodeHookInvocationSettingSchema,
  DialogStateSchema,
  ElicitationCodeHookInvocationSettingSchema,
  ExportFilterSchema,
  ExportSortAttributeSchema,
  FilePasswordSchema,
  FulfillmentUpdatesSpecificationSchema,
  GrammarSlotTypeSettingSchema,
  ImportFilterSchema,
  ImportSortAttributeSchema,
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
  ListBuiltInIntentsResponseSchema,
  ListBuiltInSlotTypesResponseSchema,
  ListCustomVocabularyItemsResponseSchema,
  ListExportsResponseSchema,
  ListImportsResponseSchema,
  ListIntentsResponseSchema,
  ListRecommendedIntentsResponseSchema,
  ListSlotTypesResponseSchema,
  ListSlotsResponseSchema,
  ListTagsForResourceResponseSchema,
  NewCustomVocabularyItemSchema,
  ObfuscationSettingTypeSchema,
  OperationSchema,
  OutputContextSchema,
  PostFulfillmentStatusSpecificationSchema,
  PrincipalSchema,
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
  StartImportResponseSchema,
  StopBotRecommendationResponseSchema,
  SubSlotExpressionSchema,
  SubSlotSpecificationMapSchema,
  SubSlotTypeListSchema,
  TagKeySchema,
  TagResourceResponseSchema,
  TagValueSchema,
  TextLogSettingsListSchema,
  UntagResourceResponseSchema,
  UpdateBotAliasResponseSchema,
  UpdateBotLocaleResponseSchema,
  UpdateBotRecommendationResponseSchema,
  UpdateBotResponseSchema,
  UpdateExportResponseSchema,
  UpdateIntentResponseSchema,
  UpdateResourcePolicyResponseSchema,
  UpdateSlotResponseSchema,
  UpdateSlotTypeResponseSchema,
  VoiceEngineSchema,
  VoiceIdSchema,
  WaitAndContinueSpecificationSchema,
} from './components'

export const contract = {
  putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabularyDEFAULTBatchcreate: oc
    .route({
      method: 'PUT',
      path: '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/customvocabulary/DEFAULT/batchcreate',
      description:
        "Create a batch of custom vocabulary items for a given bot locale's custom vocabulary.",
      successDescription: 'Success',
    })
    .input(
      z.object({
        botId: z
          .string()
          .regex(/^[0-9a-zA-Z]+$/)
          .length(10),
        botVersion: z
          .string()
          .regex(/^(DRAFT|[0-9]+)$/)
          .min(1)
          .max(5),
        localeId: z.string(),
        customVocabularyItemList: z
          .array(NewCustomVocabularyItemSchema)
          .min(1)
          .max(10)
          .meta({
            description:
              'A list of new custom vocabulary items. Each entry must contain a phrase and can optionally contain a displayAs and/or a weight.',
          }),
      }),
    )
    .output(BatchCreateCustomVocabularyItemResponseSchema),
  postBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabularyDEFAULTBatchdelete: oc
    .route({
      method: 'POST',
      path: '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/customvocabulary/DEFAULT/batchdelete',
      description:
        "Delete a batch of custom vocabulary items for a given bot locale's custom vocabulary.",
      successDescription: 'Success',
    })
    .input(
      z.object({
        botId: z
          .string()
          .regex(/^[0-9a-zA-Z]+$/)
          .length(10),
        botVersion: z
          .string()
          .regex(/^(DRAFT|[0-9]+)$/)
          .min(1)
          .max(5),
        localeId: z.string(),
        customVocabularyItemList: z
          .array(CustomVocabularyEntryIdSchema)
          .min(1)
          .max(10)
          .meta({
            description:
              'A list of custom vocabulary items requested to be deleted. Each entry must contain the unique custom vocabulary entry identifier.',
          }),
      }),
    )
    .output(BatchDeleteCustomVocabularyItemResponseSchema),
  putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabularyDEFAULTBatchupdate: oc
    .route({
      method: 'PUT',
      path: '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/customvocabulary/DEFAULT/batchupdate',
      description:
        "Update a batch of custom vocabulary items for a given bot locale's custom vocabulary.",
      successDescription: 'Success',
    })
    .input(
      z.object({
        botId: z
          .string()
          .regex(/^[0-9a-zA-Z]+$/)
          .length(10),
        botVersion: z
          .string()
          .regex(/^(DRAFT|[0-9]+)$/)
          .min(1)
          .max(5),
        localeId: z.string(),
        customVocabularyItemList: z
          .array(CustomVocabularyItemSchema)
          .min(1)
          .max(10)
          .meta({
            description:
              'A list of custom vocabulary items with updated fields. Each entry must contain a phrase and can optionally contain a displayAs and/or a weight.',
          }),
      }),
    )
    .output(BatchUpdateCustomVocabularyItemResponseSchema),
  getBotsBotIdBotversionsBotVersionBotlocalesLocaleId: oc
    .route({
      method: 'GET',
      path: '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/',
      description: 'Describes the settings that a bot has for a specific locale. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        botId: z
          .string()
          .regex(/^[0-9a-zA-Z]+$/)
          .length(10),
        botVersion: z
          .string()
          .regex(/^(DRAFT|[0-9]+)$/)
          .min(1)
          .max(5),
        localeId: z.string(),
      }),
    )
    .output(DescribeBotLocaleResponseSchema),
  postBotsBotIdBotversionsBotVersionBotlocalesLocaleId: oc
    .route({
      method: 'POST',
      path: '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/',
      description:
        'Builds a bot, its intents, and its slot types into a specific locale. A bot can be built into multiple locales. At runtime the locale is used to choose a specific build of the bot.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(
      z.object({
        botId: z
          .string()
          .regex(/^[0-9a-zA-Z]+$/)
          .length(10),
        botVersion: z
          .string()
          .regex(/^DRAFT$/)
          .length(5),
        localeId: z.string(),
      }),
    )
    .output(BuildBotLocaleResponseSchema),
  putBotsBotIdBotversionsBotVersionBotlocalesLocaleId: oc
    .route({
      method: 'PUT',
      path: '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/',
      description: 'Updates the settings that a bot has for a specific locale.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(
      z.object({
        botId: z
          .string()
          .regex(/^[0-9a-zA-Z]+$/)
          .length(10),
        botVersion: z
          .string()
          .regex(/^DRAFT$/)
          .length(5),
        localeId: z.string(),
        description: z
          .string()
          .min(0)
          .max(200)
          .meta({ description: 'The new description of the locale.' })
          .exactOptional(),
        nluIntentConfidenceThreshold: z
          .number()
          .min(0)
          .max(1)
          .meta({
            description:
              'The new confidence threshold where Amazon Lex inserts the <code>AMAZON.FallbackIntent</code> and <code>AMAZON.KendraSearchIntent</code> intents in the list of possible intents for an utterance.',
          }),
        voiceSettings: z
          .object({
            voiceId: z
              .intersection(
                VoiceIdSchema,
                z.any().meta({ description: 'The identifier of the Amazon Polly voice to use.' }),
              )
              .exactOptional(),
            engine: z
              .intersection(
                VoiceEngineSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>Indicates the type of Amazon Polly voice that Amazon Lex should use for voice interaction with the user. For more information, see the <a href="https://docs.aws.amazon.com/polly/latest/dg/API_SynthesizeSpeech.html#polly-SynthesizeSpeech-request-Engine"> <code>engine</code> parameter of the <code>SynthesizeSpeech</code> operation</a> in the <i>Amazon Polly developer guide</i>.</p> <p>If you do not specify a value, the default is <code>standard</code>.</p>',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Defines settings for using an Amazon Polly voice to communicate with a user.',
          })
          .exactOptional(),
      }),
    )
    .output(UpdateBotLocaleResponseSchema),
  deleteBotsBotIdBotversionsBotVersionBotlocalesLocaleId: oc
    .route({
      method: 'DELETE',
      path: '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/',
      description:
        '<p>Removes a locale from a bot.</p> <p>When you delete a locale, all intents, slots, and slot types defined for the locale are also deleted.</p>',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(
      z.object({
        botId: z
          .string()
          .regex(/^[0-9a-zA-Z]+$/)
          .length(10),
        botVersion: z
          .string()
          .regex(/^DRAFT$/)
          .length(5),
        localeId: z.string(),
      }),
    )
    .output(DeleteBotLocaleResponseSchema),
  postBots: oc
    .route({
      method: 'POST',
      path: '/bots/',
      description: 'Gets a list of available bots.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        sortBy: z
          .object({
            attribute: z
              .intersection(
                BotSortAttributeSchema,
                z.any().meta({ description: 'The attribute to use to sort the list of bots.' }),
              )
              .exactOptional(),
            order: z
              .intersection(
                SortOrderSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The order to sort the list. You can choose ascending or descending.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Specifies attributes for sorting a list of bots.' })
          .exactOptional(),
        filters: z
          .array(BotFilterSchema)
          .min(1)
          .max(2)
          .meta({
            description:
              'Provides the specification of a filter used to limit the bots in the response to only those that match the filter specification. You can only specify one filter and one string to filter on.',
          })
          .exactOptional(),
      }),
    )
    .output(ListBotsResponseSchema),
  putBots: oc
    .route({
      method: 'PUT',
      path: '/bots/',
      description: 'Creates an Amazon Lex conversational bot. ',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(
      z.object({
        botName: z
          .string()
          .regex(/^([0-9a-zA-Z][_-]?)+$/)
          .min(1)
          .max(100)
          .meta({
            description:
              'The name of the bot. The bot name must be unique in the account that creates the bot.',
          }),
        description: z
          .string()
          .min(0)
          .max(200)
          .meta({
            description:
              'A description of the bot. It appears in lists to help you identify a particular bot.',
          })
          .exactOptional(),
        roleArn: z
          .string()
          .regex(/^arn:aws:iam::[0-9]{12}:role\/.*$/)
          .min(32)
          .max(2048)
          .meta({
            description:
              'The Amazon Resource Name (ARN) of an IAM role that has permission to access the bot.',
          }),
        dataPrivacy: z
          .object({
            childDirected: z
              .intersection(
                ChildDirectedSchema,
                z
                  .any()
                  .meta({
                    description:
                      'For each Amazon Lex bot created with the Amazon Lex Model Building Service, you must specify whether your use of Amazon Lex is related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to the Children\'s Online Privacy Protection Act (COPPA) by specifying <code>true</code> or <code>false</code> in the <code>childDirected</code> field. By specifying <code>true</code> in the <code>childDirected</code> field, you confirm that your use of Amazon Lex <b>is</b> related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA. By specifying <code>false</code> in the <code>childDirected</code> field, you confirm that your use of Amazon Lex <b>is not</b> related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA. You may not specify a default value for the <code>childDirected</code> field that does not accurately reflect whether your use of Amazon Lex is related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA. If your use of Amazon Lex relates to a website, program, or other application that is directed in whole or in part, to children under age 13, you must obtain any required verifiable parental consent under COPPA. For information regarding the use of Amazon Lex in connection with websites, programs, or other applications that are directed or targeted, in whole or in part, to children under age 13, see the <a href="https://aws.amazon.com/lex/faqs#data-security">Amazon Lex FAQ</a>.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'By default, data stored by Amazon Lex is encrypted. The <code>DataPrivacy</code> structure provides settings that determine how Amazon Lex handles special cases of securing the data for your bot. ',
          }),
        idleSessionTTLInSeconds: z
          .int()
          .min(60)
          .max(86400)
          .meta({
            description:
              "<p>The time, in seconds, that Amazon Lex should keep information about a user's conversation with the bot. </p> <p>A user interaction remains active for the amount of time specified. If no conversation occurs during this time, the session expires and Amazon Lex deletes any data provided before the timeout.</p> <p>You can specify between 60 (1 minute) and 86,400 (24 hours) seconds.</p>",
          }),
        botTags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              "A list of tags to add to the bot. You can only add tags when you create a bot. You can't use the <code>UpdateBot</code> operation to update tags. To update tags, use the <code>TagResource</code> operation.",
          })
          .exactOptional(),
        testBotAliasTags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              "A list of tags to add to the test alias for a bot. You can only add tags when you create a bot. You can't use the <code>UpdateAlias</code> operation to update tags. To update tags on the test alias, use the <code>TagResource</code> operation.",
          })
          .exactOptional(),
        botType: z
          .enum(['Bot', 'BotNetwork'])
          .meta({ description: 'The type of a bot to create.' })
          .exactOptional(),
        botMembers: z
          .array(BotMemberSchema)
          .min(0)
          .max(10)
          .meta({ description: 'The list of bot members in a network to be created.' })
          .exactOptional(),
      }),
    )
    .output(CreateBotResponseSchema),
  postBotsBotIdBotaliases: oc
    .route({
      method: 'POST',
      path: '/bots/{botId}/botaliases/',
      description: 'Gets a list of aliases for the specified bot.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        botId: z
          .string()
          .regex(/^[0-9a-zA-Z]+$/)
          .length(10),
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
      }),
    )
    .output(ListBotAliasesResponseSchema),
  putBotsBotIdBotaliases: oc
    .route({
      method: 'PUT',
      path: '/bots/{botId}/botaliases/',
      description:
        '<p>Creates an alias for the specified version of a bot. Use an alias to enable you to change the version of a bot without updating applications that use the bot.</p> <p>For example, you can create an alias called "PROD" that your applications use to call the Amazon Lex bot. </p>',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(
      z.object({
        botId: z
          .string()
          .regex(/^[0-9a-zA-Z]+$/)
          .length(10),
        botAliasName: z
          .string()
          .regex(/^([0-9a-zA-Z][_-]?)+$/)
          .min(1)
          .max(100)
          .meta({ description: 'The alias to create. The name must be unique for the bot.' }),
        description: z
          .string()
          .min(0)
          .max(200)
          .meta({
            description:
              'A description of the alias. Use this description to help identify the alias.',
          })
          .exactOptional(),
        botVersion: z
          .string()
          .regex(/^[0-9]+$/)
          .min(1)
          .max(5)
          .meta({
            description:
              'The version of the bot that this alias points to. You can use the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_UpdateBotAlias.html">UpdateBotAlias</a> operation to change the bot version associated with the alias.',
          })
          .exactOptional(),
        botAliasLocaleSettings: z
          .record(z.string(), BotAliasLocaleSettingsSchema)
          .meta({
            description:
              'Maps configuration information to a specific locale. You can use this parameter to specify a specific Lambda function to run different functions in different locales.',
          })
          .exactOptional(),
        conversationLogSettings: z
          .object({
            textLogSettings: z
              .intersection(
                TextLogSettingsListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The Amazon CloudWatch Logs settings for logging text and metadata.',
                  }),
              )
              .exactOptional(),
            audioLogSettings: z
              .intersection(
                AudioLogSettingsListSchema,
                z
                  .any()
                  .meta({
                    description: 'The Amazon S3 settings for logging audio to an S3 bucket.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Configures conversation logging that saves audio, text, and metadata for the conversations with your users.',
          })
          .exactOptional(),
        sentimentAnalysisSettings: z
          .object({
            detectSentiment: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Sets whether Amazon Lex uses Amazon Comprehend to detect the sentiment of user utterances.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Determines whether Amazon Lex will use Amazon Comprehend to detect the sentiment of user utterances.',
          })
          .exactOptional(),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              "A list of tags to add to the bot alias. You can only add tags when you create an alias, you can't use the <code>UpdateBotAlias</code> operation to update the tags on a bot alias. To update tags, use the <code>TagResource</code> operation.",
          })
          .exactOptional(),
      }),
    )
    .output(CreateBotAliasResponseSchema),
  postBotsBotIdBotversionsBotVersionBotlocales: oc
    .route({
      method: 'POST',
      path: '/bots/{botId}/botversions/{botVersion}/botlocales/',
      description: 'Gets a list of locales for the specified bot.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        botId: z
          .string()
          .regex(/^[0-9a-zA-Z]+$/)
          .length(10),
        botVersion: z
          .string()
          .regex(/^(DRAFT|[0-9]+)$/)
          .min(1)
          .max(5),
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        sortBy: z
          .object({
            attribute: z
              .intersection(
                BotLocaleSortAttributeSchema,
                z.any().meta({ description: 'The bot locale attribute to sort by.' }),
              )
              .exactOptional(),
            order: z
              .intersection(
                SortOrderSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies whether to sort the bot locales in ascending or descending order.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Specifies attributes for sorting a list of bot locales.' })
          .exactOptional(),
        filters: z
          .array(BotLocaleFilterSchema)
          .length(1)
          .meta({
            description:
              'Provides the specification for a filter used to limit the response to only those locales that match the filter specification. You can only specify one filter and one value to filter on.',
          })
          .exactOptional(),
      }),
    )
    .output(ListBotLocalesResponseSchema),
  putBotsBotIdBotversionsBotVersionBotlocales: oc
    .route({
      method: 'PUT',
      path: '/bots/{botId}/botversions/{botVersion}/botlocales/',
      description:
        'Creates a locale in the bot. The locale contains the intents and slot types that the bot uses in conversations with users in the specified language and locale. You must add a locale to a bot before you can add intents and slot types to the bot.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(
      z.object({
        botId: z
          .string()
          .regex(/^[0-9a-zA-Z]+$/)
          .length(10),
        botVersion: z
          .string()
          .regex(/^DRAFT$/)
          .length(5),
        localeId: z
          .string()
          .meta({
            description:
              'The identifier of the language and locale that the bot will be used in. The string must match one of the supported locales. All of the intents, slot types, and slots used in the bot must have the same locale. For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/how-languages.html">Supported languages</a>.',
          }),
        description: z
          .string()
          .min(0)
          .max(200)
          .meta({
            description:
              'A description of the bot locale. Use this to help identify the bot locale in lists.',
          })
          .exactOptional(),
        nluIntentConfidenceThreshold: z
          .number()
          .min(0)
          .max(1)
          .meta({
            description:
              '<p>Determines the threshold where Amazon Lex will insert the <code>AMAZON.FallbackIntent</code>, <code>AMAZON.KendraSearchIntent</code>, or both when returning alternative intents. <code>AMAZON.FallbackIntent</code> and <code>AMAZON.KendraSearchIntent</code> are only inserted if they are configured for the bot.</p> <p>For example, suppose a bot is configured with the confidence threshold of 0.80 and the <code>AMAZON.FallbackIntent</code>. Amazon Lex returns three alternative intents with the following confidence scores: IntentA (0.70), IntentB (0.60), IntentC (0.50). The response from the <code>RecognizeText</code> operation would be:</p> <ul> <li> <p>AMAZON.FallbackIntent</p> </li> <li> <p>IntentA</p> </li> <li> <p>IntentB</p> </li> <li> <p>IntentC</p> </li> </ul>',
          }),
        voiceSettings: z
          .object({
            voiceId: z
              .intersection(
                VoiceIdSchema,
                z.any().meta({ description: 'The identifier of the Amazon Polly voice to use.' }),
              )
              .exactOptional(),
            engine: z
              .intersection(
                VoiceEngineSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>Indicates the type of Amazon Polly voice that Amazon Lex should use for voice interaction with the user. For more information, see the <a href="https://docs.aws.amazon.com/polly/latest/dg/API_SynthesizeSpeech.html#polly-SynthesizeSpeech-request-Engine"> <code>engine</code> parameter of the <code>SynthesizeSpeech</code> operation</a> in the <i>Amazon Polly developer guide</i>.</p> <p>If you do not specify a value, the default is <code>standard</code>.</p>',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Defines settings for using an Amazon Polly voice to communicate with a user.',
          })
          .exactOptional(),
      }),
    )
    .output(CreateBotLocaleResponseSchema),
  postBotsBotIdBotversions: oc
    .route({
      method: 'POST',
      path: '/bots/{botId}/botversions/',
      description:
        '<p>Gets information about all of the versions of a bot.</p> <p>The <code>ListBotVersions</code> operation returns a summary of each version of a bot. For example, if a bot has three numbered versions, the <code>ListBotVersions</code> operation returns for summaries, one for each numbered version and one for the <code>DRAFT</code> version.</p> <p>The <code>ListBotVersions</code> operation always returns at least one version, the <code>DRAFT</code> version.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        botId: z
          .string()
          .regex(/^[0-9a-zA-Z]+$/)
          .length(10),
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        sortBy: z
          .object({
            attribute: z
              .intersection(
                BotVersionSortAttributeSchema,
                z.any().meta({ description: 'The attribute to use to sort the list of versions.' }),
              )
              .exactOptional(),
            order: z
              .intersection(
                SortOrderSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The order to sort the list. You can specify ascending or descending order.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Specifies attributes for sorting a list of bot versions.' })
          .exactOptional(),
      }),
    )
    .output(ListBotVersionsResponseSchema),
  putBotsBotIdBotversions: oc
    .route({
      method: 'PUT',
      path: '/bots/{botId}/botversions/',
      description:
        "<p>Creates a new version of the bot based on the <code>DRAFT</code> version. If the <code>DRAFT</code> version of this resource hasn't changed since you created the last version, Amazon Lex doesn't create a new version, it returns the last created version.</p> <p>When you create the first version of a bot, Amazon Lex sets the version to 1. Subsequent versions increment by 1.</p>",
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(
      z.object({
        botId: z
          .string()
          .regex(/^[0-9a-zA-Z]+$/)
          .length(10),
        description: z
          .string()
          .min(0)
          .max(200)
          .meta({
            description:
              'A description of the version. Use the description to help identify the version in lists.',
          })
          .exactOptional(),
        botVersionLocaleSpecification: z
          .record(z.string(), BotVersionLocaleDetailsSchema)
          .meta({
            description:
              'Specifies the locales that Amazon Lex adds to this version. You can choose the <code>Draft</code> version or any other previously published version for each locale. When you specify a source version, the locale data is copied from the source version to the new version.',
          }),
      }),
    )
    .output(CreateBotVersionResponseSchema),
  postExports: oc
    .route({
      method: 'POST',
      path: '/exports/',
      description:
        'Lists the exports for a bot, bot locale, or custom vocabulary. Exports are kept in the list for 7 days.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        botId: z
          .string()
          .regex(/^[0-9a-zA-Z]+$/)
          .length(10)
          .meta({ description: 'The unique identifier that Amazon Lex assigned to the bot.' })
          .exactOptional(),
        botVersion: z
          .string()
          .regex(/^(DRAFT|[0-9]+)$/)
          .min(1)
          .max(5)
          .meta({ description: 'The version of the bot to list exports for. ' })
          .exactOptional(),
        sortBy: z
          .object({
            attribute: z
              .intersection(
                ExportSortAttributeSchema,
                z.any().meta({ description: 'The export field to use for sorting.' }),
              )
              .exactOptional(),
            order: z
              .intersection(
                SortOrderSchema,
                z.any().meta({ description: 'The order to sort the list.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Provides information about sorting a list of exports.' })
          .exactOptional(),
        filters: z
          .array(ExportFilterSchema)
          .length(1)
          .meta({
            description:
              'Provides the specification of a filter used to limit the exports in the response to only those that match the filter specification. You can only specify one filter and one string to filter on.',
          })
          .exactOptional(),
        localeId: z
          .string()
          .meta({
            description:
              "Specifies the resources that should be exported. If you don't specify a resource type in the <code>filters</code> parameter, both bot locales and custom vocabularies are exported.",
          })
          .exactOptional(),
      }),
    )
    .output(ListExportsResponseSchema),
  putExports: oc
    .route({
      method: 'PUT',
      path: '/exports/',
      description:
        '<p>Creates a zip archive containing the contents of a bot or a bot locale. The archive contains a directory structure that contains JSON files that define the bot.</p> <p>You can create an archive that contains the complete definition of a bot, or you can specify that the archive contain only the definition of a single bot locale.</p> <p>For more information about exporting bots, and about the structure of the export archive, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/importing-exporting.html"> Importing and exporting bots </a> </p>',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(
      z.object({
        resourceSpecification: z
          .object({
            botExportSpecification: z
              .intersection(
                BotExportSpecificationSchema,
                z.any().meta({ description: 'Parameters for exporting a bot.' }),
              )
              .exactOptional(),
            botLocaleExportSpecification: z
              .intersection(
                BotLocaleExportSpecificationSchema,
                z.any().meta({ description: 'Parameters for exporting a bot locale.' }),
              )
              .exactOptional(),
            customVocabularyExportSpecification: z
              .intersection(
                CustomVocabularyExportSpecificationSchema,
                z
                  .any()
                  .meta({ description: 'The parameters required to export a custom vocabulary.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Provides information about the bot or bot locale that you want to export. You can specify the <code>botExportSpecification</code> or the <code>botLocaleExportSpecification</code>, but not both.',
          }),
        fileFormat: z
          .enum(['LexJson', 'TSV'])
          .meta({ description: 'The file format of the bot or bot locale definition files.' }),
        filePassword: z
          .string()
          .min(1)
          .max(1024)
          .meta({
            description:
              'An password to use to encrypt the exported archive. Using a password is optional, but you should encrypt the archive to protect the data in transit between Amazon Lex and your local computer.',
          })
          .exactOptional(),
      }),
    )
    .output(CreateExportResponseSchema),
  postBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntents: oc
    .route({
      method: 'POST',
      path: '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/intents/',
      description: 'Get a list of intents that meet the specified criteria.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        botId: z
          .string()
          .regex(/^[0-9a-zA-Z]+$/)
          .length(10),
        botVersion: z
          .string()
          .regex(/^(DRAFT|[0-9]+)$/)
          .min(1)
          .max(5),
        localeId: z.string(),
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        sortBy: z
          .object({
            attribute: z
              .intersection(
                IntentSortAttributeSchema,
                z.any().meta({ description: 'The attribute to use to sort the list of intents.' }),
              )
              .exactOptional(),
            order: z
              .intersection(
                SortOrderSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The order to sort the list. You can choose ascending or descending.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Specifies attributes for sorting a list of intents.' })
          .exactOptional(),
        filters: z
          .array(IntentFilterSchema)
          .length(1)
          .meta({
            description:
              'Provides the specification of a filter used to limit the intents in the response to only those that match the filter specification. You can only specify one filter and only one string to filter on.',
          })
          .exactOptional(),
      }),
    )
    .output(ListIntentsResponseSchema),
  putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntents: oc
    .route({
      method: 'PUT',
      path: '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/intents/',
      description:
        '<p>Creates an intent.</p> <p>To define the interaction between the user and your bot, you define one or more intents. For example, for a pizza ordering bot you would create an <code>OrderPizza</code> intent.</p> <p>When you create an intent, you must provide a name. You can optionally provide the following:</p> <ul> <li> <p>Sample utterances. For example, "I want to order a pizza" and "Can I order a pizza." You can\'t provide utterances for built-in intents.</p> </li> <li> <p>Information to be gathered. You specify slots for the information that you bot requests from the user. You can specify standard slot types, such as date and time, or custom slot types for your application.</p> </li> <li> <p>How the intent is fulfilled. You can provide a Lambda function or configure the intent to return the intent information to your client application. If you use a Lambda function, Amazon Lex invokes the function when all of the intent information is available.</p> </li> <li> <p>A confirmation prompt to send to the user to confirm an intent. For example, "Shall I order your pizza?"</p> </li> <li> <p>A conclusion statement to send to the user after the intent is fulfilled. For example, "I ordered your pizza."</p> </li> <li> <p>A follow-up prompt that asks the user for additional activity. For example, "Do you want a drink with your pizza?"</p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        botId: z
          .string()
          .regex(/^[0-9a-zA-Z]+$/)
          .length(10),
        botVersion: z
          .string()
          .regex(/^DRAFT$/)
          .length(5),
        localeId: z.string(),
        intentName: z
          .string()
          .regex(/^([0-9a-zA-Z][_-]?)+$/)
          .min(1)
          .max(100)
          .meta({
            description:
              'The name of the intent. Intent names must be unique in the locale that contains the intent and cannot match the name of any built-in intent.',
          }),
        description: z
          .string()
          .min(0)
          .max(200)
          .meta({
            description:
              'A description of the intent. Use the description to help identify the intent in lists.',
          })
          .exactOptional(),
        parentIntentSignature: z
          .string()
          .meta({
            description: 'A unique identifier for the built-in intent to base this intent on.',
          })
          .exactOptional(),
        sampleUtterances: z
          .array(SampleUtteranceSchema)
          .meta({
            description:
              '<p>An array of strings that a user might say to signal the intent. For example, "I want a pizza", or "I want a {PizzaSize} pizza". </p> <p>In an utterance, slot names are enclosed in curly braces ("{", "}") to indicate where they should be displayed in the utterance shown to the user.. </p>',
          })
          .exactOptional(),
        dialogCodeHook: z
          .object({
            enabled: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description: 'Enables the dialog code hook so that it processes user requests.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Settings that determine the Lambda function that Amazon Lex uses for processing user responses.',
          })
          .exactOptional(),
        fulfillmentCodeHook: z
          .object({
            enabled: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Indicates whether a Lambda function should be invoked to fulfill a specific intent.',
                  }),
              )
              .exactOptional(),
            postFulfillmentStatusSpecification: z
              .intersection(
                PostFulfillmentStatusSpecificationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Provides settings for messages sent to the user for after the Lambda fulfillment function completes. Post-fulfillment messages can be sent for both streaming and non-streaming conversations.',
                  }),
              )
              .exactOptional(),
            fulfillmentUpdatesSpecification: z
              .intersection(
                FulfillmentUpdatesSpecificationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Provides settings for update messages sent to the user for long-running Lambda fulfillment functions. Fulfillment updates can be used only with streaming conversations.',
                  }),
              )
              .exactOptional(),
            active: z
              .intersection(
                BoxedBooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      "Determines whether the fulfillment code hook is used. When <code>active</code> is false, the code hook doesn't run.",
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'Determines if a Lambda function should be invoked for a specific intent.',
          })
          .exactOptional(),
        intentConfirmationSetting: z
          .object({
            promptSpecification: z
              .intersection(
                PromptSpecificationSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>Prompts the user to confirm the intent. This question should have a yes or no answer.</p> <p>Amazon Lex uses this prompt to ensure that the user acknowledges that the intent is ready for fulfillment. For example, with the <code>OrderPizza</code> intent, you might want to confirm that the order is correct before placing it. For other intents, such as intents that simply respond to user questions, you might not need to ask the user for confirmation before providing the information. </p>',
                  }),
              )
              .exactOptional(),
            declinationResponse: z
              .intersection(
                ResponseSpecificationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'When the user answers "no" to the question defined in <code>promptSpecification</code>, Amazon Lex responds with this response to acknowledge that the intent was canceled. ',
                  }),
              )
              .exactOptional(),
            active: z
              .intersection(
                BoxedBooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      "Specifies whether the intent's confirmation is sent to the user. When this field is false, confirmation and declination responses aren't sent. If the <code>active</code> field isn't specified, the default is true.",
                  }),
              )
              .exactOptional(),
            confirmationResponse: ResponseSpecificationSchema.exactOptional(),
            confirmationNextStep: z
              .intersection(
                DialogStateSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies the next step that the bot executes when the customer confirms the intent.',
                  }),
              )
              .exactOptional(),
            confirmationConditional: z
              .intersection(
                ConditionalSpecificationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A list of conditional branches to evaluate after the intent is closed.',
                  }),
              )
              .exactOptional(),
            declinationNextStep: z
              .intersection(
                DialogStateSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies the next step that the bot executes when the customer declines the intent.',
                  }),
              )
              .exactOptional(),
            declinationConditional: z
              .intersection(
                ConditionalSpecificationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A list of conditional branches to evaluate after the intent is declined.',
                  }),
              )
              .exactOptional(),
            failureResponse: ResponseSpecificationSchema.exactOptional(),
            failureNextStep: z
              .intersection(
                DialogStateSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The next step to take in the conversation if the confirmation step fails.',
                  }),
              )
              .exactOptional(),
            failureConditional: ConditionalSpecificationSchema.exactOptional(),
            codeHook: z
              .intersection(
                DialogCodeHookInvocationSettingSchema,
                z
                  .any()
                  .meta({
                    description:
                      "The <code>DialogCodeHookInvocationSetting</code> object associated with intent's confirmation step. The dialog code hook is triggered based on these invocation settings when the confirmation next step or declination next step or failure next step is <code>InvokeDialogCodeHook</code>. ",
                  }),
              )
              .exactOptional(),
            elicitationCodeHook: z
              .intersection(
                ElicitationCodeHookInvocationSettingSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The <code>DialogCodeHookInvocationSetting</code> used when the code hook is invoked during confirmation prompt retries.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Provides a prompt for making sure that the user is ready for the intent to be fulfilled.',
          })
          .exactOptional(),
        intentClosingSetting: z
          .object({
            closingResponse: z
              .intersection(
                ResponseSpecificationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The response that Amazon Lex sends to the user when the intent is complete.',
                  }),
              )
              .exactOptional(),
            active: z
              .intersection(
                BoxedBooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      "Specifies whether an intent's closing response is used. When this field is false, the closing response isn't sent to the user. If the <code>active</code> field isn't specified, the default is true.",
                  }),
              )
              .exactOptional(),
            nextStep: z
              .intersection(
                DialogStateSchema,
                z
                  .any()
                  .meta({
                    description:
                      "Specifies the next step that the bot executes after playing the intent's closing response.",
                  }),
              )
              .exactOptional(),
            conditional: z
              .intersection(
                ConditionalSpecificationSchema,
                z
                  .any()
                  .meta({
                    description:
                      "A list of conditional branches associated with the intent's closing response. These branches are executed when the <code>nextStep</code> attribute is set to <code>EvalutateConditional</code>.",
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Provides a statement the Amazon Lex conveys to the user when the intent is successfully fulfilled.',
          })
          .exactOptional(),
        inputContexts: z
          .array(InputContextSchema)
          .min(0)
          .max(5)
          .meta({
            description:
              '<p>A list of contexts that must be active for this intent to be considered by Amazon Lex.</p> <p>When an intent has an input context list, Amazon Lex only considers using the intent in an interaction with the user when the specified contexts are included in the active context list for the session. If the contexts are not active, then Amazon Lex will not use the intent.</p> <p>A context can be automatically activated using the <code>outputContexts</code> property or it can be set at runtime.</p> <p> For example, if there are two intents with different input contexts that respond to the same utterances, only the intent with the active context will respond.</p> <p>An intent may have up to 5 input contexts. If an intent has multiple input contexts, all of the contexts must be active to consider the intent.</p>',
          })
          .exactOptional(),
        outputContexts: z
          .array(OutputContextSchema)
          .min(0)
          .max(10)
          .meta({
            description:
              '<p>A lists of contexts that the intent activates when it is fulfilled.</p> <p>You can use an output context to indicate the intents that Amazon Lex should consider for the next turn of the conversation with a customer. </p> <p>When you use the <code>outputContextsList</code> property, all of the contexts specified in the list are activated when the intent is fulfilled. You can set up to 10 output contexts. You can also set the number of conversation turns that the context should be active, or the length of time that the context should be active.</p>',
          })
          .exactOptional(),
        kendraConfiguration: z
          .object({
            kendraIndex: z
              .intersection(
                KendraIndexArnSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The Amazon Resource Name (ARN) of the Amazon Kendra index that you want the AMAZON.KendraSearchIntent intent to search. The index must be in the same account and Region as the Amazon Lex bot.',
                  }),
              )
              .exactOptional(),
            queryFilterStringEnabled: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Determines whether the AMAZON.KendraSearchIntent intent uses a custom query string to query the Amazon Kendra index.',
                  }),
              )
              .exactOptional(),
            queryFilterString: z
              .intersection(
                QueryFilterStringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A query filter that Amazon Lex sends to Amazon Kendra to filter the response from a query. The filter is in the format defined by Amazon Kendra. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/filtering.html">Filtering queries</a>.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              "Provides configuration information for the AMAZON.KendraSearchIntent intent. When you use this intent, Amazon Lex searches the specified Amazon Kendra index and returns documents from the index that match the user's utterance.",
          })
          .exactOptional(),
        initialResponseSetting: z
          .object({
            initialResponse: ResponseSpecificationSchema.exactOptional(),
            nextStep: z
              .intersection(
                DialogStateSchema,
                z.any().meta({ description: 'The next step in the conversation.' }),
              )
              .exactOptional(),
            conditional: ConditionalSpecificationSchema.exactOptional(),
            codeHook: DialogCodeHookInvocationSettingSchema.exactOptional(),
          })
          .meta({
            description:
              'Configuration setting for a response sent to the user before Amazon Lex starts eliciting slots.',
          })
          .exactOptional(),
      }),
    )
    .output(CreateIntentResponseSchema),
  getPolicyResourceArn: oc
    .route({
      method: 'GET',
      path: '/policy/{resourceArn}/',
      description: 'Gets the resource policy and policy revision for a bot or bot alias.',
      successDescription: 'Success',
    })
    .input(z.object({ resourceArn: z.string().min(1).max(1011) }))
    .output(DescribeResourcePolicyResponseSchema),
  postPolicyResourceArn: oc
    .route({
      method: 'POST',
      path: '/policy/{resourceArn}/',
      description: 'Creates a new resource policy with the specified policy statements.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        resourceArn: z.string().min(1).max(1011),
        policy: z
          .string()
          .min(2)
          .meta({
            description:
              '<p>A resource policy to add to the resource. The policy is a JSON structure that contains one or more statements that define the policy. The policy must follow the IAM syntax. For more information about the contents of a JSON policy document, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies.html"> IAM JSON policy reference </a>. </p> <p>If the policy isn\'t valid, Amazon Lex returns a validation exception.</p>',
          }),
      }),
    )
    .output(CreateResourcePolicyResponseSchema),
  putPolicyResourceArn: oc
    .route({
      method: 'PUT',
      path: '/policy/{resourceArn}/',
      description:
        "Replaces the existing resource policy for a bot or bot alias with a new one. If the policy doesn't exist, Amazon Lex returns an exception.",
      successDescription: 'Success',
    })
    .input(
      z.object({
        resourceArn: z.string().min(1).max(1011),
        expectedRevisionId: z
          .string()
          .regex(/^[0-9]+$/)
          .min(1)
          .max(5)
          .exactOptional(),
        policy: z
          .string()
          .min(2)
          .meta({
            description:
              '<p>A resource policy to add to the resource. The policy is a JSON structure that contains one or more statements that define the policy. The policy must follow the IAM syntax. For more information about the contents of a JSON policy document, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies.html"> IAM JSON policy reference </a>. </p> <p>If the policy isn\'t valid, Amazon Lex returns a validation exception.</p>',
          }),
      }),
    )
    .output(UpdateResourcePolicyResponseSchema),
  deletePolicyResourceArn: oc
    .route({
      method: 'DELETE',
      path: '/policy/{resourceArn}/',
      description:
        "Removes an existing policy from a bot or bot alias. If the resource doesn't have a policy attached, Amazon Lex returns an exception.",
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      z.object({
        resourceArn: z.string().min(1).max(1011),
        expectedRevisionId: z
          .string()
          .regex(/^[0-9]+$/)
          .min(1)
          .max(5)
          .exactOptional(),
      }),
    )
    .output(DeleteResourcePolicyResponseSchema),
  postPolicyResourceArnStatements: oc
    .route({
      method: 'POST',
      path: '/policy/{resourceArn}/statements/',
      description:
        "<p>Adds a new resource policy statement to a bot or bot alias. If a resource policy exists, the statement is added to the current resource policy. If a policy doesn't exist, a new policy is created.</p> <p>You can't create a resource policy statement that allows cross-account access.</p>",
      successDescription: 'Success',
    })
    .input(
      z.object({
        resourceArn: z.string().min(1).max(1011),
        expectedRevisionId: z
          .string()
          .regex(/^[0-9]+$/)
          .min(1)
          .max(5)
          .exactOptional(),
        statementId: z
          .string()
          .regex(/^([0-9a-zA-Z][_-]?)+$/)
          .min(1)
          .max(100)
          .meta({
            description:
              'The name of the statement. The ID is the same as the <code>Sid</code> IAM property. The statement name must be unique within the policy. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_sid.html">IAM JSON policy elements: Sid</a>. ',
          }),
        effect: z
          .enum(['Allow', 'Deny'])
          .meta({
            description:
              'Determines whether the statement allows or denies access to the resource.',
          }),
        principal: z
          .array(PrincipalSchema)
          .meta({
            description:
              'An IAM principal, such as an IAM users, IAM roles, or AWS services that is allowed or denied access to a resource. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_principal.html">AWS JSON policy elements: Principal</a>.',
          }),
        action: z
          .array(OperationSchema)
          .meta({
            description:
              'The Amazon Lex action that this policy either allows or denies. The action must apply to the resource type of the specified ARN. For more information, see <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_amazonlexv2.html"> Actions, resources, and condition keys for Amazon Lex V2</a>.',
          }),
        condition: z
          .record(z.string(), ConditionKeyValueMapSchema)
          .meta({
            description:
              '<p>Specifies a condition when the policy is in effect. If the principal of the policy is a service principal, you must provide two condition blocks, one with a SourceAccount global condition key and one with a SourceArn global condition key.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_condition.html">IAM JSON policy elements: Condition </a>.</p>',
          })
          .exactOptional(),
      }),
    )
    .output(CreateResourcePolicyStatementResponseSchema),
  postBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdSlots: oc
    .route({
      method: 'POST',
      path: '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/intents/{intentId}/slots/',
      description: 'Gets a list of slots that match the specified criteria.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        botId: z
          .string()
          .regex(/^[0-9a-zA-Z]+$/)
          .length(10),
        botVersion: z
          .string()
          .regex(/^(DRAFT|[0-9]+)$/)
          .min(1)
          .max(5),
        localeId: z.string(),
        intentId: z
          .string()
          .regex(/^[0-9a-zA-Z]+$/)
          .length(10),
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        sortBy: z
          .object({
            attribute: z
              .intersection(
                SlotSortAttributeSchema,
                z.any().meta({ description: 'The attribute to use to sort the list.' }),
              )
              .exactOptional(),
            order: z
              .intersection(
                SortOrderSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The order to sort the list. You can choose ascending or descending.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Specifies attributes for sorting a list of bots.' })
          .exactOptional(),
        filters: z
          .array(SlotFilterSchema)
          .length(1)
          .meta({
            description:
              'Provides the specification of a filter used to limit the slots in the response to only those that match the filter specification. You can only specify one filter and only one string to filter on.',
          })
          .exactOptional(),
      }),
    )
    .output(ListSlotsResponseSchema),
  putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdSlots: oc
    .route({
      method: 'PUT',
      path: '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/intents/{intentId}/slots/',
      description:
        'Creates a slot in an intent. A slot is a variable needed to fulfill an intent. For example, an <code>OrderPizza</code> intent might need slots for size, crust, and number of pizzas. For each slot, you define one or more utterances that Amazon Lex uses to elicit a response from the user. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        botId: z
          .string()
          .regex(/^[0-9a-zA-Z]+$/)
          .length(10),
        botVersion: z
          .string()
          .regex(/^DRAFT$/)
          .length(5),
        localeId: z.string(),
        intentId: z
          .string()
          .regex(/^[0-9a-zA-Z]+$/)
          .length(10),
        slotName: z
          .string()
          .regex(/^([0-9a-zA-Z][_-]?)+$/)
          .min(1)
          .max(100)
          .meta({
            description:
              'The name of the slot. Slot names must be unique within the bot that contains the slot.',
          }),
        description: z
          .string()
          .min(0)
          .max(200)
          .meta({
            description: 'A description of the slot. Use this to help identify the slot in lists.',
          })
          .exactOptional(),
        slotTypeId: z
          .string()
          .regex(/^((AMAZON\.)[a-zA-Z_]+?|[0-9a-zA-Z]+)$/)
          .min(1)
          .max(25)
          .meta({
            description:
              'The unique identifier for the slot type associated with this slot. The slot type determines the values that can be entered into the slot.',
          })
          .exactOptional(),
        valueElicitationSetting: z
          .object({
            defaultValueSpecification: z
              .intersection(
                SlotDefaultValueSpecificationSchema,
                z
                  .any()
                  .meta({
                    description:
                      "A list of default values for a slot. Default values are used when Amazon Lex hasn't determined a value for a slot. You can specify default values from context variables, session attributes, and defined values.",
                  }),
              )
              .exactOptional(),
            slotConstraint: z
              .intersection(
                SlotConstraintSchema,
                z
                  .any()
                  .meta({ description: 'Specifies whether the slot is required or optional.' }),
              )
              .exactOptional(),
            promptSpecification: z
              .intersection(
                PromptSpecificationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The prompt that Amazon Lex uses to elicit the slot value from the user.',
                  }),
              )
              .exactOptional(),
            sampleUtterances: z
              .intersection(
                SampleUtterancesListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'If you know a specific pattern that users might respond to an Amazon Lex request for a slot value, you can provide those utterances to improve accuracy. This is optional. In most cases, Amazon Lex is capable of understanding user utterances.',
                  }),
              )
              .exactOptional(),
            waitAndContinueSpecification: WaitAndContinueSpecificationSchema.exactOptional(),
            slotCaptureSetting: z
              .intersection(
                SlotCaptureSettingSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies the settings that Amazon Lex uses when a slot value is successfully entered by a user.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Specifies the elicitation setting details for constituent sub slots of a composite slot.',
          }),
        obfuscationSetting: z
          .object({
            obfuscationSettingType: z
              .intersection(
                ObfuscationSettingTypeSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Value that determines whether Amazon Lex obscures slot values in conversation logs. The default is to obscure the values.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Determines whether Amazon Lex obscures slot values in conversation logs. ',
          })
          .exactOptional(),
        multipleValuesSetting: z
          .object({
            allowMultipleValues: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>Indicates whether a slot can return multiple values. When <code>true</code>, the slot may return more than one value in a response. When <code>false</code>, the slot returns only a single value.</p> <p>Multi-value slots are only available in the en-US locale. If you set this value to <code>true</code> in any other locale, Amazon Lex throws a <code>ValidationException</code>.</p> <p>If the <code>allowMutlipleValues</code> is not set, the default value is <code>false</code>.</p>',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Indicates whether a slot can return multiple values.' })
          .exactOptional(),
        subSlotSetting: z
          .object({
            expression: z
              .intersection(
                SubSlotExpressionSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The expression text for defining the constituent sub slots in the composite slot using logical AND and OR operators.',
                  }),
              )
              .exactOptional(),
            slotSpecifications: z
              .intersection(
                SubSlotSpecificationMapSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifications for the constituent sub slots of a composite slot.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Specifications for the constituent sub slots and the expression for the composite slot.',
          })
          .exactOptional(),
      }),
    )
    .output(CreateSlotResponseSchema),
  postBotsBotIdBotversionsBotVersionBotlocalesLocaleIdSlottypes: oc
    .route({
      method: 'POST',
      path: '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/slottypes/',
      description: 'Gets a list of slot types that match the specified criteria.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        botId: z
          .string()
          .regex(/^[0-9a-zA-Z]+$/)
          .length(10),
        botVersion: z
          .string()
          .regex(/^(DRAFT|[0-9]+)$/)
          .min(1)
          .max(5),
        localeId: z.string(),
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        sortBy: z
          .object({
            attribute: z
              .intersection(
                SlotTypeSortAttributeSchema,
                z
                  .any()
                  .meta({ description: 'The attribute to use to sort the list of slot types.' }),
              )
              .exactOptional(),
            order: z
              .intersection(
                SortOrderSchema,
                z
                  .any()
                  .meta({
                    description: 'The order to sort the list. You can say ascending or descending.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Specifies attributes for sorting a list of slot types.' })
          .exactOptional(),
        filters: z
          .array(SlotTypeFilterSchema)
          .length(1)
          .meta({
            description:
              'Provides the specification of a filter used to limit the slot types in the response to only those that match the filter specification. You can only specify one filter and only one string to filter on.',
          })
          .exactOptional(),
      }),
    )
    .output(ListSlotTypesResponseSchema),
  putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdSlottypes: oc
    .route({
      method: 'PUT',
      path: '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/slottypes/',
      description:
        '<p>Creates a custom slot type</p> <p> To create a custom slot type, specify a name for the slot type and a set of enumeration values, the values that a slot of this type can assume. </p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        botId: z
          .string()
          .regex(/^[0-9a-zA-Z]+$/)
          .length(10),
        botVersion: z
          .string()
          .regex(/^DRAFT$/)
          .length(5),
        localeId: z.string(),
        slotTypeName: z
          .string()
          .regex(/^([0-9a-zA-Z][_-]?)+$/)
          .min(1)
          .max(100)
          .meta({
            description:
              'The name for the slot. A slot type name must be unique within the account.',
          }),
        description: z
          .string()
          .min(0)
          .max(200)
          .meta({
            description:
              'A description of the slot type. Use the description to help identify the slot type in lists.',
          })
          .exactOptional(),
        slotTypeValues: z
          .array(SlotTypeValueSchema)
          .min(1)
          .max(10000)
          .meta({
            description:
              'A list of <code>SlotTypeValue</code> objects that defines the values that the slot type can take. Each value can have a list of synonyms, additional values that help train the machine learning model about the values that it resolves for a slot.',
          })
          .exactOptional(),
        valueSelectionSetting: z
          .object({
            resolutionStrategy: z
              .intersection(
                SlotValueResolutionStrategySchema,
                z
                  .any()
                  .meta({
                    description:
                      "<p>Determines the slot resolution strategy that Amazon Lex uses to return slot type values. The field can be set to one of the following values:</p> <ul> <li> <p>OriginalValue - Returns the value entered by the user, if the user value is similar to the slot value.</p> </li> <li> <p>TopResolution - If there is a resolution list for the slot, return the first value in the resolution list as the slot type value. If there is no resolution list, null is returned.</p> </li> </ul> <p>If you don't specify the valueSelectionStrategy, the default is OriginalValue. </p>",
                  }),
              )
              .exactOptional(),
            regexFilter: z
              .intersection(
                SlotValueRegexFilterSchema,
                z
                  .any()
                  .meta({
                    description: 'A regular expression used to validate the value of a slot.',
                  }),
              )
              .exactOptional(),
            advancedRecognitionSetting: z
              .intersection(
                AdvancedRecognitionSettingSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Provides settings that enable advanced recognition settings for slot values.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Contains settings used by Amazon Lex to select a slot value.' })
          .exactOptional(),
        parentSlotTypeSignature: z
          .string()
          .meta({
            description:
              '<p>The built-in slot type used as a parent of this slot type. When you define a parent slot type, the new slot type has the configuration of the parent slot type.</p> <p>Only <code>AMAZON.AlphaNumeric</code> is supported.</p>',
          })
          .exactOptional(),
        externalSourceSetting: z
          .object({
            grammarSlotTypeSetting: z
              .intersection(
                GrammarSlotTypeSettingSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Settings required for a slot type based on a grammar that you provide.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              "Provides information about the external source of the slot type's definition.",
          })
          .exactOptional(),
        compositeSlotTypeSetting: z
          .object({
            subSlots: z
              .intersection(
                SubSlotTypeListSchema,
                z.any().meta({ description: 'Subslots in the composite slot.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'A composite slot is a combination of two or more slots that capture multiple pieces of information in a single user input.',
          })
          .exactOptional(),
      }),
    )
    .output(CreateSlotTypeResponseSchema),
  postCreateuploadurl: oc
    .route({
      method: 'POST',
      path: '/createuploadurl/',
      description:
        'Gets a pre-signed S3 write URL that you use to upload the zip archive when importing a bot or a bot locale. ',
      successDescription: 'Success',
    })
    .output(CreateUploadUrlResponseSchema),
  getBotsBotId: oc
    .route({
      method: 'GET',
      path: '/bots/{botId}/',
      description: 'Provides metadata information about a bot. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        botId: z
          .string()
          .regex(/^[0-9a-zA-Z]+$/)
          .length(10),
      }),
    )
    .output(DescribeBotResponseSchema),
  putBotsBotId: oc
    .route({
      method: 'PUT',
      path: '/bots/{botId}/',
      description: 'Updates the configuration of an existing bot. ',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(
      z.object({
        botId: z
          .string()
          .regex(/^[0-9a-zA-Z]+$/)
          .length(10),
        botName: z
          .string()
          .regex(/^([0-9a-zA-Z][_-]?)+$/)
          .min(1)
          .max(100)
          .meta({
            description:
              'The new name of the bot. The name must be unique in the account that creates the bot.',
          }),
        description: z
          .string()
          .min(0)
          .max(200)
          .meta({ description: 'A description of the bot.' })
          .exactOptional(),
        roleArn: z
          .string()
          .regex(/^arn:aws:iam::[0-9]{12}:role\/.*$/)
          .min(32)
          .max(2048)
          .meta({
            description:
              'The Amazon Resource Name (ARN) of an IAM role that has permissions to access the bot.',
          }),
        dataPrivacy: z
          .object({
            childDirected: z
              .intersection(
                ChildDirectedSchema,
                z
                  .any()
                  .meta({
                    description:
                      'For each Amazon Lex bot created with the Amazon Lex Model Building Service, you must specify whether your use of Amazon Lex is related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to the Children\'s Online Privacy Protection Act (COPPA) by specifying <code>true</code> or <code>false</code> in the <code>childDirected</code> field. By specifying <code>true</code> in the <code>childDirected</code> field, you confirm that your use of Amazon Lex <b>is</b> related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA. By specifying <code>false</code> in the <code>childDirected</code> field, you confirm that your use of Amazon Lex <b>is not</b> related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA. You may not specify a default value for the <code>childDirected</code> field that does not accurately reflect whether your use of Amazon Lex is related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA. If your use of Amazon Lex relates to a website, program, or other application that is directed in whole or in part, to children under age 13, you must obtain any required verifiable parental consent under COPPA. For information regarding the use of Amazon Lex in connection with websites, programs, or other applications that are directed or targeted, in whole or in part, to children under age 13, see the <a href="https://aws.amazon.com/lex/faqs#data-security">Amazon Lex FAQ</a>.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'By default, data stored by Amazon Lex is encrypted. The <code>DataPrivacy</code> structure provides settings that determine how Amazon Lex handles special cases of securing the data for your bot. ',
          }),
        idleSessionTTLInSeconds: z
          .int()
          .min(60)
          .max(86400)
          .meta({
            description:
              "<p>The time, in seconds, that Amazon Lex should keep information about a user's conversation with the bot.</p> <p>A user interaction remains active for the amount of time specified. If no conversation occurs during this time, the session expires and Amazon Lex deletes any data provided before the timeout.</p> <p>You can specify between 60 (1 minute) and 86,400 (24 hours) seconds.</p>",
          }),
        botType: z
          .enum(['Bot', 'BotNetwork'])
          .meta({ description: 'The type of the bot to be updated.' })
          .exactOptional(),
        botMembers: z
          .array(BotMemberSchema)
          .min(0)
          .max(10)
          .meta({
            description:
              'The list of bot members in the network associated with the update action.',
          })
          .exactOptional(),
      }),
    )
    .output(UpdateBotResponseSchema),
  deleteBotsBotId: oc
    .route({
      method: 'DELETE',
      path: '/bots/{botId}/',
      description:
        '<p>Deletes all versions of a bot, including the <code>Draft</code> version. To delete a specific version, use the <code>DeleteBotVersion</code> operation.</p> <p>When you delete a bot, all of the resources contained in the bot are also deleted. Deleting a bot removes all locales, intents, slot, and slot types defined for the bot.</p> <p>If a bot has an alias, the <code>DeleteBot</code> operation returns a <code>ResourceInUseException</code> exception. If you want to delete the bot and the alias, set the <code>skipResourceInUseCheck</code> parameter to <code>true</code>.</p>',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(
      z.object({
        botId: z
          .string()
          .regex(/^[0-9a-zA-Z]+$/)
          .length(10),
        skipResourceInUseCheck: z.stringbool().exactOptional(),
      }),
    )
    .output(DeleteBotResponseSchema),
  getBotsBotIdBotaliasesBotAliasId: oc
    .route({
      method: 'GET',
      path: '/bots/{botId}/botaliases/{botAliasId}/',
      description: 'Get information about a specific bot alias.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        botAliasId: z
          .string()
          .regex(/^(\bTSTALIASID\b|[0-9a-zA-Z]+)$/)
          .length(10),
        botId: z
          .string()
          .regex(/^[0-9a-zA-Z]+$/)
          .length(10),
      }),
    )
    .output(DescribeBotAliasResponseSchema),
  putBotsBotIdBotaliasesBotAliasId: oc
    .route({
      method: 'PUT',
      path: '/bots/{botId}/botaliases/{botAliasId}/',
      description: 'Updates the configuration of an existing bot alias.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(
      z.object({
        botAliasId: z
          .string()
          .regex(/^(\bTSTALIASID\b|[0-9a-zA-Z]+)$/)
          .length(10),
        botId: z
          .string()
          .regex(/^[0-9a-zA-Z]+$/)
          .length(10),
        botAliasName: z
          .string()
          .regex(/^([0-9a-zA-Z][_-]?)+$/)
          .min(1)
          .max(100)
          .meta({ description: 'The new name to assign to the bot alias.' }),
        description: z
          .string()
          .min(0)
          .max(200)
          .meta({ description: 'The new description to assign to the bot alias.' })
          .exactOptional(),
        botVersion: z
          .string()
          .regex(/^(DRAFT|[0-9]+)$/)
          .min(1)
          .max(5)
          .meta({ description: 'The new bot version to assign to the bot alias.' })
          .exactOptional(),
        botAliasLocaleSettings: z
          .record(z.string(), BotAliasLocaleSettingsSchema)
          .meta({
            description: 'The new Lambda functions to use in each locale for the bot alias.',
          })
          .exactOptional(),
        conversationLogSettings: z
          .object({
            textLogSettings: z
              .intersection(
                TextLogSettingsListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The Amazon CloudWatch Logs settings for logging text and metadata.',
                  }),
              )
              .exactOptional(),
            audioLogSettings: z
              .intersection(
                AudioLogSettingsListSchema,
                z
                  .any()
                  .meta({
                    description: 'The Amazon S3 settings for logging audio to an S3 bucket.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Configures conversation logging that saves audio, text, and metadata for the conversations with your users.',
          })
          .exactOptional(),
        sentimentAnalysisSettings: z
          .object({
            detectSentiment: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Sets whether Amazon Lex uses Amazon Comprehend to detect the sentiment of user utterances.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Determines whether Amazon Lex will use Amazon Comprehend to detect the sentiment of user utterances.',
          })
          .exactOptional(),
      }),
    )
    .output(UpdateBotAliasResponseSchema),
  deleteBotsBotIdBotaliasesBotAliasId: oc
    .route({
      method: 'DELETE',
      path: '/bots/{botId}/botaliases/{botAliasId}/',
      description: 'Deletes the specified bot alias.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(
      z.object({
        botAliasId: z
          .string()
          .regex(/^(\bTSTALIASID\b|[0-9a-zA-Z]+)$/)
          .length(10),
        botId: z
          .string()
          .regex(/^[0-9a-zA-Z]+$/)
          .length(10),
        skipResourceInUseCheck: z.stringbool().exactOptional(),
      }),
    )
    .output(DeleteBotAliasResponseSchema),
  getBotsBotIdBotversionsBotVersion: oc
    .route({
      method: 'GET',
      path: '/bots/{botId}/botversions/{botVersion}/',
      description: 'Provides metadata about a version of a bot.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        botId: z
          .string()
          .regex(/^[0-9a-zA-Z]+$/)
          .length(10),
        botVersion: z
          .string()
          .regex(/^[0-9]+$/)
          .min(1)
          .max(5),
      }),
    )
    .output(DescribeBotVersionResponseSchema),
  deleteBotsBotIdBotversionsBotVersion: oc
    .route({
      method: 'DELETE',
      path: '/bots/{botId}/botversions/{botVersion}/',
      description:
        'Deletes a specific version of a bot. To delete all versions of a bot, use the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_DeleteBot.html">DeleteBot</a> operation.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(
      z.object({
        botId: z
          .string()
          .regex(/^[0-9a-zA-Z]+$/)
          .length(10),
        botVersion: z
          .string()
          .regex(/^[0-9]+$/)
          .min(1)
          .max(5),
        skipResourceInUseCheck: z.stringbool().exactOptional(),
      }),
    )
    .output(DeleteBotVersionResponseSchema),
  deleteBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabulary: oc
    .route({
      method: 'DELETE',
      path: '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/customvocabulary',
      description: 'Removes a custom vocabulary from the specified locale in the specified bot.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(
      z.object({
        botId: z
          .string()
          .regex(/^[0-9a-zA-Z]+$/)
          .length(10),
        botVersion: z
          .string()
          .regex(/^DRAFT$/)
          .length(5),
        localeId: z.string(),
      }),
    )
    .output(DeleteCustomVocabularyResponseSchema),
  getExportsExportId: oc
    .route({
      method: 'GET',
      path: '/exports/{exportId}/',
      description: 'Gets information about a specific export.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        exportId: z
          .string()
          .regex(/^[0-9a-zA-Z]+$/)
          .length(10),
      }),
    )
    .output(DescribeExportResponseSchema),
  putExportsExportId: oc
    .route({
      method: 'PUT',
      path: '/exports/{exportId}/',
      description:
        '<p>Updates the password used to protect an export zip archive.</p> <p>The password is not required. If you don\'t supply a password, Amazon Lex generates a zip file that is not protected by a password. This is the archive that is available at the pre-signed S3 URL provided by the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_DescribeExport.html">DescribeExport</a> operation.</p>',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(
      z.object({
        exportId: z
          .string()
          .regex(/^[0-9a-zA-Z]+$/)
          .length(10),
        filePassword: z
          .string()
          .min(1)
          .max(1024)
          .meta({ description: 'The new password to use to encrypt the export zip archive.' })
          .exactOptional(),
      }),
    )
    .output(UpdateExportResponseSchema),
  deleteExportsExportId: oc
    .route({
      method: 'DELETE',
      path: '/exports/{exportId}/',
      description: 'Removes a previous export and the associated files stored in an S3 bucket.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(
      z.object({
        exportId: z
          .string()
          .regex(/^[0-9a-zA-Z]+$/)
          .length(10),
      }),
    )
    .output(DeleteExportResponseSchema),
  getImportsImportId: oc
    .route({
      method: 'GET',
      path: '/imports/{importId}/',
      description: 'Gets information about a specific import.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        importId: z
          .string()
          .regex(/^[0-9a-zA-Z]+$/)
          .length(10),
      }),
    )
    .output(DescribeImportResponseSchema),
  deleteImportsImportId: oc
    .route({
      method: 'DELETE',
      path: '/imports/{importId}/',
      description: 'Removes a previous import and the associated file stored in an S3 bucket.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(
      z.object({
        importId: z
          .string()
          .regex(/^[0-9a-zA-Z]+$/)
          .length(10),
      }),
    )
    .output(DeleteImportResponseSchema),
  getBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentId: oc
    .route({
      method: 'GET',
      path: '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/intents/{intentId}/',
      description: 'Returns metadata about an intent.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        intentId: z
          .string()
          .regex(/^[0-9a-zA-Z]+$/)
          .length(10),
        botId: z
          .string()
          .regex(/^[0-9a-zA-Z]+$/)
          .length(10),
        botVersion: z
          .string()
          .regex(/^(DRAFT|[0-9]+)$/)
          .min(1)
          .max(5),
        localeId: z.string(),
      }),
    )
    .output(DescribeIntentResponseSchema),
  putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentId: oc
    .route({
      method: 'PUT',
      path: '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/intents/{intentId}/',
      description: 'Updates the settings for an intent.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        intentId: z
          .string()
          .regex(/^[0-9a-zA-Z]+$/)
          .length(10),
        botId: z
          .string()
          .regex(/^[0-9a-zA-Z]+$/)
          .length(10),
        botVersion: z
          .string()
          .regex(/^DRAFT$/)
          .length(5),
        localeId: z.string(),
        intentName: z
          .string()
          .regex(/^([0-9a-zA-Z][_-]?)+$/)
          .min(1)
          .max(100)
          .meta({ description: 'The new name for the intent.' }),
        description: z
          .string()
          .min(0)
          .max(200)
          .meta({ description: 'The new description of the intent.' })
          .exactOptional(),
        parentIntentSignature: z
          .string()
          .meta({
            description:
              'The signature of the new built-in intent to use as the parent of this intent.',
          })
          .exactOptional(),
        sampleUtterances: z
          .array(SampleUtteranceSchema)
          .meta({ description: 'New utterances used to invoke the intent.' })
          .exactOptional(),
        dialogCodeHook: z
          .object({
            enabled: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description: 'Enables the dialog code hook so that it processes user requests.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Settings that determine the Lambda function that Amazon Lex uses for processing user responses.',
          })
          .exactOptional(),
        fulfillmentCodeHook: z
          .object({
            enabled: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Indicates whether a Lambda function should be invoked to fulfill a specific intent.',
                  }),
              )
              .exactOptional(),
            postFulfillmentStatusSpecification: z
              .intersection(
                PostFulfillmentStatusSpecificationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Provides settings for messages sent to the user for after the Lambda fulfillment function completes. Post-fulfillment messages can be sent for both streaming and non-streaming conversations.',
                  }),
              )
              .exactOptional(),
            fulfillmentUpdatesSpecification: z
              .intersection(
                FulfillmentUpdatesSpecificationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Provides settings for update messages sent to the user for long-running Lambda fulfillment functions. Fulfillment updates can be used only with streaming conversations.',
                  }),
              )
              .exactOptional(),
            active: z
              .intersection(
                BoxedBooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      "Determines whether the fulfillment code hook is used. When <code>active</code> is false, the code hook doesn't run.",
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'Determines if a Lambda function should be invoked for a specific intent.',
          })
          .exactOptional(),
        slotPriorities: z
          .array(SlotPrioritySchema)
          .meta({
            description:
              'A new list of slots and their priorities that are contained by the intent.',
          })
          .exactOptional(),
        intentConfirmationSetting: z
          .object({
            promptSpecification: z
              .intersection(
                PromptSpecificationSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>Prompts the user to confirm the intent. This question should have a yes or no answer.</p> <p>Amazon Lex uses this prompt to ensure that the user acknowledges that the intent is ready for fulfillment. For example, with the <code>OrderPizza</code> intent, you might want to confirm that the order is correct before placing it. For other intents, such as intents that simply respond to user questions, you might not need to ask the user for confirmation before providing the information. </p>',
                  }),
              )
              .exactOptional(),
            declinationResponse: z
              .intersection(
                ResponseSpecificationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'When the user answers "no" to the question defined in <code>promptSpecification</code>, Amazon Lex responds with this response to acknowledge that the intent was canceled. ',
                  }),
              )
              .exactOptional(),
            active: z
              .intersection(
                BoxedBooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      "Specifies whether the intent's confirmation is sent to the user. When this field is false, confirmation and declination responses aren't sent. If the <code>active</code> field isn't specified, the default is true.",
                  }),
              )
              .exactOptional(),
            confirmationResponse: ResponseSpecificationSchema.exactOptional(),
            confirmationNextStep: z
              .intersection(
                DialogStateSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies the next step that the bot executes when the customer confirms the intent.',
                  }),
              )
              .exactOptional(),
            confirmationConditional: z
              .intersection(
                ConditionalSpecificationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A list of conditional branches to evaluate after the intent is closed.',
                  }),
              )
              .exactOptional(),
            declinationNextStep: z
              .intersection(
                DialogStateSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies the next step that the bot executes when the customer declines the intent.',
                  }),
              )
              .exactOptional(),
            declinationConditional: z
              .intersection(
                ConditionalSpecificationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A list of conditional branches to evaluate after the intent is declined.',
                  }),
              )
              .exactOptional(),
            failureResponse: ResponseSpecificationSchema.exactOptional(),
            failureNextStep: z
              .intersection(
                DialogStateSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The next step to take in the conversation if the confirmation step fails.',
                  }),
              )
              .exactOptional(),
            failureConditional: ConditionalSpecificationSchema.exactOptional(),
            codeHook: z
              .intersection(
                DialogCodeHookInvocationSettingSchema,
                z
                  .any()
                  .meta({
                    description:
                      "The <code>DialogCodeHookInvocationSetting</code> object associated with intent's confirmation step. The dialog code hook is triggered based on these invocation settings when the confirmation next step or declination next step or failure next step is <code>InvokeDialogCodeHook</code>. ",
                  }),
              )
              .exactOptional(),
            elicitationCodeHook: z
              .intersection(
                ElicitationCodeHookInvocationSettingSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The <code>DialogCodeHookInvocationSetting</code> used when the code hook is invoked during confirmation prompt retries.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Provides a prompt for making sure that the user is ready for the intent to be fulfilled.',
          })
          .exactOptional(),
        intentClosingSetting: z
          .object({
            closingResponse: z
              .intersection(
                ResponseSpecificationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The response that Amazon Lex sends to the user when the intent is complete.',
                  }),
              )
              .exactOptional(),
            active: z
              .intersection(
                BoxedBooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      "Specifies whether an intent's closing response is used. When this field is false, the closing response isn't sent to the user. If the <code>active</code> field isn't specified, the default is true.",
                  }),
              )
              .exactOptional(),
            nextStep: z
              .intersection(
                DialogStateSchema,
                z
                  .any()
                  .meta({
                    description:
                      "Specifies the next step that the bot executes after playing the intent's closing response.",
                  }),
              )
              .exactOptional(),
            conditional: z
              .intersection(
                ConditionalSpecificationSchema,
                z
                  .any()
                  .meta({
                    description:
                      "A list of conditional branches associated with the intent's closing response. These branches are executed when the <code>nextStep</code> attribute is set to <code>EvalutateConditional</code>.",
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Provides a statement the Amazon Lex conveys to the user when the intent is successfully fulfilled.',
          })
          .exactOptional(),
        inputContexts: z
          .array(InputContextSchema)
          .min(0)
          .max(5)
          .meta({
            description:
              'A new list of contexts that must be active in order for Amazon Lex to consider the intent.',
          })
          .exactOptional(),
        outputContexts: z
          .array(OutputContextSchema)
          .min(0)
          .max(10)
          .meta({
            description:
              'A new list of contexts that Amazon Lex activates when the intent is fulfilled.',
          })
          .exactOptional(),
        kendraConfiguration: z
          .object({
            kendraIndex: z
              .intersection(
                KendraIndexArnSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The Amazon Resource Name (ARN) of the Amazon Kendra index that you want the AMAZON.KendraSearchIntent intent to search. The index must be in the same account and Region as the Amazon Lex bot.',
                  }),
              )
              .exactOptional(),
            queryFilterStringEnabled: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Determines whether the AMAZON.KendraSearchIntent intent uses a custom query string to query the Amazon Kendra index.',
                  }),
              )
              .exactOptional(),
            queryFilterString: z
              .intersection(
                QueryFilterStringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A query filter that Amazon Lex sends to Amazon Kendra to filter the response from a query. The filter is in the format defined by Amazon Kendra. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/filtering.html">Filtering queries</a>.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              "Provides configuration information for the AMAZON.KendraSearchIntent intent. When you use this intent, Amazon Lex searches the specified Amazon Kendra index and returns documents from the index that match the user's utterance.",
          })
          .exactOptional(),
        initialResponseSetting: z
          .object({
            initialResponse: ResponseSpecificationSchema.exactOptional(),
            nextStep: z
              .intersection(
                DialogStateSchema,
                z.any().meta({ description: 'The next step in the conversation.' }),
              )
              .exactOptional(),
            conditional: ConditionalSpecificationSchema.exactOptional(),
            codeHook: DialogCodeHookInvocationSettingSchema.exactOptional(),
          })
          .meta({
            description:
              'Configuration setting for a response sent to the user before Amazon Lex starts eliciting slots.',
          })
          .exactOptional(),
      }),
    )
    .output(UpdateIntentResponseSchema),
  deleteBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentId: oc
    .route({
      method: 'DELETE',
      path: '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/intents/{intentId}/',
      description:
        '<p>Removes the specified intent.</p> <p>Deleting an intent also deletes the slots associated with the intent.</p>',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      z.object({
        intentId: z
          .string()
          .regex(/^[0-9a-zA-Z]+$/)
          .length(10),
        botId: z
          .string()
          .regex(/^[0-9a-zA-Z]+$/)
          .length(10),
        botVersion: z
          .string()
          .regex(/^DRAFT$/)
          .length(5),
        localeId: z.string(),
      }),
    ),
  deletePolicyResourceArnStatementsStatementId: oc
    .route({
      method: 'DELETE',
      path: '/policy/{resourceArn}/statements/{statementId}/',
      description:
        "Deletes a policy statement from a resource policy. If you delete the last statement from a policy, the policy is deleted. If you specify a statement ID that doesn't exist in the policy, or if the bot or bot alias doesn't have a policy attached, Amazon Lex returns an exception.",
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      z.object({
        resourceArn: z.string().min(1).max(1011),
        statementId: z
          .string()
          .regex(/^([0-9a-zA-Z][_-]?)+$/)
          .min(1)
          .max(100),
        expectedRevisionId: z
          .string()
          .regex(/^[0-9]+$/)
          .min(1)
          .max(5)
          .exactOptional(),
      }),
    )
    .output(DeleteResourcePolicyStatementResponseSchema),
  getBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdSlotsSlotId: oc
    .route({
      method: 'GET',
      path: '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/intents/{intentId}/slots/{slotId}/',
      description: 'Gets metadata information about a slot.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        slotId: z
          .string()
          .regex(/^[0-9a-zA-Z]+$/)
          .length(10),
        botId: z
          .string()
          .regex(/^[0-9a-zA-Z]+$/)
          .length(10),
        botVersion: z
          .string()
          .regex(/^(DRAFT|[0-9]+)$/)
          .min(1)
          .max(5),
        localeId: z.string(),
        intentId: z
          .string()
          .regex(/^[0-9a-zA-Z]+$/)
          .length(10),
      }),
    )
    .output(DescribeSlotResponseSchema),
  putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdSlotsSlotId: oc
    .route({
      method: 'PUT',
      path: '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/intents/{intentId}/slots/{slotId}/',
      description: 'Updates the settings for a slot.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        slotId: z
          .string()
          .regex(/^[0-9a-zA-Z]+$/)
          .length(10),
        botId: z
          .string()
          .regex(/^[0-9a-zA-Z]+$/)
          .length(10),
        botVersion: z
          .string()
          .regex(/^DRAFT$/)
          .length(5),
        localeId: z.string(),
        intentId: z
          .string()
          .regex(/^[0-9a-zA-Z]+$/)
          .length(10),
        slotName: z
          .string()
          .regex(/^([0-9a-zA-Z][_-]?)+$/)
          .min(1)
          .max(100)
          .meta({ description: 'The new name for the slot.' }),
        description: z
          .string()
          .min(0)
          .max(200)
          .meta({ description: 'The new description for the slot.' })
          .exactOptional(),
        slotTypeId: z
          .string()
          .regex(/^((AMAZON\.)[a-zA-Z_]+?|[0-9a-zA-Z]+)$/)
          .min(1)
          .max(25)
          .meta({
            description: 'The unique identifier of the new slot type to associate with this slot. ',
          })
          .exactOptional(),
        valueElicitationSetting: z
          .object({
            defaultValueSpecification: z
              .intersection(
                SlotDefaultValueSpecificationSchema,
                z
                  .any()
                  .meta({
                    description:
                      "A list of default values for a slot. Default values are used when Amazon Lex hasn't determined a value for a slot. You can specify default values from context variables, session attributes, and defined values.",
                  }),
              )
              .exactOptional(),
            slotConstraint: z
              .intersection(
                SlotConstraintSchema,
                z
                  .any()
                  .meta({ description: 'Specifies whether the slot is required or optional.' }),
              )
              .exactOptional(),
            promptSpecification: z
              .intersection(
                PromptSpecificationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The prompt that Amazon Lex uses to elicit the slot value from the user.',
                  }),
              )
              .exactOptional(),
            sampleUtterances: z
              .intersection(
                SampleUtterancesListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'If you know a specific pattern that users might respond to an Amazon Lex request for a slot value, you can provide those utterances to improve accuracy. This is optional. In most cases, Amazon Lex is capable of understanding user utterances.',
                  }),
              )
              .exactOptional(),
            waitAndContinueSpecification: WaitAndContinueSpecificationSchema.exactOptional(),
            slotCaptureSetting: z
              .intersection(
                SlotCaptureSettingSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies the settings that Amazon Lex uses when a slot value is successfully entered by a user.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Specifies the elicitation setting details for constituent sub slots of a composite slot.',
          }),
        obfuscationSetting: z
          .object({
            obfuscationSettingType: z
              .intersection(
                ObfuscationSettingTypeSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Value that determines whether Amazon Lex obscures slot values in conversation logs. The default is to obscure the values.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Determines whether Amazon Lex obscures slot values in conversation logs. ',
          })
          .exactOptional(),
        multipleValuesSetting: z
          .object({
            allowMultipleValues: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>Indicates whether a slot can return multiple values. When <code>true</code>, the slot may return more than one value in a response. When <code>false</code>, the slot returns only a single value.</p> <p>Multi-value slots are only available in the en-US locale. If you set this value to <code>true</code> in any other locale, Amazon Lex throws a <code>ValidationException</code>.</p> <p>If the <code>allowMutlipleValues</code> is not set, the default value is <code>false</code>.</p>',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Indicates whether a slot can return multiple values.' })
          .exactOptional(),
        subSlotSetting: z
          .object({
            expression: z
              .intersection(
                SubSlotExpressionSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The expression text for defining the constituent sub slots in the composite slot using logical AND and OR operators.',
                  }),
              )
              .exactOptional(),
            slotSpecifications: z
              .intersection(
                SubSlotSpecificationMapSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifications for the constituent sub slots of a composite slot.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Specifications for the constituent sub slots and the expression for the composite slot.',
          })
          .exactOptional(),
      }),
    )
    .output(UpdateSlotResponseSchema),
  deleteBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdSlotsSlotId: oc
    .route({
      method: 'DELETE',
      path: '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/intents/{intentId}/slots/{slotId}/',
      description: 'Deletes the specified slot from an intent.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      z.object({
        slotId: z
          .string()
          .regex(/^[0-9a-zA-Z]+$/)
          .length(10),
        botId: z
          .string()
          .regex(/^[0-9a-zA-Z]+$/)
          .length(10),
        botVersion: z
          .string()
          .regex(/^DRAFT$/)
          .length(5),
        localeId: z.string(),
        intentId: z
          .string()
          .regex(/^[0-9a-zA-Z]+$/)
          .length(10),
      }),
    ),
  getBotsBotIdBotversionsBotVersionBotlocalesLocaleIdSlottypesSlotTypeId: oc
    .route({
      method: 'GET',
      path: '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/slottypes/{slotTypeId}/',
      description: 'Gets metadata information about a slot type.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        slotTypeId: z
          .string()
          .regex(/^[0-9a-zA-Z]+$/)
          .length(10),
        botId: z
          .string()
          .regex(/^[0-9a-zA-Z]+$/)
          .length(10),
        botVersion: z
          .string()
          .regex(/^(DRAFT|[0-9]+)$/)
          .min(1)
          .max(5),
        localeId: z.string(),
      }),
    )
    .output(DescribeSlotTypeResponseSchema),
  putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdSlottypesSlotTypeId: oc
    .route({
      method: 'PUT',
      path: '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/slottypes/{slotTypeId}/',
      description: 'Updates the configuration of an existing slot type.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(
      z.object({
        slotTypeId: z
          .string()
          .regex(/^[0-9a-zA-Z]+$/)
          .length(10),
        botId: z
          .string()
          .regex(/^[0-9a-zA-Z]+$/)
          .length(10),
        botVersion: z
          .string()
          .regex(/^DRAFT$/)
          .length(5),
        localeId: z.string(),
        slotTypeName: z
          .string()
          .regex(/^([0-9a-zA-Z][_-]?)+$/)
          .min(1)
          .max(100)
          .meta({ description: 'The new name of the slot type.' }),
        description: z
          .string()
          .min(0)
          .max(200)
          .meta({ description: 'The new description of the slot type.' })
          .exactOptional(),
        slotTypeValues: z
          .array(SlotTypeValueSchema)
          .min(1)
          .max(10000)
          .meta({
            description:
              'A new list of values and their optional synonyms that define the values that the slot type can take.',
          })
          .exactOptional(),
        valueSelectionSetting: z
          .object({
            resolutionStrategy: z
              .intersection(
                SlotValueResolutionStrategySchema,
                z
                  .any()
                  .meta({
                    description:
                      "<p>Determines the slot resolution strategy that Amazon Lex uses to return slot type values. The field can be set to one of the following values:</p> <ul> <li> <p>OriginalValue - Returns the value entered by the user, if the user value is similar to the slot value.</p> </li> <li> <p>TopResolution - If there is a resolution list for the slot, return the first value in the resolution list as the slot type value. If there is no resolution list, null is returned.</p> </li> </ul> <p>If you don't specify the valueSelectionStrategy, the default is OriginalValue. </p>",
                  }),
              )
              .exactOptional(),
            regexFilter: z
              .intersection(
                SlotValueRegexFilterSchema,
                z
                  .any()
                  .meta({
                    description: 'A regular expression used to validate the value of a slot.',
                  }),
              )
              .exactOptional(),
            advancedRecognitionSetting: z
              .intersection(
                AdvancedRecognitionSettingSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Provides settings that enable advanced recognition settings for slot values.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Contains settings used by Amazon Lex to select a slot value.' })
          .exactOptional(),
        parentSlotTypeSignature: z
          .string()
          .meta({
            description:
              'The new built-in slot type that should be used as the parent of this slot type.',
          })
          .exactOptional(),
        externalSourceSetting: z
          .object({
            grammarSlotTypeSetting: z
              .intersection(
                GrammarSlotTypeSettingSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Settings required for a slot type based on a grammar that you provide.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              "Provides information about the external source of the slot type's definition.",
          })
          .exactOptional(),
        compositeSlotTypeSetting: z
          .object({
            subSlots: z
              .intersection(
                SubSlotTypeListSchema,
                z.any().meta({ description: 'Subslots in the composite slot.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'A composite slot is a combination of two or more slots that capture multiple pieces of information in a single user input.',
          })
          .exactOptional(),
      }),
    )
    .output(UpdateSlotTypeResponseSchema),
  deleteBotsBotIdBotversionsBotVersionBotlocalesLocaleIdSlottypesSlotTypeId: oc
    .route({
      method: 'DELETE',
      path: '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/slottypes/{slotTypeId}/',
      description:
        '<p>Deletes a slot type from a bot locale.</p> <p>If a slot is using the slot type, Amazon Lex throws a <code>ResourceInUseException</code> exception. To avoid the exception, set the <code>skipResourceInUseCheck</code> parameter to <code>true</code>.</p>',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      z.object({
        slotTypeId: z
          .string()
          .regex(/^[0-9a-zA-Z]+$/)
          .length(10),
        botId: z
          .string()
          .regex(/^[0-9a-zA-Z]+$/)
          .length(10),
        botVersion: z
          .string()
          .regex(/^DRAFT$/)
          .length(5),
        localeId: z.string(),
        skipResourceInUseCheck: z.stringbool().exactOptional(),
      }),
    ),
  deleteBotsBotIdUtterances: oc
    .route({
      method: 'DELETE',
      path: '/bots/{botId}/utterances/',
      description:
        '<p>Deletes stored utterances.</p> <p>Amazon Lex stores the utterances that users send to your bot. Utterances are stored for 15 days for use with the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_ListAggregatedUtterances.html">ListAggregatedUtterances</a> operation, and then stored indefinitely for use in improving the ability of your bot to respond to user input..</p> <p>Use the <code>DeleteUtterances</code> operation to manually delete utterances for a specific session. When you use the <code>DeleteUtterances</code> operation, utterances stored for improving your bot\'s ability to respond to user input are deleted immediately. Utterances stored for use with the <code>ListAggregatedUtterances</code> operation are deleted after 15 days.</p>',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      z.object({
        botId: z
          .string()
          .regex(/^[0-9a-zA-Z]+$/)
          .length(10),
        localeId: z.string().exactOptional(),
        sessionId: z
          .string()
          .regex(/[0-9a-zA-Z._:-]+/)
          .min(2)
          .max(100)
          .exactOptional(),
      }),
    )
    .output(DeleteUtterancesResponseSchema),
  getBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsBotRecommendationId: oc
    .route({
      method: 'GET',
      path: '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/botrecommendations/{botRecommendationId}/',
      description:
        'Provides metadata information about a bot recommendation. This information will enable you to get a description on the request inputs, to download associated transcripts after processing is complete, and to download intents and slot-types generated by the bot recommendation.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        botId: z
          .string()
          .regex(/^[0-9a-zA-Z]+$/)
          .length(10),
        botVersion: z
          .string()
          .regex(/^DRAFT$/)
          .length(5),
        localeId: z.string(),
        botRecommendationId: z
          .string()
          .regex(/^[0-9a-zA-Z]+$/)
          .length(10),
      }),
    )
    .output(DescribeBotRecommendationResponseSchema),
  putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsBotRecommendationId: oc
    .route({
      method: 'PUT',
      path: '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/botrecommendations/{botRecommendationId}/',
      description: 'Updates an existing bot recommendation request.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(
      z.object({
        botId: z
          .string()
          .regex(/^[0-9a-zA-Z]+$/)
          .length(10),
        botVersion: z
          .string()
          .regex(/^DRAFT$/)
          .length(5),
        localeId: z.string(),
        botRecommendationId: z
          .string()
          .regex(/^[0-9a-zA-Z]+$/)
          .length(10),
        encryptionSetting: z
          .object({
            kmsKeyArn: z
              .intersection(
                KmsKeyArnSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The KMS key ARN used to encrypt the metadata associated with the bot recommendation.',
                  }),
              )
              .exactOptional(),
            botLocaleExportPassword: z
              .intersection(
                FilePasswordSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The password used to encrypt the recommended bot recommendation file.',
                  }),
              )
              .exactOptional(),
            associatedTranscriptsPassword: z
              .intersection(
                FilePasswordSchema,
                z
                  .any()
                  .meta({
                    description: 'The password used to encrypt the associated transcript file.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The object representing the passwords that were used to encrypt the data related to the bot recommendation, as well as the KMS key ARN used to encrypt the associated metadata.',
          }),
      }),
    )
    .output(UpdateBotRecommendationResponseSchema),
  getBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabularyDEFAULTMetadata: oc
    .route({
      method: 'GET',
      path: '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/customvocabulary/DEFAULT/metadata',
      description: 'Provides metadata information about a custom vocabulary.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        botId: z
          .string()
          .regex(/^[0-9a-zA-Z]+$/)
          .length(10),
        botVersion: z
          .string()
          .regex(/^(DRAFT|[0-9]+)$/)
          .min(1)
          .max(5),
        localeId: z.string(),
      }),
    )
    .output(DescribeCustomVocabularyMetadataResponseSchema),
  postBotsBotIdAggregatedutterances: oc
    .route({
      method: 'POST',
      path: '/bots/{botId}/aggregatedutterances/',
      description:
        '<p>Provides a list of utterances that users have sent to the bot.</p> <p>Utterances are aggregated by the text of the utterance. For example, all instances where customers used the phrase "I want to order pizza" are aggregated into the same line in the response.</p> <p>You can see both detected utterances and missed utterances. A detected utterance is where the bot properly recognized the utterance and activated the associated intent. A missed utterance was not recognized by the bot and didn\'t activate an intent.</p> <p>Utterances can be aggregated for a bot alias or for a bot version, but not both at the same time.</p> <p>Utterances statistics are not generated under the following conditions:</p> <ul> <li> <p>The <code>childDirected</code> field was set to true when the bot was created.</p> </li> <li> <p>You are using slot obfuscation with one or more slots.</p> </li> <li> <p>You opted out of participating in improving Amazon Lex.</p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        botId: z
          .string()
          .regex(/^[0-9a-zA-Z]+$/)
          .length(10),
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        botAliasId: z
          .string()
          .regex(/^(\bTSTALIASID\b|[0-9a-zA-Z]+)$/)
          .length(10)
          .meta({
            description:
              "The identifier of the bot alias associated with this request. If you specify the bot alias, you can't specify the bot version.",
          })
          .exactOptional(),
        botVersion: z
          .string()
          .regex(/^(DRAFT|[0-9]+)$/)
          .min(1)
          .max(5)
          .meta({
            description:
              "The identifier of the bot version associated with this request. If you specify the bot version, you can't specify the bot alias.",
          })
          .exactOptional(),
        localeId: z
          .string()
          .meta({
            description:
              'The identifier of the language and locale where the utterances were collected. For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/how-languages.html">Supported languages</a>.',
          }),
        aggregationDuration: z
          .object({
            relativeAggregationDuration: z
              .intersection(
                RelativeAggregationDurationSchema,
                z
                  .any()
                  .meta({ description: 'The desired time window for aggregating utterances. ' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Provides parameters for setting the time window and duration for aggregating utterance data.',
          }),
        sortBy: z
          .object({
            attribute: z
              .intersection(
                AggregatedUtterancesSortAttributeSchema,
                z.any().meta({ description: 'The utterance attribute to sort by.' }),
              )
              .exactOptional(),
            order: z
              .intersection(
                SortOrderSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies whether to sort the aggregated utterances in ascending or descending order.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Specifies attributes for sorting a list of utterances.' })
          .exactOptional(),
        filters: z
          .array(AggregatedUtterancesFilterSchema)
          .length(1)
          .meta({
            description:
              'Provides the specification of a filter used to limit the utterances in the response to only those that match the filter specification. You can only specify one filter and one string to filter on.',
          })
          .exactOptional(),
      }),
    )
    .output(ListAggregatedUtterancesResponseSchema),
  postBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendations: oc
    .route({
      method: 'POST',
      path: '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/botrecommendations/',
      description: 'Get a list of bot recommendations that meet the specified criteria.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        botId: z
          .string()
          .regex(/^[0-9a-zA-Z]+$/)
          .length(10),
        botVersion: z
          .string()
          .regex(/^DRAFT$/)
          .length(5),
        localeId: z.string(),
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
      }),
    )
    .output(ListBotRecommendationsResponseSchema),
  putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendations: oc
    .route({
      method: 'PUT',
      path: '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/botrecommendations/',
      description:
        'Use this to provide your transcript data, and to start the bot recommendation process.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(
      z.object({
        botId: z
          .string()
          .regex(/^[0-9a-zA-Z]+$/)
          .length(10),
        botVersion: z
          .string()
          .regex(/^DRAFT$/)
          .length(5),
        localeId: z.string(),
        transcriptSourceSetting: z
          .object({
            s3BucketTranscriptSource: z
              .intersection(
                S3BucketTranscriptSourceSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Indicates the setting of the Amazon S3 bucket where the transcript is stored.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'Indicates the setting of the location where the transcript is stored.',
          }),
        encryptionSetting: z
          .object({
            kmsKeyArn: z
              .intersection(
                KmsKeyArnSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The KMS key ARN used to encrypt the metadata associated with the bot recommendation.',
                  }),
              )
              .exactOptional(),
            botLocaleExportPassword: z
              .intersection(
                FilePasswordSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The password used to encrypt the recommended bot recommendation file.',
                  }),
              )
              .exactOptional(),
            associatedTranscriptsPassword: z
              .intersection(
                FilePasswordSchema,
                z
                  .any()
                  .meta({
                    description: 'The password used to encrypt the associated transcript file.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The object representing the passwords that were used to encrypt the data related to the bot recommendation, as well as the KMS key ARN used to encrypt the associated metadata.',
          })
          .exactOptional(),
      }),
    )
    .output(StartBotRecommendationResponseSchema),
  postBuiltinsLocalesLocaleIdIntents: oc
    .route({
      method: 'POST',
      path: '/builtins/locales/{localeId}/intents/',
      description:
        '<p>Gets a list of built-in intents provided by Amazon Lex that you can use in your bot. </p> <p>To use a built-in intent as a the base for your own intent, include the built-in intent signature in the <code>parentIntentSignature</code> parameter when you call the <code>CreateIntent</code> operation. For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_CreateIntent.html">CreateIntent</a>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        localeId: z.string(),
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        sortBy: z
          .object({
            attribute: z
              .intersection(
                BuiltInIntentSortAttributeSchema,
                z
                  .any()
                  .meta({
                    description: 'The attribute to use to sort the list of built-in intents.',
                  }),
              )
              .exactOptional(),
            order: z
              .intersection(
                SortOrderSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The order to sort the list. You can specify ascending or descending order.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Specifies attributes for sorting a list of built-in intents.' })
          .exactOptional(),
      }),
    )
    .output(ListBuiltInIntentsResponseSchema),
  postBuiltinsLocalesLocaleIdSlottypes: oc
    .route({
      method: 'POST',
      path: '/builtins/locales/{localeId}/slottypes/',
      description: 'Gets a list of built-in slot types that meet the specified criteria.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        localeId: z.string(),
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        sortBy: z
          .object({
            attribute: z
              .intersection(
                BuiltInSlotTypeSortAttributeSchema,
                z
                  .any()
                  .meta({
                    description: 'The attribute to use to sort the list of built-in intents.',
                  }),
              )
              .exactOptional(),
            order: z
              .intersection(
                SortOrderSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The order to sort the list. You can choose ascending or descending.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Specifies attributes for sorting a list of built-in slot types.' })
          .exactOptional(),
      }),
    )
    .output(ListBuiltInSlotTypesResponseSchema),
  postBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabularyDEFAULTList: oc
    .route({
      method: 'POST',
      path: '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/customvocabulary/DEFAULT/list',
      description:
        "Paginated list of custom vocabulary items for a given bot locale's custom vocabulary.",
      successDescription: 'Success',
    })
    .input(
      z.object({
        botId: z
          .string()
          .regex(/^[0-9a-zA-Z]+$/)
          .length(10),
        botVersion: z
          .string()
          .regex(/^(DRAFT|[0-9]+)$/)
          .min(1)
          .max(5),
        localeId: z.string(),
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
      }),
    )
    .output(ListCustomVocabularyItemsResponseSchema),
  postImports: oc
    .route({
      method: 'POST',
      path: '/imports/',
      description:
        'Lists the imports for a bot, bot locale, or custom vocabulary. Imports are kept in the list for 7 days.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        botId: z
          .string()
          .regex(/^[0-9a-zA-Z]+$/)
          .length(10)
          .meta({ description: 'The unique identifier that Amazon Lex assigned to the bot.' })
          .exactOptional(),
        botVersion: z
          .string()
          .regex(/^DRAFT$/)
          .length(5)
          .meta({ description: 'The version of the bot to list imports for.' })
          .exactOptional(),
        sortBy: z
          .object({
            attribute: z
              .intersection(
                ImportSortAttributeSchema,
                z.any().meta({ description: 'The export field to use for sorting.' }),
              )
              .exactOptional(),
            order: z
              .intersection(
                SortOrderSchema,
                z.any().meta({ description: 'The order to sort the list.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Provides information for sorting a list of imports.' })
          .exactOptional(),
        filters: z
          .array(ImportFilterSchema)
          .length(1)
          .meta({
            description:
              'Provides the specification of a filter used to limit the bots in the response to only those that match the filter specification. You can only specify one filter and one string to filter on.',
          })
          .exactOptional(),
        localeId: z
          .string()
          .meta({
            description:
              "Specifies the locale that should be present in the list. If you don't specify a resource type in the <code>filters</code> parameter, the list contains both bot locales and custom vocabularies.",
          })
          .exactOptional(),
      }),
    )
    .output(ListImportsResponseSchema),
  putImports: oc
    .route({
      method: 'PUT',
      path: '/imports/',
      description:
        'Starts importing a bot, bot locale, or custom vocabulary from a zip archive that you uploaded to an S3 bucket.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(
      z.object({
        importId: z
          .string()
          .regex(/^[0-9a-zA-Z]+$/)
          .length(10)
          .meta({
            description:
              'The unique identifier for the import. It is included in the response from the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_CreateUploadUrl.html">CreateUploadUrl</a> operation.',
          }),
        resourceSpecification: z
          .object({
            botImportSpecification: z
              .intersection(
                BotImportSpecificationSchema,
                z.any().meta({ description: 'Parameters for importing a bot.' }),
              )
              .exactOptional(),
            botLocaleImportSpecification: z
              .intersection(
                BotLocaleImportSpecificationSchema,
                z.any().meta({ description: 'Parameters for importing a bot locale.' }),
              )
              .exactOptional(),
            customVocabularyImportSpecification:
              CustomVocabularyImportSpecificationSchema.exactOptional(),
          })
          .meta({
            description:
              'Provides information about the bot or bot locale that you want to import. You can specify the <code>botImportSpecification</code> or the <code>botLocaleImportSpecification</code>, but not both.',
          }),
        mergeStrategy: z
          .enum(['Overwrite', 'FailOnConflict', 'Append'])
          .meta({
            description:
              'The strategy to use when there is a name conflict between the imported resource and an existing resource. When the merge strategy is <code>FailOnConflict</code> existing resources are not overwritten and the import fails.',
          }),
        filePassword: z
          .string()
          .min(1)
          .max(1024)
          .meta({
            description:
              'The password used to encrypt the zip archive that contains the resource definition. You should always encrypt the zip archive to protect it during transit between your site and Amazon Lex.',
          })
          .exactOptional(),
      }),
    )
    .output(StartImportResponseSchema),
  postBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsBotRecommendationIdIntents:
    oc
      .route({
        method: 'POST',
        path: '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/botrecommendations/{botRecommendationId}/intents',
        description:
          'Gets a list of recommended intents provided by the bot recommendation that you can use in your bot. Intents in the response are ordered by relevance.',
        successDescription: 'Success',
      })
      .input(
        z.object({
          botId: z
            .string()
            .regex(/^[0-9a-zA-Z]+$/)
            .length(10),
          botVersion: z
            .string()
            .regex(/^DRAFT$/)
            .length(5),
          localeId: z.string(),
          botRecommendationId: z
            .string()
            .regex(/^[0-9a-zA-Z]+$/)
            .length(10),
          maxResults: z.string().exactOptional(),
          nextToken: z.string().exactOptional(),
        }),
      )
      .output(ListRecommendedIntentsResponseSchema),
  getTagsResourceARN: oc
    .route({
      method: 'GET',
      path: '/tags/{resourceARN}',
      description:
        'Gets a list of tags associated with a resource. Only bots, bot aliases, and bot channels can have tags associated with them.',
      successDescription: 'Success',
    })
    .input(z.object({ resourceARN: z.string().min(1).max(1011) }))
    .output(ListTagsForResourceResponseSchema),
  postTagsResourceARN: oc
    .route({
      method: 'POST',
      path: '/tags/{resourceARN}',
      description:
        'Adds the specified tags to the specified resource. If a tag key already exists, the existing value is replaced with the new value.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        resourceARN: z.string().min(1).max(1011),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'A list of tag keys to add to the resource. If a tag key already exists, the existing value is replaced with the new value.',
          }),
      }),
    )
    .output(TagResourceResponseSchema),
  postBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsBotRecommendationIdAssociatedtranscripts:
    oc
      .route({
        method: 'POST',
        path: '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/botrecommendations/{botRecommendationId}/associatedtranscripts',
        description: 'Search for associated transcripts that meet the specified criteria.',
        successDescription: 'Success',
      })
      .input(
        z.object({
          botId: z
            .string()
            .regex(/^[0-9a-zA-Z]+$/)
            .length(10),
          botVersion: z
            .string()
            .regex(/^(DRAFT|[0-9]+)$/)
            .min(1)
            .max(5),
          localeId: z.string(),
          botRecommendationId: z
            .string()
            .regex(/^[0-9a-zA-Z]+$/)
            .length(10),
          searchOrder: z
            .enum(['Ascending', 'Descending'])
            .meta({
              description:
                'How SearchResults are ordered. Valid values are Ascending or Descending. The default is Descending.',
            })
            .exactOptional(),
          filters: z
            .array(AssociatedTranscriptFilterSchema)
            .length(1)
            .meta({ description: 'A list of filter objects.' }),
          maxResults: z
            .int()
            .min(1)
            .max(1000)
            .meta({
              description:
                'The maximum number of bot recommendations to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
            })
            .exactOptional(),
          nextIndex: z
            .int()
            .min(0)
            .max(10000000)
            .meta({
              description:
                'If the response from the SearchAssociatedTranscriptsRequest operation contains more results than specified in the maxResults parameter, an index is returned in the response. Use that index in the nextIndex parameter to return the next page of results.',
            })
            .exactOptional(),
        }),
      )
      .output(SearchAssociatedTranscriptsResponseSchema),
  putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsBotRecommendationIdStopbotrecommendation:
    oc
      .route({
        method: 'PUT',
        path: '/bots/{botId}/botversions/{botVersion}/botlocales/{localeId}/botrecommendations/{botRecommendationId}/stopbotrecommendation',
        description: 'Stop an already running Bot Recommendation request.',
        successStatus: 202,
        successDescription: 'Success',
      })
      .input(
        z.object({
          botId: z
            .string()
            .regex(/^[0-9a-zA-Z]+$/)
            .length(10),
          botVersion: z
            .string()
            .regex(/^DRAFT$/)
            .length(5),
          localeId: z.string(),
          botRecommendationId: z
            .string()
            .regex(/^[0-9a-zA-Z]+$/)
            .length(10),
        }),
      )
      .output(StopBotRecommendationResponseSchema),
  deleteTagsResourceARNTagKeys: oc
    .route({
      method: 'DELETE',
      path: '/tags/{resourceARN}#tagKeys',
      description: 'Removes tags from a bot, bot alias, or bot channel.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        resourceARN: z.string().min(1).max(1011),
        tagKeys: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(TagKeySchema).min(0).max(200),
        ),
      }),
    )
    .output(UntagResourceResponseSchema),
}
