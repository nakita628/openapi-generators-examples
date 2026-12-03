import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const botsRouter = t.router({
  putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabularyDEFAULTBatchcreate: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabularyDEFAULTBatchdelete:
    t.procedure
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
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabularyDEFAULTBatchupdate: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBotsBotIdBotversionsBotVersionBotlocalesLocaleId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBotsBotIdBotversionsBotVersionBotlocalesLocaleId: t.procedure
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
                  v.pipe(
                    v.any(),
                    v.description('The identifier of the Amazon Polly voice to use.'),
                  ),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBotsBotIdBotversionsBotVersionBotlocalesLocaleId: t.procedure
    .input(
      v.object({
        botId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
        botVersion: v.pipe(v.string(), v.regex(/^DRAFT$/), v.codePoints(5)),
        localeId: v.string(),
      }),
    )
    .output(BuildBotLocaleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBotsBotIdBotversionsBotVersionBotlocalesLocaleId: t.procedure
    .input(
      v.object({
        botId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
        botVersion: v.pipe(v.string(), v.regex(/^DRAFT$/), v.codePoints(5)),
        localeId: v.string(),
      }),
    )
    .output(DeleteBotLocaleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBots: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBots: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.string(),
          nextToken: v.string(),
          sortBy: v.pipe(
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
          filters: v.pipe(
            v.pipe(v.array(BotFilterSchema), v.minLength(1), v.maxLength(2)),
            v.description(
              'Provides the specification of a filter used to limit the bots in the response to only those that match the filter specification. You can only specify one filter and one string to filter on.',
            ),
          ),
        }),
      ),
    )
    .output(ListBotsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBotsBotIdBotaliases: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBotsBotIdBotaliases: t.procedure
    .input(
      v.object({
        botId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
      }),
    )
    .output(ListBotAliasesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBotsBotIdBotversionsBotVersionBotlocales: t.procedure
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
                  v.pipe(
                    v.any(),
                    v.description('The identifier of the Amazon Polly voice to use.'),
                  ),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBotsBotIdBotversionsBotVersionBotlocales: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBotsBotIdBotversions: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBotsBotIdBotversions: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntents: t.procedure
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
                    v.description(
                      'Enables the dialog code hook so that it processes user requests.',
                    ),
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
            v.description(
              'Determines if a Lambda function should be invoked for a specific intent.',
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntents: t.procedure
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
                  v.pipe(
                    v.any(),
                    v.description('The attribute to use to sort the list of intents.'),
                  ),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdSlots: t.procedure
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
            v.description(
              'A description of the slot. Use this to help identify the slot in lists.',
            ),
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
                v.pipe(
                  v.any(),
                  v.description('Specifies whether the slot is required or optional.'),
                ),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdSlots: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdSlottypes: t.procedure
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
          v.description(
            'The name for the slot. A slot type name must be unique within the account.',
          ),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBotsBotIdBotversionsBotVersionBotlocalesLocaleIdSlottypes: t.procedure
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
                    v.description(
                      'The order to sort the list. You can say ascending or descending.',
                    ),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBotsBotId: t.procedure
    .input(v.object({ botId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)) }))
    .output(DescribeBotResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBotsBotId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBotsBotId: t.procedure
    .input(
      v.object({
        botId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
        skipResourceInUseCheck: v.optional(v.boolean()),
      }),
    )
    .output(DeleteBotResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBotsBotIdBotaliasesBotAliasId: t.procedure
    .input(
      v.object({
        botAliasId: v.pipe(
          v.string(),
          v.regex(/^(\bTSTALIASID\b|[0-9a-zA-Z]+)$/),
          v.codePoints(10),
        ),
        botId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
      }),
    )
    .output(DescribeBotAliasResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBotsBotIdBotaliasesBotAliasId: t.procedure
    .input(
      v.object({
        botAliasId: v.pipe(
          v.string(),
          v.regex(/^(\bTSTALIASID\b|[0-9a-zA-Z]+)$/),
          v.codePoints(10),
        ),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBotsBotIdBotaliasesBotAliasId: t.procedure
    .input(
      v.object({
        botAliasId: v.pipe(
          v.string(),
          v.regex(/^(\bTSTALIASID\b|[0-9a-zA-Z]+)$/),
          v.codePoints(10),
        ),
        botId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
        skipResourceInUseCheck: v.optional(v.boolean()),
      }),
    )
    .output(DeleteBotAliasResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBotsBotIdBotversionsBotVersion: t.procedure
    .input(
      v.object({
        botId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
        botVersion: v.pipe(v.string(), v.regex(/^[0-9]+$/), v.minCodePoints(1), v.maxCodePoints(5)),
      }),
    )
    .output(DescribeBotVersionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBotsBotIdBotversionsBotVersion: t.procedure
    .input(
      v.object({
        botId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
        botVersion: v.pipe(v.string(), v.regex(/^[0-9]+$/), v.minCodePoints(1), v.maxCodePoints(5)),
        skipResourceInUseCheck: v.optional(v.boolean()),
      }),
    )
    .output(DeleteBotVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabulary: t.procedure
    .input(
      v.object({
        botId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
        botVersion: v.pipe(v.string(), v.regex(/^DRAFT$/), v.codePoints(5)),
        localeId: v.string(),
      }),
    )
    .output(DeleteCustomVocabularyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentId: t.procedure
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
                    v.description(
                      'Enables the dialog code hook so that it processes user requests.',
                    ),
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
            v.description(
              'Determines if a Lambda function should be invoked for a specific intent.',
            ),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentId: t.procedure
    .input(
      v.object({
        intentId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
        botId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
        botVersion: v.pipe(v.string(), v.regex(/^DRAFT$/), v.codePoints(5)),
        localeId: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdSlotsSlotId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdSlotsSlotId: t.procedure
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
            v.description(
              'The unique identifier of the new slot type to associate with this slot. ',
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
                v.pipe(
                  v.any(),
                  v.description('Specifies whether the slot is required or optional.'),
                ),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdSlotsSlotId: t.procedure
    .input(
      v.object({
        slotId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
        botId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
        botVersion: v.pipe(v.string(), v.regex(/^DRAFT$/), v.codePoints(5)),
        localeId: v.string(),
        intentId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBotsBotIdBotversionsBotVersionBotlocalesLocaleIdSlottypesSlotTypeId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdSlottypesSlotTypeId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBotsBotIdBotversionsBotVersionBotlocalesLocaleIdSlottypesSlotTypeId: t.procedure
    .input(
      v.object({
        slotTypeId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
        botId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
        botVersion: v.pipe(v.string(), v.regex(/^DRAFT$/), v.codePoints(5)),
        localeId: v.string(),
        skipResourceInUseCheck: v.optional(v.boolean()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBotsBotIdUtterances: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsBotRecommendationId:
    t.procedure
      .input(
        v.object({
          botId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
          botVersion: v.pipe(v.string(), v.regex(/^DRAFT$/), v.codePoints(5)),
          localeId: v.string(),
          botRecommendationId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
        }),
      )
      .output(DescribeBotRecommendationResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsBotRecommendationId:
    t.procedure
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
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabularyDEFAULTMetadata: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBotsBotIdAggregatedutterances: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendations: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendations: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabularyDEFAULTList: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsBotRecommendationIdIntents:
    t.procedure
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
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsBotRecommendationIdAssociatedtranscripts:
    t.procedure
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
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsBotRecommendationIdStopbotrecommendation:
    t.procedure
      .input(
        v.object({
          botId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
          botVersion: v.pipe(v.string(), v.regex(/^DRAFT$/), v.codePoints(5)),
          localeId: v.string(),
          botRecommendationId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
        }),
      )
      .output(StopBotRecommendationResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
})
