import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          botId: Schema.String.check(
            Schema.isPattern(/^[0-9a-zA-Z]+$/),
            Schema.makeFilter((input) => [...input].length === 10, {
              expected: 'a string of 10 characters',
            }),
          ),
          botVersion: Schema.String.check(
            Schema.isPattern(/^(DRAFT|[0-9]+)$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 5, {
              expected: 'a string of at most 5 characters',
            }),
          ),
          localeId: Schema.String,
          customVocabularyItemList: Schema.Array(NewCustomVocabularyItemSchema)
            .check(Schema.isMinLength(1), Schema.isMaxLength(10))
            .annotate({
              description:
                'A list of new custom vocabulary items. Each entry must contain a phrase and can optionally contain a displayAs and/or a weight.',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchCreateCustomVocabularyItemResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabularyDEFAULTBatchdelete:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            botId: Schema.String.check(
              Schema.isPattern(/^[0-9a-zA-Z]+$/),
              Schema.makeFilter((input) => [...input].length === 10, {
                expected: 'a string of 10 characters',
              }),
            ),
            botVersion: Schema.String.check(
              Schema.isPattern(/^(DRAFT|[0-9]+)$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 5, {
                expected: 'a string of at most 5 characters',
              }),
            ),
            localeId: Schema.String,
            customVocabularyItemList: Schema.Array(CustomVocabularyEntryIdSchema)
              .check(Schema.isMinLength(1), Schema.isMaxLength(10))
              .annotate({
                description:
                  'A list of custom vocabulary items requested to be deleted. Each entry must contain the unique custom vocabulary entry identifier.',
              }),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(BatchDeleteCustomVocabularyItemResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabularyDEFAULTBatchupdate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          botId: Schema.String.check(
            Schema.isPattern(/^[0-9a-zA-Z]+$/),
            Schema.makeFilter((input) => [...input].length === 10, {
              expected: 'a string of 10 characters',
            }),
          ),
          botVersion: Schema.String.check(
            Schema.isPattern(/^(DRAFT|[0-9]+)$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 5, {
              expected: 'a string of at most 5 characters',
            }),
          ),
          localeId: Schema.String,
          customVocabularyItemList: Schema.Array(CustomVocabularyItemSchema)
            .check(Schema.isMinLength(1), Schema.isMaxLength(10))
            .annotate({
              description:
                'A list of custom vocabulary items with updated fields. Each entry must contain a phrase and can optionally contain a displayAs and/or a weight.',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchUpdateCustomVocabularyItemResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBotsBotIdBotversionsBotVersionBotlocalesLocaleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          botId: Schema.String.check(
            Schema.isPattern(/^[0-9a-zA-Z]+$/),
            Schema.makeFilter((input) => [...input].length === 10, {
              expected: 'a string of 10 characters',
            }),
          ),
          botVersion: Schema.String.check(
            Schema.isPattern(/^(DRAFT|[0-9]+)$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 5, {
              expected: 'a string of at most 5 characters',
            }),
          ),
          localeId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeBotLocaleResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBotsBotIdBotversionsBotVersionBotlocalesLocaleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          botId: Schema.String.check(
            Schema.isPattern(/^[0-9a-zA-Z]+$/),
            Schema.makeFilter((input) => [...input].length === 10, {
              expected: 'a string of 10 characters',
            }),
          ),
          botVersion: Schema.String.check(
            Schema.isPattern(/^DRAFT$/),
            Schema.makeFilter((input) => [...input].length === 5, {
              expected: 'a string of 5 characters',
            }),
          ),
          localeId: Schema.String,
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ).annotate({ description: 'The new description of the locale.' }),
          ),
          nluIntentConfidenceThreshold: Schema.Number.check(
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1),
          ).annotate({
            description:
              'The new confidence threshold where Amazon Lex inserts the <code>AMAZON.FallbackIntent</code> and <code>AMAZON.KendraSearchIntent</code> intents in the list of possible intents for an utterance.',
          }),
          voiceSettings: Schema.optionalKey(
            Schema.Struct({
              voiceId: Schema.optionalKey(
                (() => {
                  const M0 = VoiceIdSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'The identifier of the Amazon Polly voice to use.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              engine: Schema.optionalKey(
                (() => {
                  const M0 = VoiceEngineSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      '<p>Indicates the type of Amazon Polly voice that Amazon Lex should use for voice interaction with the user. For more information, see the <a href="https://docs.aws.amazon.com/polly/latest/dg/API_SynthesizeSpeech.html#polly-SynthesizeSpeech-request-Engine"> <code>engine</code> parameter of the <code>SynthesizeSpeech</code> operation</a> in the <i>Amazon Polly developer guide</i>.</p> <p>If you do not specify a value, the default is <code>standard</code>.</p>',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({
              description:
                'Defines settings for using an Amazon Polly voice to communicate with a user.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateBotLocaleResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBotsBotIdBotversionsBotVersionBotlocalesLocaleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          botId: Schema.String.check(
            Schema.isPattern(/^[0-9a-zA-Z]+$/),
            Schema.makeFilter((input) => [...input].length === 10, {
              expected: 'a string of 10 characters',
            }),
          ),
          botVersion: Schema.String.check(
            Schema.isPattern(/^DRAFT$/),
            Schema.makeFilter((input) => [...input].length === 5, {
              expected: 'a string of 5 characters',
            }),
          ),
          localeId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BuildBotLocaleResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBotsBotIdBotversionsBotVersionBotlocalesLocaleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          botId: Schema.String.check(
            Schema.isPattern(/^[0-9a-zA-Z]+$/),
            Schema.makeFilter((input) => [...input].length === 10, {
              expected: 'a string of 10 characters',
            }),
          ),
          botVersion: Schema.String.check(
            Schema.isPattern(/^DRAFT$/),
            Schema.makeFilter((input) => [...input].length === 5, {
              expected: 'a string of 5 characters',
            }),
          ),
          localeId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteBotLocaleResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBots: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          botName: Schema.String.check(
            Schema.isPattern(/^([0-9a-zA-Z][_-]?)+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ).annotate({
            description:
              'The name of the bot. The bot name must be unique in the account that creates the bot.',
          }),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ).annotate({
              description:
                'A description of the bot. It appears in lists to help you identify a particular bot.',
            }),
          ),
          roleArn: Schema.String.check(
            Schema.isPattern(/^arn:aws:iam::[0-9]{12}:role\/.*$/),
            Schema.makeFilter((input) => [...input].length >= 32, {
              expected: 'a string of at least 32 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ).annotate({
            description:
              'The Amazon Resource Name (ARN) of an IAM role that has permission to access the bot.',
          }),
          dataPrivacy: Schema.Struct({
            childDirected: Schema.optionalKey(
              (() => {
                const M0 = ChildDirectedSchema
                const M1 = Schema.Unknown.annotate({
                  description:
                    'For each Amazon Lex bot created with the Amazon Lex Model Building Service, you must specify whether your use of Amazon Lex is related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to the Children\'s Online Privacy Protection Act (COPPA) by specifying <code>true</code> or <code>false</code> in the <code>childDirected</code> field. By specifying <code>true</code> in the <code>childDirected</code> field, you confirm that your use of Amazon Lex <b>is</b> related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA. By specifying <code>false</code> in the <code>childDirected</code> field, you confirm that your use of Amazon Lex <b>is not</b> related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA. You may not specify a default value for the <code>childDirected</code> field that does not accurately reflect whether your use of Amazon Lex is related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA. If your use of Amazon Lex relates to a website, program, or other application that is directed in whole or in part, to children under age 13, you must obtain any required verifiable parental consent under COPPA. For information regarding the use of Amazon Lex in connection with websites, programs, or other applications that are directed or targeted, in whole or in part, to children under age 13, see the <a href="https://aws.amazon.com/lex/faqs#data-security">Amazon Lex FAQ</a>.',
                })
                const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                  Schema.is(M0)(input) && Schema.is(M1)(input)
                return Schema.Unknown.pipe(
                  Schema.decodeTo(Schema.declare(isAll), {
                    decode: SchemaGetter.transformEffect((input) =>
                      Effect.all([
                        Schema.decodeUnknownEffect(M0)(input),
                        Schema.decodeUnknownEffect(M1)(input),
                      ]).pipe(
                        Effect.mapError((error) => error.issue),
                        Effect.flatMap((values) => {
                          const merged = values.every(
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
                          )
                            ? Object.assign({}, ...values)
                            : values[0]
                          return isAll(merged)
                            ? Effect.succeed(merged)
                            : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                        }),
                      ),
                    ),
                    encode: SchemaGetter.passthrough({ strict: false }),
                  }),
                )
              })(),
            ),
          }).annotate({
            description:
              'By default, data stored by Amazon Lex is encrypted. The <code>DataPrivacy</code> structure provides settings that determine how Amazon Lex handles special cases of securing the data for your bot. ',
          }),
          idleSessionTTLInSeconds: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(60),
            Schema.isLessThanOrEqualTo(86400),
          ).annotate({
            description:
              "<p>The time, in seconds, that Amazon Lex should keep information about a user's conversation with the bot. </p> <p>A user interaction remains active for the amount of time specified. If no conversation occurs during this time, the session expires and Amazon Lex deletes any data provided before the timeout.</p> <p>You can specify between 60 (1 minute) and 86,400 (24 hours) seconds.</p>",
          }),
          botTags: Schema.optionalKey(
            Schema.Record(Schema.String, TagValueSchema).annotate({
              description:
                "A list of tags to add to the bot. You can only add tags when you create a bot. You can't use the <code>UpdateBot</code> operation to update tags. To update tags, use the <code>TagResource</code> operation.",
            }),
          ),
          testBotAliasTags: Schema.optionalKey(
            Schema.Record(Schema.String, TagValueSchema).annotate({
              description:
                "A list of tags to add to the test alias for a bot. You can only add tags when you create a bot. You can't use the <code>UpdateAlias</code> operation to update tags. To update tags on the test alias, use the <code>TagResource</code> operation.",
            }),
          ),
          botType: Schema.optionalKey(
            Schema.Literals(['Bot', 'BotNetwork']).annotate({
              description: 'The type of a bot to create.',
            }),
          ),
          botMembers: Schema.optionalKey(
            Schema.Array(BotMemberSchema)
              .check(Schema.isMinLength(0), Schema.isMaxLength(10))
              .annotate({ description: 'The list of bot members in a network to be created.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateBotResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBots: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
          sortBy: Schema.optionalKey(
            Schema.Struct({
              attribute: Schema.optionalKey(
                (() => {
                  const M0 = BotSortAttributeSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'The attribute to use to sort the list of bots.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              order: Schema.optionalKey(
                (() => {
                  const M0 = SortOrderSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'The order to sort the list. You can choose ascending or descending.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({ description: 'Specifies attributes for sorting a list of bots.' }),
          ),
          filters: Schema.optionalKey(
            Schema.Array(BotFilterSchema)
              .check(Schema.isMinLength(1), Schema.isMaxLength(2))
              .annotate({
                description:
                  'Provides the specification of a filter used to limit the bots in the response to only those that match the filter specification. You can only specify one filter and one string to filter on.',
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListBotsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBotsBotIdBotaliases: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          botId: Schema.String.check(
            Schema.isPattern(/^[0-9a-zA-Z]+$/),
            Schema.makeFilter((input) => [...input].length === 10, {
              expected: 'a string of 10 characters',
            }),
          ),
          botAliasName: Schema.String.check(
            Schema.isPattern(/^([0-9a-zA-Z][_-]?)+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ).annotate({ description: 'The alias to create. The name must be unique for the bot.' }),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ).annotate({
              description:
                'A description of the alias. Use this description to help identify the alias.',
            }),
          ),
          botVersion: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[0-9]+$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 5, {
                expected: 'a string of at most 5 characters',
              }),
            ).annotate({
              description:
                'The version of the bot that this alias points to. You can use the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_UpdateBotAlias.html">UpdateBotAlias</a> operation to change the bot version associated with the alias.',
            }),
          ),
          botAliasLocaleSettings: Schema.optionalKey(
            Schema.Record(Schema.String, BotAliasLocaleSettingsSchema).annotate({
              description:
                'Maps configuration information to a specific locale. You can use this parameter to specify a specific Lambda function to run different functions in different locales.',
            }),
          ),
          conversationLogSettings: Schema.optionalKey(
            Schema.Struct({
              textLogSettings: Schema.optionalKey(
                (() => {
                  const M0 = TextLogSettingsListSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'The Amazon CloudWatch Logs settings for logging text and metadata.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              audioLogSettings: Schema.optionalKey(
                (() => {
                  const M0 = AudioLogSettingsListSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'The Amazon S3 settings for logging audio to an S3 bucket.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({
              description:
                'Configures conversation logging that saves audio, text, and metadata for the conversations with your users.',
            }),
          ),
          sentimentAnalysisSettings: Schema.optionalKey(
            Schema.Struct({
              detectSentiment: Schema.optionalKey(
                (() => {
                  const M0 = BooleanSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'Sets whether Amazon Lex uses Amazon Comprehend to detect the sentiment of user utterances.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({
              description:
                'Determines whether Amazon Lex will use Amazon Comprehend to detect the sentiment of user utterances.',
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Record(Schema.String, TagValueSchema).annotate({
              description:
                "A list of tags to add to the bot alias. You can only add tags when you create an alias, you can't use the <code>UpdateBotAlias</code> operation to update the tags on a bot alias. To update tags, use the <code>TagResource</code> operation.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateBotAliasResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBotsBotIdBotaliases: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          botId: Schema.String.check(
            Schema.isPattern(/^[0-9a-zA-Z]+$/),
            Schema.makeFilter((input) => [...input].length === 10, {
              expected: 'a string of 10 characters',
            }),
          ),
          maxResults: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListBotAliasesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBotsBotIdBotversionsBotVersionBotlocales: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          botId: Schema.String.check(
            Schema.isPattern(/^[0-9a-zA-Z]+$/),
            Schema.makeFilter((input) => [...input].length === 10, {
              expected: 'a string of 10 characters',
            }),
          ),
          botVersion: Schema.String.check(
            Schema.isPattern(/^DRAFT$/),
            Schema.makeFilter((input) => [...input].length === 5, {
              expected: 'a string of 5 characters',
            }),
          ),
          localeId: Schema.String.annotate({
            description:
              'The identifier of the language and locale that the bot will be used in. The string must match one of the supported locales. All of the intents, slot types, and slots used in the bot must have the same locale. For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/how-languages.html">Supported languages</a>.',
          }),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ).annotate({
              description:
                'A description of the bot locale. Use this to help identify the bot locale in lists.',
            }),
          ),
          nluIntentConfidenceThreshold: Schema.Number.check(
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1),
          ).annotate({
            description:
              '<p>Determines the threshold where Amazon Lex will insert the <code>AMAZON.FallbackIntent</code>, <code>AMAZON.KendraSearchIntent</code>, or both when returning alternative intents. <code>AMAZON.FallbackIntent</code> and <code>AMAZON.KendraSearchIntent</code> are only inserted if they are configured for the bot.</p> <p>For example, suppose a bot is configured with the confidence threshold of 0.80 and the <code>AMAZON.FallbackIntent</code>. Amazon Lex returns three alternative intents with the following confidence scores: IntentA (0.70), IntentB (0.60), IntentC (0.50). The response from the <code>RecognizeText</code> operation would be:</p> <ul> <li> <p>AMAZON.FallbackIntent</p> </li> <li> <p>IntentA</p> </li> <li> <p>IntentB</p> </li> <li> <p>IntentC</p> </li> </ul>',
          }),
          voiceSettings: Schema.optionalKey(
            Schema.Struct({
              voiceId: Schema.optionalKey(
                (() => {
                  const M0 = VoiceIdSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'The identifier of the Amazon Polly voice to use.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              engine: Schema.optionalKey(
                (() => {
                  const M0 = VoiceEngineSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      '<p>Indicates the type of Amazon Polly voice that Amazon Lex should use for voice interaction with the user. For more information, see the <a href="https://docs.aws.amazon.com/polly/latest/dg/API_SynthesizeSpeech.html#polly-SynthesizeSpeech-request-Engine"> <code>engine</code> parameter of the <code>SynthesizeSpeech</code> operation</a> in the <i>Amazon Polly developer guide</i>.</p> <p>If you do not specify a value, the default is <code>standard</code>.</p>',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({
              description:
                'Defines settings for using an Amazon Polly voice to communicate with a user.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateBotLocaleResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBotsBotIdBotversionsBotVersionBotlocales: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          botId: Schema.String.check(
            Schema.isPattern(/^[0-9a-zA-Z]+$/),
            Schema.makeFilter((input) => [...input].length === 10, {
              expected: 'a string of 10 characters',
            }),
          ),
          botVersion: Schema.String.check(
            Schema.isPattern(/^(DRAFT|[0-9]+)$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 5, {
              expected: 'a string of at most 5 characters',
            }),
          ),
          maxResults: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
          sortBy: Schema.optionalKey(
            Schema.Struct({
              attribute: Schema.optionalKey(
                (() => {
                  const M0 = BotLocaleSortAttributeSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'The bot locale attribute to sort by.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              order: Schema.optionalKey(
                (() => {
                  const M0 = SortOrderSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'Specifies whether to sort the bot locales in ascending or descending order.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({ description: 'Specifies attributes for sorting a list of bot locales.' }),
          ),
          filters: Schema.optionalKey(
            Schema.Array(BotLocaleFilterSchema)
              .check(Schema.isBetweenLength(1, 1))
              .annotate({
                description:
                  'Provides the specification for a filter used to limit the response to only those locales that match the filter specification. You can only specify one filter and one value to filter on.',
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListBotLocalesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBotsBotIdBotversions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          botId: Schema.String.check(
            Schema.isPattern(/^[0-9a-zA-Z]+$/),
            Schema.makeFilter((input) => [...input].length === 10, {
              expected: 'a string of 10 characters',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ).annotate({
              description:
                'A description of the version. Use the description to help identify the version in lists.',
            }),
          ),
          botVersionLocaleSpecification: Schema.Record(
            Schema.String,
            BotVersionLocaleDetailsSchema,
          ).annotate({
            description:
              'Specifies the locales that Amazon Lex adds to this version. You can choose the <code>Draft</code> version or any other previously published version for each locale. When you specify a source version, the locale data is copied from the source version to the new version.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateBotVersionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBotsBotIdBotversions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          botId: Schema.String.check(
            Schema.isPattern(/^[0-9a-zA-Z]+$/),
            Schema.makeFilter((input) => [...input].length === 10, {
              expected: 'a string of 10 characters',
            }),
          ),
          maxResults: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
          sortBy: Schema.optionalKey(
            Schema.Struct({
              attribute: Schema.optionalKey(
                (() => {
                  const M0 = BotVersionSortAttributeSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'The attribute to use to sort the list of versions.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              order: Schema.optionalKey(
                (() => {
                  const M0 = SortOrderSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'The order to sort the list. You can specify ascending or descending order.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({
              description: 'Specifies attributes for sorting a list of bot versions.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListBotVersionsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          botId: Schema.String.check(
            Schema.isPattern(/^[0-9a-zA-Z]+$/),
            Schema.makeFilter((input) => [...input].length === 10, {
              expected: 'a string of 10 characters',
            }),
          ),
          botVersion: Schema.String.check(
            Schema.isPattern(/^DRAFT$/),
            Schema.makeFilter((input) => [...input].length === 5, {
              expected: 'a string of 5 characters',
            }),
          ),
          localeId: Schema.String,
          intentName: Schema.String.check(
            Schema.isPattern(/^([0-9a-zA-Z][_-]?)+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ).annotate({
            description:
              'The name of the intent. Intent names must be unique in the locale that contains the intent and cannot match the name of any built-in intent.',
          }),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ).annotate({
              description:
                'A description of the intent. Use the description to help identify the intent in lists.',
            }),
          ),
          parentIntentSignature: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A unique identifier for the built-in intent to base this intent on.',
            }),
          ),
          sampleUtterances: Schema.optionalKey(
            Schema.Array(SampleUtteranceSchema).annotate({
              description:
                '<p>An array of strings that a user might say to signal the intent. For example, "I want a pizza", or "I want a {PizzaSize} pizza". </p> <p>In an utterance, slot names are enclosed in curly braces ("{", "}") to indicate where they should be displayed in the utterance shown to the user.. </p>',
            }),
          ),
          dialogCodeHook: Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.optionalKey(
                (() => {
                  const M0 = BooleanSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'Enables the dialog code hook so that it processes user requests.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({
              description:
                'Settings that determine the Lambda function that Amazon Lex uses for processing user responses.',
            }),
          ),
          fulfillmentCodeHook: Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.optionalKey(
                (() => {
                  const M0 = BooleanSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'Indicates whether a Lambda function should be invoked to fulfill a specific intent.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              postFulfillmentStatusSpecification: Schema.optionalKey(
                (() => {
                  const M0 = PostFulfillmentStatusSpecificationSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'Provides settings for messages sent to the user for after the Lambda fulfillment function completes. Post-fulfillment messages can be sent for both streaming and non-streaming conversations.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              fulfillmentUpdatesSpecification: Schema.optionalKey(
                (() => {
                  const M0 = FulfillmentUpdatesSpecificationSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'Provides settings for update messages sent to the user for long-running Lambda fulfillment functions. Fulfillment updates can be used only with streaming conversations.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              active: Schema.optionalKey(
                (() => {
                  const M0 = BoxedBooleanSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      "Determines whether the fulfillment code hook is used. When <code>active</code> is false, the code hook doesn't run.",
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({
              description:
                'Determines if a Lambda function should be invoked for a specific intent.',
            }),
          ),
          intentConfirmationSetting: Schema.optionalKey(
            Schema.Struct({
              promptSpecification: Schema.optionalKey(
                (() => {
                  const M0 = PromptSpecificationSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      '<p>Prompts the user to confirm the intent. This question should have a yes or no answer.</p> <p>Amazon Lex uses this prompt to ensure that the user acknowledges that the intent is ready for fulfillment. For example, with the <code>OrderPizza</code> intent, you might want to confirm that the order is correct before placing it. For other intents, such as intents that simply respond to user questions, you might not need to ask the user for confirmation before providing the information. </p>',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              declinationResponse: Schema.optionalKey(
                (() => {
                  const M0 = ResponseSpecificationSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'When the user answers "no" to the question defined in <code>promptSpecification</code>, Amazon Lex responds with this response to acknowledge that the intent was canceled. ',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              active: Schema.optionalKey(
                (() => {
                  const M0 = BoxedBooleanSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      "Specifies whether the intent's confirmation is sent to the user. When this field is false, confirmation and declination responses aren't sent. If the <code>active</code> field isn't specified, the default is true.",
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              confirmationResponse: Schema.optionalKey(ResponseSpecificationSchema),
              confirmationNextStep: Schema.optionalKey(
                (() => {
                  const M0 = DialogStateSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'Specifies the next step that the bot executes when the customer confirms the intent.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              confirmationConditional: Schema.optionalKey(
                (() => {
                  const M0 = ConditionalSpecificationSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'A list of conditional branches to evaluate after the intent is closed.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              declinationNextStep: Schema.optionalKey(
                (() => {
                  const M0 = DialogStateSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'Specifies the next step that the bot executes when the customer declines the intent.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              declinationConditional: Schema.optionalKey(
                (() => {
                  const M0 = ConditionalSpecificationSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'A list of conditional branches to evaluate after the intent is declined.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              failureResponse: Schema.optionalKey(ResponseSpecificationSchema),
              failureNextStep: Schema.optionalKey(
                (() => {
                  const M0 = DialogStateSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'The next step to take in the conversation if the confirmation step fails.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              failureConditional: Schema.optionalKey(ConditionalSpecificationSchema),
              codeHook: Schema.optionalKey(
                (() => {
                  const M0 = DialogCodeHookInvocationSettingSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      "The <code>DialogCodeHookInvocationSetting</code> object associated with intent's confirmation step. The dialog code hook is triggered based on these invocation settings when the confirmation next step or declination next step or failure next step is <code>InvokeDialogCodeHook</code>. ",
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              elicitationCodeHook: Schema.optionalKey(
                (() => {
                  const M0 = ElicitationCodeHookInvocationSettingSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'The <code>DialogCodeHookInvocationSetting</code> used when the code hook is invoked during confirmation prompt retries.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({
              description:
                'Provides a prompt for making sure that the user is ready for the intent to be fulfilled.',
            }),
          ),
          intentClosingSetting: Schema.optionalKey(
            Schema.Struct({
              closingResponse: Schema.optionalKey(
                (() => {
                  const M0 = ResponseSpecificationSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'The response that Amazon Lex sends to the user when the intent is complete.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              active: Schema.optionalKey(
                (() => {
                  const M0 = BoxedBooleanSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      "Specifies whether an intent's closing response is used. When this field is false, the closing response isn't sent to the user. If the <code>active</code> field isn't specified, the default is true.",
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              nextStep: Schema.optionalKey(
                (() => {
                  const M0 = DialogStateSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      "Specifies the next step that the bot executes after playing the intent's closing response.",
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              conditional: Schema.optionalKey(
                (() => {
                  const M0 = ConditionalSpecificationSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      "A list of conditional branches associated with the intent's closing response. These branches are executed when the <code>nextStep</code> attribute is set to <code>EvalutateConditional</code>.",
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({
              description:
                'Provides a statement the Amazon Lex conveys to the user when the intent is successfully fulfilled.',
            }),
          ),
          inputContexts: Schema.optionalKey(
            Schema.Array(InputContextSchema)
              .check(Schema.isMinLength(0), Schema.isMaxLength(5))
              .annotate({
                description:
                  '<p>A list of contexts that must be active for this intent to be considered by Amazon Lex.</p> <p>When an intent has an input context list, Amazon Lex only considers using the intent in an interaction with the user when the specified contexts are included in the active context list for the session. If the contexts are not active, then Amazon Lex will not use the intent.</p> <p>A context can be automatically activated using the <code>outputContexts</code> property or it can be set at runtime.</p> <p> For example, if there are two intents with different input contexts that respond to the same utterances, only the intent with the active context will respond.</p> <p>An intent may have up to 5 input contexts. If an intent has multiple input contexts, all of the contexts must be active to consider the intent.</p>',
              }),
          ),
          outputContexts: Schema.optionalKey(
            Schema.Array(OutputContextSchema)
              .check(Schema.isMinLength(0), Schema.isMaxLength(10))
              .annotate({
                description:
                  '<p>A lists of contexts that the intent activates when it is fulfilled.</p> <p>You can use an output context to indicate the intents that Amazon Lex should consider for the next turn of the conversation with a customer. </p> <p>When you use the <code>outputContextsList</code> property, all of the contexts specified in the list are activated when the intent is fulfilled. You can set up to 10 output contexts. You can also set the number of conversation turns that the context should be active, or the length of time that the context should be active.</p>',
              }),
          ),
          kendraConfiguration: Schema.optionalKey(
            Schema.Struct({
              kendraIndex: Schema.optionalKey(
                (() => {
                  const M0 = KendraIndexArnSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'The Amazon Resource Name (ARN) of the Amazon Kendra index that you want the AMAZON.KendraSearchIntent intent to search. The index must be in the same account and Region as the Amazon Lex bot.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              queryFilterStringEnabled: Schema.optionalKey(
                (() => {
                  const M0 = BooleanSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'Determines whether the AMAZON.KendraSearchIntent intent uses a custom query string to query the Amazon Kendra index.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              queryFilterString: Schema.optionalKey(
                (() => {
                  const M0 = QueryFilterStringSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'A query filter that Amazon Lex sends to Amazon Kendra to filter the response from a query. The filter is in the format defined by Amazon Kendra. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/filtering.html">Filtering queries</a>.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({
              description:
                "Provides configuration information for the AMAZON.KendraSearchIntent intent. When you use this intent, Amazon Lex searches the specified Amazon Kendra index and returns documents from the index that match the user's utterance.",
            }),
          ),
          initialResponseSetting: Schema.optionalKey(
            Schema.Struct({
              initialResponse: Schema.optionalKey(ResponseSpecificationSchema),
              nextStep: Schema.optionalKey(
                (() => {
                  const M0 = DialogStateSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'The next step in the conversation.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              conditional: Schema.optionalKey(ConditionalSpecificationSchema),
              codeHook: Schema.optionalKey(DialogCodeHookInvocationSettingSchema),
            }).annotate({
              description:
                'Configuration setting for a response sent to the user before Amazon Lex starts eliciting slots.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateIntentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          botId: Schema.String.check(
            Schema.isPattern(/^[0-9a-zA-Z]+$/),
            Schema.makeFilter((input) => [...input].length === 10, {
              expected: 'a string of 10 characters',
            }),
          ),
          botVersion: Schema.String.check(
            Schema.isPattern(/^(DRAFT|[0-9]+)$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 5, {
              expected: 'a string of at most 5 characters',
            }),
          ),
          localeId: Schema.String,
          maxResults: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
          sortBy: Schema.optionalKey(
            Schema.Struct({
              attribute: Schema.optionalKey(
                (() => {
                  const M0 = IntentSortAttributeSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'The attribute to use to sort the list of intents.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              order: Schema.optionalKey(
                (() => {
                  const M0 = SortOrderSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'The order to sort the list. You can choose ascending or descending.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({ description: 'Specifies attributes for sorting a list of intents.' }),
          ),
          filters: Schema.optionalKey(
            Schema.Array(IntentFilterSchema)
              .check(Schema.isBetweenLength(1, 1))
              .annotate({
                description:
                  'Provides the specification of a filter used to limit the intents in the response to only those that match the filter specification. You can only specify one filter and only one string to filter on.',
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListIntentsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdSlots: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          botId: Schema.String.check(
            Schema.isPattern(/^[0-9a-zA-Z]+$/),
            Schema.makeFilter((input) => [...input].length === 10, {
              expected: 'a string of 10 characters',
            }),
          ),
          botVersion: Schema.String.check(
            Schema.isPattern(/^DRAFT$/),
            Schema.makeFilter((input) => [...input].length === 5, {
              expected: 'a string of 5 characters',
            }),
          ),
          localeId: Schema.String,
          intentId: Schema.String.check(
            Schema.isPattern(/^[0-9a-zA-Z]+$/),
            Schema.makeFilter((input) => [...input].length === 10, {
              expected: 'a string of 10 characters',
            }),
          ),
          slotName: Schema.String.check(
            Schema.isPattern(/^([0-9a-zA-Z][_-]?)+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ).annotate({
            description:
              'The name of the slot. Slot names must be unique within the bot that contains the slot.',
          }),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ).annotate({
              description:
                'A description of the slot. Use this to help identify the slot in lists.',
            }),
          ),
          slotTypeId: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^((AMAZON\.)[a-zA-Z_]+?|[0-9a-zA-Z]+)$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 25, {
                expected: 'a string of at most 25 characters',
              }),
            ).annotate({
              description:
                'The unique identifier for the slot type associated with this slot. The slot type determines the values that can be entered into the slot.',
            }),
          ),
          valueElicitationSetting: Schema.Struct({
            defaultValueSpecification: Schema.optionalKey(
              (() => {
                const M0 = SlotDefaultValueSpecificationSchema
                const M1 = Schema.Unknown.annotate({
                  description:
                    "A list of default values for a slot. Default values are used when Amazon Lex hasn't determined a value for a slot. You can specify default values from context variables, session attributes, and defined values.",
                })
                const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                  Schema.is(M0)(input) && Schema.is(M1)(input)
                return Schema.Unknown.pipe(
                  Schema.decodeTo(Schema.declare(isAll), {
                    decode: SchemaGetter.transformEffect((input) =>
                      Effect.all([
                        Schema.decodeUnknownEffect(M0)(input),
                        Schema.decodeUnknownEffect(M1)(input),
                      ]).pipe(
                        Effect.mapError((error) => error.issue),
                        Effect.flatMap((values) => {
                          const merged = values.every(
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
                          )
                            ? Object.assign({}, ...values)
                            : values[0]
                          return isAll(merged)
                            ? Effect.succeed(merged)
                            : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                        }),
                      ),
                    ),
                    encode: SchemaGetter.passthrough({ strict: false }),
                  }),
                )
              })(),
            ),
            slotConstraint: Schema.optionalKey(
              (() => {
                const M0 = SlotConstraintSchema
                const M1 = Schema.Unknown.annotate({
                  description: 'Specifies whether the slot is required or optional.',
                })
                const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                  Schema.is(M0)(input) && Schema.is(M1)(input)
                return Schema.Unknown.pipe(
                  Schema.decodeTo(Schema.declare(isAll), {
                    decode: SchemaGetter.transformEffect((input) =>
                      Effect.all([
                        Schema.decodeUnknownEffect(M0)(input),
                        Schema.decodeUnknownEffect(M1)(input),
                      ]).pipe(
                        Effect.mapError((error) => error.issue),
                        Effect.flatMap((values) => {
                          const merged = values.every(
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
                          )
                            ? Object.assign({}, ...values)
                            : values[0]
                          return isAll(merged)
                            ? Effect.succeed(merged)
                            : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                        }),
                      ),
                    ),
                    encode: SchemaGetter.passthrough({ strict: false }),
                  }),
                )
              })(),
            ),
            promptSpecification: Schema.optionalKey(
              (() => {
                const M0 = PromptSpecificationSchema
                const M1 = Schema.Unknown.annotate({
                  description:
                    'The prompt that Amazon Lex uses to elicit the slot value from the user.',
                })
                const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                  Schema.is(M0)(input) && Schema.is(M1)(input)
                return Schema.Unknown.pipe(
                  Schema.decodeTo(Schema.declare(isAll), {
                    decode: SchemaGetter.transformEffect((input) =>
                      Effect.all([
                        Schema.decodeUnknownEffect(M0)(input),
                        Schema.decodeUnknownEffect(M1)(input),
                      ]).pipe(
                        Effect.mapError((error) => error.issue),
                        Effect.flatMap((values) => {
                          const merged = values.every(
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
                          )
                            ? Object.assign({}, ...values)
                            : values[0]
                          return isAll(merged)
                            ? Effect.succeed(merged)
                            : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                        }),
                      ),
                    ),
                    encode: SchemaGetter.passthrough({ strict: false }),
                  }),
                )
              })(),
            ),
            sampleUtterances: Schema.optionalKey(
              (() => {
                const M0 = SampleUtterancesListSchema
                const M1 = Schema.Unknown.annotate({
                  description:
                    'If you know a specific pattern that users might respond to an Amazon Lex request for a slot value, you can provide those utterances to improve accuracy. This is optional. In most cases, Amazon Lex is capable of understanding user utterances.',
                })
                const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                  Schema.is(M0)(input) && Schema.is(M1)(input)
                return Schema.Unknown.pipe(
                  Schema.decodeTo(Schema.declare(isAll), {
                    decode: SchemaGetter.transformEffect((input) =>
                      Effect.all([
                        Schema.decodeUnknownEffect(M0)(input),
                        Schema.decodeUnknownEffect(M1)(input),
                      ]).pipe(
                        Effect.mapError((error) => error.issue),
                        Effect.flatMap((values) => {
                          const merged = values.every(
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
                          )
                            ? Object.assign({}, ...values)
                            : values[0]
                          return isAll(merged)
                            ? Effect.succeed(merged)
                            : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                        }),
                      ),
                    ),
                    encode: SchemaGetter.passthrough({ strict: false }),
                  }),
                )
              })(),
            ),
            waitAndContinueSpecification: Schema.optionalKey(WaitAndContinueSpecificationSchema),
            slotCaptureSetting: Schema.optionalKey(
              (() => {
                const M0 = SlotCaptureSettingSchema
                const M1 = Schema.Unknown.annotate({
                  description:
                    'Specifies the settings that Amazon Lex uses when a slot value is successfully entered by a user.',
                })
                const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                  Schema.is(M0)(input) && Schema.is(M1)(input)
                return Schema.Unknown.pipe(
                  Schema.decodeTo(Schema.declare(isAll), {
                    decode: SchemaGetter.transformEffect((input) =>
                      Effect.all([
                        Schema.decodeUnknownEffect(M0)(input),
                        Schema.decodeUnknownEffect(M1)(input),
                      ]).pipe(
                        Effect.mapError((error) => error.issue),
                        Effect.flatMap((values) => {
                          const merged = values.every(
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
                          )
                            ? Object.assign({}, ...values)
                            : values[0]
                          return isAll(merged)
                            ? Effect.succeed(merged)
                            : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                        }),
                      ),
                    ),
                    encode: SchemaGetter.passthrough({ strict: false }),
                  }),
                )
              })(),
            ),
          }).annotate({
            description:
              'Specifies the elicitation setting details for constituent sub slots of a composite slot.',
          }),
          obfuscationSetting: Schema.optionalKey(
            Schema.Struct({
              obfuscationSettingType: Schema.optionalKey(
                (() => {
                  const M0 = ObfuscationSettingTypeSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'Value that determines whether Amazon Lex obscures slot values in conversation logs. The default is to obscure the values.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({
              description:
                'Determines whether Amazon Lex obscures slot values in conversation logs. ',
            }),
          ),
          multipleValuesSetting: Schema.optionalKey(
            Schema.Struct({
              allowMultipleValues: Schema.optionalKey(
                (() => {
                  const M0 = BooleanSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      '<p>Indicates whether a slot can return multiple values. When <code>true</code>, the slot may return more than one value in a response. When <code>false</code>, the slot returns only a single value.</p> <p>Multi-value slots are only available in the en-US locale. If you set this value to <code>true</code> in any other locale, Amazon Lex throws a <code>ValidationException</code>.</p> <p>If the <code>allowMutlipleValues</code> is not set, the default value is <code>false</code>.</p>',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({ description: 'Indicates whether a slot can return multiple values.' }),
          ),
          subSlotSetting: Schema.optionalKey(
            Schema.Struct({
              expression: Schema.optionalKey(
                (() => {
                  const M0 = SubSlotExpressionSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'The expression text for defining the constituent sub slots in the composite slot using logical AND and OR operators.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              slotSpecifications: Schema.optionalKey(
                (() => {
                  const M0 = SubSlotSpecificationMapSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'Specifications for the constituent sub slots of a composite slot.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({
              description:
                'Specifications for the constituent sub slots and the expression for the composite slot.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateSlotResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdSlots: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          botId: Schema.String.check(
            Schema.isPattern(/^[0-9a-zA-Z]+$/),
            Schema.makeFilter((input) => [...input].length === 10, {
              expected: 'a string of 10 characters',
            }),
          ),
          botVersion: Schema.String.check(
            Schema.isPattern(/^(DRAFT|[0-9]+)$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 5, {
              expected: 'a string of at most 5 characters',
            }),
          ),
          localeId: Schema.String,
          intentId: Schema.String.check(
            Schema.isPattern(/^[0-9a-zA-Z]+$/),
            Schema.makeFilter((input) => [...input].length === 10, {
              expected: 'a string of 10 characters',
            }),
          ),
          maxResults: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
          sortBy: Schema.optionalKey(
            Schema.Struct({
              attribute: Schema.optionalKey(
                (() => {
                  const M0 = SlotSortAttributeSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'The attribute to use to sort the list.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              order: Schema.optionalKey(
                (() => {
                  const M0 = SortOrderSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'The order to sort the list. You can choose ascending or descending.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({ description: 'Specifies attributes for sorting a list of bots.' }),
          ),
          filters: Schema.optionalKey(
            Schema.Array(SlotFilterSchema)
              .check(Schema.isBetweenLength(1, 1))
              .annotate({
                description:
                  'Provides the specification of a filter used to limit the slots in the response to only those that match the filter specification. You can only specify one filter and only one string to filter on.',
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListSlotsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdSlottypes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          botId: Schema.String.check(
            Schema.isPattern(/^[0-9a-zA-Z]+$/),
            Schema.makeFilter((input) => [...input].length === 10, {
              expected: 'a string of 10 characters',
            }),
          ),
          botVersion: Schema.String.check(
            Schema.isPattern(/^DRAFT$/),
            Schema.makeFilter((input) => [...input].length === 5, {
              expected: 'a string of 5 characters',
            }),
          ),
          localeId: Schema.String,
          slotTypeName: Schema.String.check(
            Schema.isPattern(/^([0-9a-zA-Z][_-]?)+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ).annotate({
            description:
              'The name for the slot. A slot type name must be unique within the account.',
          }),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ).annotate({
              description:
                'A description of the slot type. Use the description to help identify the slot type in lists.',
            }),
          ),
          slotTypeValues: Schema.optionalKey(
            Schema.Array(SlotTypeValueSchema)
              .check(Schema.isMinLength(1), Schema.isMaxLength(10000))
              .annotate({
                description:
                  'A list of <code>SlotTypeValue</code> objects that defines the values that the slot type can take. Each value can have a list of synonyms, additional values that help train the machine learning model about the values that it resolves for a slot.',
              }),
          ),
          valueSelectionSetting: Schema.optionalKey(
            Schema.Struct({
              resolutionStrategy: Schema.optionalKey(
                (() => {
                  const M0 = SlotValueResolutionStrategySchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      "<p>Determines the slot resolution strategy that Amazon Lex uses to return slot type values. The field can be set to one of the following values:</p> <ul> <li> <p>OriginalValue - Returns the value entered by the user, if the user value is similar to the slot value.</p> </li> <li> <p>TopResolution - If there is a resolution list for the slot, return the first value in the resolution list as the slot type value. If there is no resolution list, null is returned.</p> </li> </ul> <p>If you don't specify the valueSelectionStrategy, the default is OriginalValue. </p>",
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              regexFilter: Schema.optionalKey(
                (() => {
                  const M0 = SlotValueRegexFilterSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'A regular expression used to validate the value of a slot.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              advancedRecognitionSetting: Schema.optionalKey(
                (() => {
                  const M0 = AdvancedRecognitionSettingSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'Provides settings that enable advanced recognition settings for slot values.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({
              description: 'Contains settings used by Amazon Lex to select a slot value.',
            }),
          ),
          parentSlotTypeSignature: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '<p>The built-in slot type used as a parent of this slot type. When you define a parent slot type, the new slot type has the configuration of the parent slot type.</p> <p>Only <code>AMAZON.AlphaNumeric</code> is supported.</p>',
            }),
          ),
          externalSourceSetting: Schema.optionalKey(
            Schema.Struct({
              grammarSlotTypeSetting: Schema.optionalKey(
                (() => {
                  const M0 = GrammarSlotTypeSettingSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'Settings required for a slot type based on a grammar that you provide.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({
              description:
                "Provides information about the external source of the slot type's definition.",
            }),
          ),
          compositeSlotTypeSetting: Schema.optionalKey(
            Schema.Struct({
              subSlots: Schema.optionalKey(
                (() => {
                  const M0 = SubSlotTypeListSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'Subslots in the composite slot.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({
              description:
                'A composite slot is a combination of two or more slots that capture multiple pieces of information in a single user input.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateSlotTypeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBotsBotIdBotversionsBotVersionBotlocalesLocaleIdSlottypes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          botId: Schema.String.check(
            Schema.isPattern(/^[0-9a-zA-Z]+$/),
            Schema.makeFilter((input) => [...input].length === 10, {
              expected: 'a string of 10 characters',
            }),
          ),
          botVersion: Schema.String.check(
            Schema.isPattern(/^(DRAFT|[0-9]+)$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 5, {
              expected: 'a string of at most 5 characters',
            }),
          ),
          localeId: Schema.String,
          maxResults: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
          sortBy: Schema.optionalKey(
            Schema.Struct({
              attribute: Schema.optionalKey(
                (() => {
                  const M0 = SlotTypeSortAttributeSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'The attribute to use to sort the list of slot types.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              order: Schema.optionalKey(
                (() => {
                  const M0 = SortOrderSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'The order to sort the list. You can say ascending or descending.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({ description: 'Specifies attributes for sorting a list of slot types.' }),
          ),
          filters: Schema.optionalKey(
            Schema.Array(SlotTypeFilterSchema)
              .check(Schema.isBetweenLength(1, 1))
              .annotate({
                description:
                  'Provides the specification of a filter used to limit the slot types in the response to only those that match the filter specification. You can only specify one filter and only one string to filter on.',
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListSlotTypesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBotsBotId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          botId: Schema.String.check(
            Schema.isPattern(/^[0-9a-zA-Z]+$/),
            Schema.makeFilter((input) => [...input].length === 10, {
              expected: 'a string of 10 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeBotResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBotsBotId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          botId: Schema.String.check(
            Schema.isPattern(/^[0-9a-zA-Z]+$/),
            Schema.makeFilter((input) => [...input].length === 10, {
              expected: 'a string of 10 characters',
            }),
          ),
          botName: Schema.String.check(
            Schema.isPattern(/^([0-9a-zA-Z][_-]?)+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ).annotate({
            description:
              'The new name of the bot. The name must be unique in the account that creates the bot.',
          }),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ).annotate({ description: 'A description of the bot.' }),
          ),
          roleArn: Schema.String.check(
            Schema.isPattern(/^arn:aws:iam::[0-9]{12}:role\/.*$/),
            Schema.makeFilter((input) => [...input].length >= 32, {
              expected: 'a string of at least 32 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ).annotate({
            description:
              'The Amazon Resource Name (ARN) of an IAM role that has permissions to access the bot.',
          }),
          dataPrivacy: Schema.Struct({
            childDirected: Schema.optionalKey(
              (() => {
                const M0 = ChildDirectedSchema
                const M1 = Schema.Unknown.annotate({
                  description:
                    'For each Amazon Lex bot created with the Amazon Lex Model Building Service, you must specify whether your use of Amazon Lex is related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to the Children\'s Online Privacy Protection Act (COPPA) by specifying <code>true</code> or <code>false</code> in the <code>childDirected</code> field. By specifying <code>true</code> in the <code>childDirected</code> field, you confirm that your use of Amazon Lex <b>is</b> related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA. By specifying <code>false</code> in the <code>childDirected</code> field, you confirm that your use of Amazon Lex <b>is not</b> related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA. You may not specify a default value for the <code>childDirected</code> field that does not accurately reflect whether your use of Amazon Lex is related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA. If your use of Amazon Lex relates to a website, program, or other application that is directed in whole or in part, to children under age 13, you must obtain any required verifiable parental consent under COPPA. For information regarding the use of Amazon Lex in connection with websites, programs, or other applications that are directed or targeted, in whole or in part, to children under age 13, see the <a href="https://aws.amazon.com/lex/faqs#data-security">Amazon Lex FAQ</a>.',
                })
                const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                  Schema.is(M0)(input) && Schema.is(M1)(input)
                return Schema.Unknown.pipe(
                  Schema.decodeTo(Schema.declare(isAll), {
                    decode: SchemaGetter.transformEffect((input) =>
                      Effect.all([
                        Schema.decodeUnknownEffect(M0)(input),
                        Schema.decodeUnknownEffect(M1)(input),
                      ]).pipe(
                        Effect.mapError((error) => error.issue),
                        Effect.flatMap((values) => {
                          const merged = values.every(
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
                          )
                            ? Object.assign({}, ...values)
                            : values[0]
                          return isAll(merged)
                            ? Effect.succeed(merged)
                            : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                        }),
                      ),
                    ),
                    encode: SchemaGetter.passthrough({ strict: false }),
                  }),
                )
              })(),
            ),
          }).annotate({
            description:
              'By default, data stored by Amazon Lex is encrypted. The <code>DataPrivacy</code> structure provides settings that determine how Amazon Lex handles special cases of securing the data for your bot. ',
          }),
          idleSessionTTLInSeconds: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(60),
            Schema.isLessThanOrEqualTo(86400),
          ).annotate({
            description:
              "<p>The time, in seconds, that Amazon Lex should keep information about a user's conversation with the bot.</p> <p>A user interaction remains active for the amount of time specified. If no conversation occurs during this time, the session expires and Amazon Lex deletes any data provided before the timeout.</p> <p>You can specify between 60 (1 minute) and 86,400 (24 hours) seconds.</p>",
          }),
          botType: Schema.optionalKey(
            Schema.Literals(['Bot', 'BotNetwork']).annotate({
              description: 'The type of the bot to be updated.',
            }),
          ),
          botMembers: Schema.optionalKey(
            Schema.Array(BotMemberSchema)
              .check(Schema.isMinLength(0), Schema.isMaxLength(10))
              .annotate({
                description:
                  'The list of bot members in the network associated with the update action.',
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateBotResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBotsBotId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          botId: Schema.String.check(
            Schema.isPattern(/^[0-9a-zA-Z]+$/),
            Schema.makeFilter((input) => [...input].length === 10, {
              expected: 'a string of 10 characters',
            }),
          ),
          skipResourceInUseCheck: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteBotResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBotsBotIdBotaliasesBotAliasId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          botAliasId: Schema.String.check(
            Schema.isPattern(/^(\bTSTALIASID\b|[0-9a-zA-Z]+)$/),
            Schema.makeFilter((input) => [...input].length === 10, {
              expected: 'a string of 10 characters',
            }),
          ),
          botId: Schema.String.check(
            Schema.isPattern(/^[0-9a-zA-Z]+$/),
            Schema.makeFilter((input) => [...input].length === 10, {
              expected: 'a string of 10 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeBotAliasResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBotsBotIdBotaliasesBotAliasId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          botAliasId: Schema.String.check(
            Schema.isPattern(/^(\bTSTALIASID\b|[0-9a-zA-Z]+)$/),
            Schema.makeFilter((input) => [...input].length === 10, {
              expected: 'a string of 10 characters',
            }),
          ),
          botId: Schema.String.check(
            Schema.isPattern(/^[0-9a-zA-Z]+$/),
            Schema.makeFilter((input) => [...input].length === 10, {
              expected: 'a string of 10 characters',
            }),
          ),
          botAliasName: Schema.String.check(
            Schema.isPattern(/^([0-9a-zA-Z][_-]?)+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ).annotate({ description: 'The new name to assign to the bot alias.' }),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ).annotate({ description: 'The new description to assign to the bot alias.' }),
          ),
          botVersion: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(DRAFT|[0-9]+)$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 5, {
                expected: 'a string of at most 5 characters',
              }),
            ).annotate({ description: 'The new bot version to assign to the bot alias.' }),
          ),
          botAliasLocaleSettings: Schema.optionalKey(
            Schema.Record(Schema.String, BotAliasLocaleSettingsSchema).annotate({
              description: 'The new Lambda functions to use in each locale for the bot alias.',
            }),
          ),
          conversationLogSettings: Schema.optionalKey(
            Schema.Struct({
              textLogSettings: Schema.optionalKey(
                (() => {
                  const M0 = TextLogSettingsListSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'The Amazon CloudWatch Logs settings for logging text and metadata.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              audioLogSettings: Schema.optionalKey(
                (() => {
                  const M0 = AudioLogSettingsListSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'The Amazon S3 settings for logging audio to an S3 bucket.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({
              description:
                'Configures conversation logging that saves audio, text, and metadata for the conversations with your users.',
            }),
          ),
          sentimentAnalysisSettings: Schema.optionalKey(
            Schema.Struct({
              detectSentiment: Schema.optionalKey(
                (() => {
                  const M0 = BooleanSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'Sets whether Amazon Lex uses Amazon Comprehend to detect the sentiment of user utterances.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({
              description:
                'Determines whether Amazon Lex will use Amazon Comprehend to detect the sentiment of user utterances.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateBotAliasResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBotsBotIdBotaliasesBotAliasId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          botAliasId: Schema.String.check(
            Schema.isPattern(/^(\bTSTALIASID\b|[0-9a-zA-Z]+)$/),
            Schema.makeFilter((input) => [...input].length === 10, {
              expected: 'a string of 10 characters',
            }),
          ),
          botId: Schema.String.check(
            Schema.isPattern(/^[0-9a-zA-Z]+$/),
            Schema.makeFilter((input) => [...input].length === 10, {
              expected: 'a string of 10 characters',
            }),
          ),
          skipResourceInUseCheck: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteBotAliasResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBotsBotIdBotversionsBotVersion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          botId: Schema.String.check(
            Schema.isPattern(/^[0-9a-zA-Z]+$/),
            Schema.makeFilter((input) => [...input].length === 10, {
              expected: 'a string of 10 characters',
            }),
          ),
          botVersion: Schema.String.check(
            Schema.isPattern(/^[0-9]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 5, {
              expected: 'a string of at most 5 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeBotVersionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBotsBotIdBotversionsBotVersion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          botId: Schema.String.check(
            Schema.isPattern(/^[0-9a-zA-Z]+$/),
            Schema.makeFilter((input) => [...input].length === 10, {
              expected: 'a string of 10 characters',
            }),
          ),
          botVersion: Schema.String.check(
            Schema.isPattern(/^[0-9]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 5, {
              expected: 'a string of at most 5 characters',
            }),
          ),
          skipResourceInUseCheck: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteBotVersionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabulary: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          botId: Schema.String.check(
            Schema.isPattern(/^[0-9a-zA-Z]+$/),
            Schema.makeFilter((input) => [...input].length === 10, {
              expected: 'a string of 10 characters',
            }),
          ),
          botVersion: Schema.String.check(
            Schema.isPattern(/^DRAFT$/),
            Schema.makeFilter((input) => [...input].length === 5, {
              expected: 'a string of 5 characters',
            }),
          ),
          localeId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteCustomVocabularyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          intentId: Schema.String.check(
            Schema.isPattern(/^[0-9a-zA-Z]+$/),
            Schema.makeFilter((input) => [...input].length === 10, {
              expected: 'a string of 10 characters',
            }),
          ),
          botId: Schema.String.check(
            Schema.isPattern(/^[0-9a-zA-Z]+$/),
            Schema.makeFilter((input) => [...input].length === 10, {
              expected: 'a string of 10 characters',
            }),
          ),
          botVersion: Schema.String.check(
            Schema.isPattern(/^(DRAFT|[0-9]+)$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 5, {
              expected: 'a string of at most 5 characters',
            }),
          ),
          localeId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeIntentResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          intentId: Schema.String.check(
            Schema.isPattern(/^[0-9a-zA-Z]+$/),
            Schema.makeFilter((input) => [...input].length === 10, {
              expected: 'a string of 10 characters',
            }),
          ),
          botId: Schema.String.check(
            Schema.isPattern(/^[0-9a-zA-Z]+$/),
            Schema.makeFilter((input) => [...input].length === 10, {
              expected: 'a string of 10 characters',
            }),
          ),
          botVersion: Schema.String.check(
            Schema.isPattern(/^DRAFT$/),
            Schema.makeFilter((input) => [...input].length === 5, {
              expected: 'a string of 5 characters',
            }),
          ),
          localeId: Schema.String,
          intentName: Schema.String.check(
            Schema.isPattern(/^([0-9a-zA-Z][_-]?)+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ).annotate({ description: 'The new name for the intent.' }),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ).annotate({ description: 'The new description of the intent.' }),
          ),
          parentIntentSignature: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The signature of the new built-in intent to use as the parent of this intent.',
            }),
          ),
          sampleUtterances: Schema.optionalKey(
            Schema.Array(SampleUtteranceSchema).annotate({
              description: 'New utterances used to invoke the intent.',
            }),
          ),
          dialogCodeHook: Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.optionalKey(
                (() => {
                  const M0 = BooleanSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'Enables the dialog code hook so that it processes user requests.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({
              description:
                'Settings that determine the Lambda function that Amazon Lex uses for processing user responses.',
            }),
          ),
          fulfillmentCodeHook: Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.optionalKey(
                (() => {
                  const M0 = BooleanSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'Indicates whether a Lambda function should be invoked to fulfill a specific intent.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              postFulfillmentStatusSpecification: Schema.optionalKey(
                (() => {
                  const M0 = PostFulfillmentStatusSpecificationSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'Provides settings for messages sent to the user for after the Lambda fulfillment function completes. Post-fulfillment messages can be sent for both streaming and non-streaming conversations.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              fulfillmentUpdatesSpecification: Schema.optionalKey(
                (() => {
                  const M0 = FulfillmentUpdatesSpecificationSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'Provides settings for update messages sent to the user for long-running Lambda fulfillment functions. Fulfillment updates can be used only with streaming conversations.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              active: Schema.optionalKey(
                (() => {
                  const M0 = BoxedBooleanSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      "Determines whether the fulfillment code hook is used. When <code>active</code> is false, the code hook doesn't run.",
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({
              description:
                'Determines if a Lambda function should be invoked for a specific intent.',
            }),
          ),
          slotPriorities: Schema.optionalKey(
            Schema.Array(SlotPrioritySchema).annotate({
              description:
                'A new list of slots and their priorities that are contained by the intent.',
            }),
          ),
          intentConfirmationSetting: Schema.optionalKey(
            Schema.Struct({
              promptSpecification: Schema.optionalKey(
                (() => {
                  const M0 = PromptSpecificationSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      '<p>Prompts the user to confirm the intent. This question should have a yes or no answer.</p> <p>Amazon Lex uses this prompt to ensure that the user acknowledges that the intent is ready for fulfillment. For example, with the <code>OrderPizza</code> intent, you might want to confirm that the order is correct before placing it. For other intents, such as intents that simply respond to user questions, you might not need to ask the user for confirmation before providing the information. </p>',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              declinationResponse: Schema.optionalKey(
                (() => {
                  const M0 = ResponseSpecificationSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'When the user answers "no" to the question defined in <code>promptSpecification</code>, Amazon Lex responds with this response to acknowledge that the intent was canceled. ',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              active: Schema.optionalKey(
                (() => {
                  const M0 = BoxedBooleanSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      "Specifies whether the intent's confirmation is sent to the user. When this field is false, confirmation and declination responses aren't sent. If the <code>active</code> field isn't specified, the default is true.",
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              confirmationResponse: Schema.optionalKey(ResponseSpecificationSchema),
              confirmationNextStep: Schema.optionalKey(
                (() => {
                  const M0 = DialogStateSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'Specifies the next step that the bot executes when the customer confirms the intent.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              confirmationConditional: Schema.optionalKey(
                (() => {
                  const M0 = ConditionalSpecificationSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'A list of conditional branches to evaluate after the intent is closed.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              declinationNextStep: Schema.optionalKey(
                (() => {
                  const M0 = DialogStateSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'Specifies the next step that the bot executes when the customer declines the intent.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              declinationConditional: Schema.optionalKey(
                (() => {
                  const M0 = ConditionalSpecificationSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'A list of conditional branches to evaluate after the intent is declined.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              failureResponse: Schema.optionalKey(ResponseSpecificationSchema),
              failureNextStep: Schema.optionalKey(
                (() => {
                  const M0 = DialogStateSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'The next step to take in the conversation if the confirmation step fails.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              failureConditional: Schema.optionalKey(ConditionalSpecificationSchema),
              codeHook: Schema.optionalKey(
                (() => {
                  const M0 = DialogCodeHookInvocationSettingSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      "The <code>DialogCodeHookInvocationSetting</code> object associated with intent's confirmation step. The dialog code hook is triggered based on these invocation settings when the confirmation next step or declination next step or failure next step is <code>InvokeDialogCodeHook</code>. ",
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              elicitationCodeHook: Schema.optionalKey(
                (() => {
                  const M0 = ElicitationCodeHookInvocationSettingSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'The <code>DialogCodeHookInvocationSetting</code> used when the code hook is invoked during confirmation prompt retries.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({
              description:
                'Provides a prompt for making sure that the user is ready for the intent to be fulfilled.',
            }),
          ),
          intentClosingSetting: Schema.optionalKey(
            Schema.Struct({
              closingResponse: Schema.optionalKey(
                (() => {
                  const M0 = ResponseSpecificationSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'The response that Amazon Lex sends to the user when the intent is complete.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              active: Schema.optionalKey(
                (() => {
                  const M0 = BoxedBooleanSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      "Specifies whether an intent's closing response is used. When this field is false, the closing response isn't sent to the user. If the <code>active</code> field isn't specified, the default is true.",
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              nextStep: Schema.optionalKey(
                (() => {
                  const M0 = DialogStateSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      "Specifies the next step that the bot executes after playing the intent's closing response.",
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              conditional: Schema.optionalKey(
                (() => {
                  const M0 = ConditionalSpecificationSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      "A list of conditional branches associated with the intent's closing response. These branches are executed when the <code>nextStep</code> attribute is set to <code>EvalutateConditional</code>.",
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({
              description:
                'Provides a statement the Amazon Lex conveys to the user when the intent is successfully fulfilled.',
            }),
          ),
          inputContexts: Schema.optionalKey(
            Schema.Array(InputContextSchema)
              .check(Schema.isMinLength(0), Schema.isMaxLength(5))
              .annotate({
                description:
                  'A new list of contexts that must be active in order for Amazon Lex to consider the intent.',
              }),
          ),
          outputContexts: Schema.optionalKey(
            Schema.Array(OutputContextSchema)
              .check(Schema.isMinLength(0), Schema.isMaxLength(10))
              .annotate({
                description:
                  'A new list of contexts that Amazon Lex activates when the intent is fulfilled.',
              }),
          ),
          kendraConfiguration: Schema.optionalKey(
            Schema.Struct({
              kendraIndex: Schema.optionalKey(
                (() => {
                  const M0 = KendraIndexArnSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'The Amazon Resource Name (ARN) of the Amazon Kendra index that you want the AMAZON.KendraSearchIntent intent to search. The index must be in the same account and Region as the Amazon Lex bot.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              queryFilterStringEnabled: Schema.optionalKey(
                (() => {
                  const M0 = BooleanSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'Determines whether the AMAZON.KendraSearchIntent intent uses a custom query string to query the Amazon Kendra index.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              queryFilterString: Schema.optionalKey(
                (() => {
                  const M0 = QueryFilterStringSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'A query filter that Amazon Lex sends to Amazon Kendra to filter the response from a query. The filter is in the format defined by Amazon Kendra. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/filtering.html">Filtering queries</a>.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({
              description:
                "Provides configuration information for the AMAZON.KendraSearchIntent intent. When you use this intent, Amazon Lex searches the specified Amazon Kendra index and returns documents from the index that match the user's utterance.",
            }),
          ),
          initialResponseSetting: Schema.optionalKey(
            Schema.Struct({
              initialResponse: Schema.optionalKey(ResponseSpecificationSchema),
              nextStep: Schema.optionalKey(
                (() => {
                  const M0 = DialogStateSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'The next step in the conversation.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              conditional: Schema.optionalKey(ConditionalSpecificationSchema),
              codeHook: Schema.optionalKey(DialogCodeHookInvocationSettingSchema),
            }).annotate({
              description:
                'Configuration setting for a response sent to the user before Amazon Lex starts eliciting slots.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateIntentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          intentId: Schema.String.check(
            Schema.isPattern(/^[0-9a-zA-Z]+$/),
            Schema.makeFilter((input) => [...input].length === 10, {
              expected: 'a string of 10 characters',
            }),
          ),
          botId: Schema.String.check(
            Schema.isPattern(/^[0-9a-zA-Z]+$/),
            Schema.makeFilter((input) => [...input].length === 10, {
              expected: 'a string of 10 characters',
            }),
          ),
          botVersion: Schema.String.check(
            Schema.isPattern(/^DRAFT$/),
            Schema.makeFilter((input) => [...input].length === 5, {
              expected: 'a string of 5 characters',
            }),
          ),
          localeId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdSlotsSlotId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slotId: Schema.String.check(
            Schema.isPattern(/^[0-9a-zA-Z]+$/),
            Schema.makeFilter((input) => [...input].length === 10, {
              expected: 'a string of 10 characters',
            }),
          ),
          botId: Schema.String.check(
            Schema.isPattern(/^[0-9a-zA-Z]+$/),
            Schema.makeFilter((input) => [...input].length === 10, {
              expected: 'a string of 10 characters',
            }),
          ),
          botVersion: Schema.String.check(
            Schema.isPattern(/^(DRAFT|[0-9]+)$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 5, {
              expected: 'a string of at most 5 characters',
            }),
          ),
          localeId: Schema.String,
          intentId: Schema.String.check(
            Schema.isPattern(/^[0-9a-zA-Z]+$/),
            Schema.makeFilter((input) => [...input].length === 10, {
              expected: 'a string of 10 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeSlotResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdSlotsSlotId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slotId: Schema.String.check(
            Schema.isPattern(/^[0-9a-zA-Z]+$/),
            Schema.makeFilter((input) => [...input].length === 10, {
              expected: 'a string of 10 characters',
            }),
          ),
          botId: Schema.String.check(
            Schema.isPattern(/^[0-9a-zA-Z]+$/),
            Schema.makeFilter((input) => [...input].length === 10, {
              expected: 'a string of 10 characters',
            }),
          ),
          botVersion: Schema.String.check(
            Schema.isPattern(/^DRAFT$/),
            Schema.makeFilter((input) => [...input].length === 5, {
              expected: 'a string of 5 characters',
            }),
          ),
          localeId: Schema.String,
          intentId: Schema.String.check(
            Schema.isPattern(/^[0-9a-zA-Z]+$/),
            Schema.makeFilter((input) => [...input].length === 10, {
              expected: 'a string of 10 characters',
            }),
          ),
          slotName: Schema.String.check(
            Schema.isPattern(/^([0-9a-zA-Z][_-]?)+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ).annotate({ description: 'The new name for the slot.' }),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ).annotate({ description: 'The new description for the slot.' }),
          ),
          slotTypeId: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^((AMAZON\.)[a-zA-Z_]+?|[0-9a-zA-Z]+)$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 25, {
                expected: 'a string of at most 25 characters',
              }),
            ).annotate({
              description:
                'The unique identifier of the new slot type to associate with this slot. ',
            }),
          ),
          valueElicitationSetting: Schema.Struct({
            defaultValueSpecification: Schema.optionalKey(
              (() => {
                const M0 = SlotDefaultValueSpecificationSchema
                const M1 = Schema.Unknown.annotate({
                  description:
                    "A list of default values for a slot. Default values are used when Amazon Lex hasn't determined a value for a slot. You can specify default values from context variables, session attributes, and defined values.",
                })
                const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                  Schema.is(M0)(input) && Schema.is(M1)(input)
                return Schema.Unknown.pipe(
                  Schema.decodeTo(Schema.declare(isAll), {
                    decode: SchemaGetter.transformEffect((input) =>
                      Effect.all([
                        Schema.decodeUnknownEffect(M0)(input),
                        Schema.decodeUnknownEffect(M1)(input),
                      ]).pipe(
                        Effect.mapError((error) => error.issue),
                        Effect.flatMap((values) => {
                          const merged = values.every(
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
                          )
                            ? Object.assign({}, ...values)
                            : values[0]
                          return isAll(merged)
                            ? Effect.succeed(merged)
                            : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                        }),
                      ),
                    ),
                    encode: SchemaGetter.passthrough({ strict: false }),
                  }),
                )
              })(),
            ),
            slotConstraint: Schema.optionalKey(
              (() => {
                const M0 = SlotConstraintSchema
                const M1 = Schema.Unknown.annotate({
                  description: 'Specifies whether the slot is required or optional.',
                })
                const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                  Schema.is(M0)(input) && Schema.is(M1)(input)
                return Schema.Unknown.pipe(
                  Schema.decodeTo(Schema.declare(isAll), {
                    decode: SchemaGetter.transformEffect((input) =>
                      Effect.all([
                        Schema.decodeUnknownEffect(M0)(input),
                        Schema.decodeUnknownEffect(M1)(input),
                      ]).pipe(
                        Effect.mapError((error) => error.issue),
                        Effect.flatMap((values) => {
                          const merged = values.every(
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
                          )
                            ? Object.assign({}, ...values)
                            : values[0]
                          return isAll(merged)
                            ? Effect.succeed(merged)
                            : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                        }),
                      ),
                    ),
                    encode: SchemaGetter.passthrough({ strict: false }),
                  }),
                )
              })(),
            ),
            promptSpecification: Schema.optionalKey(
              (() => {
                const M0 = PromptSpecificationSchema
                const M1 = Schema.Unknown.annotate({
                  description:
                    'The prompt that Amazon Lex uses to elicit the slot value from the user.',
                })
                const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                  Schema.is(M0)(input) && Schema.is(M1)(input)
                return Schema.Unknown.pipe(
                  Schema.decodeTo(Schema.declare(isAll), {
                    decode: SchemaGetter.transformEffect((input) =>
                      Effect.all([
                        Schema.decodeUnknownEffect(M0)(input),
                        Schema.decodeUnknownEffect(M1)(input),
                      ]).pipe(
                        Effect.mapError((error) => error.issue),
                        Effect.flatMap((values) => {
                          const merged = values.every(
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
                          )
                            ? Object.assign({}, ...values)
                            : values[0]
                          return isAll(merged)
                            ? Effect.succeed(merged)
                            : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                        }),
                      ),
                    ),
                    encode: SchemaGetter.passthrough({ strict: false }),
                  }),
                )
              })(),
            ),
            sampleUtterances: Schema.optionalKey(
              (() => {
                const M0 = SampleUtterancesListSchema
                const M1 = Schema.Unknown.annotate({
                  description:
                    'If you know a specific pattern that users might respond to an Amazon Lex request for a slot value, you can provide those utterances to improve accuracy. This is optional. In most cases, Amazon Lex is capable of understanding user utterances.',
                })
                const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                  Schema.is(M0)(input) && Schema.is(M1)(input)
                return Schema.Unknown.pipe(
                  Schema.decodeTo(Schema.declare(isAll), {
                    decode: SchemaGetter.transformEffect((input) =>
                      Effect.all([
                        Schema.decodeUnknownEffect(M0)(input),
                        Schema.decodeUnknownEffect(M1)(input),
                      ]).pipe(
                        Effect.mapError((error) => error.issue),
                        Effect.flatMap((values) => {
                          const merged = values.every(
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
                          )
                            ? Object.assign({}, ...values)
                            : values[0]
                          return isAll(merged)
                            ? Effect.succeed(merged)
                            : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                        }),
                      ),
                    ),
                    encode: SchemaGetter.passthrough({ strict: false }),
                  }),
                )
              })(),
            ),
            waitAndContinueSpecification: Schema.optionalKey(WaitAndContinueSpecificationSchema),
            slotCaptureSetting: Schema.optionalKey(
              (() => {
                const M0 = SlotCaptureSettingSchema
                const M1 = Schema.Unknown.annotate({
                  description:
                    'Specifies the settings that Amazon Lex uses when a slot value is successfully entered by a user.',
                })
                const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                  Schema.is(M0)(input) && Schema.is(M1)(input)
                return Schema.Unknown.pipe(
                  Schema.decodeTo(Schema.declare(isAll), {
                    decode: SchemaGetter.transformEffect((input) =>
                      Effect.all([
                        Schema.decodeUnknownEffect(M0)(input),
                        Schema.decodeUnknownEffect(M1)(input),
                      ]).pipe(
                        Effect.mapError((error) => error.issue),
                        Effect.flatMap((values) => {
                          const merged = values.every(
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
                          )
                            ? Object.assign({}, ...values)
                            : values[0]
                          return isAll(merged)
                            ? Effect.succeed(merged)
                            : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                        }),
                      ),
                    ),
                    encode: SchemaGetter.passthrough({ strict: false }),
                  }),
                )
              })(),
            ),
          }).annotate({
            description:
              'Specifies the elicitation setting details for constituent sub slots of a composite slot.',
          }),
          obfuscationSetting: Schema.optionalKey(
            Schema.Struct({
              obfuscationSettingType: Schema.optionalKey(
                (() => {
                  const M0 = ObfuscationSettingTypeSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'Value that determines whether Amazon Lex obscures slot values in conversation logs. The default is to obscure the values.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({
              description:
                'Determines whether Amazon Lex obscures slot values in conversation logs. ',
            }),
          ),
          multipleValuesSetting: Schema.optionalKey(
            Schema.Struct({
              allowMultipleValues: Schema.optionalKey(
                (() => {
                  const M0 = BooleanSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      '<p>Indicates whether a slot can return multiple values. When <code>true</code>, the slot may return more than one value in a response. When <code>false</code>, the slot returns only a single value.</p> <p>Multi-value slots are only available in the en-US locale. If you set this value to <code>true</code> in any other locale, Amazon Lex throws a <code>ValidationException</code>.</p> <p>If the <code>allowMutlipleValues</code> is not set, the default value is <code>false</code>.</p>',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({ description: 'Indicates whether a slot can return multiple values.' }),
          ),
          subSlotSetting: Schema.optionalKey(
            Schema.Struct({
              expression: Schema.optionalKey(
                (() => {
                  const M0 = SubSlotExpressionSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'The expression text for defining the constituent sub slots in the composite slot using logical AND and OR operators.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              slotSpecifications: Schema.optionalKey(
                (() => {
                  const M0 = SubSlotSpecificationMapSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'Specifications for the constituent sub slots of a composite slot.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({
              description:
                'Specifications for the constituent sub slots and the expression for the composite slot.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateSlotResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBotsBotIdBotversionsBotVersionBotlocalesLocaleIdIntentsIntentIdSlotsSlotId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slotId: Schema.String.check(
            Schema.isPattern(/^[0-9a-zA-Z]+$/),
            Schema.makeFilter((input) => [...input].length === 10, {
              expected: 'a string of 10 characters',
            }),
          ),
          botId: Schema.String.check(
            Schema.isPattern(/^[0-9a-zA-Z]+$/),
            Schema.makeFilter((input) => [...input].length === 10, {
              expected: 'a string of 10 characters',
            }),
          ),
          botVersion: Schema.String.check(
            Schema.isPattern(/^DRAFT$/),
            Schema.makeFilter((input) => [...input].length === 5, {
              expected: 'a string of 5 characters',
            }),
          ),
          localeId: Schema.String,
          intentId: Schema.String.check(
            Schema.isPattern(/^[0-9a-zA-Z]+$/),
            Schema.makeFilter((input) => [...input].length === 10, {
              expected: 'a string of 10 characters',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBotsBotIdBotversionsBotVersionBotlocalesLocaleIdSlottypesSlotTypeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slotTypeId: Schema.String.check(
            Schema.isPattern(/^[0-9a-zA-Z]+$/),
            Schema.makeFilter((input) => [...input].length === 10, {
              expected: 'a string of 10 characters',
            }),
          ),
          botId: Schema.String.check(
            Schema.isPattern(/^[0-9a-zA-Z]+$/),
            Schema.makeFilter((input) => [...input].length === 10, {
              expected: 'a string of 10 characters',
            }),
          ),
          botVersion: Schema.String.check(
            Schema.isPattern(/^(DRAFT|[0-9]+)$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 5, {
              expected: 'a string of at most 5 characters',
            }),
          ),
          localeId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeSlotTypeResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdSlottypesSlotTypeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slotTypeId: Schema.String.check(
            Schema.isPattern(/^[0-9a-zA-Z]+$/),
            Schema.makeFilter((input) => [...input].length === 10, {
              expected: 'a string of 10 characters',
            }),
          ),
          botId: Schema.String.check(
            Schema.isPattern(/^[0-9a-zA-Z]+$/),
            Schema.makeFilter((input) => [...input].length === 10, {
              expected: 'a string of 10 characters',
            }),
          ),
          botVersion: Schema.String.check(
            Schema.isPattern(/^DRAFT$/),
            Schema.makeFilter((input) => [...input].length === 5, {
              expected: 'a string of 5 characters',
            }),
          ),
          localeId: Schema.String,
          slotTypeName: Schema.String.check(
            Schema.isPattern(/^([0-9a-zA-Z][_-]?)+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ).annotate({ description: 'The new name of the slot type.' }),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ).annotate({ description: 'The new description of the slot type.' }),
          ),
          slotTypeValues: Schema.optionalKey(
            Schema.Array(SlotTypeValueSchema)
              .check(Schema.isMinLength(1), Schema.isMaxLength(10000))
              .annotate({
                description:
                  'A new list of values and their optional synonyms that define the values that the slot type can take.',
              }),
          ),
          valueSelectionSetting: Schema.optionalKey(
            Schema.Struct({
              resolutionStrategy: Schema.optionalKey(
                (() => {
                  const M0 = SlotValueResolutionStrategySchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      "<p>Determines the slot resolution strategy that Amazon Lex uses to return slot type values. The field can be set to one of the following values:</p> <ul> <li> <p>OriginalValue - Returns the value entered by the user, if the user value is similar to the slot value.</p> </li> <li> <p>TopResolution - If there is a resolution list for the slot, return the first value in the resolution list as the slot type value. If there is no resolution list, null is returned.</p> </li> </ul> <p>If you don't specify the valueSelectionStrategy, the default is OriginalValue. </p>",
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              regexFilter: Schema.optionalKey(
                (() => {
                  const M0 = SlotValueRegexFilterSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'A regular expression used to validate the value of a slot.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              advancedRecognitionSetting: Schema.optionalKey(
                (() => {
                  const M0 = AdvancedRecognitionSettingSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'Provides settings that enable advanced recognition settings for slot values.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({
              description: 'Contains settings used by Amazon Lex to select a slot value.',
            }),
          ),
          parentSlotTypeSignature: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The new built-in slot type that should be used as the parent of this slot type.',
            }),
          ),
          externalSourceSetting: Schema.optionalKey(
            Schema.Struct({
              grammarSlotTypeSetting: Schema.optionalKey(
                (() => {
                  const M0 = GrammarSlotTypeSettingSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'Settings required for a slot type based on a grammar that you provide.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({
              description:
                "Provides information about the external source of the slot type's definition.",
            }),
          ),
          compositeSlotTypeSetting: Schema.optionalKey(
            Schema.Struct({
              subSlots: Schema.optionalKey(
                (() => {
                  const M0 = SubSlotTypeListSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'Subslots in the composite slot.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({
              description:
                'A composite slot is a combination of two or more slots that capture multiple pieces of information in a single user input.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateSlotTypeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBotsBotIdBotversionsBotVersionBotlocalesLocaleIdSlottypesSlotTypeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slotTypeId: Schema.String.check(
            Schema.isPattern(/^[0-9a-zA-Z]+$/),
            Schema.makeFilter((input) => [...input].length === 10, {
              expected: 'a string of 10 characters',
            }),
          ),
          botId: Schema.String.check(
            Schema.isPattern(/^[0-9a-zA-Z]+$/),
            Schema.makeFilter((input) => [...input].length === 10, {
              expected: 'a string of 10 characters',
            }),
          ),
          botVersion: Schema.String.check(
            Schema.isPattern(/^DRAFT$/),
            Schema.makeFilter((input) => [...input].length === 5, {
              expected: 'a string of 5 characters',
            }),
          ),
          localeId: Schema.String,
          skipResourceInUseCheck: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBotsBotIdUtterances: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          botId: Schema.String.check(
            Schema.isPattern(/^[0-9a-zA-Z]+$/),
            Schema.makeFilter((input) => [...input].length === 10, {
              expected: 'a string of 10 characters',
            }),
          ),
          localeId: Schema.optionalKey(Schema.String),
          sessionId: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[0-9a-zA-Z._:-]+/),
              Schema.makeFilter((input) => [...input].length >= 2, {
                expected: 'a string of at least 2 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteUtterancesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsBotRecommendationId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            botId: Schema.String.check(
              Schema.isPattern(/^[0-9a-zA-Z]+$/),
              Schema.makeFilter((input) => [...input].length === 10, {
                expected: 'a string of 10 characters',
              }),
            ),
            botVersion: Schema.String.check(
              Schema.isPattern(/^DRAFT$/),
              Schema.makeFilter((input) => [...input].length === 5, {
                expected: 'a string of 5 characters',
              }),
            ),
            localeId: Schema.String,
            botRecommendationId: Schema.String.check(
              Schema.isPattern(/^[0-9a-zA-Z]+$/),
              Schema.makeFilter((input) => [...input].length === 10, {
                expected: 'a string of 10 characters',
              }),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(DescribeBotRecommendationResponseSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsBotRecommendationId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            botId: Schema.String.check(
              Schema.isPattern(/^[0-9a-zA-Z]+$/),
              Schema.makeFilter((input) => [...input].length === 10, {
                expected: 'a string of 10 characters',
              }),
            ),
            botVersion: Schema.String.check(
              Schema.isPattern(/^DRAFT$/),
              Schema.makeFilter((input) => [...input].length === 5, {
                expected: 'a string of 5 characters',
              }),
            ),
            localeId: Schema.String,
            botRecommendationId: Schema.String.check(
              Schema.isPattern(/^[0-9a-zA-Z]+$/),
              Schema.makeFilter((input) => [...input].length === 10, {
                expected: 'a string of 10 characters',
              }),
            ),
            encryptionSetting: Schema.Struct({
              kmsKeyArn: Schema.optionalKey(
                (() => {
                  const M0 = KmsKeyArnSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'The KMS key ARN used to encrypt the metadata associated with the bot recommendation.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              botLocaleExportPassword: Schema.optionalKey(
                (() => {
                  const M0 = FilePasswordSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'The password used to encrypt the recommended bot recommendation file.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              associatedTranscriptsPassword: Schema.optionalKey(
                (() => {
                  const M0 = FilePasswordSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'The password used to encrypt the associated transcript file.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({
              description:
                'The object representing the passwords that were used to encrypt the data related to the bot recommendation, as well as the KMS key ARN used to encrypt the associated metadata.',
            }),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(UpdateBotRecommendationResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabularyDEFAULTMetadata: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          botId: Schema.String.check(
            Schema.isPattern(/^[0-9a-zA-Z]+$/),
            Schema.makeFilter((input) => [...input].length === 10, {
              expected: 'a string of 10 characters',
            }),
          ),
          botVersion: Schema.String.check(
            Schema.isPattern(/^(DRAFT|[0-9]+)$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 5, {
              expected: 'a string of at most 5 characters',
            }),
          ),
          localeId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeCustomVocabularyMetadataResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBotsBotIdAggregatedutterances: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          botId: Schema.String.check(
            Schema.isPattern(/^[0-9a-zA-Z]+$/),
            Schema.makeFilter((input) => [...input].length === 10, {
              expected: 'a string of 10 characters',
            }),
          ),
          maxResults: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
          botAliasId: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(\bTSTALIASID\b|[0-9a-zA-Z]+)$/),
              Schema.makeFilter((input) => [...input].length === 10, {
                expected: 'a string of 10 characters',
              }),
            ).annotate({
              description:
                "The identifier of the bot alias associated with this request. If you specify the bot alias, you can't specify the bot version.",
            }),
          ),
          botVersion: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(DRAFT|[0-9]+)$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 5, {
                expected: 'a string of at most 5 characters',
              }),
            ).annotate({
              description:
                "The identifier of the bot version associated with this request. If you specify the bot version, you can't specify the bot alias.",
            }),
          ),
          localeId: Schema.String.annotate({
            description:
              'The identifier of the language and locale where the utterances were collected. For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/how-languages.html">Supported languages</a>.',
          }),
          aggregationDuration: Schema.Struct({
            relativeAggregationDuration: Schema.optionalKey(
              (() => {
                const M0 = RelativeAggregationDurationSchema
                const M1 = Schema.Unknown.annotate({
                  description: 'The desired time window for aggregating utterances. ',
                })
                const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                  Schema.is(M0)(input) && Schema.is(M1)(input)
                return Schema.Unknown.pipe(
                  Schema.decodeTo(Schema.declare(isAll), {
                    decode: SchemaGetter.transformEffect((input) =>
                      Effect.all([
                        Schema.decodeUnknownEffect(M0)(input),
                        Schema.decodeUnknownEffect(M1)(input),
                      ]).pipe(
                        Effect.mapError((error) => error.issue),
                        Effect.flatMap((values) => {
                          const merged = values.every(
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
                          )
                            ? Object.assign({}, ...values)
                            : values[0]
                          return isAll(merged)
                            ? Effect.succeed(merged)
                            : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                        }),
                      ),
                    ),
                    encode: SchemaGetter.passthrough({ strict: false }),
                  }),
                )
              })(),
            ),
          }).annotate({
            description:
              'Provides parameters for setting the time window and duration for aggregating utterance data.',
          }),
          sortBy: Schema.optionalKey(
            Schema.Struct({
              attribute: Schema.optionalKey(
                (() => {
                  const M0 = AggregatedUtterancesSortAttributeSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'The utterance attribute to sort by.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              order: Schema.optionalKey(
                (() => {
                  const M0 = SortOrderSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'Specifies whether to sort the aggregated utterances in ascending or descending order.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({ description: 'Specifies attributes for sorting a list of utterances.' }),
          ),
          filters: Schema.optionalKey(
            Schema.Array(AggregatedUtterancesFilterSchema)
              .check(Schema.isBetweenLength(1, 1))
              .annotate({
                description:
                  'Provides the specification of a filter used to limit the utterances in the response to only those that match the filter specification. You can only specify one filter and one string to filter on.',
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListAggregatedUtterancesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          botId: Schema.String.check(
            Schema.isPattern(/^[0-9a-zA-Z]+$/),
            Schema.makeFilter((input) => [...input].length === 10, {
              expected: 'a string of 10 characters',
            }),
          ),
          botVersion: Schema.String.check(
            Schema.isPattern(/^DRAFT$/),
            Schema.makeFilter((input) => [...input].length === 5, {
              expected: 'a string of 5 characters',
            }),
          ),
          localeId: Schema.String,
          transcriptSourceSetting: Schema.Struct({
            s3BucketTranscriptSource: Schema.optionalKey(
              (() => {
                const M0 = S3BucketTranscriptSourceSchema
                const M1 = Schema.Unknown.annotate({
                  description:
                    'Indicates the setting of the Amazon S3 bucket where the transcript is stored.',
                })
                const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                  Schema.is(M0)(input) && Schema.is(M1)(input)
                return Schema.Unknown.pipe(
                  Schema.decodeTo(Schema.declare(isAll), {
                    decode: SchemaGetter.transformEffect((input) =>
                      Effect.all([
                        Schema.decodeUnknownEffect(M0)(input),
                        Schema.decodeUnknownEffect(M1)(input),
                      ]).pipe(
                        Effect.mapError((error) => error.issue),
                        Effect.flatMap((values) => {
                          const merged = values.every(
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
                          )
                            ? Object.assign({}, ...values)
                            : values[0]
                          return isAll(merged)
                            ? Effect.succeed(merged)
                            : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                        }),
                      ),
                    ),
                    encode: SchemaGetter.passthrough({ strict: false }),
                  }),
                )
              })(),
            ),
          }).annotate({
            description: 'Indicates the setting of the location where the transcript is stored.',
          }),
          encryptionSetting: Schema.optionalKey(
            Schema.Struct({
              kmsKeyArn: Schema.optionalKey(
                (() => {
                  const M0 = KmsKeyArnSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'The KMS key ARN used to encrypt the metadata associated with the bot recommendation.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              botLocaleExportPassword: Schema.optionalKey(
                (() => {
                  const M0 = FilePasswordSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'The password used to encrypt the recommended bot recommendation file.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              associatedTranscriptsPassword: Schema.optionalKey(
                (() => {
                  const M0 = FilePasswordSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'The password used to encrypt the associated transcript file.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({
              description:
                'The object representing the passwords that were used to encrypt the data related to the bot recommendation, as well as the KMS key ARN used to encrypt the associated metadata.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StartBotRecommendationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          botId: Schema.String.check(
            Schema.isPattern(/^[0-9a-zA-Z]+$/),
            Schema.makeFilter((input) => [...input].length === 10, {
              expected: 'a string of 10 characters',
            }),
          ),
          botVersion: Schema.String.check(
            Schema.isPattern(/^DRAFT$/),
            Schema.makeFilter((input) => [...input].length === 5, {
              expected: 'a string of 5 characters',
            }),
          ),
          localeId: Schema.String,
          maxResults: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListBotRecommendationsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBotsBotIdBotversionsBotVersionBotlocalesLocaleIdCustomvocabularyDEFAULTList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          botId: Schema.String.check(
            Schema.isPattern(/^[0-9a-zA-Z]+$/),
            Schema.makeFilter((input) => [...input].length === 10, {
              expected: 'a string of 10 characters',
            }),
          ),
          botVersion: Schema.String.check(
            Schema.isPattern(/^(DRAFT|[0-9]+)$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 5, {
              expected: 'a string of at most 5 characters',
            }),
          ),
          localeId: Schema.String,
          maxResults: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListCustomVocabularyItemsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsBotRecommendationIdIntents:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            botId: Schema.String.check(
              Schema.isPattern(/^[0-9a-zA-Z]+$/),
              Schema.makeFilter((input) => [...input].length === 10, {
                expected: 'a string of 10 characters',
              }),
            ),
            botVersion: Schema.String.check(
              Schema.isPattern(/^DRAFT$/),
              Schema.makeFilter((input) => [...input].length === 5, {
                expected: 'a string of 5 characters',
              }),
            ),
            localeId: Schema.String,
            botRecommendationId: Schema.String.check(
              Schema.isPattern(/^[0-9a-zA-Z]+$/),
              Schema.makeFilter((input) => [...input].length === 10, {
                expected: 'a string of 10 characters',
              }),
            ),
            maxResults: Schema.optionalKey(Schema.String),
            nextToken: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(ListRecommendedIntentsResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsBotRecommendationIdAssociatedtranscripts:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            botId: Schema.String.check(
              Schema.isPattern(/^[0-9a-zA-Z]+$/),
              Schema.makeFilter((input) => [...input].length === 10, {
                expected: 'a string of 10 characters',
              }),
            ),
            botVersion: Schema.String.check(
              Schema.isPattern(/^(DRAFT|[0-9]+)$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 5, {
                expected: 'a string of at most 5 characters',
              }),
            ),
            localeId: Schema.String,
            botRecommendationId: Schema.String.check(
              Schema.isPattern(/^[0-9a-zA-Z]+$/),
              Schema.makeFilter((input) => [...input].length === 10, {
                expected: 'a string of 10 characters',
              }),
            ),
            searchOrder: Schema.optionalKey(
              Schema.Literals(['Ascending', 'Descending']).annotate({
                description:
                  'How SearchResults are ordered. Valid values are Ascending or Descending. The default is Descending.',
              }),
            ),
            filters: Schema.Array(AssociatedTranscriptFilterSchema)
              .check(Schema.isBetweenLength(1, 1))
              .annotate({ description: 'A list of filter objects.' }),
            maxResults: Schema.optionalKey(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(1000),
              ).annotate({
                description:
                  'The maximum number of bot recommendations to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
              }),
            ),
            nextIndex: Schema.optionalKey(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(10000000),
              ).annotate({
                description:
                  'If the response from the SearchAssociatedTranscriptsRequest operation contains more results than specified in the maxResults parameter, an index is returned in the response. Use that index in the nextIndex parameter to return the next page of results.',
              }),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(SearchAssociatedTranscriptsResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putBotsBotIdBotversionsBotVersionBotlocalesLocaleIdBotrecommendationsBotRecommendationIdStopbotrecommendation:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            botId: Schema.String.check(
              Schema.isPattern(/^[0-9a-zA-Z]+$/),
              Schema.makeFilter((input) => [...input].length === 10, {
                expected: 'a string of 10 characters',
              }),
            ),
            botVersion: Schema.String.check(
              Schema.isPattern(/^DRAFT$/),
              Schema.makeFilter((input) => [...input].length === 5, {
                expected: 'a string of 5 characters',
              }),
            ),
            localeId: Schema.String,
            botRecommendationId: Schema.String.check(
              Schema.isPattern(/^[0-9a-zA-Z]+$/),
              Schema.makeFilter((input) => [...input].length === 10, {
                expected: 'a string of 10 characters',
              }),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(StopBotRecommendationResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
})
