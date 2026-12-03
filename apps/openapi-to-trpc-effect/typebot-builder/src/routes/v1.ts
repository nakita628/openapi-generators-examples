import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  AbTestSchema,
  AnthropicSchema,
  AskAssistantSchema,
  AskModelSchema,
  AudioSchema,
  BlinkSchema,
  CalComSchema,
  CardsSchema,
  ChatNodeSchema,
  ChatwootSchema,
  ChoiceInputSchema,
  CodeSchema,
  ConditionSchema,
  CreateImageSchema,
  CreateSpeechSchema,
  CreateTranscriptionSchema,
  DateInputSchema,
  DeepseekSchema,
  DifyAiSchema,
  ElevenlabsSchema,
  EmailInputSchema,
  EmailSchema,
  EmbedSchema,
  FileInputSchema,
  GenerateVariablesSchema,
  GetUsersSchema,
  GmailSchema,
  GoogleAnalyticsSchema,
  GoogleSchema,
  GoogleSheetsSchema,
  GroqSchema,
  ImageSchema,
  InsertARowSchema,
  JumpSchema,
  LeadSchema,
  MakeComSchema,
  MistralSchema,
  NocodbSchema,
  NumberInputSchema,
  OpenRouterSchema,
  OpenaiSchema,
  PabblySchema,
  PaymentInputSchema,
  PerplexitySchema,
  PhoneNumberInputSchema,
  PictureChoiceInputSchema,
  PixelSchema,
  PosthogSchema,
  QrCodeSchema,
  QueryKnowledgeBaseSchema,
  RatingInputSchema,
  RedirectSchema,
  ReturnSchema,
  SegmentSchema,
  SendChatMessageSchema,
  SetVariableSchema,
  StartSchema,
  TextInputSchema,
  TextSchema,
  TimeInputSchema,
  TogetherAiSchema,
  TypebotLinkSchema,
  UrlInputSchema,
  VideoSchema,
  WaitSchema,
  WebhookSchema,
  ZapierSchema,
  ZendeskSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1TypebotsTypebotIdLinkedTypebots: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ typebotId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          typebots: Schema.Array(
            Schema.Union([
              Schema.Struct({
                version: Schema.Literals(['3', '4', '5']),
                groups: Schema.Array(
                  Schema.Struct({
                    id: Schema.String,
                    title: Schema.String,
                    graphCoordinates: Schema.Struct({ x: Schema.Number, y: Schema.Number }),
                    blocks: Schema.Array(
                      Schema.Union([
                        StartSchema,
                        Schema.Union([
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('text'),
                            content: Schema.optionalKey(
                              Schema.Struct({
                                html: Schema.optionalKey(Schema.Unknown),
                                richText: Schema.optionalKey(Schema.Unknown),
                                plainText: Schema.optionalKey(Schema.Unknown),
                              }),
                            ),
                          }),
                          ImageSchema,
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('video'),
                            content: Schema.optionalKey(
                              Schema.Struct({
                                url: Schema.optionalKey(Schema.Unknown),
                                id: Schema.optionalKey(Schema.Unknown),
                                type: Schema.optionalKey(Schema.Unknown),
                                height: Schema.optionalKey(Schema.Unknown),
                                aspectRatio: Schema.optionalKey(Schema.Unknown),
                                maxWidth: Schema.optionalKey(Schema.Unknown),
                                queryParamsStr: Schema.optionalKey(Schema.Unknown),
                                areControlsDisplayed: Schema.optionalKey(Schema.Unknown),
                                isAutoplayEnabled: Schema.optionalKey(Schema.Unknown),
                              }),
                            ),
                          }),
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('embed'),
                            content: Schema.optionalKey(
                              Schema.Struct({
                                url: Schema.optionalKey(Schema.Unknown),
                                height: Schema.optionalKey(Schema.Unknown),
                                waitForEvent: Schema.optionalKey(Schema.Unknown),
                              }),
                            ),
                          }),
                          AudioSchema,
                        ]),
                        Schema.Union([
                          TextInputSchema,
                          EmailInputSchema,
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('number input'),
                            options: Schema.optionalKey(
                              Schema.Struct({
                                variableId: Schema.optionalKey(Schema.Unknown),
                                labels: Schema.optionalKey(Schema.Unknown),
                                min: Schema.optionalKey(Schema.Unknown),
                                max: Schema.optionalKey(Schema.Unknown),
                                step: Schema.optionalKey(Schema.Unknown),
                                locale: Schema.optionalKey(Schema.Unknown),
                                style: Schema.optionalKey(Schema.Unknown),
                                currency: Schema.optionalKey(Schema.Unknown),
                                unit: Schema.optionalKey(Schema.Unknown),
                              }),
                            ),
                          }),
                          UrlInputSchema,
                          PhoneNumberInputSchema,
                          DateInputSchema,
                          TimeInputSchema,
                          PaymentInputSchema,
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('rating input'),
                            options: Schema.optionalKey(
                              Schema.Struct({
                                variableId: Schema.optionalKey(Schema.Unknown),
                                buttonType: Schema.optionalKey(Schema.Unknown),
                                length: Schema.optionalKey(Schema.Unknown),
                                startsAt: Schema.optionalKey(Schema.Unknown),
                                labels: Schema.optionalKey(Schema.Unknown),
                                customIcon: Schema.optionalKey(Schema.Unknown),
                                isOneClickSubmitEnabled: Schema.optionalKey(Schema.Unknown),
                              }),
                            ),
                          }),
                          CardsSchema,
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('choice input'),
                            items: Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                            options: Schema.optionalKey(
                              Schema.Struct({
                                variableId: Schema.optionalKey(Schema.Unknown),
                                isMultipleChoice: Schema.optionalKey(Schema.Unknown),
                                buttonLabel: Schema.optionalKey(Schema.Unknown),
                                dynamicVariableId: Schema.optionalKey(Schema.Unknown),
                                isSearchable: Schema.optionalKey(Schema.Unknown),
                                searchInputPlaceholder: Schema.optionalKey(Schema.Unknown),
                                areInitialSearchButtonsVisible: Schema.optionalKey(Schema.Unknown),
                              }),
                            ),
                          }),
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('file input'),
                            options: Schema.optionalKey(
                              Schema.Struct({
                                variableId: Schema.optionalKey(Schema.Unknown),
                                isRequired: Schema.optionalKey(Schema.Unknown),
                                isMultipleAllowed: Schema.optionalKey(Schema.Unknown),
                                labels: Schema.optionalKey(Schema.Unknown),
                                allowedFileTypes: Schema.optionalKey(Schema.Unknown),
                                capture: Schema.optionalKey(Schema.Unknown),
                                sizeLimit: Schema.optionalKey(Schema.Unknown),
                                visibility: Schema.optionalKey(Schema.Unknown),
                              }),
                            ),
                          }),
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('picture choice input'),
                            items: Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                            options: Schema.optionalKey(
                              Schema.Struct({
                                variableId: Schema.optionalKey(Schema.Unknown),
                                isMultipleChoice: Schema.optionalKey(Schema.Unknown),
                                isSearchable: Schema.optionalKey(Schema.Unknown),
                                buttonLabel: Schema.optionalKey(Schema.Unknown),
                                searchInputPlaceholder: Schema.optionalKey(Schema.Unknown),
                                dynamicItems: Schema.optionalKey(Schema.Unknown),
                              }),
                            ),
                          }),
                        ]),
                        Schema.Union([
                          CodeSchema,
                          RedirectSchema,
                          SetVariableSchema,
                          TypebotLinkSchema,
                          WaitSchema,
                          JumpSchema,
                          ReturnSchema,
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('Condition'),
                            items: Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                            options: Schema.optionalKey(Schema.Unknown),
                          }),
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('AB test'),
                            items: Schema.Tuple([
                              Schema.Union([Schema.Unknown, Schema.Null]),
                              Schema.Union([Schema.Unknown, Schema.Null]),
                            ]),
                            options: Schema.optionalKey(
                              Schema.Struct({ aPercent: Schema.optionalKey(Schema.Unknown) }),
                            ),
                          }),
                        ]),
                        Schema.Union([
                          ChatwootSchema,
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('Google Analytics'),
                            options: Schema.optionalKey(
                              Schema.Struct({
                                trackingId: Schema.optionalKey(Schema.Unknown),
                                category: Schema.optionalKey(Schema.Unknown),
                                action: Schema.optionalKey(Schema.Unknown),
                                label: Schema.optionalKey(Schema.Unknown),
                                value: Schema.optionalKey(Schema.Unknown),
                                sendTo: Schema.optionalKey(Schema.Unknown),
                              }),
                            ),
                          }),
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('OpenAI'),
                            options: Schema.optionalKey(
                              Schema.Union([
                                Schema.Unknown,
                                Schema.Unknown,
                                Schema.Unknown,
                                Schema.Unknown,
                              ]),
                            ),
                          }),
                          EmailSchema,
                          PixelSchema,
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('Google Sheets'),
                            options: Schema.optionalKey(
                              Schema.Union([
                                Schema.Unknown,
                                Schema.Unknown,
                                Schema.Unknown,
                                Schema.Unknown,
                              ]),
                            ),
                          }),
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('Make.com'),
                            options: Schema.optionalKey(
                              Schema.Struct({
                                variablesForTest: Schema.optionalKey(Schema.Unknown),
                                responseVariableMapping: Schema.optionalKey(Schema.Unknown),
                                isCustomBody: Schema.optionalKey(Schema.Unknown),
                                isExecutedOnClient: Schema.optionalKey(Schema.Unknown),
                                webhook: Schema.optionalKey(Schema.Unknown),
                                timeout: Schema.optionalKey(Schema.Unknown),
                                proxyCredentialsId: Schema.optionalKey(Schema.Unknown),
                              }),
                            ),
                            webhookId: Schema.optionalKey(Schema.String),
                          }),
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('Pabbly'),
                            options: Schema.optionalKey(
                              Schema.Struct({
                                variablesForTest: Schema.optionalKey(Schema.Unknown),
                                responseVariableMapping: Schema.optionalKey(Schema.Unknown),
                                isCustomBody: Schema.optionalKey(Schema.Unknown),
                                isExecutedOnClient: Schema.optionalKey(Schema.Unknown),
                                webhook: Schema.optionalKey(Schema.Unknown),
                                timeout: Schema.optionalKey(Schema.Unknown),
                                proxyCredentialsId: Schema.optionalKey(Schema.Unknown),
                              }),
                            ),
                            webhookId: Schema.optionalKey(Schema.String),
                          }),
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('Webhook').annotate({
                              description: 'Legacy name for HTTP Request block',
                            }),
                            options: Schema.optionalKey(
                              Schema.Struct({
                                variablesForTest: Schema.optionalKey(Schema.Unknown),
                                responseVariableMapping: Schema.optionalKey(Schema.Unknown),
                                isCustomBody: Schema.optionalKey(Schema.Unknown),
                                isExecutedOnClient: Schema.optionalKey(Schema.Unknown),
                                webhook: Schema.optionalKey(Schema.Unknown),
                                timeout: Schema.optionalKey(Schema.Unknown),
                                proxyCredentialsId: Schema.optionalKey(Schema.Unknown),
                              }),
                            ),
                            webhookId: Schema.optionalKey(Schema.String),
                          }),
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('Zapier'),
                            options: Schema.optionalKey(
                              Schema.Struct({
                                variablesForTest: Schema.optionalKey(Schema.Unknown),
                                responseVariableMapping: Schema.optionalKey(Schema.Unknown),
                                isCustomBody: Schema.optionalKey(Schema.Unknown),
                                isExecutedOnClient: Schema.optionalKey(Schema.Unknown),
                                webhook: Schema.optionalKey(Schema.Unknown),
                                timeout: Schema.optionalKey(Schema.Unknown),
                                proxyCredentialsId: Schema.optionalKey(Schema.Unknown),
                              }),
                            ),
                            webhookId: Schema.optionalKey(Schema.String),
                          }),
                        ]),
                      ]),
                    ),
                  }),
                ),
                variables: Schema.Array(
                  Schema.Struct({
                    id: Schema.String,
                    name: Schema.String,
                    isSessionVariable: Schema.optionalKey(Schema.Boolean),
                    value: Schema.optionalKey(
                      Schema.Union([
                        Schema.Union([
                          Schema.String,
                          Schema.Array(Schema.Union([Schema.String, Schema.Null])),
                        ]),
                        Schema.Null,
                      ]),
                    ),
                  }),
                ),
                name: Schema.String,
              }),
              Schema.Struct({
                version: Schema.Literals(['6', '6.1']),
                groups: Schema.Array(
                  Schema.Struct({
                    id: Schema.String,
                    title: Schema.String,
                    graphCoordinates: Schema.Struct({ x: Schema.Number, y: Schema.Number }),
                    blocks: Schema.Array(
                      Schema.Union([
                        StartSchema,
                        Schema.Union([
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('text'),
                            content: Schema.optionalKey(
                              Schema.Struct({
                                html: Schema.optionalKey(Schema.Unknown),
                                richText: Schema.optionalKey(Schema.Unknown),
                                plainText: Schema.optionalKey(Schema.Unknown),
                              }),
                            ),
                          }),
                          ImageSchema,
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('video'),
                            content: Schema.optionalKey(
                              Schema.Struct({
                                url: Schema.optionalKey(Schema.Unknown),
                                id: Schema.optionalKey(Schema.Unknown),
                                type: Schema.optionalKey(Schema.Unknown),
                                height: Schema.optionalKey(Schema.Unknown),
                                aspectRatio: Schema.optionalKey(Schema.Unknown),
                                maxWidth: Schema.optionalKey(Schema.Unknown),
                                queryParamsStr: Schema.optionalKey(Schema.Unknown),
                                areControlsDisplayed: Schema.optionalKey(Schema.Unknown),
                                isAutoplayEnabled: Schema.optionalKey(Schema.Unknown),
                              }),
                            ),
                          }),
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('embed'),
                            content: Schema.optionalKey(
                              Schema.Struct({
                                url: Schema.optionalKey(Schema.Unknown),
                                height: Schema.optionalKey(Schema.Unknown),
                                waitForEvent: Schema.optionalKey(Schema.Unknown),
                              }),
                            ),
                          }),
                          AudioSchema,
                        ]),
                        Schema.Union([
                          TextInputSchema,
                          EmailInputSchema,
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('number input'),
                            options: Schema.optionalKey(
                              Schema.Struct({
                                variableId: Schema.optionalKey(Schema.Unknown),
                                labels: Schema.optionalKey(Schema.Unknown),
                                min: Schema.optionalKey(Schema.Unknown),
                                max: Schema.optionalKey(Schema.Unknown),
                                step: Schema.optionalKey(Schema.Unknown),
                                locale: Schema.optionalKey(Schema.Unknown),
                                style: Schema.optionalKey(Schema.Unknown),
                                currency: Schema.optionalKey(Schema.Unknown),
                                unit: Schema.optionalKey(Schema.Unknown),
                              }),
                            ),
                          }),
                          UrlInputSchema,
                          PhoneNumberInputSchema,
                          DateInputSchema,
                          TimeInputSchema,
                          PaymentInputSchema,
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('rating input'),
                            options: Schema.optionalKey(
                              Schema.Struct({
                                variableId: Schema.optionalKey(Schema.Unknown),
                                buttonType: Schema.optionalKey(Schema.Unknown),
                                length: Schema.optionalKey(Schema.Unknown),
                                startsAt: Schema.optionalKey(Schema.Unknown),
                                labels: Schema.optionalKey(Schema.Unknown),
                                customIcon: Schema.optionalKey(Schema.Unknown),
                                isOneClickSubmitEnabled: Schema.optionalKey(Schema.Unknown),
                              }),
                            ),
                          }),
                          CardsSchema,
                          ChoiceInputSchema,
                          FileInputSchema,
                          PictureChoiceInputSchema,
                        ]),
                        Schema.Union([
                          CodeSchema,
                          RedirectSchema,
                          SetVariableSchema,
                          TypebotLinkSchema,
                          WaitSchema,
                          JumpSchema,
                          ReturnSchema,
                          ConditionSchema,
                          AbTestSchema,
                          WebhookSchema,
                        ]),
                        Schema.Union([
                          ChatwootSchema,
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('Google Analytics'),
                            options: Schema.optionalKey(
                              Schema.Struct({
                                trackingId: Schema.optionalKey(Schema.Unknown),
                                category: Schema.optionalKey(Schema.Unknown),
                                action: Schema.optionalKey(Schema.Unknown),
                                label: Schema.optionalKey(Schema.Unknown),
                                value: Schema.optionalKey(Schema.Unknown),
                                sendTo: Schema.optionalKey(Schema.Unknown),
                              }),
                            ),
                          }),
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('OpenAI'),
                            options: Schema.optionalKey(
                              Schema.Union([
                                Schema.Unknown,
                                Schema.Unknown,
                                Schema.Unknown,
                                Schema.Unknown,
                              ]),
                            ),
                          }),
                          EmailSchema,
                          PixelSchema,
                          GoogleSheetsSchema,
                          MakeComSchema,
                          PabblySchema,
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('Webhook').annotate({
                              description: 'Legacy name for HTTP Request block',
                            }),
                            options: Schema.optionalKey(
                              Schema.Struct({
                                variablesForTest: Schema.optionalKey(Schema.Unknown),
                                responseVariableMapping: Schema.optionalKey(Schema.Unknown),
                                isCustomBody: Schema.optionalKey(Schema.Unknown),
                                isExecutedOnClient: Schema.optionalKey(Schema.Unknown),
                                webhook: Schema.optionalKey(Schema.Unknown),
                                timeout: Schema.optionalKey(Schema.Unknown),
                                proxyCredentialsId: Schema.optionalKey(Schema.Unknown),
                              }),
                            ),
                          }),
                          ZapierSchema,
                        ]),
                        Schema.Union([
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('openai'),
                            options: Schema.optionalKey(
                              Schema.Union([
                                Schema.Unknown,
                                Schema.Unknown,
                                Schema.Unknown,
                                Schema.Unknown,
                                Schema.Unknown,
                                Schema.Unknown,
                                Schema.Unknown,
                              ]),
                            ),
                          }),
                          CalComSchema,
                          ChatNodeSchema,
                          QrCodeSchema,
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('dify-ai'),
                            options: Schema.optionalKey(
                              Schema.Union([Schema.Unknown, Schema.Unknown, Schema.Unknown]),
                            ),
                          }),
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('mistral'),
                            options: Schema.optionalKey(
                              Schema.Union([Schema.Unknown, Schema.Unknown, Schema.Unknown]),
                            ),
                          }),
                          ElevenlabsSchema,
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('anthropic'),
                            options: Schema.optionalKey(
                              Schema.Union([Schema.Unknown, Schema.Unknown, Schema.Unknown]),
                            ),
                          }),
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('together-ai'),
                            options: Schema.optionalKey(
                              Schema.Union([Schema.Unknown, Schema.Unknown]),
                            ),
                          }),
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('open-router'),
                            options: Schema.optionalKey(
                              Schema.Union([Schema.Unknown, Schema.Unknown]),
                            ),
                          }),
                          NocodbSchema,
                          SegmentSchema,
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('groq'),
                            options: Schema.optionalKey(
                              Schema.Union([Schema.Unknown, Schema.Unknown]),
                            ),
                          }),
                          ZendeskSchema,
                          PosthogSchema,
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('perplexity'),
                            options: Schema.optionalKey(
                              Schema.Union([Schema.Unknown, Schema.Unknown]),
                            ),
                          }),
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('deepseek'),
                            options: Schema.optionalKey(
                              Schema.Union([Schema.Unknown, Schema.Unknown]),
                            ),
                          }),
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('blink'),
                            options: Schema.optionalKey(
                              Schema.Union([
                                Schema.Unknown,
                                Schema.Unknown,
                                Schema.Unknown,
                                Schema.Unknown,
                                Schema.Unknown,
                              ]),
                            ),
                          }),
                          GmailSchema,
                        ]),
                      ]),
                    ),
                  }),
                ),
                variables: Schema.Array(
                  Schema.Struct({
                    id: Schema.String,
                    name: Schema.String,
                    isSessionVariable: Schema.optionalKey(Schema.Boolean),
                    value: Schema.optionalKey(
                      Schema.Union([
                        Schema.Union([
                          Schema.String,
                          Schema.Array(Schema.Union([Schema.String, Schema.Null])),
                        ]),
                        Schema.Null,
                      ]),
                    ),
                  }),
                ),
                name: Schema.String,
              }),
            ]),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TypebotsTypebotIdAnalyticsInDepthData: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          typebotId: Schema.String,
          timeFilter: Schema.Literals([
            'today',
            'last7Days',
            'last30Days',
            'monthToDate',
            'lastMonth',
            'yearToDate',
            'allTime',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('last7Days'))),
          timeZone: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          totalAnswers: Schema.Array(
            Schema.Struct({
              blockId: Schema.String,
              itemId: Schema.optionalKey(Schema.String),
              total: Schema.Number,
            }),
          ),
          offDefaultPathVisitedEdges: Schema.Array(
            Schema.Struct({
              id: Schema.String,
              total: Schema.Number,
              to: Schema.Union([
                Schema.Struct({
                  groupId: Schema.String,
                  blockId: Schema.optionalKey(Schema.String),
                }),
                Schema.Null,
              ]),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TypebotsTypebotIdAnalyticsStats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          typebotId: Schema.String,
          timeFilter: Schema.Literals([
            'today',
            'last7Days',
            'last30Days',
            'monthToDate',
            'lastMonth',
            'yearToDate',
            'allTime',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('last7Days'))),
          timeZone: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stats: Schema.Struct({
            totalViews: Schema.Number,
            totalStarts: Schema.Number,
            totalCompleted: Schema.Number,
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1WorkspacesWorkspaceIdSpacesSpaceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspaceId: Schema.Unknown.check(
            Schema.makeFilter((input) => typeof input !== 'string' || input.length >= 1),
          ),
          spaceId: Schema.Unknown.check(
            Schema.makeFilter((input) => typeof input !== 'string' || input.length >= 1),
          ),
          name: Schema.optionalKey(
            Schema.Union([
              Schema.Unknown.check(
                Schema.makeFilter((input) => typeof input !== 'string' || input.length >= 1),
              ),
              Schema.Null,
            ]),
          ),
          icon: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Schema.Union([Schema.String, Schema.String]), Schema.Null]),
              Schema.Null,
            ]),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Union([Schema.Unknown, Schema.Unknown])))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Workspaces: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspaces: Schema.Array(
            Schema.Struct({
              id: Schema.String,
              name: Schema.String,
              icon: Schema.Union([Schema.String, Schema.Null]),
              plan: Schema.Literals([
                'FREE',
                'STARTER',
                'PRO',
                'LIFETIME',
                'OFFERED',
                'CUSTOM',
                'UNLIMITED',
                'ENTERPRISE',
              ]),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Workspaces: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ icon: Schema.optionalKey(Schema.String), name: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.Struct({
            id: Schema.String,
            createdAt: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            updatedAt: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            name: Schema.String,
            icon: Schema.Union([Schema.String, Schema.Null]),
            plan: Schema.Literals([
              'FREE',
              'STARTER',
              'PRO',
              'LIFETIME',
              'OFFERED',
              'CUSTOM',
              'UNLIMITED',
              'ENTERPRISE',
            ]),
            stripeId: Schema.Union([Schema.String, Schema.Null]),
            settings: Schema.Union([Schema.Struct({}), Schema.Null]),
            isSuspended: Schema.Boolean,
            isPastDue: Schema.Boolean,
            isVerified: Schema.Union([Schema.Boolean, Schema.Null]),
            chatsHardLimit: Schema.Union([Schema.Number, Schema.Null]),
            lastActivityAt: Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Null,
            ]),
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkspacesWorkspaceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspaceId: Schema.String.annotate({
            description: '[Where to find my workspace ID?](../how-to#how-to-find-my-workspaceid)',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.Union([
            Schema.Struct({
              id: Schema.String,
              createdAt: Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              updatedAt: Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              name: Schema.String,
              icon: Schema.Union([Schema.String, Schema.Null]),
              plan: Schema.Literals([
                'FREE',
                'STARTER',
                'PRO',
                'LIFETIME',
                'OFFERED',
                'CUSTOM',
                'UNLIMITED',
                'ENTERPRISE',
              ]),
              stripeId: Schema.Union([Schema.String, Schema.Null]),
              settings: Schema.Union([Schema.Struct({}), Schema.Null]),
              customChatsLimit: Schema.Union([Schema.Number, Schema.Null]),
              customSeatsLimit: Schema.Union([Schema.Number, Schema.Null]),
              isSuspended: Schema.Boolean,
              isPastDue: Schema.Boolean,
              isVerified: Schema.Union([Schema.Boolean, Schema.Null]),
              chatsHardLimit: Schema.Union([Schema.Number, Schema.Null]),
              lastActivityAt: Schema.Union([
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                Schema.Null,
              ]),
            }),
            Schema.Struct({
              id: Schema.String,
              name: Schema.String,
              icon: Schema.Union([Schema.String, Schema.Null]),
              plan: Schema.Literals([
                'FREE',
                'STARTER',
                'PRO',
                'LIFETIME',
                'OFFERED',
                'CUSTOM',
                'UNLIMITED',
                'ENTERPRISE',
              ]),
              isSuspended: Schema.Boolean,
              isPastDue: Schema.Boolean,
              isVerified: Schema.Union([Schema.Boolean, Schema.Null]),
            }),
          ]),
          currentUserMode: Schema.Literals(['read', 'write', 'guest']),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1WorkspacesWorkspaceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspaceId: Schema.String.annotate({
            description: '[Where to find my workspace ID?](../how-to#how-to-find-my-workspaceid)',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1WorkspacesWorkspaceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspaceId: Schema.String.annotate({
            description: '[Where to find my workspace ID?](../how-to#how-to-find-my-workspaceid)',
          }),
          name: Schema.optionalKey(Schema.String),
          icon: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.Struct({
            name: Schema.String,
            icon: Schema.Union([Schema.String, Schema.Null]),
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkspacesWorkspaceIdMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspaceId: Schema.String.annotate({
            description: '[Where to find my workspace ID?](../how-to#how-to-find-my-workspaceid)',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          members: Schema.Array(
            Schema.Struct({
              workspaceId: Schema.String,
              userId: Schema.String,
              user: Schema.Struct({
                name: Schema.Union([Schema.String, Schema.Null]),
                email: Schema.Union([Schema.String, Schema.Null]),
                image: Schema.Union([Schema.String, Schema.Null]),
              }),
              role: Schema.Literals(['ADMIN', 'MEMBER', 'GUEST']),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkspacesWorkspaceIdInvitations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspaceId: Schema.String.annotate({
            description: '[Where to find my workspace ID?](../how-to#how-to-find-my-workspaceid)',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invitations: Schema.Array(
            Schema.Struct({
              id: Schema.String,
              createdAt: Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              updatedAt: Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              email: Schema.String,
              type: Schema.Literals(['ADMIN', 'MEMBER', 'GUEST']),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Typebots: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspaceId: Schema.String.annotate({
            description: '[Where to find my workspace ID?](../how-to#how-to-find-my-workspaceid)',
          }),
          folderId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          typebots: Schema.Array(
            Schema.Struct({
              name: Schema.String,
              icon: Schema.Union([Schema.String, Schema.Null]),
              id: Schema.String,
              spaceId: Schema.Union([Schema.String, Schema.Null]),
              createdAt: Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              publishedTypebotId: Schema.optionalKey(Schema.String),
              accessRight: Schema.Literals(['read', 'write', 'guest']),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Typebots: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspaceId: Schema.String,
          typebot: Schema.Struct({
            name: Schema.optionalKey(Schema.String),
            icon: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
            selectedThemeTemplateId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
            groups: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  id: Schema.String,
                  title: Schema.String,
                  graphCoordinates: Schema.Struct({ x: Schema.Number, y: Schema.Number }),
                  blocks: Schema.Array(
                    Schema.Union([
                      StartSchema,
                      Schema.Union([
                        TextSchema,
                        ImageSchema,
                        VideoSchema,
                        EmbedSchema,
                        AudioSchema,
                      ]),
                      Schema.Union([
                        TextInputSchema,
                        EmailInputSchema,
                        NumberInputSchema,
                        UrlInputSchema,
                        PhoneNumberInputSchema,
                        DateInputSchema,
                        TimeInputSchema,
                        PaymentInputSchema,
                        RatingInputSchema,
                        CardsSchema,
                        ChoiceInputSchema,
                        FileInputSchema,
                        PictureChoiceInputSchema,
                      ]),
                      Schema.Union([
                        CodeSchema,
                        RedirectSchema,
                        SetVariableSchema,
                        TypebotLinkSchema,
                        WaitSchema,
                        JumpSchema,
                        ReturnSchema,
                        ConditionSchema,
                        AbTestSchema,
                        WebhookSchema,
                      ]),
                      Schema.Union([
                        ChatwootSchema,
                        GoogleAnalyticsSchema,
                        OpenaiSchema,
                        EmailSchema,
                        PixelSchema,
                        GoogleSheetsSchema,
                        MakeComSchema,
                        PabblySchema,
                        Schema.Struct({
                          id: Schema.String,
                          outgoingEdgeId: Schema.optionalKey(Schema.String),
                          type: Schema.Literal('Webhook').annotate({
                            description: 'Legacy name for HTTP Request block',
                          }),
                          options: Schema.optionalKey(
                            Schema.Struct({
                              variablesForTest: Schema.optionalKey(
                                Schema.Array(
                                  Schema.Struct({
                                    id: Schema.optionalKey(Schema.Unknown),
                                    variableId: Schema.optionalKey(Schema.Unknown),
                                    value: Schema.optionalKey(Schema.Unknown),
                                  }),
                                ),
                              ),
                              responseVariableMapping: Schema.optionalKey(
                                Schema.Array(
                                  Schema.Struct({
                                    id: Schema.optionalKey(Schema.Unknown),
                                    variableId: Schema.optionalKey(Schema.Unknown),
                                    bodyPath: Schema.optionalKey(Schema.Unknown),
                                  }),
                                ),
                              ),
                              isCustomBody: Schema.optionalKey(Schema.Boolean),
                              isExecutedOnClient: Schema.optionalKey(Schema.Boolean),
                              webhook: Schema.optionalKey(
                                Schema.Struct({
                                  queryParams: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                                  headers: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                                  method: Schema.optionalKey(
                                    Schema.Literals([
                                      'POST',
                                      'GET',
                                      'PUT',
                                      'DELETE',
                                      'PATCH',
                                      'HEAD',
                                      'CONNECT',
                                      'OPTIONS',
                                      'TRACE',
                                    ]),
                                  ),
                                  url: Schema.optionalKey(Schema.String),
                                  body: Schema.optionalKey(Schema.String),
                                }),
                              ),
                              timeout: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isGreaterThanOrEqualTo(1),
                                  Schema.isLessThanOrEqualTo(120),
                                ),
                              ),
                              proxyCredentialsId: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        }),
                        ZapierSchema,
                      ]),
                      Schema.Union([
                        Schema.Struct({
                          id: Schema.String,
                          outgoingEdgeId: Schema.optionalKey(Schema.String),
                          type: Schema.Literal('openai'),
                          options: Schema.optionalKey(
                            Schema.Union([
                              Schema.Struct({
                                baseUrl: Schema.optionalKey(Schema.String),
                                apiVersion: Schema.optionalKey(Schema.String),
                                credentialsId: Schema.optionalKey(Schema.String),
                                action: Schema.optionalKey(Schema.Unknown),
                              }),
                              Schema.Struct({
                                baseUrl: Schema.optionalKey(Schema.String),
                                apiVersion: Schema.optionalKey(Schema.String),
                                credentialsId: Schema.optionalKey(Schema.String),
                                action: Schema.Literal('Create chat completion'),
                                model: Schema.optionalKey(Schema.String),
                                messages: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                                tools: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                                temperature: Schema.optionalKey(
                                  Schema.Union([Schema.Unknown, Schema.Unknown]),
                                ),
                                responseMapping: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                              }),
                              AskAssistantSchema,
                              AskModelSchema,
                              GenerateVariablesSchema,
                              Schema.Struct({
                                baseUrl: Schema.optionalKey(Schema.String),
                                apiVersion: Schema.optionalKey(Schema.String),
                                credentialsId: Schema.optionalKey(Schema.String),
                                action: Schema.Literal('Create speech'),
                                model: Schema.optionalKey(Schema.String),
                                input: Schema.optionalKey(Schema.String),
                                instructions: Schema.optionalKey(Schema.String),
                                voice: Schema.optionalKey(
                                  Schema.Literals([
                                    'alloy',
                                    'echo',
                                    'fable',
                                    'onyx',
                                    'nova',
                                    'shimmer',
                                  ]),
                                ),
                                saveUrlInVariableId: Schema.optionalKey(Schema.String),
                              }),
                              CreateTranscriptionSchema,
                            ]),
                          ),
                        }),
                        CalComSchema,
                        ChatNodeSchema,
                        QrCodeSchema,
                        DifyAiSchema,
                        MistralSchema,
                        ElevenlabsSchema,
                        AnthropicSchema,
                        TogetherAiSchema,
                        OpenRouterSchema,
                        NocodbSchema,
                        SegmentSchema,
                        GroqSchema,
                        ZendeskSchema,
                        PosthogSchema,
                        PerplexitySchema,
                        DeepseekSchema,
                        BlinkSchema,
                        GmailSchema,
                      ]),
                    ]),
                  ),
                }),
              ),
            ),
            events: Schema.optionalKey(
              Schema.Tuple([
                Schema.Struct({
                  id: Schema.String,
                  outgoingEdgeId: Schema.optionalKey(Schema.String),
                  graphCoordinates: Schema.Struct({ x: Schema.Number, y: Schema.Number }),
                  type: Schema.Literal('start'),
                }),
              ]),
            ),
            theme: Schema.optionalKey(
              Schema.Struct({
                general: Schema.optionalKey(
                  Schema.Struct({
                    font: Schema.optionalKey(
                      Schema.Union([
                        Schema.String,
                        Schema.Union([
                          GoogleSchema,
                          Schema.Struct({
                            type: Schema.Literal('Custom'),
                            family: Schema.optionalKey(Schema.String),
                            css: Schema.optionalKey(Schema.String),
                            url: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'Deprecated, use `css` instead',
                              }),
                            ),
                          }),
                        ]),
                      ]),
                    ),
                    background: Schema.optionalKey(
                      Schema.Struct({
                        type: Schema.optionalKey(Schema.Literals(['Color', 'Image', 'None'])),
                        content: Schema.optionalKey(Schema.String),
                      }),
                    ),
                    progressBar: Schema.optionalKey(
                      Schema.Struct({
                        isEnabled: Schema.optionalKey(Schema.Boolean),
                        color: Schema.optionalKey(Schema.String),
                        backgroundColor: Schema.optionalKey(Schema.String),
                        placement: Schema.optionalKey(Schema.Literals(['Top', 'Bottom'])),
                        thickness: Schema.optionalKey(Schema.Number),
                        position: Schema.optionalKey(Schema.Literals(['fixed', 'absolute'])),
                      }),
                    ),
                  }),
                ),
                chat: Schema.optionalKey(
                  Schema.Struct({
                    container: Schema.optionalKey(
                      Schema.Struct({
                        maxWidth: Schema.optionalKey(Schema.String),
                        maxHeight: Schema.optionalKey(Schema.String),
                        backgroundColor: Schema.optionalKey(Schema.String),
                        color: Schema.optionalKey(Schema.String),
                        blur: Schema.optionalKey(Schema.Number),
                        opacity: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isGreaterThanOrEqualTo(0),
                            Schema.isLessThanOrEqualTo(1),
                          ),
                        ),
                        shadow: Schema.optionalKey(
                          Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                        ),
                        border: Schema.optionalKey(
                          Schema.Struct({
                            thickness: Schema.optionalKey(Schema.Number),
                            color: Schema.optionalKey(Schema.String),
                            roundeness: Schema.optionalKey(
                              Schema.Literals(['none', 'medium', 'large', 'custom']),
                            ),
                            customRoundeness: Schema.optionalKey(Schema.Number),
                            opacity: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isGreaterThanOrEqualTo(0),
                                Schema.isLessThanOrEqualTo(1),
                              ),
                            ),
                          }),
                        ),
                      }),
                    ),
                    hostAvatar: Schema.optionalKey(
                      Schema.Struct({
                        isEnabled: Schema.optionalKey(Schema.Boolean),
                        url: Schema.optionalKey(Schema.String),
                      }),
                    ),
                    guestAvatar: Schema.optionalKey(
                      Schema.Struct({
                        isEnabled: Schema.optionalKey(Schema.Boolean),
                        url: Schema.optionalKey(Schema.String),
                      }),
                    ),
                    hostBubbles: Schema.optionalKey(
                      Schema.Struct({
                        backgroundColor: Schema.optionalKey(Schema.String),
                        color: Schema.optionalKey(Schema.String),
                        blur: Schema.optionalKey(Schema.Number),
                        opacity: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isGreaterThanOrEqualTo(0),
                            Schema.isLessThanOrEqualTo(1),
                          ),
                        ),
                        shadow: Schema.optionalKey(
                          Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                        ),
                        border: Schema.optionalKey(
                          Schema.Struct({
                            thickness: Schema.optionalKey(Schema.Number),
                            color: Schema.optionalKey(Schema.String),
                            roundeness: Schema.optionalKey(
                              Schema.Literals(['none', 'medium', 'large', 'custom']),
                            ),
                            customRoundeness: Schema.optionalKey(Schema.Number),
                            opacity: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isGreaterThanOrEqualTo(0),
                                Schema.isLessThanOrEqualTo(1),
                              ),
                            ),
                          }),
                        ),
                      }),
                    ),
                    guestBubbles: Schema.optionalKey(
                      Schema.Struct({
                        backgroundColor: Schema.optionalKey(Schema.String),
                        color: Schema.optionalKey(Schema.String),
                        blur: Schema.optionalKey(Schema.Number),
                        opacity: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isGreaterThanOrEqualTo(0),
                            Schema.isLessThanOrEqualTo(1),
                          ),
                        ),
                        shadow: Schema.optionalKey(
                          Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                        ),
                        border: Schema.optionalKey(
                          Schema.Struct({
                            thickness: Schema.optionalKey(Schema.Number),
                            color: Schema.optionalKey(Schema.String),
                            roundeness: Schema.optionalKey(
                              Schema.Literals(['none', 'medium', 'large', 'custom']),
                            ),
                            customRoundeness: Schema.optionalKey(Schema.Number),
                            opacity: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isGreaterThanOrEqualTo(0),
                                Schema.isLessThanOrEqualTo(1),
                              ),
                            ),
                          }),
                        ),
                      }),
                    ),
                    buttons: Schema.optionalKey(
                      Schema.Struct({
                        backgroundColor: Schema.optionalKey(Schema.String),
                        color: Schema.optionalKey(Schema.String),
                        blur: Schema.optionalKey(Schema.Number),
                        opacity: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isGreaterThanOrEqualTo(0),
                            Schema.isLessThanOrEqualTo(1),
                          ),
                        ),
                        shadow: Schema.optionalKey(
                          Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                        ),
                        border: Schema.optionalKey(
                          Schema.Struct({
                            thickness: Schema.optionalKey(Schema.Number),
                            color: Schema.optionalKey(Schema.String),
                            roundeness: Schema.optionalKey(
                              Schema.Literals(['none', 'medium', 'large', 'custom']),
                            ),
                            customRoundeness: Schema.optionalKey(Schema.Number),
                            opacity: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isGreaterThanOrEqualTo(0),
                                Schema.isLessThanOrEqualTo(1),
                              ),
                            ),
                          }),
                        ),
                      }),
                    ),
                    inputs: Schema.optionalKey(
                      Schema.Struct({
                        backgroundColor: Schema.optionalKey(Schema.String),
                        color: Schema.optionalKey(Schema.String),
                        blur: Schema.optionalKey(Schema.Number),
                        opacity: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isGreaterThanOrEqualTo(0),
                            Schema.isLessThanOrEqualTo(1),
                          ),
                        ),
                        shadow: Schema.optionalKey(
                          Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                        ),
                        border: Schema.optionalKey(
                          Schema.Struct({
                            thickness: Schema.optionalKey(Schema.Number),
                            color: Schema.optionalKey(Schema.String),
                            roundeness: Schema.optionalKey(
                              Schema.Literals(['none', 'medium', 'large', 'custom']),
                            ),
                            customRoundeness: Schema.optionalKey(Schema.Number),
                            opacity: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isGreaterThanOrEqualTo(0),
                                Schema.isLessThanOrEqualTo(1),
                              ),
                            ),
                          }),
                        ),
                        placeholderColor: Schema.optionalKey(Schema.String),
                      }),
                    ),
                    roundness: Schema.optionalKey(
                      Schema.Literals(['none', 'medium', 'large']).annotate({
                        description: 'Deprecated, use `container.border.roundeness` instead',
                      }),
                    ),
                    buttonsInput: Schema.optionalKey(
                      Schema.Struct({
                        layout: Schema.optionalKey(Schema.Literals(['wrap', 'vertical'])),
                      }),
                    ),
                  }),
                ),
                customCss: Schema.optionalKey(Schema.String),
              }),
            ),
            settings: Schema.optionalKey(
              Schema.Struct({
                general: Schema.optionalKey(
                  Schema.Struct({
                    isBrandingEnabled: Schema.optionalKey(Schema.Boolean),
                    isTypingEmulationEnabled: Schema.optionalKey(Schema.Boolean),
                    isInputPrefillEnabled: Schema.optionalKey(Schema.Boolean),
                    isHideQueryParamsEnabled: Schema.optionalKey(Schema.Boolean),
                    isNewResultOnRefreshEnabled: Schema.optionalKey(Schema.Boolean),
                    rememberUser: Schema.optionalKey(
                      Schema.Struct({
                        isEnabled: Schema.optionalKey(Schema.Boolean),
                        storage: Schema.optionalKey(Schema.Literals(['session', 'local'])),
                      }),
                    ),
                    systemMessages: Schema.optionalKey(
                      Schema.Struct({
                        invalidMessage: Schema.optionalKey(Schema.String),
                        botClosed: Schema.optionalKey(Schema.String),
                        networkErrorTitle: Schema.optionalKey(Schema.String),
                        networkErrorMessage: Schema.optionalKey(Schema.String),
                        popupBlockedTitle: Schema.optionalKey(Schema.String),
                        popupBlockedDescription: Schema.optionalKey(Schema.String),
                        popupBlockedButtonLabel: Schema.optionalKey(Schema.String),
                        fileUploadError: Schema.optionalKey(Schema.String),
                        fileUploadSizeError: Schema.optionalKey(Schema.String),
                        whatsAppPictureChoiceSelectLabel: Schema.optionalKey(Schema.String),
                      }),
                    ),
                  }),
                ),
                typingEmulation: Schema.optionalKey(
                  Schema.Struct({
                    enabled: Schema.optionalKey(Schema.Boolean),
                    speed: Schema.optionalKey(Schema.Number),
                    maxDelay: Schema.optionalKey(Schema.Number),
                    delayBetweenBubbles: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isGreaterThanOrEqualTo(0),
                        Schema.isLessThanOrEqualTo(5),
                      ),
                    ),
                    isDisabledOnFirstMessage: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
                metadata: Schema.optionalKey(
                  Schema.Struct({
                    title: Schema.optionalKey(Schema.String),
                    description: Schema.optionalKey(Schema.String),
                    imageUrl: Schema.optionalKey(Schema.String),
                    favIconUrl: Schema.optionalKey(Schema.String),
                    customHeadCode: Schema.optionalKey(Schema.String),
                    googleTagManagerId: Schema.optionalKey(Schema.String),
                    allowIndexing: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
                whatsApp: Schema.optionalKey(
                  Schema.Struct({
                    isEnabled: Schema.optionalKey(Schema.Boolean),
                    startCondition: Schema.optionalKey(
                      Schema.Struct({
                        logicalOperator: Schema.optionalKey(Schema.Literals(['OR', 'AND'])),
                        comparisons: Schema.Array(
                          Schema.Struct({
                            id: Schema.String,
                            comparisonOperator: Schema.optionalKey(
                              Schema.Literals([
                                'Equal to',
                                'Not equal',
                                'Contains',
                                'Does not contain',
                                'Greater than',
                                'Greater or equal to',
                                'Less than',
                                'Less or equal to',
                                'Is set',
                                'Is empty',
                                'Starts with',
                                'Ends with',
                                'Matches regex',
                                'Does not match regex',
                              ]),
                            ),
                            value: Schema.optionalKey(Schema.String),
                          }),
                        ),
                      }),
                    ),
                    sessionExpiryTimeout: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isGreaterThanOrEqualTo(0.01),
                        Schema.isLessThanOrEqualTo(48),
                      ).annotate({
                        description: 'Expiration delay in hours after latest interaction',
                      }),
                    ),
                    errorAndMarketingStatusWebhookForwardUrl: Schema.optionalKey(
                      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                    ),
                    isWebhookForwardingEnabled: Schema.optionalKey(Schema.Boolean),
                    webhookForwardingEventTypes: Schema.optionalKey(
                      Schema.Array(Schema.Literals(['all', 'errorStatuses', 'marketingStatuses'])),
                    ),
                  }),
                ),
                publicShare: Schema.optionalKey(
                  Schema.Struct({ isEnabled: Schema.optionalKey(Schema.Boolean) }),
                ),
                security: Schema.optionalKey(
                  Schema.Struct({
                    allowedOrigins: Schema.optionalKey(Schema.Array(Schema.String)),
                  }),
                ),
              }),
            ),
            folderId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
            variables: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  id: Schema.String,
                  name: Schema.String,
                  isSessionVariable: Schema.optionalKey(Schema.Boolean),
                  value: Schema.optionalKey(
                    Schema.Union([
                      Schema.Union([
                        Schema.String,
                        Schema.Array(Schema.Union([Schema.String, Schema.Null])),
                      ]),
                      Schema.Null,
                    ]),
                  ),
                }),
              ),
            ),
            edges: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  id: Schema.String,
                  from: Schema.Union([
                    Schema.Struct({
                      blockId: Schema.String,
                      itemId: Schema.optionalKey(Schema.String),
                      pathId: Schema.optionalKey(Schema.String),
                    }),
                    Schema.Struct({ eventId: Schema.String }),
                  ]),
                  to: Schema.Struct({
                    groupId: Schema.String,
                    blockId: Schema.optionalKey(Schema.String),
                  }),
                }),
              ),
            ),
            resultsTablePreferences: Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  columnsOrder: Schema.Array(Schema.String),
                  columnsVisibility: Schema.Record(Schema.String, Schema.Boolean),
                  columnsWidth: Schema.Record(Schema.String, Schema.Number),
                }),
                Schema.Null,
              ]),
            ),
            publicId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
            customDomain: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          typebot: Schema.Struct({
            version: Schema.Literals(['6', '6.1']),
            id: Schema.String,
            name: Schema.String,
            events: Schema.Tuple([
              Schema.Struct({
                id: Schema.String,
                outgoingEdgeId: Schema.optionalKey(Schema.String),
                graphCoordinates: Schema.Struct({ x: Schema.Number, y: Schema.Number }),
                type: Schema.Literal('start'),
              }),
            ]),
            groups: Schema.Array(
              Schema.Struct({
                id: Schema.String,
                title: Schema.String,
                graphCoordinates: Schema.Struct({ x: Schema.Number, y: Schema.Number }),
                blocks: Schema.Array(
                  Schema.Union([
                    StartSchema,
                    Schema.Union([
                      Schema.Struct({
                        id: Schema.String,
                        outgoingEdgeId: Schema.optionalKey(Schema.String),
                        type: Schema.Literal('text'),
                        content: Schema.optionalKey(
                          Schema.Struct({
                            html: Schema.optionalKey(Schema.String),
                            richText: Schema.optionalKey(
                              Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                            ),
                            plainText: Schema.optionalKey(Schema.String),
                          }),
                        ),
                      }),
                      ImageSchema,
                      Schema.Struct({
                        id: Schema.String,
                        outgoingEdgeId: Schema.optionalKey(Schema.String),
                        type: Schema.Literal('video'),
                        content: Schema.optionalKey(
                          Schema.Struct({
                            url: Schema.optionalKey(Schema.String),
                            id: Schema.optionalKey(Schema.String),
                            type: Schema.optionalKey(
                              Schema.Literals(['url', 'youtube', 'vimeo', 'tiktok', 'gumlet']),
                            ),
                            height: Schema.optionalKey(Schema.Unknown),
                            aspectRatio: Schema.optionalKey(Schema.String),
                            maxWidth: Schema.optionalKey(Schema.String),
                            queryParamsStr: Schema.optionalKey(Schema.String),
                            areControlsDisplayed: Schema.optionalKey(Schema.Boolean),
                            isAutoplayEnabled: Schema.optionalKey(Schema.Boolean),
                          }),
                        ),
                      }),
                      Schema.Struct({
                        id: Schema.String,
                        outgoingEdgeId: Schema.optionalKey(Schema.String),
                        type: Schema.Literal('embed'),
                        content: Schema.optionalKey(
                          Schema.Struct({
                            url: Schema.optionalKey(Schema.String),
                            height: Schema.optionalKey(Schema.Unknown),
                            waitForEvent: Schema.optionalKey(
                              Schema.Struct({
                                isEnabled: Schema.optionalKey(Schema.Boolean),
                                name: Schema.optionalKey(Schema.String),
                                saveDataInVariableId: Schema.optionalKey(Schema.String),
                              }),
                            ),
                          }),
                        ),
                      }),
                      AudioSchema,
                    ]),
                    Schema.Union([
                      TextInputSchema,
                      EmailInputSchema,
                      Schema.Struct({
                        id: Schema.String,
                        outgoingEdgeId: Schema.optionalKey(Schema.String),
                        type: Schema.Literal('number input'),
                        options: Schema.optionalKey(
                          Schema.Struct({
                            variableId: Schema.optionalKey(Schema.String),
                            labels: Schema.optionalKey(
                              Schema.Struct({
                                placeholder: Schema.optionalKey(Schema.String),
                                button: Schema.optionalKey(Schema.String),
                              }),
                            ),
                            min: Schema.optionalKey(Schema.Unknown),
                            max: Schema.optionalKey(Schema.Unknown),
                            step: Schema.optionalKey(Schema.Unknown),
                            locale: Schema.optionalKey(
                              Schema.String.check(Schema.isPattern(/^[a-z]{2}(-[A-Z]{2})?$/)),
                            ),
                            style: Schema.optionalKey(
                              Schema.Literals(['decimal', 'currency', 'percent', 'unit']),
                            ),
                            currency: Schema.optionalKey(Schema.String),
                            unit: Schema.optionalKey(
                              Schema.Literals([
                                'acre',
                                'bit',
                                'byte',
                                'celsius',
                                'centimeter',
                                'day',
                                'degree',
                                'fahrenheit',
                                'fluid-ounce',
                                'foot',
                                'gallon',
                                'gigabit',
                                'gigabyte',
                                'gram',
                                'hectare',
                                'hour',
                                'inch',
                                'kilobit',
                                'kilobyte',
                                'kilogram',
                                'kilometer',
                                'liter',
                                'megabit',
                                'megabyte',
                                'meter',
                                'microsecond',
                                'mile',
                                'mile-scandinavian',
                                'milliliter',
                                'millimeter',
                                'millisecond',
                                'minute',
                                'month',
                                'nanosecond',
                                'ounce',
                                'percent',
                                'petabyte',
                                'pound',
                                'second',
                                'stone',
                                'terabit',
                                'terabyte',
                                'week',
                                'yard',
                                'year',
                              ]),
                            ),
                          }),
                        ),
                      }),
                      UrlInputSchema,
                      PhoneNumberInputSchema,
                      DateInputSchema,
                      TimeInputSchema,
                      PaymentInputSchema,
                      Schema.Struct({
                        id: Schema.String,
                        outgoingEdgeId: Schema.optionalKey(Schema.String),
                        type: Schema.Literal('rating input'),
                        options: Schema.optionalKey(
                          Schema.Struct({
                            variableId: Schema.optionalKey(Schema.String),
                            buttonType: Schema.optionalKey(
                              Schema.Union([Schema.Literal('Icons'), Schema.Literal('Numbers')]),
                            ),
                            length: Schema.optionalKey(Schema.Number),
                            startsAt: Schema.optionalKey(Schema.Unknown),
                            labels: Schema.optionalKey(
                              Schema.Struct({
                                left: Schema.optionalKey(Schema.String),
                                right: Schema.optionalKey(Schema.String),
                                button: Schema.optionalKey(Schema.String),
                              }),
                            ),
                            customIcon: Schema.optionalKey(
                              Schema.Struct({
                                isEnabled: Schema.optionalKey(Schema.Boolean),
                                svg: Schema.optionalKey(Schema.String),
                              }),
                            ),
                            isOneClickSubmitEnabled: Schema.optionalKey(Schema.Boolean),
                          }),
                        ),
                      }),
                      CardsSchema,
                      ChoiceInputSchema,
                      FileInputSchema,
                      PictureChoiceInputSchema,
                    ]),
                    Schema.Union([
                      CodeSchema,
                      RedirectSchema,
                      SetVariableSchema,
                      TypebotLinkSchema,
                      WaitSchema,
                      JumpSchema,
                      ReturnSchema,
                      ConditionSchema,
                      AbTestSchema,
                      WebhookSchema,
                    ]),
                    Schema.Union([
                      ChatwootSchema,
                      Schema.Struct({
                        id: Schema.String,
                        outgoingEdgeId: Schema.optionalKey(Schema.String),
                        type: Schema.Literal('Google Analytics'),
                        options: Schema.optionalKey(
                          Schema.Struct({
                            trackingId: Schema.optionalKey(Schema.String),
                            category: Schema.optionalKey(Schema.String),
                            action: Schema.optionalKey(Schema.String),
                            label: Schema.optionalKey(Schema.String),
                            value: Schema.optionalKey(Schema.Unknown),
                            sendTo: Schema.optionalKey(Schema.String),
                          }),
                        ),
                      }),
                      Schema.Struct({
                        id: Schema.String,
                        outgoingEdgeId: Schema.optionalKey(Schema.String),
                        type: Schema.Literal('OpenAI'),
                        options: Schema.optionalKey(
                          Schema.Union([
                            Schema.Struct({
                              task: Schema.optionalKey(Schema.Unknown),
                              credentialsId: Schema.optionalKey(Schema.String),
                              baseUrl: Schema.optionalKey(Schema.String),
                              apiVersion: Schema.optionalKey(Schema.String),
                            }),
                            Schema.Struct({
                              task: Schema.Literal('Create chat completion'),
                              model: Schema.optionalKey(Schema.String),
                              messages: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                              advancedSettings: Schema.optionalKey(
                                Schema.Struct({ temperature: Schema.optionalKey(Schema.Unknown) }),
                              ),
                              responseMapping: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                              credentialsId: Schema.optionalKey(Schema.String),
                              baseUrl: Schema.optionalKey(Schema.String),
                              apiVersion: Schema.optionalKey(Schema.String),
                            }),
                            CreateImageSchema,
                            CreateSpeechSchema,
                          ]),
                        ),
                      }),
                      EmailSchema,
                      PixelSchema,
                      GoogleSheetsSchema,
                      MakeComSchema,
                      PabblySchema,
                      Schema.Struct({
                        id: Schema.String,
                        outgoingEdgeId: Schema.optionalKey(Schema.String),
                        type: Schema.Literal('Webhook').annotate({
                          description: 'Legacy name for HTTP Request block',
                        }),
                        options: Schema.optionalKey(
                          Schema.Struct({
                            variablesForTest: Schema.optionalKey(
                              Schema.Array(
                                Schema.Struct({
                                  id: Schema.optionalKey(Schema.Unknown),
                                  variableId: Schema.optionalKey(Schema.Unknown),
                                  value: Schema.optionalKey(Schema.Unknown),
                                }),
                              ),
                            ),
                            responseVariableMapping: Schema.optionalKey(
                              Schema.Array(
                                Schema.Struct({
                                  id: Schema.optionalKey(Schema.Unknown),
                                  variableId: Schema.optionalKey(Schema.Unknown),
                                  bodyPath: Schema.optionalKey(Schema.Unknown),
                                }),
                              ),
                            ),
                            isCustomBody: Schema.optionalKey(Schema.Boolean),
                            isExecutedOnClient: Schema.optionalKey(Schema.Boolean),
                            webhook: Schema.optionalKey(
                              Schema.Struct({
                                queryParams: Schema.optionalKey(
                                  Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                                ),
                                headers: Schema.optionalKey(
                                  Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                                ),
                                method: Schema.optionalKey(
                                  Schema.Literals([
                                    'POST',
                                    'GET',
                                    'PUT',
                                    'DELETE',
                                    'PATCH',
                                    'HEAD',
                                    'CONNECT',
                                    'OPTIONS',
                                    'TRACE',
                                  ]),
                                ),
                                url: Schema.optionalKey(Schema.String),
                                body: Schema.optionalKey(Schema.String),
                              }),
                            ),
                            timeout: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isGreaterThanOrEqualTo(1),
                                Schema.isLessThanOrEqualTo(120),
                              ),
                            ),
                            proxyCredentialsId: Schema.optionalKey(Schema.String),
                          }),
                        ),
                      }),
                      ZapierSchema,
                    ]),
                    Schema.Union([
                      Schema.Struct({
                        id: Schema.String,
                        outgoingEdgeId: Schema.optionalKey(Schema.String),
                        type: Schema.Literal('openai'),
                        options: Schema.optionalKey(
                          Schema.Union([
                            Schema.Struct({
                              baseUrl: Schema.optionalKey(Schema.String),
                              apiVersion: Schema.optionalKey(Schema.String),
                              credentialsId: Schema.optionalKey(Schema.String),
                              action: Schema.optionalKey(Schema.Unknown),
                            }),
                            Schema.Struct({
                              baseUrl: Schema.optionalKey(Schema.String),
                              apiVersion: Schema.optionalKey(Schema.String),
                              credentialsId: Schema.optionalKey(Schema.String),
                              action: Schema.Literal('Create chat completion'),
                              model: Schema.optionalKey(Schema.String),
                              messages: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                              tools: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                              temperature: Schema.optionalKey(Schema.Unknown),
                              responseMapping: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                            }),
                            AskAssistantSchema,
                            Schema.Struct({
                              baseUrl: Schema.optionalKey(Schema.String),
                              apiVersion: Schema.optionalKey(Schema.String),
                              credentialsId: Schema.optionalKey(Schema.String),
                              action: Schema.Literal('Ask Model'),
                              model: Schema.optionalKey(Schema.String),
                              message: Schema.optionalKey(Schema.String),
                              instructions: Schema.optionalKey(Schema.String),
                              responseIdVariableId: Schema.optionalKey(Schema.String),
                              fileSearchVectorStoreIds: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                              fileSearchMaxNumResults: Schema.optionalKey(Schema.Unknown),
                              fileSearchScoreThreshold: Schema.optionalKey(Schema.Unknown),
                              webSearchEnabled: Schema.optionalKey(Schema.Boolean),
                              codeInterpreterEnabled: Schema.optionalKey(Schema.Boolean),
                              functions: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                              temperature: Schema.optionalKey(Schema.Unknown),
                              responseMapping: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                            }),
                            Schema.Struct({
                              baseUrl: Schema.optionalKey(Schema.String),
                              apiVersion: Schema.optionalKey(Schema.String),
                              credentialsId: Schema.optionalKey(Schema.String),
                              action: Schema.Literal('Generate variables'),
                              model: Schema.optionalKey(Schema.String),
                              prompt: Schema.optionalKey(Schema.String),
                              variablesToExtract: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                            }),
                            Schema.Struct({
                              baseUrl: Schema.optionalKey(Schema.String),
                              apiVersion: Schema.optionalKey(Schema.String),
                              credentialsId: Schema.optionalKey(Schema.String),
                              action: Schema.Literal('Create speech'),
                              model: Schema.optionalKey(Schema.String),
                              input: Schema.optionalKey(Schema.String),
                              instructions: Schema.optionalKey(Schema.String),
                              voice: Schema.optionalKey(
                                Schema.Literals([
                                  'alloy',
                                  'echo',
                                  'fable',
                                  'onyx',
                                  'nova',
                                  'shimmer',
                                ]),
                              ),
                              saveUrlInVariableId: Schema.optionalKey(Schema.String),
                            }),
                            CreateTranscriptionSchema,
                          ]),
                        ),
                      }),
                      CalComSchema,
                      ChatNodeSchema,
                      QrCodeSchema,
                      Schema.Struct({
                        id: Schema.String,
                        outgoingEdgeId: Schema.optionalKey(Schema.String),
                        type: Schema.Literal('dify-ai'),
                        options: Schema.optionalKey(
                          Schema.Union([
                            Schema.Struct({
                              credentialsId: Schema.optionalKey(Schema.String),
                              action: Schema.optionalKey(Schema.Unknown),
                            }),
                            Schema.Struct({
                              credentialsId: Schema.optionalKey(Schema.String),
                              action: Schema.Literal('Create Chat Message'),
                              query: Schema.optionalKey(Schema.String),
                              conversationVariableId: Schema.optionalKey(Schema.String),
                              user: Schema.optionalKey(Schema.String),
                              inputs: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                              responseMapping: Schema.optionalKey(Schema.Unknown),
                            }),
                            QueryKnowledgeBaseSchema,
                          ]),
                        ),
                      }),
                      Schema.Struct({
                        id: Schema.String,
                        outgoingEdgeId: Schema.optionalKey(Schema.String),
                        type: Schema.Literal('mistral'),
                        options: Schema.optionalKey(
                          Schema.Union([
                            Schema.Struct({
                              credentialsId: Schema.optionalKey(Schema.String),
                              action: Schema.optionalKey(Schema.Unknown),
                            }),
                            Schema.Struct({
                              credentialsId: Schema.optionalKey(Schema.String),
                              action: Schema.Literal('Create chat completion'),
                              model: Schema.optionalKey(Schema.String),
                              messages: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                              tools: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                              temperature: Schema.optionalKey(Schema.Unknown),
                              responseMapping: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                            }),
                            Schema.Struct({
                              credentialsId: Schema.optionalKey(Schema.String),
                              action: Schema.Literal('Generate variables'),
                              model: Schema.optionalKey(Schema.String),
                              prompt: Schema.optionalKey(Schema.String),
                              variablesToExtract: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                            }),
                          ]),
                        ),
                      }),
                      ElevenlabsSchema,
                      Schema.Struct({
                        id: Schema.String,
                        outgoingEdgeId: Schema.optionalKey(Schema.String),
                        type: Schema.Literal('anthropic'),
                        options: Schema.optionalKey(
                          Schema.Union([
                            Schema.Struct({
                              credentialsId: Schema.optionalKey(Schema.String),
                              action: Schema.optionalKey(Schema.Unknown),
                            }),
                            Schema.Struct({
                              credentialsId: Schema.optionalKey(Schema.String),
                              action: Schema.Literal('Create Chat Message'),
                              model: Schema.optionalKey(Schema.String),
                              messages: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                              tools: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                              systemMessage: Schema.optionalKey(Schema.String),
                              temperature: Schema.optionalKey(Schema.Unknown),
                              maxTokens: Schema.optionalKey(Schema.Unknown),
                              responseMapping: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                            }),
                            Schema.Struct({
                              credentialsId: Schema.optionalKey(Schema.String),
                              action: Schema.Literal('Generate variables'),
                              model: Schema.optionalKey(Schema.String),
                              prompt: Schema.optionalKey(Schema.String),
                              variablesToExtract: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                            }),
                          ]),
                        ),
                      }),
                      Schema.Struct({
                        id: Schema.String,
                        outgoingEdgeId: Schema.optionalKey(Schema.String),
                        type: Schema.Literal('together-ai'),
                        options: Schema.optionalKey(
                          Schema.Union([
                            Schema.Struct({
                              credentialsId: Schema.optionalKey(Schema.String),
                              action: Schema.optionalKey(Schema.Unknown),
                            }),
                            Schema.Struct({
                              credentialsId: Schema.optionalKey(Schema.String),
                              action: Schema.Literal('Create chat completion'),
                              model: Schema.optionalKey(Schema.String),
                              messages: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                              tools: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                              temperature: Schema.optionalKey(Schema.Unknown),
                              responseMapping: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                            }),
                          ]),
                        ),
                      }),
                      Schema.Struct({
                        id: Schema.String,
                        outgoingEdgeId: Schema.optionalKey(Schema.String),
                        type: Schema.Literal('open-router'),
                        options: Schema.optionalKey(
                          Schema.Union([
                            Schema.Struct({
                              credentialsId: Schema.optionalKey(Schema.String),
                              action: Schema.optionalKey(Schema.Unknown),
                            }),
                            Schema.Struct({
                              credentialsId: Schema.optionalKey(Schema.String),
                              action: Schema.Literal('Create chat completion'),
                              model: Schema.optionalKey(Schema.String),
                              messages: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                              tools: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                              temperature: Schema.optionalKey(Schema.Unknown),
                              responseMapping: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                            }),
                          ]),
                        ),
                      }),
                      NocodbSchema,
                      SegmentSchema,
                      Schema.Struct({
                        id: Schema.String,
                        outgoingEdgeId: Schema.optionalKey(Schema.String),
                        type: Schema.Literal('groq'),
                        options: Schema.optionalKey(
                          Schema.Union([
                            Schema.Struct({
                              credentialsId: Schema.optionalKey(Schema.String),
                              action: Schema.optionalKey(Schema.Unknown),
                            }),
                            Schema.Struct({
                              credentialsId: Schema.optionalKey(Schema.String),
                              action: Schema.Literal('Create chat completion'),
                              model: Schema.optionalKey(Schema.String),
                              messages: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                              tools: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                              temperature: Schema.optionalKey(Schema.Unknown),
                              responseMapping: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                            }),
                          ]),
                        ),
                      }),
                      ZendeskSchema,
                      PosthogSchema,
                      Schema.Struct({
                        id: Schema.String,
                        outgoingEdgeId: Schema.optionalKey(Schema.String),
                        type: Schema.Literal('perplexity'),
                        options: Schema.optionalKey(
                          Schema.Union([
                            Schema.Struct({
                              credentialsId: Schema.optionalKey(Schema.String),
                              action: Schema.optionalKey(Schema.Unknown),
                            }),
                            Schema.Struct({
                              credentialsId: Schema.optionalKey(Schema.String),
                              action: Schema.Literal('Create chat completion'),
                              model: Schema.optionalKey(Schema.String),
                              messages: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                              tools: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                              temperature: Schema.optionalKey(Schema.Unknown),
                              responseMapping: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                            }),
                          ]),
                        ),
                      }),
                      Schema.Struct({
                        id: Schema.String,
                        outgoingEdgeId: Schema.optionalKey(Schema.String),
                        type: Schema.Literal('deepseek'),
                        options: Schema.optionalKey(
                          Schema.Union([
                            Schema.Struct({
                              credentialsId: Schema.optionalKey(Schema.String),
                              action: Schema.optionalKey(Schema.Unknown),
                            }),
                            Schema.Struct({
                              credentialsId: Schema.optionalKey(Schema.String),
                              action: Schema.Literal('Create chat completion'),
                              model: Schema.optionalKey(Schema.String),
                              messages: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                              tools: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                              temperature: Schema.optionalKey(Schema.Unknown),
                              responseMapping: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                            }),
                          ]),
                        ),
                      }),
                      Schema.Struct({
                        id: Schema.String,
                        outgoingEdgeId: Schema.optionalKey(Schema.String),
                        type: Schema.Literal('blink'),
                        options: Schema.optionalKey(
                          Schema.Union([
                            Schema.Struct({
                              credentialsId: Schema.optionalKey(Schema.String),
                              action: Schema.optionalKey(Schema.Unknown),
                            }),
                            GetUsersSchema,
                            Schema.Struct({
                              credentialsId: Schema.optionalKey(Schema.String),
                              action: Schema.Literal('Send Feed Event'),
                              categoryId: Schema.optionalKey(Schema.String),
                              ribbonColor: Schema.optionalKey(Schema.String),
                              sections: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                              allowComments: Schema.optionalKey(Schema.Boolean),
                              allowReactions: Schema.optionalKey(Schema.Boolean),
                              userIds: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                              groupIds: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                              pushNotification: Schema.optionalKey(
                                Schema.Struct({
                                  title: Schema.optionalKey(Schema.Unknown),
                                  text: Schema.optionalKey(Schema.Unknown),
                                }),
                              ),
                              responseMapping: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                            }),
                            SendChatMessageSchema,
                            Schema.Struct({
                              credentialsId: Schema.optionalKey(Schema.String),
                              action: Schema.Literal('Redirect'),
                              url: Schema.optionalKey(Schema.String),
                            }),
                          ]),
                        ),
                      }),
                      GmailSchema,
                    ]),
                  ]),
                ),
              }),
            ),
            edges: Schema.Array(
              Schema.Struct({
                id: Schema.String,
                from: Schema.Union([
                  Schema.Struct({
                    blockId: Schema.String,
                    itemId: Schema.optionalKey(Schema.String),
                    pathId: Schema.optionalKey(Schema.String),
                  }),
                  Schema.Struct({ eventId: Schema.String }),
                ]),
                to: Schema.Struct({
                  groupId: Schema.String,
                  blockId: Schema.optionalKey(Schema.String),
                }),
              }),
            ),
            variables: Schema.Array(
              Schema.Struct({
                id: Schema.String,
                name: Schema.String,
                isSessionVariable: Schema.optionalKey(Schema.Boolean),
                value: Schema.optionalKey(
                  Schema.Union([
                    Schema.Union([
                      Schema.String,
                      Schema.Array(Schema.Union([Schema.String, Schema.Null])),
                    ]),
                    Schema.Null,
                  ]),
                ),
              }),
            ),
            theme: Schema.Struct({
              general: Schema.optionalKey(
                Schema.Struct({
                  font: Schema.optionalKey(
                    Schema.Union([
                      Schema.String,
                      Schema.Union([
                        GoogleSchema,
                        Schema.Struct({
                          type: Schema.Literal('Custom'),
                          family: Schema.optionalKey(Schema.String),
                          css: Schema.optionalKey(Schema.String),
                          url: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Deprecated, use `css` instead',
                            }),
                          ),
                        }),
                      ]),
                    ]),
                  ),
                  background: Schema.optionalKey(
                    Schema.Struct({
                      type: Schema.optionalKey(Schema.Literals(['Color', 'Image', 'None'])),
                      content: Schema.optionalKey(Schema.String),
                    }),
                  ),
                  progressBar: Schema.optionalKey(
                    Schema.Struct({
                      isEnabled: Schema.optionalKey(Schema.Boolean),
                      color: Schema.optionalKey(Schema.String),
                      backgroundColor: Schema.optionalKey(Schema.String),
                      placement: Schema.optionalKey(Schema.Literals(['Top', 'Bottom'])),
                      thickness: Schema.optionalKey(Schema.Number),
                      position: Schema.optionalKey(Schema.Literals(['fixed', 'absolute'])),
                    }),
                  ),
                }),
              ),
              chat: Schema.optionalKey(
                Schema.Struct({
                  container: Schema.optionalKey(
                    Schema.Struct({
                      maxWidth: Schema.optionalKey(Schema.String),
                      maxHeight: Schema.optionalKey(Schema.String),
                      backgroundColor: Schema.optionalKey(Schema.String),
                      color: Schema.optionalKey(Schema.String),
                      blur: Schema.optionalKey(Schema.Number),
                      opacity: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isGreaterThanOrEqualTo(0),
                          Schema.isLessThanOrEqualTo(1),
                        ),
                      ),
                      shadow: Schema.optionalKey(
                        Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                      ),
                      border: Schema.optionalKey(
                        Schema.Struct({
                          thickness: Schema.optionalKey(Schema.Number),
                          color: Schema.optionalKey(Schema.String),
                          roundeness: Schema.optionalKey(
                            Schema.Literals(['none', 'medium', 'large', 'custom']),
                          ),
                          customRoundeness: Schema.optionalKey(Schema.Number),
                          opacity: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(1),
                            ),
                          ),
                        }),
                      ),
                    }),
                  ),
                  hostAvatar: Schema.optionalKey(
                    Schema.Struct({
                      isEnabled: Schema.optionalKey(Schema.Boolean),
                      url: Schema.optionalKey(Schema.String),
                    }),
                  ),
                  guestAvatar: Schema.optionalKey(
                    Schema.Struct({
                      isEnabled: Schema.optionalKey(Schema.Boolean),
                      url: Schema.optionalKey(Schema.String),
                    }),
                  ),
                  hostBubbles: Schema.optionalKey(
                    Schema.Struct({
                      backgroundColor: Schema.optionalKey(Schema.String),
                      color: Schema.optionalKey(Schema.String),
                      blur: Schema.optionalKey(Schema.Number),
                      opacity: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isGreaterThanOrEqualTo(0),
                          Schema.isLessThanOrEqualTo(1),
                        ),
                      ),
                      shadow: Schema.optionalKey(
                        Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                      ),
                      border: Schema.optionalKey(
                        Schema.Struct({
                          thickness: Schema.optionalKey(Schema.Number),
                          color: Schema.optionalKey(Schema.String),
                          roundeness: Schema.optionalKey(
                            Schema.Literals(['none', 'medium', 'large', 'custom']),
                          ),
                          customRoundeness: Schema.optionalKey(Schema.Number),
                          opacity: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(1),
                            ),
                          ),
                        }),
                      ),
                    }),
                  ),
                  guestBubbles: Schema.optionalKey(
                    Schema.Struct({
                      backgroundColor: Schema.optionalKey(Schema.String),
                      color: Schema.optionalKey(Schema.String),
                      blur: Schema.optionalKey(Schema.Number),
                      opacity: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isGreaterThanOrEqualTo(0),
                          Schema.isLessThanOrEqualTo(1),
                        ),
                      ),
                      shadow: Schema.optionalKey(
                        Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                      ),
                      border: Schema.optionalKey(
                        Schema.Struct({
                          thickness: Schema.optionalKey(Schema.Number),
                          color: Schema.optionalKey(Schema.String),
                          roundeness: Schema.optionalKey(
                            Schema.Literals(['none', 'medium', 'large', 'custom']),
                          ),
                          customRoundeness: Schema.optionalKey(Schema.Number),
                          opacity: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(1),
                            ),
                          ),
                        }),
                      ),
                    }),
                  ),
                  buttons: Schema.optionalKey(
                    Schema.Struct({
                      backgroundColor: Schema.optionalKey(Schema.String),
                      color: Schema.optionalKey(Schema.String),
                      blur: Schema.optionalKey(Schema.Number),
                      opacity: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isGreaterThanOrEqualTo(0),
                          Schema.isLessThanOrEqualTo(1),
                        ),
                      ),
                      shadow: Schema.optionalKey(
                        Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                      ),
                      border: Schema.optionalKey(
                        Schema.Struct({
                          thickness: Schema.optionalKey(Schema.Number),
                          color: Schema.optionalKey(Schema.String),
                          roundeness: Schema.optionalKey(
                            Schema.Literals(['none', 'medium', 'large', 'custom']),
                          ),
                          customRoundeness: Schema.optionalKey(Schema.Number),
                          opacity: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(1),
                            ),
                          ),
                        }),
                      ),
                    }),
                  ),
                  inputs: Schema.optionalKey(
                    Schema.Struct({
                      backgroundColor: Schema.optionalKey(Schema.String),
                      color: Schema.optionalKey(Schema.String),
                      blur: Schema.optionalKey(Schema.Number),
                      opacity: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isGreaterThanOrEqualTo(0),
                          Schema.isLessThanOrEqualTo(1),
                        ),
                      ),
                      shadow: Schema.optionalKey(
                        Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                      ),
                      border: Schema.optionalKey(
                        Schema.Struct({
                          thickness: Schema.optionalKey(Schema.Number),
                          color: Schema.optionalKey(Schema.String),
                          roundeness: Schema.optionalKey(
                            Schema.Literals(['none', 'medium', 'large', 'custom']),
                          ),
                          customRoundeness: Schema.optionalKey(Schema.Number),
                          opacity: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(1),
                            ),
                          ),
                        }),
                      ),
                      placeholderColor: Schema.optionalKey(Schema.String),
                    }),
                  ),
                  roundness: Schema.optionalKey(
                    Schema.Literals(['none', 'medium', 'large']).annotate({
                      description: 'Deprecated, use `container.border.roundeness` instead',
                    }),
                  ),
                  buttonsInput: Schema.optionalKey(
                    Schema.Struct({
                      layout: Schema.optionalKey(Schema.Literals(['wrap', 'vertical'])),
                    }),
                  ),
                }),
              ),
              customCss: Schema.optionalKey(Schema.String),
            }),
            selectedThemeTemplateId: Schema.Union([Schema.String, Schema.Null]),
            settings: Schema.Struct({
              general: Schema.optionalKey(
                Schema.Struct({
                  isBrandingEnabled: Schema.optionalKey(Schema.Boolean),
                  isTypingEmulationEnabled: Schema.optionalKey(Schema.Boolean),
                  isInputPrefillEnabled: Schema.optionalKey(Schema.Boolean),
                  isHideQueryParamsEnabled: Schema.optionalKey(Schema.Boolean),
                  isNewResultOnRefreshEnabled: Schema.optionalKey(Schema.Boolean),
                  rememberUser: Schema.optionalKey(
                    Schema.Struct({
                      isEnabled: Schema.optionalKey(Schema.Boolean),
                      storage: Schema.optionalKey(Schema.Literals(['session', 'local'])),
                    }),
                  ),
                  systemMessages: Schema.optionalKey(
                    Schema.Struct({
                      invalidMessage: Schema.optionalKey(Schema.String),
                      botClosed: Schema.optionalKey(Schema.String),
                      networkErrorTitle: Schema.optionalKey(Schema.String),
                      networkErrorMessage: Schema.optionalKey(Schema.String),
                      popupBlockedTitle: Schema.optionalKey(Schema.String),
                      popupBlockedDescription: Schema.optionalKey(Schema.String),
                      popupBlockedButtonLabel: Schema.optionalKey(Schema.String),
                      fileUploadError: Schema.optionalKey(Schema.String),
                      fileUploadSizeError: Schema.optionalKey(Schema.String),
                      whatsAppPictureChoiceSelectLabel: Schema.optionalKey(Schema.String),
                    }),
                  ),
                }),
              ),
              typingEmulation: Schema.optionalKey(
                Schema.Struct({
                  enabled: Schema.optionalKey(Schema.Boolean),
                  speed: Schema.optionalKey(Schema.Number),
                  maxDelay: Schema.optionalKey(Schema.Number),
                  delayBetweenBubbles: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isGreaterThanOrEqualTo(0),
                      Schema.isLessThanOrEqualTo(5),
                    ),
                  ),
                  isDisabledOnFirstMessage: Schema.optionalKey(Schema.Boolean),
                }),
              ),
              metadata: Schema.optionalKey(
                Schema.Struct({
                  title: Schema.optionalKey(Schema.String),
                  description: Schema.optionalKey(Schema.String),
                  imageUrl: Schema.optionalKey(Schema.String),
                  favIconUrl: Schema.optionalKey(Schema.String),
                  customHeadCode: Schema.optionalKey(Schema.String),
                  googleTagManagerId: Schema.optionalKey(Schema.String),
                  allowIndexing: Schema.optionalKey(Schema.Boolean),
                }),
              ),
              whatsApp: Schema.optionalKey(Schema.Unknown),
              publicShare: Schema.optionalKey(
                Schema.Struct({ isEnabled: Schema.optionalKey(Schema.Boolean) }),
              ),
              security: Schema.optionalKey(
                Schema.Struct({ allowedOrigins: Schema.optionalKey(Schema.Array(Schema.String)) }),
              ),
            }),
            createdAt: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            updatedAt: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            icon: Schema.Union([Schema.String, Schema.Null]),
            folderId: Schema.Union([Schema.String, Schema.Null]),
            publicId: Schema.Union([Schema.String, Schema.Null]),
            customDomain: Schema.Union([Schema.String, Schema.Null]),
            workspaceId: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
            resultsTablePreferences: Schema.Union([
              Schema.Struct({
                columnsOrder: Schema.Array(Schema.String),
                columnsVisibility: Schema.Record(Schema.String, Schema.Boolean),
                columnsWidth: Schema.Record(Schema.String, Schema.Number),
              }),
              Schema.Null,
            ]),
            isArchived: Schema.Boolean,
            isClosed: Schema.Boolean,
            whatsAppCredentialsId: Schema.Union([Schema.String, Schema.Null]),
            riskLevel: Schema.Union([Schema.Number, Schema.Null]),
            spaceId: Schema.Union([Schema.String, Schema.Null]),
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TypebotsTypebotId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          typebotId: Schema.String.annotate({
            description: "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)",
          }),
          migrateToLatestVersion: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description: 'If enabled, the typebot will be converted to the latest schema version',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          typebot: Schema.Union([
            Schema.Struct({
              version: Schema.Literals(['6', '6.1']),
              id: Schema.String,
              name: Schema.String,
              events: Schema.Tuple([
                Schema.Struct({
                  id: Schema.String,
                  outgoingEdgeId: Schema.optionalKey(Schema.String),
                  graphCoordinates: Schema.Struct({ x: Schema.Number, y: Schema.Number }),
                  type: Schema.Literal('start'),
                }),
              ]),
              groups: Schema.Array(
                Schema.Struct({
                  id: Schema.String,
                  title: Schema.String,
                  graphCoordinates: Schema.Struct({ x: Schema.Number, y: Schema.Number }),
                  blocks: Schema.Array(
                    Schema.Union([
                      StartSchema,
                      Schema.Union([
                        Schema.Struct({
                          id: Schema.String,
                          outgoingEdgeId: Schema.optionalKey(Schema.String),
                          type: Schema.Literal('text'),
                          content: Schema.optionalKey(
                            Schema.Struct({
                              html: Schema.optionalKey(Schema.String),
                              richText: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                              plainText: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        }),
                        ImageSchema,
                        Schema.Struct({
                          id: Schema.String,
                          outgoingEdgeId: Schema.optionalKey(Schema.String),
                          type: Schema.Literal('video'),
                          content: Schema.optionalKey(
                            Schema.Struct({
                              url: Schema.optionalKey(Schema.String),
                              id: Schema.optionalKey(Schema.String),
                              type: Schema.optionalKey(
                                Schema.Literals(['url', 'youtube', 'vimeo', 'tiktok', 'gumlet']),
                              ),
                              height: Schema.optionalKey(Schema.Unknown),
                              aspectRatio: Schema.optionalKey(Schema.String),
                              maxWidth: Schema.optionalKey(Schema.String),
                              queryParamsStr: Schema.optionalKey(Schema.String),
                              areControlsDisplayed: Schema.optionalKey(Schema.Boolean),
                              isAutoplayEnabled: Schema.optionalKey(Schema.Boolean),
                            }),
                          ),
                        }),
                        Schema.Struct({
                          id: Schema.String,
                          outgoingEdgeId: Schema.optionalKey(Schema.String),
                          type: Schema.Literal('embed'),
                          content: Schema.optionalKey(
                            Schema.Struct({
                              url: Schema.optionalKey(Schema.String),
                              height: Schema.optionalKey(Schema.Unknown),
                              waitForEvent: Schema.optionalKey(
                                Schema.Struct({
                                  isEnabled: Schema.optionalKey(Schema.Unknown),
                                  name: Schema.optionalKey(Schema.Unknown),
                                  saveDataInVariableId: Schema.optionalKey(Schema.Unknown),
                                }),
                              ),
                            }),
                          ),
                        }),
                        AudioSchema,
                      ]),
                      Schema.Union([
                        TextInputSchema,
                        EmailInputSchema,
                        Schema.Struct({
                          id: Schema.String,
                          outgoingEdgeId: Schema.optionalKey(Schema.String),
                          type: Schema.Literal('number input'),
                          options: Schema.optionalKey(
                            Schema.Struct({
                              variableId: Schema.optionalKey(Schema.String),
                              labels: Schema.optionalKey(
                                Schema.Struct({
                                  placeholder: Schema.optionalKey(Schema.Unknown),
                                  button: Schema.optionalKey(Schema.Unknown),
                                }),
                              ),
                              min: Schema.optionalKey(Schema.Unknown),
                              max: Schema.optionalKey(Schema.Unknown),
                              step: Schema.optionalKey(Schema.Unknown),
                              locale: Schema.optionalKey(
                                Schema.String.check(Schema.isPattern(/^[a-z]{2}(-[A-Z]{2})?$/)),
                              ),
                              style: Schema.optionalKey(
                                Schema.Literals(['decimal', 'currency', 'percent', 'unit']),
                              ),
                              currency: Schema.optionalKey(Schema.String),
                              unit: Schema.optionalKey(
                                Schema.Literals([
                                  'acre',
                                  'bit',
                                  'byte',
                                  'celsius',
                                  'centimeter',
                                  'day',
                                  'degree',
                                  'fahrenheit',
                                  'fluid-ounce',
                                  'foot',
                                  'gallon',
                                  'gigabit',
                                  'gigabyte',
                                  'gram',
                                  'hectare',
                                  'hour',
                                  'inch',
                                  'kilobit',
                                  'kilobyte',
                                  'kilogram',
                                  'kilometer',
                                  'liter',
                                  'megabit',
                                  'megabyte',
                                  'meter',
                                  'microsecond',
                                  'mile',
                                  'mile-scandinavian',
                                  'milliliter',
                                  'millimeter',
                                  'millisecond',
                                  'minute',
                                  'month',
                                  'nanosecond',
                                  'ounce',
                                  'percent',
                                  'petabyte',
                                  'pound',
                                  'second',
                                  'stone',
                                  'terabit',
                                  'terabyte',
                                  'week',
                                  'yard',
                                  'year',
                                ]),
                              ),
                            }),
                          ),
                        }),
                        UrlInputSchema,
                        PhoneNumberInputSchema,
                        DateInputSchema,
                        TimeInputSchema,
                        PaymentInputSchema,
                        Schema.Struct({
                          id: Schema.String,
                          outgoingEdgeId: Schema.optionalKey(Schema.String),
                          type: Schema.Literal('rating input'),
                          options: Schema.optionalKey(
                            Schema.Struct({
                              variableId: Schema.optionalKey(Schema.String),
                              buttonType: Schema.optionalKey(
                                Schema.Union([Schema.Unknown, Schema.Unknown]),
                              ),
                              length: Schema.optionalKey(Schema.Number),
                              startsAt: Schema.optionalKey(Schema.Unknown),
                              labels: Schema.optionalKey(
                                Schema.Struct({
                                  left: Schema.optionalKey(Schema.Unknown),
                                  right: Schema.optionalKey(Schema.Unknown),
                                  button: Schema.optionalKey(Schema.Unknown),
                                }),
                              ),
                              customIcon: Schema.optionalKey(
                                Schema.Struct({
                                  isEnabled: Schema.optionalKey(Schema.Unknown),
                                  svg: Schema.optionalKey(Schema.Unknown),
                                }),
                              ),
                              isOneClickSubmitEnabled: Schema.optionalKey(Schema.Boolean),
                            }),
                          ),
                        }),
                        CardsSchema,
                        ChoiceInputSchema,
                        FileInputSchema,
                        PictureChoiceInputSchema,
                      ]),
                      Schema.Union([
                        CodeSchema,
                        RedirectSchema,
                        SetVariableSchema,
                        TypebotLinkSchema,
                        WaitSchema,
                        JumpSchema,
                        ReturnSchema,
                        ConditionSchema,
                        AbTestSchema,
                        WebhookSchema,
                      ]),
                      Schema.Union([
                        ChatwootSchema,
                        Schema.Struct({
                          id: Schema.String,
                          outgoingEdgeId: Schema.optionalKey(Schema.String),
                          type: Schema.Literal('Google Analytics'),
                          options: Schema.optionalKey(
                            Schema.Struct({
                              trackingId: Schema.optionalKey(Schema.String),
                              category: Schema.optionalKey(Schema.String),
                              action: Schema.optionalKey(Schema.String),
                              label: Schema.optionalKey(Schema.String),
                              value: Schema.optionalKey(Schema.Unknown),
                              sendTo: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        }),
                        Schema.Struct({
                          id: Schema.String,
                          outgoingEdgeId: Schema.optionalKey(Schema.String),
                          type: Schema.Literal('OpenAI'),
                          options: Schema.optionalKey(
                            Schema.Union([
                              Schema.Struct({
                                task: Schema.optionalKey(Schema.Unknown),
                                credentialsId: Schema.optionalKey(Schema.Unknown),
                                baseUrl: Schema.optionalKey(Schema.Unknown),
                                apiVersion: Schema.optionalKey(Schema.Unknown),
                              }),
                              Schema.Struct({
                                task: Schema.optionalKey(Schema.Unknown),
                                model: Schema.optionalKey(Schema.Unknown),
                                messages: Schema.optionalKey(Schema.Unknown),
                                advancedSettings: Schema.optionalKey(Schema.Unknown),
                                responseMapping: Schema.optionalKey(Schema.Unknown),
                                credentialsId: Schema.optionalKey(Schema.Unknown),
                                baseUrl: Schema.optionalKey(Schema.Unknown),
                                apiVersion: Schema.optionalKey(Schema.Unknown),
                              }),
                              CreateImageSchema,
                              CreateSpeechSchema,
                            ]),
                          ),
                        }),
                        EmailSchema,
                        PixelSchema,
                        GoogleSheetsSchema,
                        MakeComSchema,
                        PabblySchema,
                        Schema.Struct({
                          id: Schema.String,
                          outgoingEdgeId: Schema.optionalKey(Schema.String),
                          type: Schema.Literal('Webhook').annotate({
                            description: 'Legacy name for HTTP Request block',
                          }),
                          options: Schema.optionalKey(
                            Schema.Struct({
                              variablesForTest: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                              responseVariableMapping: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                              isCustomBody: Schema.optionalKey(Schema.Boolean),
                              isExecutedOnClient: Schema.optionalKey(Schema.Boolean),
                              webhook: Schema.optionalKey(
                                Schema.Struct({
                                  queryParams: Schema.optionalKey(Schema.Unknown),
                                  headers: Schema.optionalKey(Schema.Unknown),
                                  method: Schema.optionalKey(Schema.Unknown),
                                  url: Schema.optionalKey(Schema.Unknown),
                                  body: Schema.optionalKey(Schema.Unknown),
                                }),
                              ),
                              timeout: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isGreaterThanOrEqualTo(1),
                                  Schema.isLessThanOrEqualTo(120),
                                ),
                              ),
                              proxyCredentialsId: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        }),
                        ZapierSchema,
                      ]),
                      Schema.Union([
                        Schema.Struct({
                          id: Schema.String,
                          outgoingEdgeId: Schema.optionalKey(Schema.String),
                          type: Schema.Literal('openai'),
                          options: Schema.optionalKey(
                            Schema.Union([
                              Schema.Struct({
                                baseUrl: Schema.optionalKey(Schema.Unknown),
                                apiVersion: Schema.optionalKey(Schema.Unknown),
                                credentialsId: Schema.optionalKey(Schema.Unknown),
                                action: Schema.optionalKey(Schema.Unknown),
                              }),
                              Schema.Struct({
                                baseUrl: Schema.optionalKey(Schema.Unknown),
                                apiVersion: Schema.optionalKey(Schema.Unknown),
                                credentialsId: Schema.optionalKey(Schema.Unknown),
                                action: Schema.optionalKey(Schema.Unknown),
                                model: Schema.optionalKey(Schema.Unknown),
                                messages: Schema.optionalKey(Schema.Unknown),
                                tools: Schema.optionalKey(Schema.Unknown),
                                temperature: Schema.optionalKey(Schema.Unknown),
                                responseMapping: Schema.optionalKey(Schema.Unknown),
                              }),
                              AskAssistantSchema,
                              Schema.Struct({
                                baseUrl: Schema.optionalKey(Schema.Unknown),
                                apiVersion: Schema.optionalKey(Schema.Unknown),
                                credentialsId: Schema.optionalKey(Schema.Unknown),
                                action: Schema.optionalKey(Schema.Unknown),
                                model: Schema.optionalKey(Schema.Unknown),
                                message: Schema.optionalKey(Schema.Unknown),
                                instructions: Schema.optionalKey(Schema.Unknown),
                                responseIdVariableId: Schema.optionalKey(Schema.Unknown),
                                fileSearchVectorStoreIds: Schema.optionalKey(Schema.Unknown),
                                fileSearchMaxNumResults: Schema.optionalKey(Schema.Unknown),
                                fileSearchScoreThreshold: Schema.optionalKey(Schema.Unknown),
                                webSearchEnabled: Schema.optionalKey(Schema.Unknown),
                                codeInterpreterEnabled: Schema.optionalKey(Schema.Unknown),
                                functions: Schema.optionalKey(Schema.Unknown),
                                temperature: Schema.optionalKey(Schema.Unknown),
                                responseMapping: Schema.optionalKey(Schema.Unknown),
                              }),
                              Schema.Struct({
                                baseUrl: Schema.optionalKey(Schema.Unknown),
                                apiVersion: Schema.optionalKey(Schema.Unknown),
                                credentialsId: Schema.optionalKey(Schema.Unknown),
                                action: Schema.optionalKey(Schema.Unknown),
                                model: Schema.optionalKey(Schema.Unknown),
                                prompt: Schema.optionalKey(Schema.Unknown),
                                variablesToExtract: Schema.optionalKey(Schema.Unknown),
                              }),
                              Schema.Struct({
                                baseUrl: Schema.optionalKey(Schema.Unknown),
                                apiVersion: Schema.optionalKey(Schema.Unknown),
                                credentialsId: Schema.optionalKey(Schema.Unknown),
                                action: Schema.optionalKey(Schema.Unknown),
                                model: Schema.optionalKey(Schema.Unknown),
                                input: Schema.optionalKey(Schema.Unknown),
                                instructions: Schema.optionalKey(Schema.Unknown),
                                voice: Schema.optionalKey(Schema.Unknown),
                                saveUrlInVariableId: Schema.optionalKey(Schema.Unknown),
                              }),
                              CreateTranscriptionSchema,
                            ]),
                          ),
                        }),
                        CalComSchema,
                        ChatNodeSchema,
                        QrCodeSchema,
                        Schema.Struct({
                          id: Schema.String,
                          outgoingEdgeId: Schema.optionalKey(Schema.String),
                          type: Schema.Literal('dify-ai'),
                          options: Schema.optionalKey(
                            Schema.Union([
                              Schema.Struct({
                                credentialsId: Schema.optionalKey(Schema.Unknown),
                                action: Schema.optionalKey(Schema.Unknown),
                              }),
                              Schema.Struct({
                                credentialsId: Schema.optionalKey(Schema.Unknown),
                                action: Schema.optionalKey(Schema.Unknown),
                                query: Schema.optionalKey(Schema.Unknown),
                                conversationVariableId: Schema.optionalKey(Schema.Unknown),
                                user: Schema.optionalKey(Schema.Unknown),
                                inputs: Schema.optionalKey(Schema.Unknown),
                                responseMapping: Schema.optionalKey(Schema.Unknown),
                              }),
                              QueryKnowledgeBaseSchema,
                            ]),
                          ),
                        }),
                        Schema.Struct({
                          id: Schema.String,
                          outgoingEdgeId: Schema.optionalKey(Schema.String),
                          type: Schema.Literal('mistral'),
                          options: Schema.optionalKey(
                            Schema.Union([
                              Schema.Struct({
                                credentialsId: Schema.optionalKey(Schema.Unknown),
                                action: Schema.optionalKey(Schema.Unknown),
                              }),
                              Schema.Struct({
                                credentialsId: Schema.optionalKey(Schema.Unknown),
                                action: Schema.optionalKey(Schema.Unknown),
                                model: Schema.optionalKey(Schema.Unknown),
                                messages: Schema.optionalKey(Schema.Unknown),
                                tools: Schema.optionalKey(Schema.Unknown),
                                temperature: Schema.optionalKey(Schema.Unknown),
                                responseMapping: Schema.optionalKey(Schema.Unknown),
                              }),
                              Schema.Struct({
                                credentialsId: Schema.optionalKey(Schema.Unknown),
                                action: Schema.optionalKey(Schema.Unknown),
                                model: Schema.optionalKey(Schema.Unknown),
                                prompt: Schema.optionalKey(Schema.Unknown),
                                variablesToExtract: Schema.optionalKey(Schema.Unknown),
                              }),
                            ]),
                          ),
                        }),
                        ElevenlabsSchema,
                        Schema.Struct({
                          id: Schema.String,
                          outgoingEdgeId: Schema.optionalKey(Schema.String),
                          type: Schema.Literal('anthropic'),
                          options: Schema.optionalKey(
                            Schema.Union([
                              Schema.Struct({
                                credentialsId: Schema.optionalKey(Schema.Unknown),
                                action: Schema.optionalKey(Schema.Unknown),
                              }),
                              Schema.Struct({
                                credentialsId: Schema.optionalKey(Schema.Unknown),
                                action: Schema.optionalKey(Schema.Unknown),
                                model: Schema.optionalKey(Schema.Unknown),
                                messages: Schema.optionalKey(Schema.Unknown),
                                tools: Schema.optionalKey(Schema.Unknown),
                                systemMessage: Schema.optionalKey(Schema.Unknown),
                                temperature: Schema.optionalKey(Schema.Unknown),
                                maxTokens: Schema.optionalKey(Schema.Unknown),
                                responseMapping: Schema.optionalKey(Schema.Unknown),
                              }),
                              Schema.Struct({
                                credentialsId: Schema.optionalKey(Schema.Unknown),
                                action: Schema.optionalKey(Schema.Unknown),
                                model: Schema.optionalKey(Schema.Unknown),
                                prompt: Schema.optionalKey(Schema.Unknown),
                                variablesToExtract: Schema.optionalKey(Schema.Unknown),
                              }),
                            ]),
                          ),
                        }),
                        Schema.Struct({
                          id: Schema.String,
                          outgoingEdgeId: Schema.optionalKey(Schema.String),
                          type: Schema.Literal('together-ai'),
                          options: Schema.optionalKey(
                            Schema.Union([
                              Schema.Struct({
                                credentialsId: Schema.optionalKey(Schema.Unknown),
                                action: Schema.optionalKey(Schema.Unknown),
                              }),
                              Schema.Struct({
                                credentialsId: Schema.optionalKey(Schema.Unknown),
                                action: Schema.optionalKey(Schema.Unknown),
                                model: Schema.optionalKey(Schema.Unknown),
                                messages: Schema.optionalKey(Schema.Unknown),
                                tools: Schema.optionalKey(Schema.Unknown),
                                temperature: Schema.optionalKey(Schema.Unknown),
                                responseMapping: Schema.optionalKey(Schema.Unknown),
                              }),
                            ]),
                          ),
                        }),
                        Schema.Struct({
                          id: Schema.String,
                          outgoingEdgeId: Schema.optionalKey(Schema.String),
                          type: Schema.Literal('open-router'),
                          options: Schema.optionalKey(
                            Schema.Union([
                              Schema.Struct({
                                credentialsId: Schema.optionalKey(Schema.Unknown),
                                action: Schema.optionalKey(Schema.Unknown),
                              }),
                              Schema.Struct({
                                credentialsId: Schema.optionalKey(Schema.Unknown),
                                action: Schema.optionalKey(Schema.Unknown),
                                model: Schema.optionalKey(Schema.Unknown),
                                messages: Schema.optionalKey(Schema.Unknown),
                                tools: Schema.optionalKey(Schema.Unknown),
                                temperature: Schema.optionalKey(Schema.Unknown),
                                responseMapping: Schema.optionalKey(Schema.Unknown),
                              }),
                            ]),
                          ),
                        }),
                        NocodbSchema,
                        SegmentSchema,
                        Schema.Struct({
                          id: Schema.String,
                          outgoingEdgeId: Schema.optionalKey(Schema.String),
                          type: Schema.Literal('groq'),
                          options: Schema.optionalKey(
                            Schema.Union([
                              Schema.Struct({
                                credentialsId: Schema.optionalKey(Schema.Unknown),
                                action: Schema.optionalKey(Schema.Unknown),
                              }),
                              Schema.Struct({
                                credentialsId: Schema.optionalKey(Schema.Unknown),
                                action: Schema.optionalKey(Schema.Unknown),
                                model: Schema.optionalKey(Schema.Unknown),
                                messages: Schema.optionalKey(Schema.Unknown),
                                tools: Schema.optionalKey(Schema.Unknown),
                                temperature: Schema.optionalKey(Schema.Unknown),
                                responseMapping: Schema.optionalKey(Schema.Unknown),
                              }),
                            ]),
                          ),
                        }),
                        ZendeskSchema,
                        PosthogSchema,
                        Schema.Struct({
                          id: Schema.String,
                          outgoingEdgeId: Schema.optionalKey(Schema.String),
                          type: Schema.Literal('perplexity'),
                          options: Schema.optionalKey(
                            Schema.Union([
                              Schema.Struct({
                                credentialsId: Schema.optionalKey(Schema.Unknown),
                                action: Schema.optionalKey(Schema.Unknown),
                              }),
                              Schema.Struct({
                                credentialsId: Schema.optionalKey(Schema.Unknown),
                                action: Schema.optionalKey(Schema.Unknown),
                                model: Schema.optionalKey(Schema.Unknown),
                                messages: Schema.optionalKey(Schema.Unknown),
                                tools: Schema.optionalKey(Schema.Unknown),
                                temperature: Schema.optionalKey(Schema.Unknown),
                                responseMapping: Schema.optionalKey(Schema.Unknown),
                              }),
                            ]),
                          ),
                        }),
                        Schema.Struct({
                          id: Schema.String,
                          outgoingEdgeId: Schema.optionalKey(Schema.String),
                          type: Schema.Literal('deepseek'),
                          options: Schema.optionalKey(
                            Schema.Union([
                              Schema.Struct({
                                credentialsId: Schema.optionalKey(Schema.Unknown),
                                action: Schema.optionalKey(Schema.Unknown),
                              }),
                              Schema.Struct({
                                credentialsId: Schema.optionalKey(Schema.Unknown),
                                action: Schema.optionalKey(Schema.Unknown),
                                model: Schema.optionalKey(Schema.Unknown),
                                messages: Schema.optionalKey(Schema.Unknown),
                                tools: Schema.optionalKey(Schema.Unknown),
                                temperature: Schema.optionalKey(Schema.Unknown),
                                responseMapping: Schema.optionalKey(Schema.Unknown),
                              }),
                            ]),
                          ),
                        }),
                        Schema.Struct({
                          id: Schema.String,
                          outgoingEdgeId: Schema.optionalKey(Schema.String),
                          type: Schema.Literal('blink'),
                          options: Schema.optionalKey(
                            Schema.Union([
                              Schema.Struct({
                                credentialsId: Schema.optionalKey(Schema.Unknown),
                                action: Schema.optionalKey(Schema.Unknown),
                              }),
                              GetUsersSchema,
                              Schema.Struct({
                                credentialsId: Schema.optionalKey(Schema.Unknown),
                                action: Schema.optionalKey(Schema.Unknown),
                                categoryId: Schema.optionalKey(Schema.Unknown),
                                ribbonColor: Schema.optionalKey(Schema.Unknown),
                                sections: Schema.optionalKey(Schema.Unknown),
                                allowComments: Schema.optionalKey(Schema.Unknown),
                                allowReactions: Schema.optionalKey(Schema.Unknown),
                                userIds: Schema.optionalKey(Schema.Unknown),
                                groupIds: Schema.optionalKey(Schema.Unknown),
                                pushNotification: Schema.optionalKey(Schema.Unknown),
                                responseMapping: Schema.optionalKey(Schema.Unknown),
                              }),
                              SendChatMessageSchema,
                              Schema.Struct({
                                credentialsId: Schema.optionalKey(Schema.Unknown),
                                action: Schema.optionalKey(Schema.Unknown),
                                url: Schema.optionalKey(Schema.Unknown),
                              }),
                            ]),
                          ),
                        }),
                        GmailSchema,
                      ]),
                    ]),
                  ),
                }),
              ),
              edges: Schema.Array(
                Schema.Struct({
                  id: Schema.String,
                  from: Schema.Union([
                    Schema.Struct({
                      blockId: Schema.String,
                      itemId: Schema.optionalKey(Schema.String),
                      pathId: Schema.optionalKey(Schema.String),
                    }),
                    Schema.Struct({ eventId: Schema.String }),
                  ]),
                  to: Schema.Struct({
                    groupId: Schema.String,
                    blockId: Schema.optionalKey(Schema.String),
                  }),
                }),
              ),
              variables: Schema.Array(
                Schema.Struct({
                  id: Schema.String,
                  name: Schema.String,
                  isSessionVariable: Schema.optionalKey(Schema.Boolean),
                  value: Schema.optionalKey(
                    Schema.Union([
                      Schema.Union([
                        Schema.String,
                        Schema.Array(Schema.Union([Schema.String, Schema.Null])),
                      ]),
                      Schema.Null,
                    ]),
                  ),
                }),
              ),
              theme: Schema.Struct({
                general: Schema.optionalKey(
                  Schema.Struct({
                    font: Schema.optionalKey(
                      Schema.Union([
                        Schema.String,
                        Schema.Union([
                          GoogleSchema,
                          Schema.Struct({
                            type: Schema.Literal('Custom'),
                            family: Schema.optionalKey(Schema.String),
                            css: Schema.optionalKey(Schema.String),
                            url: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'Deprecated, use `css` instead',
                              }),
                            ),
                          }),
                        ]),
                      ]),
                    ),
                    background: Schema.optionalKey(
                      Schema.Struct({
                        type: Schema.optionalKey(Schema.Literals(['Color', 'Image', 'None'])),
                        content: Schema.optionalKey(Schema.String),
                      }),
                    ),
                    progressBar: Schema.optionalKey(
                      Schema.Struct({
                        isEnabled: Schema.optionalKey(Schema.Boolean),
                        color: Schema.optionalKey(Schema.String),
                        backgroundColor: Schema.optionalKey(Schema.String),
                        placement: Schema.optionalKey(Schema.Literals(['Top', 'Bottom'])),
                        thickness: Schema.optionalKey(Schema.Number),
                        position: Schema.optionalKey(Schema.Literals(['fixed', 'absolute'])),
                      }),
                    ),
                  }),
                ),
                chat: Schema.optionalKey(
                  Schema.Struct({
                    container: Schema.optionalKey(
                      Schema.Struct({
                        maxWidth: Schema.optionalKey(Schema.String),
                        maxHeight: Schema.optionalKey(Schema.String),
                        backgroundColor: Schema.optionalKey(Schema.String),
                        color: Schema.optionalKey(Schema.String),
                        blur: Schema.optionalKey(Schema.Number),
                        opacity: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isGreaterThanOrEqualTo(0),
                            Schema.isLessThanOrEqualTo(1),
                          ),
                        ),
                        shadow: Schema.optionalKey(
                          Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                        ),
                        border: Schema.optionalKey(
                          Schema.Struct({
                            thickness: Schema.optionalKey(Schema.Number),
                            color: Schema.optionalKey(Schema.String),
                            roundeness: Schema.optionalKey(
                              Schema.Literals(['none', 'medium', 'large', 'custom']),
                            ),
                            customRoundeness: Schema.optionalKey(Schema.Number),
                            opacity: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isGreaterThanOrEqualTo(0),
                                Schema.isLessThanOrEqualTo(1),
                              ),
                            ),
                          }),
                        ),
                      }),
                    ),
                    hostAvatar: Schema.optionalKey(
                      Schema.Struct({
                        isEnabled: Schema.optionalKey(Schema.Boolean),
                        url: Schema.optionalKey(Schema.String),
                      }),
                    ),
                    guestAvatar: Schema.optionalKey(
                      Schema.Struct({
                        isEnabled: Schema.optionalKey(Schema.Boolean),
                        url: Schema.optionalKey(Schema.String),
                      }),
                    ),
                    hostBubbles: Schema.optionalKey(
                      Schema.Struct({
                        backgroundColor: Schema.optionalKey(Schema.String),
                        color: Schema.optionalKey(Schema.String),
                        blur: Schema.optionalKey(Schema.Number),
                        opacity: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isGreaterThanOrEqualTo(0),
                            Schema.isLessThanOrEqualTo(1),
                          ),
                        ),
                        shadow: Schema.optionalKey(
                          Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                        ),
                        border: Schema.optionalKey(
                          Schema.Struct({
                            thickness: Schema.optionalKey(Schema.Number),
                            color: Schema.optionalKey(Schema.String),
                            roundeness: Schema.optionalKey(
                              Schema.Literals(['none', 'medium', 'large', 'custom']),
                            ),
                            customRoundeness: Schema.optionalKey(Schema.Number),
                            opacity: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isGreaterThanOrEqualTo(0),
                                Schema.isLessThanOrEqualTo(1),
                              ),
                            ),
                          }),
                        ),
                      }),
                    ),
                    guestBubbles: Schema.optionalKey(
                      Schema.Struct({
                        backgroundColor: Schema.optionalKey(Schema.String),
                        color: Schema.optionalKey(Schema.String),
                        blur: Schema.optionalKey(Schema.Number),
                        opacity: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isGreaterThanOrEqualTo(0),
                            Schema.isLessThanOrEqualTo(1),
                          ),
                        ),
                        shadow: Schema.optionalKey(
                          Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                        ),
                        border: Schema.optionalKey(
                          Schema.Struct({
                            thickness: Schema.optionalKey(Schema.Number),
                            color: Schema.optionalKey(Schema.String),
                            roundeness: Schema.optionalKey(
                              Schema.Literals(['none', 'medium', 'large', 'custom']),
                            ),
                            customRoundeness: Schema.optionalKey(Schema.Number),
                            opacity: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isGreaterThanOrEqualTo(0),
                                Schema.isLessThanOrEqualTo(1),
                              ),
                            ),
                          }),
                        ),
                      }),
                    ),
                    buttons: Schema.optionalKey(
                      Schema.Struct({
                        backgroundColor: Schema.optionalKey(Schema.String),
                        color: Schema.optionalKey(Schema.String),
                        blur: Schema.optionalKey(Schema.Number),
                        opacity: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isGreaterThanOrEqualTo(0),
                            Schema.isLessThanOrEqualTo(1),
                          ),
                        ),
                        shadow: Schema.optionalKey(
                          Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                        ),
                        border: Schema.optionalKey(
                          Schema.Struct({
                            thickness: Schema.optionalKey(Schema.Number),
                            color: Schema.optionalKey(Schema.String),
                            roundeness: Schema.optionalKey(
                              Schema.Literals(['none', 'medium', 'large', 'custom']),
                            ),
                            customRoundeness: Schema.optionalKey(Schema.Number),
                            opacity: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isGreaterThanOrEqualTo(0),
                                Schema.isLessThanOrEqualTo(1),
                              ),
                            ),
                          }),
                        ),
                      }),
                    ),
                    inputs: Schema.optionalKey(
                      Schema.Struct({
                        backgroundColor: Schema.optionalKey(Schema.String),
                        color: Schema.optionalKey(Schema.String),
                        blur: Schema.optionalKey(Schema.Number),
                        opacity: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isGreaterThanOrEqualTo(0),
                            Schema.isLessThanOrEqualTo(1),
                          ),
                        ),
                        shadow: Schema.optionalKey(
                          Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                        ),
                        border: Schema.optionalKey(
                          Schema.Struct({
                            thickness: Schema.optionalKey(Schema.Number),
                            color: Schema.optionalKey(Schema.String),
                            roundeness: Schema.optionalKey(
                              Schema.Literals(['none', 'medium', 'large', 'custom']),
                            ),
                            customRoundeness: Schema.optionalKey(Schema.Number),
                            opacity: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isGreaterThanOrEqualTo(0),
                                Schema.isLessThanOrEqualTo(1),
                              ),
                            ),
                          }),
                        ),
                        placeholderColor: Schema.optionalKey(Schema.String),
                      }),
                    ),
                    roundness: Schema.optionalKey(
                      Schema.Literals(['none', 'medium', 'large']).annotate({
                        description: 'Deprecated, use `container.border.roundeness` instead',
                      }),
                    ),
                    buttonsInput: Schema.optionalKey(
                      Schema.Struct({
                        layout: Schema.optionalKey(Schema.Literals(['wrap', 'vertical'])),
                      }),
                    ),
                  }),
                ),
                customCss: Schema.optionalKey(Schema.String),
              }),
              selectedThemeTemplateId: Schema.Union([Schema.String, Schema.Null]),
              settings: Schema.Struct({
                general: Schema.optionalKey(
                  Schema.Struct({
                    isBrandingEnabled: Schema.optionalKey(Schema.Boolean),
                    isTypingEmulationEnabled: Schema.optionalKey(Schema.Boolean),
                    isInputPrefillEnabled: Schema.optionalKey(Schema.Boolean),
                    isHideQueryParamsEnabled: Schema.optionalKey(Schema.Boolean),
                    isNewResultOnRefreshEnabled: Schema.optionalKey(Schema.Boolean),
                    rememberUser: Schema.optionalKey(
                      Schema.Struct({
                        isEnabled: Schema.optionalKey(Schema.Boolean),
                        storage: Schema.optionalKey(Schema.Literals(['session', 'local'])),
                      }),
                    ),
                    systemMessages: Schema.optionalKey(
                      Schema.Struct({
                        invalidMessage: Schema.optionalKey(Schema.String),
                        botClosed: Schema.optionalKey(Schema.String),
                        networkErrorTitle: Schema.optionalKey(Schema.String),
                        networkErrorMessage: Schema.optionalKey(Schema.String),
                        popupBlockedTitle: Schema.optionalKey(Schema.String),
                        popupBlockedDescription: Schema.optionalKey(Schema.String),
                        popupBlockedButtonLabel: Schema.optionalKey(Schema.String),
                        fileUploadError: Schema.optionalKey(Schema.String),
                        fileUploadSizeError: Schema.optionalKey(Schema.String),
                        whatsAppPictureChoiceSelectLabel: Schema.optionalKey(Schema.String),
                      }),
                    ),
                  }),
                ),
                typingEmulation: Schema.optionalKey(
                  Schema.Struct({
                    enabled: Schema.optionalKey(Schema.Boolean),
                    speed: Schema.optionalKey(Schema.Number),
                    maxDelay: Schema.optionalKey(Schema.Number),
                    delayBetweenBubbles: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isGreaterThanOrEqualTo(0),
                        Schema.isLessThanOrEqualTo(5),
                      ),
                    ),
                    isDisabledOnFirstMessage: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
                metadata: Schema.optionalKey(
                  Schema.Struct({
                    title: Schema.optionalKey(Schema.String),
                    description: Schema.optionalKey(Schema.String),
                    imageUrl: Schema.optionalKey(Schema.String),
                    favIconUrl: Schema.optionalKey(Schema.String),
                    customHeadCode: Schema.optionalKey(Schema.String),
                    googleTagManagerId: Schema.optionalKey(Schema.String),
                    allowIndexing: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
                whatsApp: Schema.optionalKey(Schema.Unknown),
                publicShare: Schema.optionalKey(
                  Schema.Struct({ isEnabled: Schema.optionalKey(Schema.Boolean) }),
                ),
                security: Schema.optionalKey(
                  Schema.Struct({
                    allowedOrigins: Schema.optionalKey(Schema.Array(Schema.String)),
                  }),
                ),
              }),
              createdAt: Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              updatedAt: Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              icon: Schema.Union([Schema.String, Schema.Null]),
              folderId: Schema.Union([Schema.String, Schema.Null]),
              publicId: Schema.Union([Schema.String, Schema.Null]),
              customDomain: Schema.Union([Schema.String, Schema.Null]),
              workspaceId: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              resultsTablePreferences: Schema.Union([
                Schema.Struct({
                  columnsOrder: Schema.Array(Schema.String),
                  columnsVisibility: Schema.Record(Schema.String, Schema.Boolean),
                  columnsWidth: Schema.Record(Schema.String, Schema.Number),
                }),
                Schema.Null,
              ]),
              isArchived: Schema.Boolean,
              isClosed: Schema.Boolean,
              whatsAppCredentialsId: Schema.Union([Schema.String, Schema.Null]),
              riskLevel: Schema.Union([Schema.Number, Schema.Null]),
              spaceId: Schema.Union([Schema.String, Schema.Null]),
            }),
            Schema.Struct({
              version: Schema.Literals(['3', '4', '5']),
              id: Schema.String,
              name: Schema.String,
              events: Schema.Null,
              groups: Schema.Array(
                Schema.Struct({
                  id: Schema.String,
                  title: Schema.String,
                  graphCoordinates: Schema.Struct({ x: Schema.Number, y: Schema.Number }),
                  blocks: Schema.Array(
                    Schema.Union([
                      StartSchema,
                      Schema.Union([
                        Schema.Struct({
                          id: Schema.String,
                          outgoingEdgeId: Schema.optionalKey(Schema.String),
                          type: Schema.Literal('text'),
                          content: Schema.optionalKey(
                            Schema.Struct({
                              html: Schema.optionalKey(Schema.String),
                              richText: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                              plainText: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        }),
                        ImageSchema,
                        Schema.Struct({
                          id: Schema.String,
                          outgoingEdgeId: Schema.optionalKey(Schema.String),
                          type: Schema.Literal('video'),
                          content: Schema.optionalKey(
                            Schema.Struct({
                              url: Schema.optionalKey(Schema.String),
                              id: Schema.optionalKey(Schema.String),
                              type: Schema.optionalKey(
                                Schema.Literals(['url', 'youtube', 'vimeo', 'tiktok', 'gumlet']),
                              ),
                              height: Schema.optionalKey(Schema.Unknown),
                              aspectRatio: Schema.optionalKey(Schema.String),
                              maxWidth: Schema.optionalKey(Schema.String),
                              queryParamsStr: Schema.optionalKey(Schema.String),
                              areControlsDisplayed: Schema.optionalKey(Schema.Boolean),
                              isAutoplayEnabled: Schema.optionalKey(Schema.Boolean),
                            }),
                          ),
                        }),
                        Schema.Struct({
                          id: Schema.String,
                          outgoingEdgeId: Schema.optionalKey(Schema.String),
                          type: Schema.Literal('embed'),
                          content: Schema.optionalKey(
                            Schema.Struct({
                              url: Schema.optionalKey(Schema.String),
                              height: Schema.optionalKey(Schema.Unknown),
                              waitForEvent: Schema.optionalKey(
                                Schema.Struct({
                                  isEnabled: Schema.optionalKey(Schema.Unknown),
                                  name: Schema.optionalKey(Schema.Unknown),
                                  saveDataInVariableId: Schema.optionalKey(Schema.Unknown),
                                }),
                              ),
                            }),
                          ),
                        }),
                        AudioSchema,
                      ]),
                      Schema.Union([
                        TextInputSchema,
                        EmailInputSchema,
                        Schema.Struct({
                          id: Schema.String,
                          outgoingEdgeId: Schema.optionalKey(Schema.String),
                          type: Schema.Literal('number input'),
                          options: Schema.optionalKey(
                            Schema.Struct({
                              variableId: Schema.optionalKey(Schema.String),
                              labels: Schema.optionalKey(
                                Schema.Struct({
                                  placeholder: Schema.optionalKey(Schema.Unknown),
                                  button: Schema.optionalKey(Schema.Unknown),
                                }),
                              ),
                              min: Schema.optionalKey(Schema.Unknown),
                              max: Schema.optionalKey(Schema.Unknown),
                              step: Schema.optionalKey(Schema.Unknown),
                              locale: Schema.optionalKey(
                                Schema.String.check(Schema.isPattern(/^[a-z]{2}(-[A-Z]{2})?$/)),
                              ),
                              style: Schema.optionalKey(
                                Schema.Literals(['decimal', 'currency', 'percent', 'unit']),
                              ),
                              currency: Schema.optionalKey(Schema.String),
                              unit: Schema.optionalKey(
                                Schema.Literals([
                                  'acre',
                                  'bit',
                                  'byte',
                                  'celsius',
                                  'centimeter',
                                  'day',
                                  'degree',
                                  'fahrenheit',
                                  'fluid-ounce',
                                  'foot',
                                  'gallon',
                                  'gigabit',
                                  'gigabyte',
                                  'gram',
                                  'hectare',
                                  'hour',
                                  'inch',
                                  'kilobit',
                                  'kilobyte',
                                  'kilogram',
                                  'kilometer',
                                  'liter',
                                  'megabit',
                                  'megabyte',
                                  'meter',
                                  'microsecond',
                                  'mile',
                                  'mile-scandinavian',
                                  'milliliter',
                                  'millimeter',
                                  'millisecond',
                                  'minute',
                                  'month',
                                  'nanosecond',
                                  'ounce',
                                  'percent',
                                  'petabyte',
                                  'pound',
                                  'second',
                                  'stone',
                                  'terabit',
                                  'terabyte',
                                  'week',
                                  'yard',
                                  'year',
                                ]),
                              ),
                            }),
                          ),
                        }),
                        UrlInputSchema,
                        PhoneNumberInputSchema,
                        DateInputSchema,
                        TimeInputSchema,
                        PaymentInputSchema,
                        Schema.Struct({
                          id: Schema.String,
                          outgoingEdgeId: Schema.optionalKey(Schema.String),
                          type: Schema.Literal('rating input'),
                          options: Schema.optionalKey(
                            Schema.Struct({
                              variableId: Schema.optionalKey(Schema.String),
                              buttonType: Schema.optionalKey(
                                Schema.Union([Schema.Unknown, Schema.Unknown]),
                              ),
                              length: Schema.optionalKey(Schema.Number),
                              startsAt: Schema.optionalKey(Schema.Unknown),
                              labels: Schema.optionalKey(
                                Schema.Struct({
                                  left: Schema.optionalKey(Schema.Unknown),
                                  right: Schema.optionalKey(Schema.Unknown),
                                  button: Schema.optionalKey(Schema.Unknown),
                                }),
                              ),
                              customIcon: Schema.optionalKey(
                                Schema.Struct({
                                  isEnabled: Schema.optionalKey(Schema.Unknown),
                                  svg: Schema.optionalKey(Schema.Unknown),
                                }),
                              ),
                              isOneClickSubmitEnabled: Schema.optionalKey(Schema.Boolean),
                            }),
                          ),
                        }),
                        CardsSchema,
                        Schema.Struct({
                          id: Schema.String,
                          outgoingEdgeId: Schema.optionalKey(Schema.String),
                          type: Schema.Literal('choice input'),
                          items: Schema.Array(
                            Schema.Struct({
                              id: Schema.optionalKey(Schema.Unknown),
                              blockId: Schema.optionalKey(Schema.Unknown),
                              outgoingEdgeId: Schema.optionalKey(Schema.Unknown),
                              content: Schema.optionalKey(Schema.Unknown),
                              value: Schema.optionalKey(Schema.Unknown),
                              displayCondition: Schema.optionalKey(Schema.Unknown),
                            }),
                          ),
                          options: Schema.optionalKey(
                            Schema.Struct({
                              variableId: Schema.optionalKey(Schema.String),
                              isMultipleChoice: Schema.optionalKey(Schema.Boolean),
                              buttonLabel: Schema.optionalKey(Schema.String),
                              dynamicVariableId: Schema.optionalKey(Schema.String),
                              isSearchable: Schema.optionalKey(Schema.Boolean),
                              searchInputPlaceholder: Schema.optionalKey(Schema.String),
                              areInitialSearchButtonsVisible: Schema.optionalKey(Schema.Boolean),
                            }),
                          ),
                        }),
                        Schema.Struct({
                          id: Schema.String,
                          outgoingEdgeId: Schema.optionalKey(Schema.String),
                          type: Schema.Literal('file input'),
                          options: Schema.optionalKey(
                            Schema.Struct({
                              variableId: Schema.optionalKey(Schema.String),
                              isRequired: Schema.optionalKey(Schema.Boolean),
                              isMultipleAllowed: Schema.optionalKey(Schema.Boolean),
                              labels: Schema.optionalKey(
                                Schema.Struct({
                                  placeholder: Schema.optionalKey(Schema.Unknown),
                                  button: Schema.optionalKey(Schema.Unknown),
                                  clear: Schema.optionalKey(Schema.Unknown),
                                  skip: Schema.optionalKey(Schema.Unknown),
                                  success: Schema.optionalKey(Schema.Unknown),
                                }),
                              ),
                              allowedFileTypes: Schema.optionalKey(
                                Schema.Struct({
                                  isEnabled: Schema.optionalKey(Schema.Unknown),
                                  types: Schema.optionalKey(Schema.Unknown),
                                }),
                              ),
                              capture: Schema.optionalKey(Schema.Literals(['environment', 'user'])),
                              sizeLimit: Schema.optionalKey(Schema.Number),
                              visibility: Schema.optionalKey(
                                Schema.Literals(['Auto', 'Public', 'Private']),
                              ),
                            }),
                          ),
                        }),
                        Schema.Struct({
                          id: Schema.String,
                          outgoingEdgeId: Schema.optionalKey(Schema.String),
                          type: Schema.Literal('picture choice input'),
                          items: Schema.Array(
                            Schema.Struct({
                              id: Schema.optionalKey(Schema.Unknown),
                              blockId: Schema.optionalKey(Schema.Unknown),
                              outgoingEdgeId: Schema.optionalKey(Schema.Unknown),
                              pictureSrc: Schema.optionalKey(Schema.Unknown),
                              title: Schema.optionalKey(Schema.Unknown),
                              description: Schema.optionalKey(Schema.Unknown),
                              value: Schema.optionalKey(Schema.Unknown),
                              displayCondition: Schema.optionalKey(Schema.Unknown),
                            }),
                          ),
                          options: Schema.optionalKey(
                            Schema.Struct({
                              variableId: Schema.optionalKey(Schema.String),
                              isMultipleChoice: Schema.optionalKey(Schema.Boolean),
                              isSearchable: Schema.optionalKey(Schema.Boolean),
                              buttonLabel: Schema.optionalKey(Schema.String),
                              searchInputPlaceholder: Schema.optionalKey(Schema.String),
                              dynamicItems: Schema.optionalKey(
                                Schema.Struct({
                                  isEnabled: Schema.optionalKey(Schema.Unknown),
                                  titlesVariableId: Schema.optionalKey(Schema.Unknown),
                                  descriptionsVariableId: Schema.optionalKey(Schema.Unknown),
                                  pictureSrcsVariableId: Schema.optionalKey(Schema.Unknown),
                                }),
                              ),
                            }),
                          ),
                        }),
                      ]),
                      Schema.Union([
                        CodeSchema,
                        RedirectSchema,
                        SetVariableSchema,
                        TypebotLinkSchema,
                        WaitSchema,
                        JumpSchema,
                        ReturnSchema,
                        Schema.Struct({
                          id: Schema.String,
                          outgoingEdgeId: Schema.optionalKey(Schema.String),
                          type: Schema.Literal('Condition'),
                          items: Schema.Array(
                            Schema.Struct({
                              id: Schema.optionalKey(Schema.Unknown),
                              blockId: Schema.optionalKey(Schema.Unknown),
                              outgoingEdgeId: Schema.optionalKey(Schema.Unknown),
                              content: Schema.optionalKey(Schema.Unknown),
                            }),
                          ),
                          options: Schema.optionalKey(Schema.Unknown),
                        }),
                        Schema.Struct({
                          id: Schema.String,
                          outgoingEdgeId: Schema.optionalKey(Schema.String),
                          type: Schema.Literal('AB test'),
                          items: Schema.Tuple([
                            Schema.Struct({
                              id: Schema.optionalKey(Schema.Unknown),
                              blockId: Schema.optionalKey(Schema.Unknown),
                              outgoingEdgeId: Schema.optionalKey(Schema.Unknown),
                              path: Schema.optionalKey(Schema.Unknown),
                            }),
                            Schema.Struct({
                              id: Schema.optionalKey(Schema.Unknown),
                              blockId: Schema.optionalKey(Schema.Unknown),
                              outgoingEdgeId: Schema.optionalKey(Schema.Unknown),
                              path: Schema.optionalKey(Schema.Unknown),
                            }),
                          ]),
                          options: Schema.optionalKey(
                            Schema.Struct({
                              aPercent: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isGreaterThanOrEqualTo(0),
                                  Schema.isLessThanOrEqualTo(100),
                                ),
                              ),
                            }),
                          ),
                        }),
                      ]),
                      Schema.Union([
                        ChatwootSchema,
                        Schema.Struct({
                          id: Schema.String,
                          outgoingEdgeId: Schema.optionalKey(Schema.String),
                          type: Schema.Literal('Google Analytics'),
                          options: Schema.optionalKey(
                            Schema.Struct({
                              trackingId: Schema.optionalKey(Schema.String),
                              category: Schema.optionalKey(Schema.String),
                              action: Schema.optionalKey(Schema.String),
                              label: Schema.optionalKey(Schema.String),
                              value: Schema.optionalKey(Schema.Unknown),
                              sendTo: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        }),
                        Schema.Struct({
                          id: Schema.String,
                          outgoingEdgeId: Schema.optionalKey(Schema.String),
                          type: Schema.Literal('OpenAI'),
                          options: Schema.optionalKey(
                            Schema.Union([
                              Schema.Struct({
                                task: Schema.optionalKey(Schema.Unknown),
                                credentialsId: Schema.optionalKey(Schema.Unknown),
                                baseUrl: Schema.optionalKey(Schema.Unknown),
                                apiVersion: Schema.optionalKey(Schema.Unknown),
                              }),
                              Schema.Struct({
                                task: Schema.optionalKey(Schema.Unknown),
                                model: Schema.optionalKey(Schema.Unknown),
                                messages: Schema.optionalKey(Schema.Unknown),
                                advancedSettings: Schema.optionalKey(Schema.Unknown),
                                responseMapping: Schema.optionalKey(Schema.Unknown),
                                credentialsId: Schema.optionalKey(Schema.Unknown),
                                baseUrl: Schema.optionalKey(Schema.Unknown),
                                apiVersion: Schema.optionalKey(Schema.Unknown),
                              }),
                              CreateImageSchema,
                              CreateSpeechSchema,
                            ]),
                          ),
                        }),
                        EmailSchema,
                        PixelSchema,
                        Schema.Struct({
                          id: Schema.String,
                          outgoingEdgeId: Schema.optionalKey(Schema.String),
                          type: Schema.Literal('Google Sheets'),
                          options: Schema.optionalKey(
                            Schema.Union([
                              Schema.Struct({
                                credentialsId: Schema.optionalKey(Schema.Unknown),
                                sheetId: Schema.optionalKey(Schema.Unknown),
                                spreadsheetId: Schema.optionalKey(Schema.Unknown),
                                action: Schema.optionalKey(Schema.Unknown),
                                referenceCell: Schema.optionalKey(Schema.Unknown),
                                filter: Schema.optionalKey(Schema.Unknown),
                                cellsToExtract: Schema.optionalKey(Schema.Unknown),
                                totalRowsToExtract: Schema.optionalKey(Schema.Unknown),
                              }),
                              InsertARowSchema,
                              Schema.Struct({
                                credentialsId: Schema.optionalKey(Schema.Unknown),
                                sheetId: Schema.optionalKey(Schema.Unknown),
                                spreadsheetId: Schema.optionalKey(Schema.Unknown),
                                action: Schema.optionalKey(Schema.Unknown),
                                cellsToUpsert: Schema.optionalKey(Schema.Unknown),
                                referenceCell: Schema.optionalKey(Schema.Unknown),
                                filter: Schema.optionalKey(Schema.Unknown),
                              }),
                              Schema.Struct({
                                credentialsId: Schema.optionalKey(Schema.Unknown),
                                sheetId: Schema.optionalKey(Schema.Unknown),
                                spreadsheetId: Schema.optionalKey(Schema.Unknown),
                                action: Schema.optionalKey(Schema.Unknown),
                              }),
                            ]),
                          ),
                        }),
                        Schema.Struct({
                          id: Schema.String,
                          outgoingEdgeId: Schema.optionalKey(Schema.String),
                          type: Schema.Literal('Make.com'),
                          options: Schema.optionalKey(
                            Schema.Struct({
                              variablesForTest: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                              responseVariableMapping: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                              isCustomBody: Schema.optionalKey(Schema.Boolean),
                              isExecutedOnClient: Schema.optionalKey(Schema.Boolean),
                              webhook: Schema.optionalKey(
                                Schema.Struct({
                                  id: Schema.optionalKey(Schema.Unknown),
                                  queryParams: Schema.optionalKey(Schema.Unknown),
                                  headers: Schema.optionalKey(Schema.Unknown),
                                  method: Schema.optionalKey(Schema.Unknown),
                                  url: Schema.optionalKey(Schema.Unknown),
                                  body: Schema.optionalKey(Schema.Unknown),
                                }),
                              ),
                              timeout: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isGreaterThanOrEqualTo(1),
                                  Schema.isLessThanOrEqualTo(120),
                                ),
                              ),
                              proxyCredentialsId: Schema.optionalKey(Schema.String),
                            }),
                          ),
                          webhookId: Schema.optionalKey(Schema.String),
                        }),
                        Schema.Struct({
                          id: Schema.String,
                          outgoingEdgeId: Schema.optionalKey(Schema.String),
                          type: Schema.Literal('Pabbly'),
                          options: Schema.optionalKey(
                            Schema.Struct({
                              variablesForTest: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                              responseVariableMapping: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                              isCustomBody: Schema.optionalKey(Schema.Boolean),
                              isExecutedOnClient: Schema.optionalKey(Schema.Boolean),
                              webhook: Schema.optionalKey(
                                Schema.Struct({
                                  id: Schema.optionalKey(Schema.Unknown),
                                  queryParams: Schema.optionalKey(Schema.Unknown),
                                  headers: Schema.optionalKey(Schema.Unknown),
                                  method: Schema.optionalKey(Schema.Unknown),
                                  url: Schema.optionalKey(Schema.Unknown),
                                  body: Schema.optionalKey(Schema.Unknown),
                                }),
                              ),
                              timeout: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isGreaterThanOrEqualTo(1),
                                  Schema.isLessThanOrEqualTo(120),
                                ),
                              ),
                              proxyCredentialsId: Schema.optionalKey(Schema.String),
                            }),
                          ),
                          webhookId: Schema.optionalKey(Schema.String),
                        }),
                        Schema.Struct({
                          id: Schema.String,
                          outgoingEdgeId: Schema.optionalKey(Schema.String),
                          type: Schema.Literal('Webhook').annotate({
                            description: 'Legacy name for HTTP Request block',
                          }),
                          options: Schema.optionalKey(
                            Schema.Struct({
                              variablesForTest: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                              responseVariableMapping: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                              isCustomBody: Schema.optionalKey(Schema.Boolean),
                              isExecutedOnClient: Schema.optionalKey(Schema.Boolean),
                              webhook: Schema.optionalKey(
                                Schema.Struct({
                                  id: Schema.optionalKey(Schema.Unknown),
                                  queryParams: Schema.optionalKey(Schema.Unknown),
                                  headers: Schema.optionalKey(Schema.Unknown),
                                  method: Schema.optionalKey(Schema.Unknown),
                                  url: Schema.optionalKey(Schema.Unknown),
                                  body: Schema.optionalKey(Schema.Unknown),
                                }),
                              ),
                              timeout: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isGreaterThanOrEqualTo(1),
                                  Schema.isLessThanOrEqualTo(120),
                                ),
                              ),
                              proxyCredentialsId: Schema.optionalKey(Schema.String),
                            }),
                          ),
                          webhookId: Schema.optionalKey(Schema.String),
                        }),
                        Schema.Struct({
                          id: Schema.String,
                          outgoingEdgeId: Schema.optionalKey(Schema.String),
                          type: Schema.Literal('Zapier'),
                          options: Schema.optionalKey(
                            Schema.Struct({
                              variablesForTest: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                              responseVariableMapping: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                              isCustomBody: Schema.optionalKey(Schema.Boolean),
                              isExecutedOnClient: Schema.optionalKey(Schema.Boolean),
                              webhook: Schema.optionalKey(
                                Schema.Struct({
                                  id: Schema.optionalKey(Schema.Unknown),
                                  queryParams: Schema.optionalKey(Schema.Unknown),
                                  headers: Schema.optionalKey(Schema.Unknown),
                                  method: Schema.optionalKey(Schema.Unknown),
                                  url: Schema.optionalKey(Schema.Unknown),
                                  body: Schema.optionalKey(Schema.Unknown),
                                }),
                              ),
                              timeout: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isGreaterThanOrEqualTo(1),
                                  Schema.isLessThanOrEqualTo(120),
                                ),
                              ),
                              proxyCredentialsId: Schema.optionalKey(Schema.String),
                            }),
                          ),
                          webhookId: Schema.optionalKey(Schema.String),
                        }),
                      ]),
                    ]),
                  ),
                }),
              ),
              edges: Schema.Array(
                Schema.Struct({
                  id: Schema.String,
                  from: Schema.Union([
                    Schema.Struct({
                      blockId: Schema.String,
                      itemId: Schema.optionalKey(Schema.String),
                      pathId: Schema.optionalKey(Schema.String),
                    }),
                    Schema.Struct({ eventId: Schema.String }),
                  ]),
                  to: Schema.Struct({
                    groupId: Schema.String,
                    blockId: Schema.optionalKey(Schema.String),
                  }),
                }),
              ),
              variables: Schema.Array(
                Schema.Struct({
                  id: Schema.String,
                  name: Schema.String,
                  isSessionVariable: Schema.optionalKey(Schema.Boolean),
                  value: Schema.optionalKey(
                    Schema.Union([
                      Schema.Union([
                        Schema.String,
                        Schema.Array(Schema.Union([Schema.String, Schema.Null])),
                      ]),
                      Schema.Null,
                    ]),
                  ),
                }),
              ),
              theme: Schema.Struct({
                general: Schema.optionalKey(
                  Schema.Struct({
                    font: Schema.optionalKey(
                      Schema.Union([
                        Schema.String,
                        Schema.Union([
                          GoogleSchema,
                          Schema.Struct({
                            type: Schema.Literal('Custom'),
                            family: Schema.optionalKey(Schema.String),
                            css: Schema.optionalKey(Schema.String),
                            url: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'Deprecated, use `css` instead',
                              }),
                            ),
                          }),
                        ]),
                      ]),
                    ),
                    background: Schema.optionalKey(
                      Schema.Struct({
                        type: Schema.optionalKey(Schema.Literals(['Color', 'Image', 'None'])),
                        content: Schema.optionalKey(Schema.String),
                      }),
                    ),
                    progressBar: Schema.optionalKey(
                      Schema.Struct({
                        isEnabled: Schema.optionalKey(Schema.Boolean),
                        color: Schema.optionalKey(Schema.String),
                        backgroundColor: Schema.optionalKey(Schema.String),
                        placement: Schema.optionalKey(Schema.Literals(['Top', 'Bottom'])),
                        thickness: Schema.optionalKey(Schema.Number),
                        position: Schema.optionalKey(Schema.Literals(['fixed', 'absolute'])),
                      }),
                    ),
                  }),
                ),
                chat: Schema.optionalKey(
                  Schema.Struct({
                    container: Schema.optionalKey(
                      Schema.Struct({
                        maxWidth: Schema.optionalKey(Schema.String),
                        maxHeight: Schema.optionalKey(Schema.String),
                        backgroundColor: Schema.optionalKey(Schema.String),
                        color: Schema.optionalKey(Schema.String),
                        blur: Schema.optionalKey(Schema.Number),
                        opacity: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isGreaterThanOrEqualTo(0),
                            Schema.isLessThanOrEqualTo(1),
                          ),
                        ),
                        shadow: Schema.optionalKey(
                          Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                        ),
                        border: Schema.optionalKey(
                          Schema.Struct({
                            thickness: Schema.optionalKey(Schema.Number),
                            color: Schema.optionalKey(Schema.String),
                            roundeness: Schema.optionalKey(
                              Schema.Literals(['none', 'medium', 'large', 'custom']),
                            ),
                            customRoundeness: Schema.optionalKey(Schema.Number),
                            opacity: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isGreaterThanOrEqualTo(0),
                                Schema.isLessThanOrEqualTo(1),
                              ),
                            ),
                          }),
                        ),
                      }),
                    ),
                    hostAvatar: Schema.optionalKey(
                      Schema.Struct({
                        isEnabled: Schema.optionalKey(Schema.Boolean),
                        url: Schema.optionalKey(Schema.String),
                      }),
                    ),
                    guestAvatar: Schema.optionalKey(
                      Schema.Struct({
                        isEnabled: Schema.optionalKey(Schema.Boolean),
                        url: Schema.optionalKey(Schema.String),
                      }),
                    ),
                    hostBubbles: Schema.optionalKey(
                      Schema.Struct({
                        backgroundColor: Schema.optionalKey(Schema.String),
                        color: Schema.optionalKey(Schema.String),
                        blur: Schema.optionalKey(Schema.Number),
                        opacity: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isGreaterThanOrEqualTo(0),
                            Schema.isLessThanOrEqualTo(1),
                          ),
                        ),
                        shadow: Schema.optionalKey(
                          Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                        ),
                        border: Schema.optionalKey(
                          Schema.Struct({
                            thickness: Schema.optionalKey(Schema.Number),
                            color: Schema.optionalKey(Schema.String),
                            roundeness: Schema.optionalKey(
                              Schema.Literals(['none', 'medium', 'large', 'custom']),
                            ),
                            customRoundeness: Schema.optionalKey(Schema.Number),
                            opacity: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isGreaterThanOrEqualTo(0),
                                Schema.isLessThanOrEqualTo(1),
                              ),
                            ),
                          }),
                        ),
                      }),
                    ),
                    guestBubbles: Schema.optionalKey(
                      Schema.Struct({
                        backgroundColor: Schema.optionalKey(Schema.String),
                        color: Schema.optionalKey(Schema.String),
                        blur: Schema.optionalKey(Schema.Number),
                        opacity: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isGreaterThanOrEqualTo(0),
                            Schema.isLessThanOrEqualTo(1),
                          ),
                        ),
                        shadow: Schema.optionalKey(
                          Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                        ),
                        border: Schema.optionalKey(
                          Schema.Struct({
                            thickness: Schema.optionalKey(Schema.Number),
                            color: Schema.optionalKey(Schema.String),
                            roundeness: Schema.optionalKey(
                              Schema.Literals(['none', 'medium', 'large', 'custom']),
                            ),
                            customRoundeness: Schema.optionalKey(Schema.Number),
                            opacity: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isGreaterThanOrEqualTo(0),
                                Schema.isLessThanOrEqualTo(1),
                              ),
                            ),
                          }),
                        ),
                      }),
                    ),
                    buttons: Schema.optionalKey(
                      Schema.Struct({
                        backgroundColor: Schema.optionalKey(Schema.String),
                        color: Schema.optionalKey(Schema.String),
                        blur: Schema.optionalKey(Schema.Number),
                        opacity: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isGreaterThanOrEqualTo(0),
                            Schema.isLessThanOrEqualTo(1),
                          ),
                        ),
                        shadow: Schema.optionalKey(
                          Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                        ),
                        border: Schema.optionalKey(
                          Schema.Struct({
                            thickness: Schema.optionalKey(Schema.Number),
                            color: Schema.optionalKey(Schema.String),
                            roundeness: Schema.optionalKey(
                              Schema.Literals(['none', 'medium', 'large', 'custom']),
                            ),
                            customRoundeness: Schema.optionalKey(Schema.Number),
                            opacity: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isGreaterThanOrEqualTo(0),
                                Schema.isLessThanOrEqualTo(1),
                              ),
                            ),
                          }),
                        ),
                      }),
                    ),
                    inputs: Schema.optionalKey(
                      Schema.Struct({
                        backgroundColor: Schema.optionalKey(Schema.String),
                        color: Schema.optionalKey(Schema.String),
                        blur: Schema.optionalKey(Schema.Number),
                        opacity: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isGreaterThanOrEqualTo(0),
                            Schema.isLessThanOrEqualTo(1),
                          ),
                        ),
                        shadow: Schema.optionalKey(
                          Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                        ),
                        border: Schema.optionalKey(
                          Schema.Struct({
                            thickness: Schema.optionalKey(Schema.Number),
                            color: Schema.optionalKey(Schema.String),
                            roundeness: Schema.optionalKey(
                              Schema.Literals(['none', 'medium', 'large', 'custom']),
                            ),
                            customRoundeness: Schema.optionalKey(Schema.Number),
                            opacity: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isGreaterThanOrEqualTo(0),
                                Schema.isLessThanOrEqualTo(1),
                              ),
                            ),
                          }),
                        ),
                        placeholderColor: Schema.optionalKey(Schema.String),
                      }),
                    ),
                    roundness: Schema.optionalKey(
                      Schema.Literals(['none', 'medium', 'large']).annotate({
                        description: 'Deprecated, use `container.border.roundeness` instead',
                      }),
                    ),
                    buttonsInput: Schema.optionalKey(
                      Schema.Struct({
                        layout: Schema.optionalKey(Schema.Literals(['wrap', 'vertical'])),
                      }),
                    ),
                  }),
                ),
                customCss: Schema.optionalKey(Schema.String),
              }),
              selectedThemeTemplateId: Schema.Union([Schema.String, Schema.Null]),
              settings: Schema.Struct({
                general: Schema.optionalKey(
                  Schema.Struct({
                    isBrandingEnabled: Schema.optionalKey(Schema.Boolean),
                    isTypingEmulationEnabled: Schema.optionalKey(Schema.Boolean),
                    isInputPrefillEnabled: Schema.optionalKey(Schema.Boolean),
                    isHideQueryParamsEnabled: Schema.optionalKey(Schema.Boolean),
                    isNewResultOnRefreshEnabled: Schema.optionalKey(Schema.Boolean),
                    rememberUser: Schema.optionalKey(
                      Schema.Struct({
                        isEnabled: Schema.optionalKey(Schema.Boolean),
                        storage: Schema.optionalKey(Schema.Literals(['session', 'local'])),
                      }),
                    ),
                    systemMessages: Schema.optionalKey(
                      Schema.Struct({
                        invalidMessage: Schema.optionalKey(Schema.String),
                        botClosed: Schema.optionalKey(Schema.String),
                        networkErrorTitle: Schema.optionalKey(Schema.String),
                        networkErrorMessage: Schema.optionalKey(Schema.String),
                        popupBlockedTitle: Schema.optionalKey(Schema.String),
                        popupBlockedDescription: Schema.optionalKey(Schema.String),
                        popupBlockedButtonLabel: Schema.optionalKey(Schema.String),
                        fileUploadError: Schema.optionalKey(Schema.String),
                        fileUploadSizeError: Schema.optionalKey(Schema.String),
                        whatsAppPictureChoiceSelectLabel: Schema.optionalKey(Schema.String),
                      }),
                    ),
                  }),
                ),
                typingEmulation: Schema.optionalKey(
                  Schema.Struct({
                    enabled: Schema.optionalKey(Schema.Boolean),
                    speed: Schema.optionalKey(Schema.Number),
                    maxDelay: Schema.optionalKey(Schema.Number),
                    delayBetweenBubbles: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isGreaterThanOrEqualTo(0),
                        Schema.isLessThanOrEqualTo(5),
                      ),
                    ),
                    isDisabledOnFirstMessage: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
                metadata: Schema.optionalKey(
                  Schema.Struct({
                    title: Schema.optionalKey(Schema.String),
                    description: Schema.optionalKey(Schema.String),
                    imageUrl: Schema.optionalKey(Schema.String),
                    favIconUrl: Schema.optionalKey(Schema.String),
                    customHeadCode: Schema.optionalKey(Schema.String),
                    googleTagManagerId: Schema.optionalKey(Schema.String),
                    allowIndexing: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
                whatsApp: Schema.optionalKey(Schema.Unknown),
                publicShare: Schema.optionalKey(
                  Schema.Struct({ isEnabled: Schema.optionalKey(Schema.Boolean) }),
                ),
                security: Schema.optionalKey(
                  Schema.Struct({
                    allowedOrigins: Schema.optionalKey(Schema.Array(Schema.String)),
                  }),
                ),
              }),
              createdAt: Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              updatedAt: Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              icon: Schema.Union([Schema.String, Schema.Null]),
              folderId: Schema.Union([Schema.String, Schema.Null]),
              publicId: Schema.Union([Schema.String, Schema.Null]),
              customDomain: Schema.Union([Schema.String, Schema.Null]),
              workspaceId: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              resultsTablePreferences: Schema.Union([
                Schema.Struct({
                  columnsOrder: Schema.Array(Schema.String),
                  columnsVisibility: Schema.Record(Schema.String, Schema.Boolean),
                  columnsWidth: Schema.Record(Schema.String, Schema.Number),
                }),
                Schema.Null,
              ]),
              isArchived: Schema.Boolean,
              isClosed: Schema.Boolean,
              whatsAppCredentialsId: Schema.Union([Schema.String, Schema.Null]),
              riskLevel: Schema.Union([Schema.Number, Schema.Null]),
              spaceId: Schema.Union([Schema.String, Schema.Null]),
            }),
          ]),
          currentUserMode: Schema.Literals(['guest', 'read', 'write']),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TypebotsTypebotId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          typebotId: Schema.String.annotate({
            description: "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)",
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.Literal('success') })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1TypebotsTypebotId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          typebotId: Schema.String.annotate({
            description: "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)",
          }),
          typebot: Schema.Union([
            Schema.Struct({
              version: Schema.optionalKey(Schema.Literals(['6', '6.1'])),
              name: Schema.optionalKey(Schema.String),
              icon: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
              selectedThemeTemplateId: Schema.optionalKey(
                Schema.Union([Schema.String, Schema.Null]),
              ),
              groups: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    id: Schema.String,
                    title: Schema.String,
                    graphCoordinates: Schema.Struct({ x: Schema.Number, y: Schema.Number }),
                    blocks: Schema.Array(
                      Schema.Union([
                        StartSchema,
                        Schema.Union([
                          TextSchema,
                          ImageSchema,
                          VideoSchema,
                          EmbedSchema,
                          AudioSchema,
                        ]),
                        Schema.Union([
                          TextInputSchema,
                          EmailInputSchema,
                          NumberInputSchema,
                          UrlInputSchema,
                          PhoneNumberInputSchema,
                          DateInputSchema,
                          TimeInputSchema,
                          PaymentInputSchema,
                          RatingInputSchema,
                          CardsSchema,
                          ChoiceInputSchema,
                          FileInputSchema,
                          PictureChoiceInputSchema,
                        ]),
                        Schema.Union([
                          CodeSchema,
                          RedirectSchema,
                          SetVariableSchema,
                          TypebotLinkSchema,
                          WaitSchema,
                          JumpSchema,
                          ReturnSchema,
                          ConditionSchema,
                          AbTestSchema,
                          WebhookSchema,
                        ]),
                        Schema.Union([
                          ChatwootSchema,
                          GoogleAnalyticsSchema,
                          OpenaiSchema,
                          EmailSchema,
                          PixelSchema,
                          GoogleSheetsSchema,
                          MakeComSchema,
                          PabblySchema,
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('Webhook').annotate({
                              description: 'Legacy name for HTTP Request block',
                            }),
                            options: Schema.optionalKey(
                              Schema.Struct({
                                variablesForTest: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                                responseVariableMapping: Schema.optionalKey(
                                  Schema.Array(Schema.Unknown),
                                ),
                                isCustomBody: Schema.optionalKey(Schema.Boolean),
                                isExecutedOnClient: Schema.optionalKey(Schema.Boolean),
                                webhook: Schema.optionalKey(
                                  Schema.Struct({
                                    queryParams: Schema.optionalKey(Schema.Unknown),
                                    headers: Schema.optionalKey(Schema.Unknown),
                                    method: Schema.optionalKey(Schema.Unknown),
                                    url: Schema.optionalKey(Schema.Unknown),
                                    body: Schema.optionalKey(Schema.Unknown),
                                  }),
                                ),
                                timeout: Schema.optionalKey(
                                  Schema.Number.check(
                                    Schema.isGreaterThanOrEqualTo(1),
                                    Schema.isLessThanOrEqualTo(120),
                                  ),
                                ),
                                proxyCredentialsId: Schema.optionalKey(Schema.String),
                              }),
                            ),
                          }),
                          ZapierSchema,
                        ]),
                        Schema.Union([
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('openai'),
                            options: Schema.optionalKey(
                              Schema.Union([
                                Schema.Struct({
                                  baseUrl: Schema.optionalKey(Schema.Unknown),
                                  apiVersion: Schema.optionalKey(Schema.Unknown),
                                  credentialsId: Schema.optionalKey(Schema.Unknown),
                                  action: Schema.optionalKey(Schema.Unknown),
                                }),
                                Schema.Struct({
                                  baseUrl: Schema.optionalKey(Schema.Unknown),
                                  apiVersion: Schema.optionalKey(Schema.Unknown),
                                  credentialsId: Schema.optionalKey(Schema.Unknown),
                                  action: Schema.optionalKey(Schema.Unknown),
                                  model: Schema.optionalKey(Schema.Unknown),
                                  messages: Schema.optionalKey(Schema.Unknown),
                                  tools: Schema.optionalKey(Schema.Unknown),
                                  temperature: Schema.optionalKey(Schema.Unknown),
                                  responseMapping: Schema.optionalKey(Schema.Unknown),
                                }),
                                AskAssistantSchema,
                                AskModelSchema,
                                GenerateVariablesSchema,
                                Schema.Struct({
                                  baseUrl: Schema.optionalKey(Schema.Unknown),
                                  apiVersion: Schema.optionalKey(Schema.Unknown),
                                  credentialsId: Schema.optionalKey(Schema.Unknown),
                                  action: Schema.optionalKey(Schema.Unknown),
                                  model: Schema.optionalKey(Schema.Unknown),
                                  input: Schema.optionalKey(Schema.Unknown),
                                  instructions: Schema.optionalKey(Schema.Unknown),
                                  voice: Schema.optionalKey(Schema.Unknown),
                                  saveUrlInVariableId: Schema.optionalKey(Schema.Unknown),
                                }),
                                CreateTranscriptionSchema,
                              ]),
                            ),
                          }),
                          CalComSchema,
                          ChatNodeSchema,
                          QrCodeSchema,
                          DifyAiSchema,
                          MistralSchema,
                          ElevenlabsSchema,
                          AnthropicSchema,
                          TogetherAiSchema,
                          OpenRouterSchema,
                          NocodbSchema,
                          SegmentSchema,
                          GroqSchema,
                          ZendeskSchema,
                          PosthogSchema,
                          PerplexitySchema,
                          DeepseekSchema,
                          BlinkSchema,
                          GmailSchema,
                        ]),
                      ]),
                    ),
                  }),
                ),
              ),
              theme: Schema.optionalKey(
                Schema.Struct({
                  general: Schema.optionalKey(
                    Schema.Struct({
                      font: Schema.optionalKey(
                        Schema.Union([
                          Schema.String,
                          Schema.Union([
                            GoogleSchema,
                            Schema.Struct({
                              type: Schema.Literal('Custom'),
                              family: Schema.optionalKey(Schema.String),
                              css: Schema.optionalKey(Schema.String),
                              url: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'Deprecated, use `css` instead',
                                }),
                              ),
                            }),
                          ]),
                        ]),
                      ),
                      background: Schema.optionalKey(
                        Schema.Struct({
                          type: Schema.optionalKey(Schema.Literals(['Color', 'Image', 'None'])),
                          content: Schema.optionalKey(Schema.String),
                        }),
                      ),
                      progressBar: Schema.optionalKey(
                        Schema.Struct({
                          isEnabled: Schema.optionalKey(Schema.Boolean),
                          color: Schema.optionalKey(Schema.String),
                          backgroundColor: Schema.optionalKey(Schema.String),
                          placement: Schema.optionalKey(Schema.Literals(['Top', 'Bottom'])),
                          thickness: Schema.optionalKey(Schema.Number),
                          position: Schema.optionalKey(Schema.Literals(['fixed', 'absolute'])),
                        }),
                      ),
                    }),
                  ),
                  chat: Schema.optionalKey(
                    Schema.Struct({
                      container: Schema.optionalKey(
                        Schema.Struct({
                          maxWidth: Schema.optionalKey(Schema.String),
                          maxHeight: Schema.optionalKey(Schema.String),
                          backgroundColor: Schema.optionalKey(Schema.String),
                          color: Schema.optionalKey(Schema.String),
                          blur: Schema.optionalKey(Schema.Number),
                          opacity: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(1),
                            ),
                          ),
                          shadow: Schema.optionalKey(
                            Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          ),
                          border: Schema.optionalKey(
                            Schema.Struct({
                              thickness: Schema.optionalKey(Schema.Number),
                              color: Schema.optionalKey(Schema.String),
                              roundeness: Schema.optionalKey(
                                Schema.Literals(['none', 'medium', 'large', 'custom']),
                              ),
                              customRoundeness: Schema.optionalKey(Schema.Number),
                              opacity: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isGreaterThanOrEqualTo(0),
                                  Schema.isLessThanOrEqualTo(1),
                                ),
                              ),
                            }),
                          ),
                        }),
                      ),
                      hostAvatar: Schema.optionalKey(
                        Schema.Struct({
                          isEnabled: Schema.optionalKey(Schema.Boolean),
                          url: Schema.optionalKey(Schema.String),
                        }),
                      ),
                      guestAvatar: Schema.optionalKey(
                        Schema.Struct({
                          isEnabled: Schema.optionalKey(Schema.Boolean),
                          url: Schema.optionalKey(Schema.String),
                        }),
                      ),
                      hostBubbles: Schema.optionalKey(
                        Schema.Struct({
                          backgroundColor: Schema.optionalKey(Schema.String),
                          color: Schema.optionalKey(Schema.String),
                          blur: Schema.optionalKey(Schema.Number),
                          opacity: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(1),
                            ),
                          ),
                          shadow: Schema.optionalKey(
                            Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          ),
                          border: Schema.optionalKey(
                            Schema.Struct({
                              thickness: Schema.optionalKey(Schema.Number),
                              color: Schema.optionalKey(Schema.String),
                              roundeness: Schema.optionalKey(
                                Schema.Literals(['none', 'medium', 'large', 'custom']),
                              ),
                              customRoundeness: Schema.optionalKey(Schema.Number),
                              opacity: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isGreaterThanOrEqualTo(0),
                                  Schema.isLessThanOrEqualTo(1),
                                ),
                              ),
                            }),
                          ),
                        }),
                      ),
                      guestBubbles: Schema.optionalKey(
                        Schema.Struct({
                          backgroundColor: Schema.optionalKey(Schema.String),
                          color: Schema.optionalKey(Schema.String),
                          blur: Schema.optionalKey(Schema.Number),
                          opacity: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(1),
                            ),
                          ),
                          shadow: Schema.optionalKey(
                            Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          ),
                          border: Schema.optionalKey(
                            Schema.Struct({
                              thickness: Schema.optionalKey(Schema.Number),
                              color: Schema.optionalKey(Schema.String),
                              roundeness: Schema.optionalKey(
                                Schema.Literals(['none', 'medium', 'large', 'custom']),
                              ),
                              customRoundeness: Schema.optionalKey(Schema.Number),
                              opacity: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isGreaterThanOrEqualTo(0),
                                  Schema.isLessThanOrEqualTo(1),
                                ),
                              ),
                            }),
                          ),
                        }),
                      ),
                      buttons: Schema.optionalKey(
                        Schema.Struct({
                          backgroundColor: Schema.optionalKey(Schema.String),
                          color: Schema.optionalKey(Schema.String),
                          blur: Schema.optionalKey(Schema.Number),
                          opacity: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(1),
                            ),
                          ),
                          shadow: Schema.optionalKey(
                            Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          ),
                          border: Schema.optionalKey(
                            Schema.Struct({
                              thickness: Schema.optionalKey(Schema.Number),
                              color: Schema.optionalKey(Schema.String),
                              roundeness: Schema.optionalKey(
                                Schema.Literals(['none', 'medium', 'large', 'custom']),
                              ),
                              customRoundeness: Schema.optionalKey(Schema.Number),
                              opacity: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isGreaterThanOrEqualTo(0),
                                  Schema.isLessThanOrEqualTo(1),
                                ),
                              ),
                            }),
                          ),
                        }),
                      ),
                      inputs: Schema.optionalKey(
                        Schema.Struct({
                          backgroundColor: Schema.optionalKey(Schema.String),
                          color: Schema.optionalKey(Schema.String),
                          blur: Schema.optionalKey(Schema.Number),
                          opacity: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(1),
                            ),
                          ),
                          shadow: Schema.optionalKey(
                            Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          ),
                          border: Schema.optionalKey(
                            Schema.Struct({
                              thickness: Schema.optionalKey(Schema.Number),
                              color: Schema.optionalKey(Schema.String),
                              roundeness: Schema.optionalKey(
                                Schema.Literals(['none', 'medium', 'large', 'custom']),
                              ),
                              customRoundeness: Schema.optionalKey(Schema.Number),
                              opacity: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isGreaterThanOrEqualTo(0),
                                  Schema.isLessThanOrEqualTo(1),
                                ),
                              ),
                            }),
                          ),
                          placeholderColor: Schema.optionalKey(Schema.String),
                        }),
                      ),
                      roundness: Schema.optionalKey(
                        Schema.Literals(['none', 'medium', 'large']).annotate({
                          description: 'Deprecated, use `container.border.roundeness` instead',
                        }),
                      ),
                      buttonsInput: Schema.optionalKey(
                        Schema.Struct({
                          layout: Schema.optionalKey(Schema.Literals(['wrap', 'vertical'])),
                        }),
                      ),
                    }),
                  ),
                  customCss: Schema.optionalKey(Schema.String),
                }),
              ),
              settings: Schema.optionalKey(
                Schema.Struct({
                  general: Schema.optionalKey(
                    Schema.Struct({
                      isBrandingEnabled: Schema.optionalKey(Schema.Boolean),
                      isTypingEmulationEnabled: Schema.optionalKey(Schema.Boolean),
                      isInputPrefillEnabled: Schema.optionalKey(Schema.Boolean),
                      isHideQueryParamsEnabled: Schema.optionalKey(Schema.Boolean),
                      isNewResultOnRefreshEnabled: Schema.optionalKey(Schema.Boolean),
                      rememberUser: Schema.optionalKey(
                        Schema.Struct({
                          isEnabled: Schema.optionalKey(Schema.Boolean),
                          storage: Schema.optionalKey(Schema.Literals(['session', 'local'])),
                        }),
                      ),
                      systemMessages: Schema.optionalKey(
                        Schema.Struct({
                          invalidMessage: Schema.optionalKey(Schema.String),
                          botClosed: Schema.optionalKey(Schema.String),
                          networkErrorTitle: Schema.optionalKey(Schema.String),
                          networkErrorMessage: Schema.optionalKey(Schema.String),
                          popupBlockedTitle: Schema.optionalKey(Schema.String),
                          popupBlockedDescription: Schema.optionalKey(Schema.String),
                          popupBlockedButtonLabel: Schema.optionalKey(Schema.String),
                          fileUploadError: Schema.optionalKey(Schema.String),
                          fileUploadSizeError: Schema.optionalKey(Schema.String),
                          whatsAppPictureChoiceSelectLabel: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    }),
                  ),
                  typingEmulation: Schema.optionalKey(
                    Schema.Struct({
                      enabled: Schema.optionalKey(Schema.Boolean),
                      speed: Schema.optionalKey(Schema.Number),
                      maxDelay: Schema.optionalKey(Schema.Number),
                      delayBetweenBubbles: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isGreaterThanOrEqualTo(0),
                          Schema.isLessThanOrEqualTo(5),
                        ),
                      ),
                      isDisabledOnFirstMessage: Schema.optionalKey(Schema.Boolean),
                    }),
                  ),
                  metadata: Schema.optionalKey(
                    Schema.Struct({
                      title: Schema.optionalKey(Schema.String),
                      description: Schema.optionalKey(Schema.String),
                      imageUrl: Schema.optionalKey(Schema.String),
                      favIconUrl: Schema.optionalKey(Schema.String),
                      customHeadCode: Schema.optionalKey(Schema.String),
                      googleTagManagerId: Schema.optionalKey(Schema.String),
                      allowIndexing: Schema.optionalKey(Schema.Boolean),
                    }),
                  ),
                  whatsApp: Schema.optionalKey(
                    Schema.Struct({
                      isEnabled: Schema.optionalKey(Schema.Boolean),
                      startCondition: Schema.optionalKey(
                        Schema.Struct({
                          logicalOperator: Schema.optionalKey(Schema.Literals(['OR', 'AND'])),
                          comparisons: Schema.Array(
                            Schema.Struct({
                              id: Schema.String,
                              comparisonOperator: Schema.optionalKey(
                                Schema.Literals([
                                  'Equal to',
                                  'Not equal',
                                  'Contains',
                                  'Does not contain',
                                  'Greater than',
                                  'Greater or equal to',
                                  'Less than',
                                  'Less or equal to',
                                  'Is set',
                                  'Is empty',
                                  'Starts with',
                                  'Ends with',
                                  'Matches regex',
                                  'Does not match regex',
                                ]),
                              ),
                              value: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        }),
                      ),
                      sessionExpiryTimeout: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isGreaterThanOrEqualTo(0.01),
                          Schema.isLessThanOrEqualTo(48),
                        ).annotate({
                          description: 'Expiration delay in hours after latest interaction',
                        }),
                      ),
                      errorAndMarketingStatusWebhookForwardUrl: Schema.optionalKey(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                      isWebhookForwardingEnabled: Schema.optionalKey(Schema.Boolean),
                      webhookForwardingEventTypes: Schema.optionalKey(
                        Schema.Array(
                          Schema.Literals(['all', 'errorStatuses', 'marketingStatuses']),
                        ),
                      ),
                    }),
                  ),
                  publicShare: Schema.optionalKey(
                    Schema.Struct({ isEnabled: Schema.optionalKey(Schema.Boolean) }),
                  ),
                  security: Schema.optionalKey(
                    Schema.Struct({
                      allowedOrigins: Schema.optionalKey(Schema.Array(Schema.String)),
                    }),
                  ),
                }),
              ),
              folderId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
              variables: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    id: Schema.String,
                    name: Schema.String,
                    isSessionVariable: Schema.optionalKey(Schema.Boolean),
                    value: Schema.optionalKey(
                      Schema.Union([
                        Schema.Union([
                          Schema.String,
                          Schema.Array(Schema.Union([Schema.String, Schema.Null])),
                        ]),
                        Schema.Null,
                      ]),
                    ),
                  }),
                ),
              ),
              edges: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    id: Schema.String,
                    from: Schema.Union([
                      Schema.Struct({
                        blockId: Schema.String,
                        itemId: Schema.optionalKey(Schema.String),
                        pathId: Schema.optionalKey(Schema.String),
                      }),
                      Schema.Struct({ eventId: Schema.String }),
                    ]),
                    to: Schema.Struct({
                      groupId: Schema.String,
                      blockId: Schema.optionalKey(Schema.String),
                    }),
                  }),
                ),
              ),
              resultsTablePreferences: Schema.optionalKey(
                Schema.Union([
                  Schema.Struct({
                    columnsOrder: Schema.Array(Schema.String),
                    columnsVisibility: Schema.Record(Schema.String, Schema.Boolean),
                    columnsWidth: Schema.Record(Schema.String, Schema.Number),
                  }),
                  Schema.Null,
                ]),
              ),
              publicId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
              customDomain: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
              isClosed: Schema.optionalKey(Schema.Boolean),
              whatsAppCredentialsId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
              riskLevel: Schema.optionalKey(Schema.Union([Schema.Number, Schema.Null])),
              events: Schema.optionalKey(
                Schema.Tuple([
                  Schema.Struct({
                    id: Schema.String,
                    outgoingEdgeId: Schema.optionalKey(Schema.String),
                    graphCoordinates: Schema.Struct({ x: Schema.Number, y: Schema.Number }),
                    type: Schema.Literal('start'),
                  }),
                ]),
              ),
              updatedAt: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              spaceId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
            }),
            Schema.Struct({
              version: Schema.optionalKey(Schema.Literals(['3', '4', '5'])),
              name: Schema.optionalKey(Schema.String),
              icon: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
              selectedThemeTemplateId: Schema.optionalKey(
                Schema.Union([Schema.String, Schema.Null]),
              ),
              groups: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    id: Schema.String,
                    title: Schema.String,
                    graphCoordinates: Schema.Struct({ x: Schema.Number, y: Schema.Number }),
                    blocks: Schema.Array(
                      Schema.Union([
                        StartSchema,
                        Schema.Union([
                          TextSchema,
                          ImageSchema,
                          VideoSchema,
                          EmbedSchema,
                          AudioSchema,
                        ]),
                        Schema.Union([
                          TextInputSchema,
                          EmailInputSchema,
                          NumberInputSchema,
                          UrlInputSchema,
                          PhoneNumberInputSchema,
                          DateInputSchema,
                          TimeInputSchema,
                          PaymentInputSchema,
                          RatingInputSchema,
                          CardsSchema,
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('choice input'),
                            items: Schema.Array(
                              Schema.Struct({
                                id: Schema.optionalKey(Schema.Unknown),
                                blockId: Schema.optionalKey(Schema.Unknown),
                                outgoingEdgeId: Schema.optionalKey(Schema.Unknown),
                                content: Schema.optionalKey(Schema.Unknown),
                                value: Schema.optionalKey(Schema.Unknown),
                                displayCondition: Schema.optionalKey(Schema.Unknown),
                              }),
                            ),
                            options: Schema.optionalKey(
                              Schema.Struct({
                                variableId: Schema.optionalKey(Schema.String),
                                isMultipleChoice: Schema.optionalKey(Schema.Boolean),
                                buttonLabel: Schema.optionalKey(Schema.String),
                                dynamicVariableId: Schema.optionalKey(Schema.String),
                                isSearchable: Schema.optionalKey(Schema.Boolean),
                                searchInputPlaceholder: Schema.optionalKey(Schema.String),
                                areInitialSearchButtonsVisible: Schema.optionalKey(Schema.Boolean),
                              }),
                            ),
                          }),
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('file input'),
                            options: Schema.optionalKey(
                              Schema.Struct({
                                variableId: Schema.optionalKey(Schema.String),
                                isRequired: Schema.optionalKey(Schema.Boolean),
                                isMultipleAllowed: Schema.optionalKey(Schema.Boolean),
                                labels: Schema.optionalKey(
                                  Schema.Struct({
                                    placeholder: Schema.optionalKey(Schema.Unknown),
                                    button: Schema.optionalKey(Schema.Unknown),
                                    clear: Schema.optionalKey(Schema.Unknown),
                                    skip: Schema.optionalKey(Schema.Unknown),
                                    success: Schema.optionalKey(Schema.Unknown),
                                  }),
                                ),
                                allowedFileTypes: Schema.optionalKey(
                                  Schema.Struct({
                                    isEnabled: Schema.optionalKey(Schema.Unknown),
                                    types: Schema.optionalKey(Schema.Unknown),
                                  }),
                                ),
                                capture: Schema.optionalKey(
                                  Schema.Literals(['environment', 'user']),
                                ),
                                sizeLimit: Schema.optionalKey(Schema.Number),
                                visibility: Schema.optionalKey(
                                  Schema.Literals(['Auto', 'Public', 'Private']),
                                ),
                              }),
                            ),
                          }),
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('picture choice input'),
                            items: Schema.Array(
                              Schema.Struct({
                                id: Schema.optionalKey(Schema.Unknown),
                                blockId: Schema.optionalKey(Schema.Unknown),
                                outgoingEdgeId: Schema.optionalKey(Schema.Unknown),
                                pictureSrc: Schema.optionalKey(Schema.Unknown),
                                title: Schema.optionalKey(Schema.Unknown),
                                description: Schema.optionalKey(Schema.Unknown),
                                value: Schema.optionalKey(Schema.Unknown),
                                displayCondition: Schema.optionalKey(Schema.Unknown),
                              }),
                            ),
                            options: Schema.optionalKey(
                              Schema.Struct({
                                variableId: Schema.optionalKey(Schema.String),
                                isMultipleChoice: Schema.optionalKey(Schema.Boolean),
                                isSearchable: Schema.optionalKey(Schema.Boolean),
                                buttonLabel: Schema.optionalKey(Schema.String),
                                searchInputPlaceholder: Schema.optionalKey(Schema.String),
                                dynamicItems: Schema.optionalKey(
                                  Schema.Struct({
                                    isEnabled: Schema.optionalKey(Schema.Unknown),
                                    titlesVariableId: Schema.optionalKey(Schema.Unknown),
                                    descriptionsVariableId: Schema.optionalKey(Schema.Unknown),
                                    pictureSrcsVariableId: Schema.optionalKey(Schema.Unknown),
                                  }),
                                ),
                              }),
                            ),
                          }),
                        ]),
                        Schema.Union([
                          CodeSchema,
                          RedirectSchema,
                          SetVariableSchema,
                          TypebotLinkSchema,
                          WaitSchema,
                          JumpSchema,
                          ReturnSchema,
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('Condition'),
                            items: Schema.Array(
                              Schema.Struct({
                                id: Schema.optionalKey(Schema.Unknown),
                                blockId: Schema.optionalKey(Schema.Unknown),
                                outgoingEdgeId: Schema.optionalKey(Schema.Unknown),
                                content: Schema.optionalKey(Schema.Unknown),
                              }),
                            ),
                            options: Schema.optionalKey(Schema.Unknown),
                          }),
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('AB test'),
                            items: Schema.Tuple([
                              Schema.Struct({
                                id: Schema.optionalKey(Schema.Unknown),
                                blockId: Schema.optionalKey(Schema.Unknown),
                                outgoingEdgeId: Schema.optionalKey(Schema.Unknown),
                                path: Schema.optionalKey(Schema.Unknown),
                              }),
                              Schema.Struct({
                                id: Schema.optionalKey(Schema.Unknown),
                                blockId: Schema.optionalKey(Schema.Unknown),
                                outgoingEdgeId: Schema.optionalKey(Schema.Unknown),
                                path: Schema.optionalKey(Schema.Unknown),
                              }),
                            ]),
                            options: Schema.optionalKey(
                              Schema.Struct({
                                aPercent: Schema.optionalKey(
                                  Schema.Number.check(
                                    Schema.isGreaterThanOrEqualTo(0),
                                    Schema.isLessThanOrEqualTo(100),
                                  ),
                                ),
                              }),
                            ),
                          }),
                        ]),
                        Schema.Union([
                          ChatwootSchema,
                          GoogleAnalyticsSchema,
                          OpenaiSchema,
                          EmailSchema,
                          PixelSchema,
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('Google Sheets'),
                            options: Schema.optionalKey(
                              Schema.Union([
                                Schema.Struct({
                                  credentialsId: Schema.optionalKey(Schema.Unknown),
                                  sheetId: Schema.optionalKey(Schema.Unknown),
                                  spreadsheetId: Schema.optionalKey(Schema.Unknown),
                                  action: Schema.optionalKey(Schema.Unknown),
                                  referenceCell: Schema.optionalKey(Schema.Unknown),
                                  filter: Schema.optionalKey(Schema.Unknown),
                                  cellsToExtract: Schema.optionalKey(Schema.Unknown),
                                  totalRowsToExtract: Schema.optionalKey(Schema.Unknown),
                                }),
                                InsertARowSchema,
                                Schema.Struct({
                                  credentialsId: Schema.optionalKey(Schema.Unknown),
                                  sheetId: Schema.optionalKey(Schema.Unknown),
                                  spreadsheetId: Schema.optionalKey(Schema.Unknown),
                                  action: Schema.optionalKey(Schema.Unknown),
                                  cellsToUpsert: Schema.optionalKey(Schema.Unknown),
                                  referenceCell: Schema.optionalKey(Schema.Unknown),
                                  filter: Schema.optionalKey(Schema.Unknown),
                                }),
                                Schema.Struct({
                                  credentialsId: Schema.optionalKey(Schema.Unknown),
                                  sheetId: Schema.optionalKey(Schema.Unknown),
                                  spreadsheetId: Schema.optionalKey(Schema.Unknown),
                                  action: Schema.optionalKey(Schema.Unknown),
                                }),
                              ]),
                            ),
                          }),
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('Make.com'),
                            options: Schema.optionalKey(
                              Schema.Struct({
                                variablesForTest: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                                responseVariableMapping: Schema.optionalKey(
                                  Schema.Array(Schema.Unknown),
                                ),
                                isCustomBody: Schema.optionalKey(Schema.Boolean),
                                isExecutedOnClient: Schema.optionalKey(Schema.Boolean),
                                webhook: Schema.optionalKey(
                                  Schema.Struct({
                                    id: Schema.optionalKey(Schema.Unknown),
                                    queryParams: Schema.optionalKey(Schema.Unknown),
                                    headers: Schema.optionalKey(Schema.Unknown),
                                    method: Schema.optionalKey(Schema.Unknown),
                                    url: Schema.optionalKey(Schema.Unknown),
                                    body: Schema.optionalKey(Schema.Unknown),
                                  }),
                                ),
                                timeout: Schema.optionalKey(
                                  Schema.Number.check(
                                    Schema.isGreaterThanOrEqualTo(1),
                                    Schema.isLessThanOrEqualTo(120),
                                  ),
                                ),
                                proxyCredentialsId: Schema.optionalKey(Schema.String),
                              }),
                            ),
                            webhookId: Schema.optionalKey(Schema.String),
                          }),
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('Pabbly'),
                            options: Schema.optionalKey(
                              Schema.Struct({
                                variablesForTest: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                                responseVariableMapping: Schema.optionalKey(
                                  Schema.Array(Schema.Unknown),
                                ),
                                isCustomBody: Schema.optionalKey(Schema.Boolean),
                                isExecutedOnClient: Schema.optionalKey(Schema.Boolean),
                                webhook: Schema.optionalKey(
                                  Schema.Struct({
                                    id: Schema.optionalKey(Schema.Unknown),
                                    queryParams: Schema.optionalKey(Schema.Unknown),
                                    headers: Schema.optionalKey(Schema.Unknown),
                                    method: Schema.optionalKey(Schema.Unknown),
                                    url: Schema.optionalKey(Schema.Unknown),
                                    body: Schema.optionalKey(Schema.Unknown),
                                  }),
                                ),
                                timeout: Schema.optionalKey(
                                  Schema.Number.check(
                                    Schema.isGreaterThanOrEqualTo(1),
                                    Schema.isLessThanOrEqualTo(120),
                                  ),
                                ),
                                proxyCredentialsId: Schema.optionalKey(Schema.String),
                              }),
                            ),
                            webhookId: Schema.optionalKey(Schema.String),
                          }),
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('Webhook').annotate({
                              description: 'Legacy name for HTTP Request block',
                            }),
                            options: Schema.optionalKey(
                              Schema.Struct({
                                variablesForTest: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                                responseVariableMapping: Schema.optionalKey(
                                  Schema.Array(Schema.Unknown),
                                ),
                                isCustomBody: Schema.optionalKey(Schema.Boolean),
                                isExecutedOnClient: Schema.optionalKey(Schema.Boolean),
                                webhook: Schema.optionalKey(
                                  Schema.Struct({
                                    id: Schema.optionalKey(Schema.Unknown),
                                    queryParams: Schema.optionalKey(Schema.Unknown),
                                    headers: Schema.optionalKey(Schema.Unknown),
                                    method: Schema.optionalKey(Schema.Unknown),
                                    url: Schema.optionalKey(Schema.Unknown),
                                    body: Schema.optionalKey(Schema.Unknown),
                                  }),
                                ),
                                timeout: Schema.optionalKey(
                                  Schema.Number.check(
                                    Schema.isGreaterThanOrEqualTo(1),
                                    Schema.isLessThanOrEqualTo(120),
                                  ),
                                ),
                                proxyCredentialsId: Schema.optionalKey(Schema.String),
                              }),
                            ),
                            webhookId: Schema.optionalKey(Schema.String),
                          }),
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('Zapier'),
                            options: Schema.optionalKey(
                              Schema.Struct({
                                variablesForTest: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                                responseVariableMapping: Schema.optionalKey(
                                  Schema.Array(Schema.Unknown),
                                ),
                                isCustomBody: Schema.optionalKey(Schema.Boolean),
                                isExecutedOnClient: Schema.optionalKey(Schema.Boolean),
                                webhook: Schema.optionalKey(
                                  Schema.Struct({
                                    id: Schema.optionalKey(Schema.Unknown),
                                    queryParams: Schema.optionalKey(Schema.Unknown),
                                    headers: Schema.optionalKey(Schema.Unknown),
                                    method: Schema.optionalKey(Schema.Unknown),
                                    url: Schema.optionalKey(Schema.Unknown),
                                    body: Schema.optionalKey(Schema.Unknown),
                                  }),
                                ),
                                timeout: Schema.optionalKey(
                                  Schema.Number.check(
                                    Schema.isGreaterThanOrEqualTo(1),
                                    Schema.isLessThanOrEqualTo(120),
                                  ),
                                ),
                                proxyCredentialsId: Schema.optionalKey(Schema.String),
                              }),
                            ),
                            webhookId: Schema.optionalKey(Schema.String),
                          }),
                        ]),
                      ]),
                    ),
                  }),
                ),
              ),
              theme: Schema.optionalKey(
                Schema.Struct({
                  general: Schema.optionalKey(
                    Schema.Struct({
                      font: Schema.optionalKey(
                        Schema.Union([
                          Schema.String,
                          Schema.Union([
                            GoogleSchema,
                            Schema.Struct({
                              type: Schema.Literal('Custom'),
                              family: Schema.optionalKey(Schema.String),
                              css: Schema.optionalKey(Schema.String),
                              url: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'Deprecated, use `css` instead',
                                }),
                              ),
                            }),
                          ]),
                        ]),
                      ),
                      background: Schema.optionalKey(
                        Schema.Struct({
                          type: Schema.optionalKey(Schema.Literals(['Color', 'Image', 'None'])),
                          content: Schema.optionalKey(Schema.String),
                        }),
                      ),
                      progressBar: Schema.optionalKey(
                        Schema.Struct({
                          isEnabled: Schema.optionalKey(Schema.Boolean),
                          color: Schema.optionalKey(Schema.String),
                          backgroundColor: Schema.optionalKey(Schema.String),
                          placement: Schema.optionalKey(Schema.Literals(['Top', 'Bottom'])),
                          thickness: Schema.optionalKey(Schema.Number),
                          position: Schema.optionalKey(Schema.Literals(['fixed', 'absolute'])),
                        }),
                      ),
                    }),
                  ),
                  chat: Schema.optionalKey(
                    Schema.Struct({
                      container: Schema.optionalKey(
                        Schema.Struct({
                          maxWidth: Schema.optionalKey(Schema.String),
                          maxHeight: Schema.optionalKey(Schema.String),
                          backgroundColor: Schema.optionalKey(Schema.String),
                          color: Schema.optionalKey(Schema.String),
                          blur: Schema.optionalKey(Schema.Number),
                          opacity: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(1),
                            ),
                          ),
                          shadow: Schema.optionalKey(
                            Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          ),
                          border: Schema.optionalKey(
                            Schema.Struct({
                              thickness: Schema.optionalKey(Schema.Number),
                              color: Schema.optionalKey(Schema.String),
                              roundeness: Schema.optionalKey(
                                Schema.Literals(['none', 'medium', 'large', 'custom']),
                              ),
                              customRoundeness: Schema.optionalKey(Schema.Number),
                              opacity: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isGreaterThanOrEqualTo(0),
                                  Schema.isLessThanOrEqualTo(1),
                                ),
                              ),
                            }),
                          ),
                        }),
                      ),
                      hostAvatar: Schema.optionalKey(
                        Schema.Struct({
                          isEnabled: Schema.optionalKey(Schema.Boolean),
                          url: Schema.optionalKey(Schema.String),
                        }),
                      ),
                      guestAvatar: Schema.optionalKey(
                        Schema.Struct({
                          isEnabled: Schema.optionalKey(Schema.Boolean),
                          url: Schema.optionalKey(Schema.String),
                        }),
                      ),
                      hostBubbles: Schema.optionalKey(
                        Schema.Struct({
                          backgroundColor: Schema.optionalKey(Schema.String),
                          color: Schema.optionalKey(Schema.String),
                          blur: Schema.optionalKey(Schema.Number),
                          opacity: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(1),
                            ),
                          ),
                          shadow: Schema.optionalKey(
                            Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          ),
                          border: Schema.optionalKey(
                            Schema.Struct({
                              thickness: Schema.optionalKey(Schema.Number),
                              color: Schema.optionalKey(Schema.String),
                              roundeness: Schema.optionalKey(
                                Schema.Literals(['none', 'medium', 'large', 'custom']),
                              ),
                              customRoundeness: Schema.optionalKey(Schema.Number),
                              opacity: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isGreaterThanOrEqualTo(0),
                                  Schema.isLessThanOrEqualTo(1),
                                ),
                              ),
                            }),
                          ),
                        }),
                      ),
                      guestBubbles: Schema.optionalKey(
                        Schema.Struct({
                          backgroundColor: Schema.optionalKey(Schema.String),
                          color: Schema.optionalKey(Schema.String),
                          blur: Schema.optionalKey(Schema.Number),
                          opacity: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(1),
                            ),
                          ),
                          shadow: Schema.optionalKey(
                            Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          ),
                          border: Schema.optionalKey(
                            Schema.Struct({
                              thickness: Schema.optionalKey(Schema.Number),
                              color: Schema.optionalKey(Schema.String),
                              roundeness: Schema.optionalKey(
                                Schema.Literals(['none', 'medium', 'large', 'custom']),
                              ),
                              customRoundeness: Schema.optionalKey(Schema.Number),
                              opacity: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isGreaterThanOrEqualTo(0),
                                  Schema.isLessThanOrEqualTo(1),
                                ),
                              ),
                            }),
                          ),
                        }),
                      ),
                      buttons: Schema.optionalKey(
                        Schema.Struct({
                          backgroundColor: Schema.optionalKey(Schema.String),
                          color: Schema.optionalKey(Schema.String),
                          blur: Schema.optionalKey(Schema.Number),
                          opacity: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(1),
                            ),
                          ),
                          shadow: Schema.optionalKey(
                            Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          ),
                          border: Schema.optionalKey(
                            Schema.Struct({
                              thickness: Schema.optionalKey(Schema.Number),
                              color: Schema.optionalKey(Schema.String),
                              roundeness: Schema.optionalKey(
                                Schema.Literals(['none', 'medium', 'large', 'custom']),
                              ),
                              customRoundeness: Schema.optionalKey(Schema.Number),
                              opacity: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isGreaterThanOrEqualTo(0),
                                  Schema.isLessThanOrEqualTo(1),
                                ),
                              ),
                            }),
                          ),
                        }),
                      ),
                      inputs: Schema.optionalKey(
                        Schema.Struct({
                          backgroundColor: Schema.optionalKey(Schema.String),
                          color: Schema.optionalKey(Schema.String),
                          blur: Schema.optionalKey(Schema.Number),
                          opacity: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(1),
                            ),
                          ),
                          shadow: Schema.optionalKey(
                            Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          ),
                          border: Schema.optionalKey(
                            Schema.Struct({
                              thickness: Schema.optionalKey(Schema.Number),
                              color: Schema.optionalKey(Schema.String),
                              roundeness: Schema.optionalKey(
                                Schema.Literals(['none', 'medium', 'large', 'custom']),
                              ),
                              customRoundeness: Schema.optionalKey(Schema.Number),
                              opacity: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isGreaterThanOrEqualTo(0),
                                  Schema.isLessThanOrEqualTo(1),
                                ),
                              ),
                            }),
                          ),
                          placeholderColor: Schema.optionalKey(Schema.String),
                        }),
                      ),
                      roundness: Schema.optionalKey(
                        Schema.Literals(['none', 'medium', 'large']).annotate({
                          description: 'Deprecated, use `container.border.roundeness` instead',
                        }),
                      ),
                      buttonsInput: Schema.optionalKey(
                        Schema.Struct({
                          layout: Schema.optionalKey(Schema.Literals(['wrap', 'vertical'])),
                        }),
                      ),
                    }),
                  ),
                  customCss: Schema.optionalKey(Schema.String),
                }),
              ),
              settings: Schema.optionalKey(
                Schema.Struct({
                  general: Schema.optionalKey(
                    Schema.Struct({
                      isBrandingEnabled: Schema.optionalKey(Schema.Boolean),
                      isTypingEmulationEnabled: Schema.optionalKey(Schema.Boolean),
                      isInputPrefillEnabled: Schema.optionalKey(Schema.Boolean),
                      isHideQueryParamsEnabled: Schema.optionalKey(Schema.Boolean),
                      isNewResultOnRefreshEnabled: Schema.optionalKey(Schema.Boolean),
                      rememberUser: Schema.optionalKey(
                        Schema.Struct({
                          isEnabled: Schema.optionalKey(Schema.Boolean),
                          storage: Schema.optionalKey(Schema.Literals(['session', 'local'])),
                        }),
                      ),
                      systemMessages: Schema.optionalKey(
                        Schema.Struct({
                          invalidMessage: Schema.optionalKey(Schema.String),
                          botClosed: Schema.optionalKey(Schema.String),
                          networkErrorTitle: Schema.optionalKey(Schema.String),
                          networkErrorMessage: Schema.optionalKey(Schema.String),
                          popupBlockedTitle: Schema.optionalKey(Schema.String),
                          popupBlockedDescription: Schema.optionalKey(Schema.String),
                          popupBlockedButtonLabel: Schema.optionalKey(Schema.String),
                          fileUploadError: Schema.optionalKey(Schema.String),
                          fileUploadSizeError: Schema.optionalKey(Schema.String),
                          whatsAppPictureChoiceSelectLabel: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    }),
                  ),
                  typingEmulation: Schema.optionalKey(
                    Schema.Struct({
                      enabled: Schema.optionalKey(Schema.Boolean),
                      speed: Schema.optionalKey(Schema.Number),
                      maxDelay: Schema.optionalKey(Schema.Number),
                      delayBetweenBubbles: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isGreaterThanOrEqualTo(0),
                          Schema.isLessThanOrEqualTo(5),
                        ),
                      ),
                      isDisabledOnFirstMessage: Schema.optionalKey(Schema.Boolean),
                    }),
                  ),
                  metadata: Schema.optionalKey(
                    Schema.Struct({
                      title: Schema.optionalKey(Schema.String),
                      description: Schema.optionalKey(Schema.String),
                      imageUrl: Schema.optionalKey(Schema.String),
                      favIconUrl: Schema.optionalKey(Schema.String),
                      customHeadCode: Schema.optionalKey(Schema.String),
                      googleTagManagerId: Schema.optionalKey(Schema.String),
                      allowIndexing: Schema.optionalKey(Schema.Boolean),
                    }),
                  ),
                  whatsApp: Schema.optionalKey(
                    Schema.Struct({
                      isEnabled: Schema.optionalKey(Schema.Boolean),
                      startCondition: Schema.optionalKey(
                        Schema.Struct({
                          logicalOperator: Schema.optionalKey(Schema.Literals(['OR', 'AND'])),
                          comparisons: Schema.Array(
                            Schema.Struct({
                              id: Schema.String,
                              comparisonOperator: Schema.optionalKey(
                                Schema.Literals([
                                  'Equal to',
                                  'Not equal',
                                  'Contains',
                                  'Does not contain',
                                  'Greater than',
                                  'Greater or equal to',
                                  'Less than',
                                  'Less or equal to',
                                  'Is set',
                                  'Is empty',
                                  'Starts with',
                                  'Ends with',
                                  'Matches regex',
                                  'Does not match regex',
                                ]),
                              ),
                              value: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        }),
                      ),
                      sessionExpiryTimeout: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isGreaterThanOrEqualTo(0.01),
                          Schema.isLessThanOrEqualTo(48),
                        ).annotate({
                          description: 'Expiration delay in hours after latest interaction',
                        }),
                      ),
                      errorAndMarketingStatusWebhookForwardUrl: Schema.optionalKey(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                      isWebhookForwardingEnabled: Schema.optionalKey(Schema.Boolean),
                      webhookForwardingEventTypes: Schema.optionalKey(
                        Schema.Array(
                          Schema.Literals(['all', 'errorStatuses', 'marketingStatuses']),
                        ),
                      ),
                    }),
                  ),
                  publicShare: Schema.optionalKey(
                    Schema.Struct({ isEnabled: Schema.optionalKey(Schema.Boolean) }),
                  ),
                  security: Schema.optionalKey(
                    Schema.Struct({
                      allowedOrigins: Schema.optionalKey(Schema.Array(Schema.String)),
                    }),
                  ),
                }),
              ),
              folderId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
              variables: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    id: Schema.String,
                    name: Schema.String,
                    isSessionVariable: Schema.optionalKey(Schema.Boolean),
                    value: Schema.optionalKey(
                      Schema.Union([
                        Schema.Union([
                          Schema.String,
                          Schema.Array(Schema.Union([Schema.String, Schema.Null])),
                        ]),
                        Schema.Null,
                      ]),
                    ),
                  }),
                ),
              ),
              edges: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    id: Schema.String,
                    from: Schema.Union([
                      Schema.Struct({
                        blockId: Schema.String,
                        itemId: Schema.optionalKey(Schema.String),
                        pathId: Schema.optionalKey(Schema.String),
                      }),
                      Schema.Struct({ eventId: Schema.String }),
                    ]),
                    to: Schema.Struct({
                      groupId: Schema.String,
                      blockId: Schema.optionalKey(Schema.String),
                    }),
                  }),
                ),
              ),
              resultsTablePreferences: Schema.optionalKey(
                Schema.Union([
                  Schema.Struct({
                    columnsOrder: Schema.Array(Schema.String),
                    columnsVisibility: Schema.Record(Schema.String, Schema.Boolean),
                    columnsWidth: Schema.Record(Schema.String, Schema.Number),
                  }),
                  Schema.Null,
                ]),
              ),
              publicId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
              customDomain: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
              isClosed: Schema.optionalKey(Schema.Boolean),
              whatsAppCredentialsId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
              riskLevel: Schema.optionalKey(Schema.Union([Schema.Number, Schema.Null])),
              events: Schema.optionalKey(Schema.Null),
              updatedAt: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              spaceId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
            }),
          ]),
          overwrite: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If true, even if we detect a conflict, we will overwrite push the updates to the typebot',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          typebot: Schema.Struct({
            version: Schema.Literals(['6', '6.1']),
            id: Schema.String,
            name: Schema.String,
            events: Schema.Tuple([
              Schema.Struct({
                id: Schema.String,
                outgoingEdgeId: Schema.optionalKey(Schema.String),
                graphCoordinates: Schema.Struct({ x: Schema.Number, y: Schema.Number }),
                type: Schema.Literal('start'),
              }),
            ]),
            groups: Schema.Array(
              Schema.Struct({
                id: Schema.String,
                title: Schema.String,
                graphCoordinates: Schema.Struct({ x: Schema.Number, y: Schema.Number }),
                blocks: Schema.Array(
                  Schema.Union([
                    StartSchema,
                    Schema.Union([
                      Schema.Struct({
                        id: Schema.String,
                        outgoingEdgeId: Schema.optionalKey(Schema.String),
                        type: Schema.Literal('text'),
                        content: Schema.optionalKey(
                          Schema.Struct({
                            html: Schema.optionalKey(Schema.String),
                            richText: Schema.optionalKey(
                              Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                            ),
                            plainText: Schema.optionalKey(Schema.String),
                          }),
                        ),
                      }),
                      ImageSchema,
                      Schema.Struct({
                        id: Schema.String,
                        outgoingEdgeId: Schema.optionalKey(Schema.String),
                        type: Schema.Literal('video'),
                        content: Schema.optionalKey(
                          Schema.Struct({
                            url: Schema.optionalKey(Schema.String),
                            id: Schema.optionalKey(Schema.String),
                            type: Schema.optionalKey(
                              Schema.Literals(['url', 'youtube', 'vimeo', 'tiktok', 'gumlet']),
                            ),
                            height: Schema.optionalKey(Schema.Unknown),
                            aspectRatio: Schema.optionalKey(Schema.String),
                            maxWidth: Schema.optionalKey(Schema.String),
                            queryParamsStr: Schema.optionalKey(Schema.String),
                            areControlsDisplayed: Schema.optionalKey(Schema.Boolean),
                            isAutoplayEnabled: Schema.optionalKey(Schema.Boolean),
                          }),
                        ),
                      }),
                      Schema.Struct({
                        id: Schema.String,
                        outgoingEdgeId: Schema.optionalKey(Schema.String),
                        type: Schema.Literal('embed'),
                        content: Schema.optionalKey(
                          Schema.Struct({
                            url: Schema.optionalKey(Schema.String),
                            height: Schema.optionalKey(Schema.Unknown),
                            waitForEvent: Schema.optionalKey(
                              Schema.Struct({
                                isEnabled: Schema.optionalKey(Schema.Boolean),
                                name: Schema.optionalKey(Schema.String),
                                saveDataInVariableId: Schema.optionalKey(Schema.String),
                              }),
                            ),
                          }),
                        ),
                      }),
                      AudioSchema,
                    ]),
                    Schema.Union([
                      TextInputSchema,
                      EmailInputSchema,
                      Schema.Struct({
                        id: Schema.String,
                        outgoingEdgeId: Schema.optionalKey(Schema.String),
                        type: Schema.Literal('number input'),
                        options: Schema.optionalKey(
                          Schema.Struct({
                            variableId: Schema.optionalKey(Schema.String),
                            labels: Schema.optionalKey(
                              Schema.Struct({
                                placeholder: Schema.optionalKey(Schema.String),
                                button: Schema.optionalKey(Schema.String),
                              }),
                            ),
                            min: Schema.optionalKey(Schema.Unknown),
                            max: Schema.optionalKey(Schema.Unknown),
                            step: Schema.optionalKey(Schema.Unknown),
                            locale: Schema.optionalKey(
                              Schema.String.check(Schema.isPattern(/^[a-z]{2}(-[A-Z]{2})?$/)),
                            ),
                            style: Schema.optionalKey(
                              Schema.Literals(['decimal', 'currency', 'percent', 'unit']),
                            ),
                            currency: Schema.optionalKey(Schema.String),
                            unit: Schema.optionalKey(
                              Schema.Literals([
                                'acre',
                                'bit',
                                'byte',
                                'celsius',
                                'centimeter',
                                'day',
                                'degree',
                                'fahrenheit',
                                'fluid-ounce',
                                'foot',
                                'gallon',
                                'gigabit',
                                'gigabyte',
                                'gram',
                                'hectare',
                                'hour',
                                'inch',
                                'kilobit',
                                'kilobyte',
                                'kilogram',
                                'kilometer',
                                'liter',
                                'megabit',
                                'megabyte',
                                'meter',
                                'microsecond',
                                'mile',
                                'mile-scandinavian',
                                'milliliter',
                                'millimeter',
                                'millisecond',
                                'minute',
                                'month',
                                'nanosecond',
                                'ounce',
                                'percent',
                                'petabyte',
                                'pound',
                                'second',
                                'stone',
                                'terabit',
                                'terabyte',
                                'week',
                                'yard',
                                'year',
                              ]),
                            ),
                          }),
                        ),
                      }),
                      UrlInputSchema,
                      PhoneNumberInputSchema,
                      DateInputSchema,
                      TimeInputSchema,
                      PaymentInputSchema,
                      Schema.Struct({
                        id: Schema.String,
                        outgoingEdgeId: Schema.optionalKey(Schema.String),
                        type: Schema.Literal('rating input'),
                        options: Schema.optionalKey(
                          Schema.Struct({
                            variableId: Schema.optionalKey(Schema.String),
                            buttonType: Schema.optionalKey(
                              Schema.Union([Schema.Literal('Icons'), Schema.Literal('Numbers')]),
                            ),
                            length: Schema.optionalKey(Schema.Number),
                            startsAt: Schema.optionalKey(Schema.Unknown),
                            labels: Schema.optionalKey(
                              Schema.Struct({
                                left: Schema.optionalKey(Schema.String),
                                right: Schema.optionalKey(Schema.String),
                                button: Schema.optionalKey(Schema.String),
                              }),
                            ),
                            customIcon: Schema.optionalKey(
                              Schema.Struct({
                                isEnabled: Schema.optionalKey(Schema.Boolean),
                                svg: Schema.optionalKey(Schema.String),
                              }),
                            ),
                            isOneClickSubmitEnabled: Schema.optionalKey(Schema.Boolean),
                          }),
                        ),
                      }),
                      CardsSchema,
                      ChoiceInputSchema,
                      FileInputSchema,
                      PictureChoiceInputSchema,
                    ]),
                    Schema.Union([
                      CodeSchema,
                      RedirectSchema,
                      SetVariableSchema,
                      TypebotLinkSchema,
                      WaitSchema,
                      JumpSchema,
                      ReturnSchema,
                      ConditionSchema,
                      AbTestSchema,
                      WebhookSchema,
                    ]),
                    Schema.Union([
                      ChatwootSchema,
                      Schema.Struct({
                        id: Schema.String,
                        outgoingEdgeId: Schema.optionalKey(Schema.String),
                        type: Schema.Literal('Google Analytics'),
                        options: Schema.optionalKey(
                          Schema.Struct({
                            trackingId: Schema.optionalKey(Schema.String),
                            category: Schema.optionalKey(Schema.String),
                            action: Schema.optionalKey(Schema.String),
                            label: Schema.optionalKey(Schema.String),
                            value: Schema.optionalKey(Schema.Unknown),
                            sendTo: Schema.optionalKey(Schema.String),
                          }),
                        ),
                      }),
                      Schema.Struct({
                        id: Schema.String,
                        outgoingEdgeId: Schema.optionalKey(Schema.String),
                        type: Schema.Literal('OpenAI'),
                        options: Schema.optionalKey(
                          Schema.Union([
                            Schema.Struct({
                              task: Schema.optionalKey(Schema.Unknown),
                              credentialsId: Schema.optionalKey(Schema.String),
                              baseUrl: Schema.optionalKey(Schema.String),
                              apiVersion: Schema.optionalKey(Schema.String),
                            }),
                            Schema.Struct({
                              task: Schema.Literal('Create chat completion'),
                              model: Schema.optionalKey(Schema.String),
                              messages: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                              advancedSettings: Schema.optionalKey(
                                Schema.Struct({ temperature: Schema.optionalKey(Schema.Unknown) }),
                              ),
                              responseMapping: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                              credentialsId: Schema.optionalKey(Schema.String),
                              baseUrl: Schema.optionalKey(Schema.String),
                              apiVersion: Schema.optionalKey(Schema.String),
                            }),
                            CreateImageSchema,
                            CreateSpeechSchema,
                          ]),
                        ),
                      }),
                      EmailSchema,
                      PixelSchema,
                      GoogleSheetsSchema,
                      MakeComSchema,
                      PabblySchema,
                      Schema.Struct({
                        id: Schema.String,
                        outgoingEdgeId: Schema.optionalKey(Schema.String),
                        type: Schema.Literal('Webhook').annotate({
                          description: 'Legacy name for HTTP Request block',
                        }),
                        options: Schema.optionalKey(
                          Schema.Struct({
                            variablesForTest: Schema.optionalKey(
                              Schema.Array(
                                Schema.Struct({
                                  id: Schema.optionalKey(Schema.Unknown),
                                  variableId: Schema.optionalKey(Schema.Unknown),
                                  value: Schema.optionalKey(Schema.Unknown),
                                }),
                              ),
                            ),
                            responseVariableMapping: Schema.optionalKey(
                              Schema.Array(
                                Schema.Struct({
                                  id: Schema.optionalKey(Schema.Unknown),
                                  variableId: Schema.optionalKey(Schema.Unknown),
                                  bodyPath: Schema.optionalKey(Schema.Unknown),
                                }),
                              ),
                            ),
                            isCustomBody: Schema.optionalKey(Schema.Boolean),
                            isExecutedOnClient: Schema.optionalKey(Schema.Boolean),
                            webhook: Schema.optionalKey(
                              Schema.Struct({
                                queryParams: Schema.optionalKey(
                                  Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                                ),
                                headers: Schema.optionalKey(
                                  Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                                ),
                                method: Schema.optionalKey(
                                  Schema.Literals([
                                    'POST',
                                    'GET',
                                    'PUT',
                                    'DELETE',
                                    'PATCH',
                                    'HEAD',
                                    'CONNECT',
                                    'OPTIONS',
                                    'TRACE',
                                  ]),
                                ),
                                url: Schema.optionalKey(Schema.String),
                                body: Schema.optionalKey(Schema.String),
                              }),
                            ),
                            timeout: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isGreaterThanOrEqualTo(1),
                                Schema.isLessThanOrEqualTo(120),
                              ),
                            ),
                            proxyCredentialsId: Schema.optionalKey(Schema.String),
                          }),
                        ),
                      }),
                      ZapierSchema,
                    ]),
                    Schema.Union([
                      Schema.Struct({
                        id: Schema.String,
                        outgoingEdgeId: Schema.optionalKey(Schema.String),
                        type: Schema.Literal('openai'),
                        options: Schema.optionalKey(
                          Schema.Union([
                            Schema.Struct({
                              baseUrl: Schema.optionalKey(Schema.String),
                              apiVersion: Schema.optionalKey(Schema.String),
                              credentialsId: Schema.optionalKey(Schema.String),
                              action: Schema.optionalKey(Schema.Unknown),
                            }),
                            Schema.Struct({
                              baseUrl: Schema.optionalKey(Schema.String),
                              apiVersion: Schema.optionalKey(Schema.String),
                              credentialsId: Schema.optionalKey(Schema.String),
                              action: Schema.Literal('Create chat completion'),
                              model: Schema.optionalKey(Schema.String),
                              messages: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                              tools: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                              temperature: Schema.optionalKey(Schema.Unknown),
                              responseMapping: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                            }),
                            AskAssistantSchema,
                            Schema.Struct({
                              baseUrl: Schema.optionalKey(Schema.String),
                              apiVersion: Schema.optionalKey(Schema.String),
                              credentialsId: Schema.optionalKey(Schema.String),
                              action: Schema.Literal('Ask Model'),
                              model: Schema.optionalKey(Schema.String),
                              message: Schema.optionalKey(Schema.String),
                              instructions: Schema.optionalKey(Schema.String),
                              responseIdVariableId: Schema.optionalKey(Schema.String),
                              fileSearchVectorStoreIds: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                              fileSearchMaxNumResults: Schema.optionalKey(Schema.Unknown),
                              fileSearchScoreThreshold: Schema.optionalKey(Schema.Unknown),
                              webSearchEnabled: Schema.optionalKey(Schema.Boolean),
                              codeInterpreterEnabled: Schema.optionalKey(Schema.Boolean),
                              functions: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                              temperature: Schema.optionalKey(Schema.Unknown),
                              responseMapping: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                            }),
                            Schema.Struct({
                              baseUrl: Schema.optionalKey(Schema.String),
                              apiVersion: Schema.optionalKey(Schema.String),
                              credentialsId: Schema.optionalKey(Schema.String),
                              action: Schema.Literal('Generate variables'),
                              model: Schema.optionalKey(Schema.String),
                              prompt: Schema.optionalKey(Schema.String),
                              variablesToExtract: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                            }),
                            Schema.Struct({
                              baseUrl: Schema.optionalKey(Schema.String),
                              apiVersion: Schema.optionalKey(Schema.String),
                              credentialsId: Schema.optionalKey(Schema.String),
                              action: Schema.Literal('Create speech'),
                              model: Schema.optionalKey(Schema.String),
                              input: Schema.optionalKey(Schema.String),
                              instructions: Schema.optionalKey(Schema.String),
                              voice: Schema.optionalKey(
                                Schema.Literals([
                                  'alloy',
                                  'echo',
                                  'fable',
                                  'onyx',
                                  'nova',
                                  'shimmer',
                                ]),
                              ),
                              saveUrlInVariableId: Schema.optionalKey(Schema.String),
                            }),
                            CreateTranscriptionSchema,
                          ]),
                        ),
                      }),
                      CalComSchema,
                      ChatNodeSchema,
                      QrCodeSchema,
                      Schema.Struct({
                        id: Schema.String,
                        outgoingEdgeId: Schema.optionalKey(Schema.String),
                        type: Schema.Literal('dify-ai'),
                        options: Schema.optionalKey(
                          Schema.Union([
                            Schema.Struct({
                              credentialsId: Schema.optionalKey(Schema.String),
                              action: Schema.optionalKey(Schema.Unknown),
                            }),
                            Schema.Struct({
                              credentialsId: Schema.optionalKey(Schema.String),
                              action: Schema.Literal('Create Chat Message'),
                              query: Schema.optionalKey(Schema.String),
                              conversationVariableId: Schema.optionalKey(Schema.String),
                              user: Schema.optionalKey(Schema.String),
                              inputs: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                              responseMapping: Schema.optionalKey(Schema.Unknown),
                            }),
                            QueryKnowledgeBaseSchema,
                          ]),
                        ),
                      }),
                      Schema.Struct({
                        id: Schema.String,
                        outgoingEdgeId: Schema.optionalKey(Schema.String),
                        type: Schema.Literal('mistral'),
                        options: Schema.optionalKey(
                          Schema.Union([
                            Schema.Struct({
                              credentialsId: Schema.optionalKey(Schema.String),
                              action: Schema.optionalKey(Schema.Unknown),
                            }),
                            Schema.Struct({
                              credentialsId: Schema.optionalKey(Schema.String),
                              action: Schema.Literal('Create chat completion'),
                              model: Schema.optionalKey(Schema.String),
                              messages: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                              tools: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                              temperature: Schema.optionalKey(Schema.Unknown),
                              responseMapping: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                            }),
                            Schema.Struct({
                              credentialsId: Schema.optionalKey(Schema.String),
                              action: Schema.Literal('Generate variables'),
                              model: Schema.optionalKey(Schema.String),
                              prompt: Schema.optionalKey(Schema.String),
                              variablesToExtract: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                            }),
                          ]),
                        ),
                      }),
                      ElevenlabsSchema,
                      Schema.Struct({
                        id: Schema.String,
                        outgoingEdgeId: Schema.optionalKey(Schema.String),
                        type: Schema.Literal('anthropic'),
                        options: Schema.optionalKey(
                          Schema.Union([
                            Schema.Struct({
                              credentialsId: Schema.optionalKey(Schema.String),
                              action: Schema.optionalKey(Schema.Unknown),
                            }),
                            Schema.Struct({
                              credentialsId: Schema.optionalKey(Schema.String),
                              action: Schema.Literal('Create Chat Message'),
                              model: Schema.optionalKey(Schema.String),
                              messages: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                              tools: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                              systemMessage: Schema.optionalKey(Schema.String),
                              temperature: Schema.optionalKey(Schema.Unknown),
                              maxTokens: Schema.optionalKey(Schema.Unknown),
                              responseMapping: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                            }),
                            Schema.Struct({
                              credentialsId: Schema.optionalKey(Schema.String),
                              action: Schema.Literal('Generate variables'),
                              model: Schema.optionalKey(Schema.String),
                              prompt: Schema.optionalKey(Schema.String),
                              variablesToExtract: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                            }),
                          ]),
                        ),
                      }),
                      Schema.Struct({
                        id: Schema.String,
                        outgoingEdgeId: Schema.optionalKey(Schema.String),
                        type: Schema.Literal('together-ai'),
                        options: Schema.optionalKey(
                          Schema.Union([
                            Schema.Struct({
                              credentialsId: Schema.optionalKey(Schema.String),
                              action: Schema.optionalKey(Schema.Unknown),
                            }),
                            Schema.Struct({
                              credentialsId: Schema.optionalKey(Schema.String),
                              action: Schema.Literal('Create chat completion'),
                              model: Schema.optionalKey(Schema.String),
                              messages: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                              tools: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                              temperature: Schema.optionalKey(Schema.Unknown),
                              responseMapping: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                            }),
                          ]),
                        ),
                      }),
                      Schema.Struct({
                        id: Schema.String,
                        outgoingEdgeId: Schema.optionalKey(Schema.String),
                        type: Schema.Literal('open-router'),
                        options: Schema.optionalKey(
                          Schema.Union([
                            Schema.Struct({
                              credentialsId: Schema.optionalKey(Schema.String),
                              action: Schema.optionalKey(Schema.Unknown),
                            }),
                            Schema.Struct({
                              credentialsId: Schema.optionalKey(Schema.String),
                              action: Schema.Literal('Create chat completion'),
                              model: Schema.optionalKey(Schema.String),
                              messages: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                              tools: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                              temperature: Schema.optionalKey(Schema.Unknown),
                              responseMapping: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                            }),
                          ]),
                        ),
                      }),
                      NocodbSchema,
                      SegmentSchema,
                      Schema.Struct({
                        id: Schema.String,
                        outgoingEdgeId: Schema.optionalKey(Schema.String),
                        type: Schema.Literal('groq'),
                        options: Schema.optionalKey(
                          Schema.Union([
                            Schema.Struct({
                              credentialsId: Schema.optionalKey(Schema.String),
                              action: Schema.optionalKey(Schema.Unknown),
                            }),
                            Schema.Struct({
                              credentialsId: Schema.optionalKey(Schema.String),
                              action: Schema.Literal('Create chat completion'),
                              model: Schema.optionalKey(Schema.String),
                              messages: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                              tools: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                              temperature: Schema.optionalKey(Schema.Unknown),
                              responseMapping: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                            }),
                          ]),
                        ),
                      }),
                      ZendeskSchema,
                      PosthogSchema,
                      Schema.Struct({
                        id: Schema.String,
                        outgoingEdgeId: Schema.optionalKey(Schema.String),
                        type: Schema.Literal('perplexity'),
                        options: Schema.optionalKey(
                          Schema.Union([
                            Schema.Struct({
                              credentialsId: Schema.optionalKey(Schema.String),
                              action: Schema.optionalKey(Schema.Unknown),
                            }),
                            Schema.Struct({
                              credentialsId: Schema.optionalKey(Schema.String),
                              action: Schema.Literal('Create chat completion'),
                              model: Schema.optionalKey(Schema.String),
                              messages: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                              tools: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                              temperature: Schema.optionalKey(Schema.Unknown),
                              responseMapping: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                            }),
                          ]),
                        ),
                      }),
                      Schema.Struct({
                        id: Schema.String,
                        outgoingEdgeId: Schema.optionalKey(Schema.String),
                        type: Schema.Literal('deepseek'),
                        options: Schema.optionalKey(
                          Schema.Union([
                            Schema.Struct({
                              credentialsId: Schema.optionalKey(Schema.String),
                              action: Schema.optionalKey(Schema.Unknown),
                            }),
                            Schema.Struct({
                              credentialsId: Schema.optionalKey(Schema.String),
                              action: Schema.Literal('Create chat completion'),
                              model: Schema.optionalKey(Schema.String),
                              messages: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                              tools: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                              temperature: Schema.optionalKey(Schema.Unknown),
                              responseMapping: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                            }),
                          ]),
                        ),
                      }),
                      Schema.Struct({
                        id: Schema.String,
                        outgoingEdgeId: Schema.optionalKey(Schema.String),
                        type: Schema.Literal('blink'),
                        options: Schema.optionalKey(
                          Schema.Union([
                            Schema.Struct({
                              credentialsId: Schema.optionalKey(Schema.String),
                              action: Schema.optionalKey(Schema.Unknown),
                            }),
                            GetUsersSchema,
                            Schema.Struct({
                              credentialsId: Schema.optionalKey(Schema.String),
                              action: Schema.Literal('Send Feed Event'),
                              categoryId: Schema.optionalKey(Schema.String),
                              ribbonColor: Schema.optionalKey(Schema.String),
                              sections: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                              allowComments: Schema.optionalKey(Schema.Boolean),
                              allowReactions: Schema.optionalKey(Schema.Boolean),
                              userIds: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                              groupIds: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                              pushNotification: Schema.optionalKey(
                                Schema.Struct({
                                  title: Schema.optionalKey(Schema.Unknown),
                                  text: Schema.optionalKey(Schema.Unknown),
                                }),
                              ),
                              responseMapping: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                            }),
                            SendChatMessageSchema,
                            Schema.Struct({
                              credentialsId: Schema.optionalKey(Schema.String),
                              action: Schema.Literal('Redirect'),
                              url: Schema.optionalKey(Schema.String),
                            }),
                          ]),
                        ),
                      }),
                      GmailSchema,
                    ]),
                  ]),
                ),
              }),
            ),
            edges: Schema.Array(
              Schema.Struct({
                id: Schema.String,
                from: Schema.Union([
                  Schema.Struct({
                    blockId: Schema.String,
                    itemId: Schema.optionalKey(Schema.String),
                    pathId: Schema.optionalKey(Schema.String),
                  }),
                  Schema.Struct({ eventId: Schema.String }),
                ]),
                to: Schema.Struct({
                  groupId: Schema.String,
                  blockId: Schema.optionalKey(Schema.String),
                }),
              }),
            ),
            variables: Schema.Array(
              Schema.Struct({
                id: Schema.String,
                name: Schema.String,
                isSessionVariable: Schema.optionalKey(Schema.Boolean),
                value: Schema.optionalKey(
                  Schema.Union([
                    Schema.Union([
                      Schema.String,
                      Schema.Array(Schema.Union([Schema.String, Schema.Null])),
                    ]),
                    Schema.Null,
                  ]),
                ),
              }),
            ),
            theme: Schema.Struct({
              general: Schema.optionalKey(
                Schema.Struct({
                  font: Schema.optionalKey(
                    Schema.Union([
                      Schema.String,
                      Schema.Union([
                        GoogleSchema,
                        Schema.Struct({
                          type: Schema.Literal('Custom'),
                          family: Schema.optionalKey(Schema.String),
                          css: Schema.optionalKey(Schema.String),
                          url: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Deprecated, use `css` instead',
                            }),
                          ),
                        }),
                      ]),
                    ]),
                  ),
                  background: Schema.optionalKey(
                    Schema.Struct({
                      type: Schema.optionalKey(Schema.Literals(['Color', 'Image', 'None'])),
                      content: Schema.optionalKey(Schema.String),
                    }),
                  ),
                  progressBar: Schema.optionalKey(
                    Schema.Struct({
                      isEnabled: Schema.optionalKey(Schema.Boolean),
                      color: Schema.optionalKey(Schema.String),
                      backgroundColor: Schema.optionalKey(Schema.String),
                      placement: Schema.optionalKey(Schema.Literals(['Top', 'Bottom'])),
                      thickness: Schema.optionalKey(Schema.Number),
                      position: Schema.optionalKey(Schema.Literals(['fixed', 'absolute'])),
                    }),
                  ),
                }),
              ),
              chat: Schema.optionalKey(
                Schema.Struct({
                  container: Schema.optionalKey(
                    Schema.Struct({
                      maxWidth: Schema.optionalKey(Schema.String),
                      maxHeight: Schema.optionalKey(Schema.String),
                      backgroundColor: Schema.optionalKey(Schema.String),
                      color: Schema.optionalKey(Schema.String),
                      blur: Schema.optionalKey(Schema.Number),
                      opacity: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isGreaterThanOrEqualTo(0),
                          Schema.isLessThanOrEqualTo(1),
                        ),
                      ),
                      shadow: Schema.optionalKey(
                        Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                      ),
                      border: Schema.optionalKey(
                        Schema.Struct({
                          thickness: Schema.optionalKey(Schema.Number),
                          color: Schema.optionalKey(Schema.String),
                          roundeness: Schema.optionalKey(
                            Schema.Literals(['none', 'medium', 'large', 'custom']),
                          ),
                          customRoundeness: Schema.optionalKey(Schema.Number),
                          opacity: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(1),
                            ),
                          ),
                        }),
                      ),
                    }),
                  ),
                  hostAvatar: Schema.optionalKey(
                    Schema.Struct({
                      isEnabled: Schema.optionalKey(Schema.Boolean),
                      url: Schema.optionalKey(Schema.String),
                    }),
                  ),
                  guestAvatar: Schema.optionalKey(
                    Schema.Struct({
                      isEnabled: Schema.optionalKey(Schema.Boolean),
                      url: Schema.optionalKey(Schema.String),
                    }),
                  ),
                  hostBubbles: Schema.optionalKey(
                    Schema.Struct({
                      backgroundColor: Schema.optionalKey(Schema.String),
                      color: Schema.optionalKey(Schema.String),
                      blur: Schema.optionalKey(Schema.Number),
                      opacity: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isGreaterThanOrEqualTo(0),
                          Schema.isLessThanOrEqualTo(1),
                        ),
                      ),
                      shadow: Schema.optionalKey(
                        Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                      ),
                      border: Schema.optionalKey(
                        Schema.Struct({
                          thickness: Schema.optionalKey(Schema.Number),
                          color: Schema.optionalKey(Schema.String),
                          roundeness: Schema.optionalKey(
                            Schema.Literals(['none', 'medium', 'large', 'custom']),
                          ),
                          customRoundeness: Schema.optionalKey(Schema.Number),
                          opacity: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(1),
                            ),
                          ),
                        }),
                      ),
                    }),
                  ),
                  guestBubbles: Schema.optionalKey(
                    Schema.Struct({
                      backgroundColor: Schema.optionalKey(Schema.String),
                      color: Schema.optionalKey(Schema.String),
                      blur: Schema.optionalKey(Schema.Number),
                      opacity: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isGreaterThanOrEqualTo(0),
                          Schema.isLessThanOrEqualTo(1),
                        ),
                      ),
                      shadow: Schema.optionalKey(
                        Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                      ),
                      border: Schema.optionalKey(
                        Schema.Struct({
                          thickness: Schema.optionalKey(Schema.Number),
                          color: Schema.optionalKey(Schema.String),
                          roundeness: Schema.optionalKey(
                            Schema.Literals(['none', 'medium', 'large', 'custom']),
                          ),
                          customRoundeness: Schema.optionalKey(Schema.Number),
                          opacity: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(1),
                            ),
                          ),
                        }),
                      ),
                    }),
                  ),
                  buttons: Schema.optionalKey(
                    Schema.Struct({
                      backgroundColor: Schema.optionalKey(Schema.String),
                      color: Schema.optionalKey(Schema.String),
                      blur: Schema.optionalKey(Schema.Number),
                      opacity: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isGreaterThanOrEqualTo(0),
                          Schema.isLessThanOrEqualTo(1),
                        ),
                      ),
                      shadow: Schema.optionalKey(
                        Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                      ),
                      border: Schema.optionalKey(
                        Schema.Struct({
                          thickness: Schema.optionalKey(Schema.Number),
                          color: Schema.optionalKey(Schema.String),
                          roundeness: Schema.optionalKey(
                            Schema.Literals(['none', 'medium', 'large', 'custom']),
                          ),
                          customRoundeness: Schema.optionalKey(Schema.Number),
                          opacity: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(1),
                            ),
                          ),
                        }),
                      ),
                    }),
                  ),
                  inputs: Schema.optionalKey(
                    Schema.Struct({
                      backgroundColor: Schema.optionalKey(Schema.String),
                      color: Schema.optionalKey(Schema.String),
                      blur: Schema.optionalKey(Schema.Number),
                      opacity: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isGreaterThanOrEqualTo(0),
                          Schema.isLessThanOrEqualTo(1),
                        ),
                      ),
                      shadow: Schema.optionalKey(
                        Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                      ),
                      border: Schema.optionalKey(
                        Schema.Struct({
                          thickness: Schema.optionalKey(Schema.Number),
                          color: Schema.optionalKey(Schema.String),
                          roundeness: Schema.optionalKey(
                            Schema.Literals(['none', 'medium', 'large', 'custom']),
                          ),
                          customRoundeness: Schema.optionalKey(Schema.Number),
                          opacity: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(1),
                            ),
                          ),
                        }),
                      ),
                      placeholderColor: Schema.optionalKey(Schema.String),
                    }),
                  ),
                  roundness: Schema.optionalKey(
                    Schema.Literals(['none', 'medium', 'large']).annotate({
                      description: 'Deprecated, use `container.border.roundeness` instead',
                    }),
                  ),
                  buttonsInput: Schema.optionalKey(
                    Schema.Struct({
                      layout: Schema.optionalKey(Schema.Literals(['wrap', 'vertical'])),
                    }),
                  ),
                }),
              ),
              customCss: Schema.optionalKey(Schema.String),
            }),
            selectedThemeTemplateId: Schema.Union([Schema.String, Schema.Null]),
            settings: Schema.Struct({
              general: Schema.optionalKey(
                Schema.Struct({
                  isBrandingEnabled: Schema.optionalKey(Schema.Boolean),
                  isTypingEmulationEnabled: Schema.optionalKey(Schema.Boolean),
                  isInputPrefillEnabled: Schema.optionalKey(Schema.Boolean),
                  isHideQueryParamsEnabled: Schema.optionalKey(Schema.Boolean),
                  isNewResultOnRefreshEnabled: Schema.optionalKey(Schema.Boolean),
                  rememberUser: Schema.optionalKey(
                    Schema.Struct({
                      isEnabled: Schema.optionalKey(Schema.Boolean),
                      storage: Schema.optionalKey(Schema.Literals(['session', 'local'])),
                    }),
                  ),
                  systemMessages: Schema.optionalKey(
                    Schema.Struct({
                      invalidMessage: Schema.optionalKey(Schema.String),
                      botClosed: Schema.optionalKey(Schema.String),
                      networkErrorTitle: Schema.optionalKey(Schema.String),
                      networkErrorMessage: Schema.optionalKey(Schema.String),
                      popupBlockedTitle: Schema.optionalKey(Schema.String),
                      popupBlockedDescription: Schema.optionalKey(Schema.String),
                      popupBlockedButtonLabel: Schema.optionalKey(Schema.String),
                      fileUploadError: Schema.optionalKey(Schema.String),
                      fileUploadSizeError: Schema.optionalKey(Schema.String),
                      whatsAppPictureChoiceSelectLabel: Schema.optionalKey(Schema.String),
                    }),
                  ),
                }),
              ),
              typingEmulation: Schema.optionalKey(
                Schema.Struct({
                  enabled: Schema.optionalKey(Schema.Boolean),
                  speed: Schema.optionalKey(Schema.Number),
                  maxDelay: Schema.optionalKey(Schema.Number),
                  delayBetweenBubbles: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isGreaterThanOrEqualTo(0),
                      Schema.isLessThanOrEqualTo(5),
                    ),
                  ),
                  isDisabledOnFirstMessage: Schema.optionalKey(Schema.Boolean),
                }),
              ),
              metadata: Schema.optionalKey(
                Schema.Struct({
                  title: Schema.optionalKey(Schema.String),
                  description: Schema.optionalKey(Schema.String),
                  imageUrl: Schema.optionalKey(Schema.String),
                  favIconUrl: Schema.optionalKey(Schema.String),
                  customHeadCode: Schema.optionalKey(Schema.String),
                  googleTagManagerId: Schema.optionalKey(Schema.String),
                  allowIndexing: Schema.optionalKey(Schema.Boolean),
                }),
              ),
              whatsApp: Schema.optionalKey(Schema.Unknown),
              publicShare: Schema.optionalKey(
                Schema.Struct({ isEnabled: Schema.optionalKey(Schema.Boolean) }),
              ),
              security: Schema.optionalKey(
                Schema.Struct({ allowedOrigins: Schema.optionalKey(Schema.Array(Schema.String)) }),
              ),
            }),
            createdAt: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            updatedAt: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            icon: Schema.Union([Schema.String, Schema.Null]),
            folderId: Schema.Union([Schema.String, Schema.Null]),
            publicId: Schema.Union([Schema.String, Schema.Null]),
            customDomain: Schema.Union([Schema.String, Schema.Null]),
            workspaceId: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
            resultsTablePreferences: Schema.Union([
              Schema.Struct({
                columnsOrder: Schema.Array(Schema.String),
                columnsVisibility: Schema.Record(Schema.String, Schema.Boolean),
                columnsWidth: Schema.Record(Schema.String, Schema.Number),
              }),
              Schema.Null,
            ]),
            isArchived: Schema.Boolean,
            isClosed: Schema.Boolean,
            whatsAppCredentialsId: Schema.Union([Schema.String, Schema.Null]),
            riskLevel: Schema.Union([Schema.Number, Schema.Null]),
            spaceId: Schema.Union([Schema.String, Schema.Null]),
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TypebotsTypebotIdPublish: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          typebotId: Schema.String.annotate({
            description: "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)",
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message: Schema.Literal('success'),
          warnings: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                type: Schema.Literal('trademarkInfringement'),
                trademark: Schema.String,
              }),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TypebotsTypebotIdUnpublish: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          typebotId: Schema.String.annotate({
            description: "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)",
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.Literal('success') })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TypebotsTypebotIdPublishedTypebot: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          typebotId: Schema.String.annotate({
            description: "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)",
          }),
          migrateToLatestVersion: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description: 'If enabled, the typebot will be converted to the latest schema version',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          publishedTypebot: Schema.Union([
            Schema.Union([
              Schema.Struct({
                id: Schema.String,
                version: Schema.Literals(['6', '6.1']),
                createdAt: Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                updatedAt: Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                lastActivityAt: Schema.optionalKey(
                  Schema.Union([
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    Schema.Null,
                  ]),
                ),
                typebotId: Schema.String,
                groups: Schema.Array(
                  Schema.Struct({
                    id: Schema.String,
                    title: Schema.String,
                    graphCoordinates: Schema.Struct({ x: Schema.Number, y: Schema.Number }),
                    blocks: Schema.Array(
                      Schema.Union([
                        StartSchema,
                        Schema.Union([
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('text'),
                            content: Schema.optionalKey(
                              Schema.Struct({
                                html: Schema.optionalKey(Schema.String),
                                richText: Schema.optionalKey(
                                  Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                                ),
                                plainText: Schema.optionalKey(Schema.String),
                              }),
                            ),
                          }),
                          ImageSchema,
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('video'),
                            content: Schema.optionalKey(
                              Schema.Struct({
                                url: Schema.optionalKey(Schema.String),
                                id: Schema.optionalKey(Schema.String),
                                type: Schema.optionalKey(
                                  Schema.Literals(['url', 'youtube', 'vimeo', 'tiktok', 'gumlet']),
                                ),
                                height: Schema.optionalKey(Schema.Unknown),
                                aspectRatio: Schema.optionalKey(Schema.String),
                                maxWidth: Schema.optionalKey(Schema.String),
                                queryParamsStr: Schema.optionalKey(Schema.String),
                                areControlsDisplayed: Schema.optionalKey(Schema.Boolean),
                                isAutoplayEnabled: Schema.optionalKey(Schema.Boolean),
                              }),
                            ),
                          }),
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('embed'),
                            content: Schema.optionalKey(
                              Schema.Struct({
                                url: Schema.optionalKey(Schema.String),
                                height: Schema.optionalKey(Schema.Unknown),
                                waitForEvent: Schema.optionalKey(
                                  Schema.Struct({
                                    isEnabled: Schema.optionalKey(Schema.Unknown),
                                    name: Schema.optionalKey(Schema.Unknown),
                                    saveDataInVariableId: Schema.optionalKey(Schema.Unknown),
                                  }),
                                ),
                              }),
                            ),
                          }),
                          AudioSchema,
                        ]),
                        Schema.Union([
                          TextInputSchema,
                          EmailInputSchema,
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('number input'),
                            options: Schema.optionalKey(
                              Schema.Struct({
                                variableId: Schema.optionalKey(Schema.String),
                                labels: Schema.optionalKey(
                                  Schema.Struct({
                                    placeholder: Schema.optionalKey(Schema.Unknown),
                                    button: Schema.optionalKey(Schema.Unknown),
                                  }),
                                ),
                                min: Schema.optionalKey(Schema.Unknown),
                                max: Schema.optionalKey(Schema.Unknown),
                                step: Schema.optionalKey(Schema.Unknown),
                                locale: Schema.optionalKey(
                                  Schema.String.check(Schema.isPattern(/^[a-z]{2}(-[A-Z]{2})?$/)),
                                ),
                                style: Schema.optionalKey(
                                  Schema.Literals(['decimal', 'currency', 'percent', 'unit']),
                                ),
                                currency: Schema.optionalKey(Schema.String),
                                unit: Schema.optionalKey(
                                  Schema.Literals([
                                    'acre',
                                    'bit',
                                    'byte',
                                    'celsius',
                                    'centimeter',
                                    'day',
                                    'degree',
                                    'fahrenheit',
                                    'fluid-ounce',
                                    'foot',
                                    'gallon',
                                    'gigabit',
                                    'gigabyte',
                                    'gram',
                                    'hectare',
                                    'hour',
                                    'inch',
                                    'kilobit',
                                    'kilobyte',
                                    'kilogram',
                                    'kilometer',
                                    'liter',
                                    'megabit',
                                    'megabyte',
                                    'meter',
                                    'microsecond',
                                    'mile',
                                    'mile-scandinavian',
                                    'milliliter',
                                    'millimeter',
                                    'millisecond',
                                    'minute',
                                    'month',
                                    'nanosecond',
                                    'ounce',
                                    'percent',
                                    'petabyte',
                                    'pound',
                                    'second',
                                    'stone',
                                    'terabit',
                                    'terabyte',
                                    'week',
                                    'yard',
                                    'year',
                                  ]),
                                ),
                              }),
                            ),
                          }),
                          UrlInputSchema,
                          PhoneNumberInputSchema,
                          DateInputSchema,
                          TimeInputSchema,
                          PaymentInputSchema,
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('rating input'),
                            options: Schema.optionalKey(
                              Schema.Struct({
                                variableId: Schema.optionalKey(Schema.String),
                                buttonType: Schema.optionalKey(
                                  Schema.Union([Schema.Unknown, Schema.Unknown]),
                                ),
                                length: Schema.optionalKey(Schema.Number),
                                startsAt: Schema.optionalKey(Schema.Unknown),
                                labels: Schema.optionalKey(
                                  Schema.Struct({
                                    left: Schema.optionalKey(Schema.Unknown),
                                    right: Schema.optionalKey(Schema.Unknown),
                                    button: Schema.optionalKey(Schema.Unknown),
                                  }),
                                ),
                                customIcon: Schema.optionalKey(
                                  Schema.Struct({
                                    isEnabled: Schema.optionalKey(Schema.Unknown),
                                    svg: Schema.optionalKey(Schema.Unknown),
                                  }),
                                ),
                                isOneClickSubmitEnabled: Schema.optionalKey(Schema.Boolean),
                              }),
                            ),
                          }),
                          CardsSchema,
                          ChoiceInputSchema,
                          FileInputSchema,
                          PictureChoiceInputSchema,
                        ]),
                        Schema.Union([
                          CodeSchema,
                          RedirectSchema,
                          SetVariableSchema,
                          TypebotLinkSchema,
                          WaitSchema,
                          JumpSchema,
                          ReturnSchema,
                          ConditionSchema,
                          AbTestSchema,
                          WebhookSchema,
                        ]),
                        Schema.Union([
                          ChatwootSchema,
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('Google Analytics'),
                            options: Schema.optionalKey(
                              Schema.Struct({
                                trackingId: Schema.optionalKey(Schema.String),
                                category: Schema.optionalKey(Schema.String),
                                action: Schema.optionalKey(Schema.String),
                                label: Schema.optionalKey(Schema.String),
                                value: Schema.optionalKey(Schema.Unknown),
                                sendTo: Schema.optionalKey(Schema.String),
                              }),
                            ),
                          }),
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('OpenAI'),
                            options: Schema.optionalKey(
                              Schema.Union([
                                Schema.Struct({
                                  task: Schema.optionalKey(Schema.Unknown),
                                  credentialsId: Schema.optionalKey(Schema.Unknown),
                                  baseUrl: Schema.optionalKey(Schema.Unknown),
                                  apiVersion: Schema.optionalKey(Schema.Unknown),
                                }),
                                Schema.Struct({
                                  task: Schema.optionalKey(Schema.Unknown),
                                  model: Schema.optionalKey(Schema.Unknown),
                                  messages: Schema.optionalKey(Schema.Unknown),
                                  advancedSettings: Schema.optionalKey(Schema.Unknown),
                                  responseMapping: Schema.optionalKey(Schema.Unknown),
                                  credentialsId: Schema.optionalKey(Schema.Unknown),
                                  baseUrl: Schema.optionalKey(Schema.Unknown),
                                  apiVersion: Schema.optionalKey(Schema.Unknown),
                                }),
                                CreateImageSchema,
                                CreateSpeechSchema,
                              ]),
                            ),
                          }),
                          EmailSchema,
                          PixelSchema,
                          GoogleSheetsSchema,
                          MakeComSchema,
                          PabblySchema,
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('Webhook').annotate({
                              description: 'Legacy name for HTTP Request block',
                            }),
                            options: Schema.optionalKey(
                              Schema.Struct({
                                variablesForTest: Schema.optionalKey(
                                  Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                                ),
                                responseVariableMapping: Schema.optionalKey(
                                  Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                                ),
                                isCustomBody: Schema.optionalKey(Schema.Boolean),
                                isExecutedOnClient: Schema.optionalKey(Schema.Boolean),
                                webhook: Schema.optionalKey(
                                  Schema.Struct({
                                    queryParams: Schema.optionalKey(Schema.Unknown),
                                    headers: Schema.optionalKey(Schema.Unknown),
                                    method: Schema.optionalKey(Schema.Unknown),
                                    url: Schema.optionalKey(Schema.Unknown),
                                    body: Schema.optionalKey(Schema.Unknown),
                                  }),
                                ),
                                timeout: Schema.optionalKey(
                                  Schema.Number.check(
                                    Schema.isGreaterThanOrEqualTo(1),
                                    Schema.isLessThanOrEqualTo(120),
                                  ),
                                ),
                                proxyCredentialsId: Schema.optionalKey(Schema.String),
                              }),
                            ),
                          }),
                          ZapierSchema,
                        ]),
                        Schema.Union([
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('openai'),
                            options: Schema.optionalKey(
                              Schema.Union([
                                Schema.Struct({
                                  baseUrl: Schema.optionalKey(Schema.Unknown),
                                  apiVersion: Schema.optionalKey(Schema.Unknown),
                                  credentialsId: Schema.optionalKey(Schema.Unknown),
                                  action: Schema.optionalKey(Schema.Unknown),
                                }),
                                Schema.Struct({
                                  baseUrl: Schema.optionalKey(Schema.Unknown),
                                  apiVersion: Schema.optionalKey(Schema.Unknown),
                                  credentialsId: Schema.optionalKey(Schema.Unknown),
                                  action: Schema.optionalKey(Schema.Unknown),
                                  model: Schema.optionalKey(Schema.Unknown),
                                  messages: Schema.optionalKey(Schema.Unknown),
                                  tools: Schema.optionalKey(Schema.Unknown),
                                  temperature: Schema.optionalKey(Schema.Unknown),
                                  responseMapping: Schema.optionalKey(Schema.Unknown),
                                }),
                                AskAssistantSchema,
                                Schema.Struct({
                                  baseUrl: Schema.optionalKey(Schema.Unknown),
                                  apiVersion: Schema.optionalKey(Schema.Unknown),
                                  credentialsId: Schema.optionalKey(Schema.Unknown),
                                  action: Schema.optionalKey(Schema.Unknown),
                                  model: Schema.optionalKey(Schema.Unknown),
                                  message: Schema.optionalKey(Schema.Unknown),
                                  instructions: Schema.optionalKey(Schema.Unknown),
                                  responseIdVariableId: Schema.optionalKey(Schema.Unknown),
                                  fileSearchVectorStoreIds: Schema.optionalKey(Schema.Unknown),
                                  fileSearchMaxNumResults: Schema.optionalKey(Schema.Unknown),
                                  fileSearchScoreThreshold: Schema.optionalKey(Schema.Unknown),
                                  webSearchEnabled: Schema.optionalKey(Schema.Unknown),
                                  codeInterpreterEnabled: Schema.optionalKey(Schema.Unknown),
                                  functions: Schema.optionalKey(Schema.Unknown),
                                  temperature: Schema.optionalKey(Schema.Unknown),
                                  responseMapping: Schema.optionalKey(Schema.Unknown),
                                }),
                                Schema.Struct({
                                  baseUrl: Schema.optionalKey(Schema.Unknown),
                                  apiVersion: Schema.optionalKey(Schema.Unknown),
                                  credentialsId: Schema.optionalKey(Schema.Unknown),
                                  action: Schema.optionalKey(Schema.Unknown),
                                  model: Schema.optionalKey(Schema.Unknown),
                                  prompt: Schema.optionalKey(Schema.Unknown),
                                  variablesToExtract: Schema.optionalKey(Schema.Unknown),
                                }),
                                Schema.Struct({
                                  baseUrl: Schema.optionalKey(Schema.Unknown),
                                  apiVersion: Schema.optionalKey(Schema.Unknown),
                                  credentialsId: Schema.optionalKey(Schema.Unknown),
                                  action: Schema.optionalKey(Schema.Unknown),
                                  model: Schema.optionalKey(Schema.Unknown),
                                  input: Schema.optionalKey(Schema.Unknown),
                                  instructions: Schema.optionalKey(Schema.Unknown),
                                  voice: Schema.optionalKey(Schema.Unknown),
                                  saveUrlInVariableId: Schema.optionalKey(Schema.Unknown),
                                }),
                                CreateTranscriptionSchema,
                              ]),
                            ),
                          }),
                          CalComSchema,
                          ChatNodeSchema,
                          QrCodeSchema,
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('dify-ai'),
                            options: Schema.optionalKey(
                              Schema.Union([
                                Schema.Struct({
                                  credentialsId: Schema.optionalKey(Schema.Unknown),
                                  action: Schema.optionalKey(Schema.Unknown),
                                }),
                                Schema.Struct({
                                  credentialsId: Schema.optionalKey(Schema.Unknown),
                                  action: Schema.optionalKey(Schema.Unknown),
                                  query: Schema.optionalKey(Schema.Unknown),
                                  conversationVariableId: Schema.optionalKey(Schema.Unknown),
                                  user: Schema.optionalKey(Schema.Unknown),
                                  inputs: Schema.optionalKey(Schema.Unknown),
                                  responseMapping: Schema.optionalKey(Schema.Unknown),
                                }),
                                QueryKnowledgeBaseSchema,
                              ]),
                            ),
                          }),
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('mistral'),
                            options: Schema.optionalKey(
                              Schema.Union([
                                Schema.Struct({
                                  credentialsId: Schema.optionalKey(Schema.Unknown),
                                  action: Schema.optionalKey(Schema.Unknown),
                                }),
                                Schema.Struct({
                                  credentialsId: Schema.optionalKey(Schema.Unknown),
                                  action: Schema.optionalKey(Schema.Unknown),
                                  model: Schema.optionalKey(Schema.Unknown),
                                  messages: Schema.optionalKey(Schema.Unknown),
                                  tools: Schema.optionalKey(Schema.Unknown),
                                  temperature: Schema.optionalKey(Schema.Unknown),
                                  responseMapping: Schema.optionalKey(Schema.Unknown),
                                }),
                                Schema.Struct({
                                  credentialsId: Schema.optionalKey(Schema.Unknown),
                                  action: Schema.optionalKey(Schema.Unknown),
                                  model: Schema.optionalKey(Schema.Unknown),
                                  prompt: Schema.optionalKey(Schema.Unknown),
                                  variablesToExtract: Schema.optionalKey(Schema.Unknown),
                                }),
                              ]),
                            ),
                          }),
                          ElevenlabsSchema,
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('anthropic'),
                            options: Schema.optionalKey(
                              Schema.Union([
                                Schema.Struct({
                                  credentialsId: Schema.optionalKey(Schema.Unknown),
                                  action: Schema.optionalKey(Schema.Unknown),
                                }),
                                Schema.Struct({
                                  credentialsId: Schema.optionalKey(Schema.Unknown),
                                  action: Schema.optionalKey(Schema.Unknown),
                                  model: Schema.optionalKey(Schema.Unknown),
                                  messages: Schema.optionalKey(Schema.Unknown),
                                  tools: Schema.optionalKey(Schema.Unknown),
                                  systemMessage: Schema.optionalKey(Schema.Unknown),
                                  temperature: Schema.optionalKey(Schema.Unknown),
                                  maxTokens: Schema.optionalKey(Schema.Unknown),
                                  responseMapping: Schema.optionalKey(Schema.Unknown),
                                }),
                                Schema.Struct({
                                  credentialsId: Schema.optionalKey(Schema.Unknown),
                                  action: Schema.optionalKey(Schema.Unknown),
                                  model: Schema.optionalKey(Schema.Unknown),
                                  prompt: Schema.optionalKey(Schema.Unknown),
                                  variablesToExtract: Schema.optionalKey(Schema.Unknown),
                                }),
                              ]),
                            ),
                          }),
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('together-ai'),
                            options: Schema.optionalKey(
                              Schema.Union([
                                Schema.Struct({
                                  credentialsId: Schema.optionalKey(Schema.Unknown),
                                  action: Schema.optionalKey(Schema.Unknown),
                                }),
                                Schema.Struct({
                                  credentialsId: Schema.optionalKey(Schema.Unknown),
                                  action: Schema.optionalKey(Schema.Unknown),
                                  model: Schema.optionalKey(Schema.Unknown),
                                  messages: Schema.optionalKey(Schema.Unknown),
                                  tools: Schema.optionalKey(Schema.Unknown),
                                  temperature: Schema.optionalKey(Schema.Unknown),
                                  responseMapping: Schema.optionalKey(Schema.Unknown),
                                }),
                              ]),
                            ),
                          }),
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('open-router'),
                            options: Schema.optionalKey(
                              Schema.Union([
                                Schema.Struct({
                                  credentialsId: Schema.optionalKey(Schema.Unknown),
                                  action: Schema.optionalKey(Schema.Unknown),
                                }),
                                Schema.Struct({
                                  credentialsId: Schema.optionalKey(Schema.Unknown),
                                  action: Schema.optionalKey(Schema.Unknown),
                                  model: Schema.optionalKey(Schema.Unknown),
                                  messages: Schema.optionalKey(Schema.Unknown),
                                  tools: Schema.optionalKey(Schema.Unknown),
                                  temperature: Schema.optionalKey(Schema.Unknown),
                                  responseMapping: Schema.optionalKey(Schema.Unknown),
                                }),
                              ]),
                            ),
                          }),
                          NocodbSchema,
                          SegmentSchema,
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('groq'),
                            options: Schema.optionalKey(
                              Schema.Union([
                                Schema.Struct({
                                  credentialsId: Schema.optionalKey(Schema.Unknown),
                                  action: Schema.optionalKey(Schema.Unknown),
                                }),
                                Schema.Struct({
                                  credentialsId: Schema.optionalKey(Schema.Unknown),
                                  action: Schema.optionalKey(Schema.Unknown),
                                  model: Schema.optionalKey(Schema.Unknown),
                                  messages: Schema.optionalKey(Schema.Unknown),
                                  tools: Schema.optionalKey(Schema.Unknown),
                                  temperature: Schema.optionalKey(Schema.Unknown),
                                  responseMapping: Schema.optionalKey(Schema.Unknown),
                                }),
                              ]),
                            ),
                          }),
                          ZendeskSchema,
                          PosthogSchema,
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('perplexity'),
                            options: Schema.optionalKey(
                              Schema.Union([
                                Schema.Struct({
                                  credentialsId: Schema.optionalKey(Schema.Unknown),
                                  action: Schema.optionalKey(Schema.Unknown),
                                }),
                                Schema.Struct({
                                  credentialsId: Schema.optionalKey(Schema.Unknown),
                                  action: Schema.optionalKey(Schema.Unknown),
                                  model: Schema.optionalKey(Schema.Unknown),
                                  messages: Schema.optionalKey(Schema.Unknown),
                                  tools: Schema.optionalKey(Schema.Unknown),
                                  temperature: Schema.optionalKey(Schema.Unknown),
                                  responseMapping: Schema.optionalKey(Schema.Unknown),
                                }),
                              ]),
                            ),
                          }),
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('deepseek'),
                            options: Schema.optionalKey(
                              Schema.Union([
                                Schema.Struct({
                                  credentialsId: Schema.optionalKey(Schema.Unknown),
                                  action: Schema.optionalKey(Schema.Unknown),
                                }),
                                Schema.Struct({
                                  credentialsId: Schema.optionalKey(Schema.Unknown),
                                  action: Schema.optionalKey(Schema.Unknown),
                                  model: Schema.optionalKey(Schema.Unknown),
                                  messages: Schema.optionalKey(Schema.Unknown),
                                  tools: Schema.optionalKey(Schema.Unknown),
                                  temperature: Schema.optionalKey(Schema.Unknown),
                                  responseMapping: Schema.optionalKey(Schema.Unknown),
                                }),
                              ]),
                            ),
                          }),
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('blink'),
                            options: Schema.optionalKey(
                              Schema.Union([
                                Schema.Struct({
                                  credentialsId: Schema.optionalKey(Schema.Unknown),
                                  action: Schema.optionalKey(Schema.Unknown),
                                }),
                                GetUsersSchema,
                                Schema.Struct({
                                  credentialsId: Schema.optionalKey(Schema.Unknown),
                                  action: Schema.optionalKey(Schema.Unknown),
                                  categoryId: Schema.optionalKey(Schema.Unknown),
                                  ribbonColor: Schema.optionalKey(Schema.Unknown),
                                  sections: Schema.optionalKey(Schema.Unknown),
                                  allowComments: Schema.optionalKey(Schema.Unknown),
                                  allowReactions: Schema.optionalKey(Schema.Unknown),
                                  userIds: Schema.optionalKey(Schema.Unknown),
                                  groupIds: Schema.optionalKey(Schema.Unknown),
                                  pushNotification: Schema.optionalKey(Schema.Unknown),
                                  responseMapping: Schema.optionalKey(Schema.Unknown),
                                }),
                                SendChatMessageSchema,
                                Schema.Struct({
                                  credentialsId: Schema.optionalKey(Schema.Unknown),
                                  action: Schema.optionalKey(Schema.Unknown),
                                  url: Schema.optionalKey(Schema.Unknown),
                                }),
                              ]),
                            ),
                          }),
                          GmailSchema,
                        ]),
                      ]),
                    ),
                  }),
                ),
                events: Schema.Tuple([
                  Schema.Struct({
                    id: Schema.String,
                    outgoingEdgeId: Schema.optionalKey(Schema.String),
                    graphCoordinates: Schema.Struct({ x: Schema.Number, y: Schema.Number }),
                    type: Schema.Literal('start'),
                  }),
                ]),
                edges: Schema.Array(
                  Schema.Struct({
                    id: Schema.String,
                    from: Schema.Union([
                      Schema.Struct({
                        blockId: Schema.String,
                        itemId: Schema.optionalKey(Schema.String),
                        pathId: Schema.optionalKey(Schema.String),
                      }),
                      Schema.Struct({ eventId: Schema.String }),
                    ]),
                    to: Schema.Struct({
                      groupId: Schema.String,
                      blockId: Schema.optionalKey(Schema.String),
                    }),
                  }),
                ),
                variables: Schema.Array(
                  Schema.Struct({
                    id: Schema.String,
                    name: Schema.String,
                    isSessionVariable: Schema.optionalKey(Schema.Boolean),
                    value: Schema.optionalKey(
                      Schema.Union([
                        Schema.Union([
                          Schema.String,
                          Schema.Array(Schema.Union([Schema.String, Schema.Null])),
                        ]),
                        Schema.Null,
                      ]),
                    ),
                  }),
                ),
                theme: Schema.Struct({
                  general: Schema.optionalKey(
                    Schema.Struct({
                      font: Schema.optionalKey(
                        Schema.Union([
                          Schema.String,
                          Schema.Union([
                            GoogleSchema,
                            Schema.Struct({
                              type: Schema.Literal('Custom'),
                              family: Schema.optionalKey(Schema.String),
                              css: Schema.optionalKey(Schema.String),
                              url: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'Deprecated, use `css` instead',
                                }),
                              ),
                            }),
                          ]),
                        ]),
                      ),
                      background: Schema.optionalKey(
                        Schema.Struct({
                          type: Schema.optionalKey(Schema.Literals(['Color', 'Image', 'None'])),
                          content: Schema.optionalKey(Schema.String),
                        }),
                      ),
                      progressBar: Schema.optionalKey(
                        Schema.Struct({
                          isEnabled: Schema.optionalKey(Schema.Boolean),
                          color: Schema.optionalKey(Schema.String),
                          backgroundColor: Schema.optionalKey(Schema.String),
                          placement: Schema.optionalKey(Schema.Literals(['Top', 'Bottom'])),
                          thickness: Schema.optionalKey(Schema.Number),
                          position: Schema.optionalKey(Schema.Literals(['fixed', 'absolute'])),
                        }),
                      ),
                    }),
                  ),
                  chat: Schema.optionalKey(
                    Schema.Struct({
                      container: Schema.optionalKey(
                        Schema.Struct({
                          maxWidth: Schema.optionalKey(Schema.String),
                          maxHeight: Schema.optionalKey(Schema.String),
                          backgroundColor: Schema.optionalKey(Schema.String),
                          color: Schema.optionalKey(Schema.String),
                          blur: Schema.optionalKey(Schema.Number),
                          opacity: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(1),
                            ),
                          ),
                          shadow: Schema.optionalKey(
                            Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          ),
                          border: Schema.optionalKey(
                            Schema.Struct({
                              thickness: Schema.optionalKey(Schema.Number),
                              color: Schema.optionalKey(Schema.String),
                              roundeness: Schema.optionalKey(
                                Schema.Literals(['none', 'medium', 'large', 'custom']),
                              ),
                              customRoundeness: Schema.optionalKey(Schema.Number),
                              opacity: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isGreaterThanOrEqualTo(0),
                                  Schema.isLessThanOrEqualTo(1),
                                ),
                              ),
                            }),
                          ),
                        }),
                      ),
                      hostAvatar: Schema.optionalKey(
                        Schema.Struct({
                          isEnabled: Schema.optionalKey(Schema.Boolean),
                          url: Schema.optionalKey(Schema.String),
                        }),
                      ),
                      guestAvatar: Schema.optionalKey(
                        Schema.Struct({
                          isEnabled: Schema.optionalKey(Schema.Boolean),
                          url: Schema.optionalKey(Schema.String),
                        }),
                      ),
                      hostBubbles: Schema.optionalKey(
                        Schema.Struct({
                          backgroundColor: Schema.optionalKey(Schema.String),
                          color: Schema.optionalKey(Schema.String),
                          blur: Schema.optionalKey(Schema.Number),
                          opacity: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(1),
                            ),
                          ),
                          shadow: Schema.optionalKey(
                            Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          ),
                          border: Schema.optionalKey(
                            Schema.Struct({
                              thickness: Schema.optionalKey(Schema.Number),
                              color: Schema.optionalKey(Schema.String),
                              roundeness: Schema.optionalKey(
                                Schema.Literals(['none', 'medium', 'large', 'custom']),
                              ),
                              customRoundeness: Schema.optionalKey(Schema.Number),
                              opacity: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isGreaterThanOrEqualTo(0),
                                  Schema.isLessThanOrEqualTo(1),
                                ),
                              ),
                            }),
                          ),
                        }),
                      ),
                      guestBubbles: Schema.optionalKey(
                        Schema.Struct({
                          backgroundColor: Schema.optionalKey(Schema.String),
                          color: Schema.optionalKey(Schema.String),
                          blur: Schema.optionalKey(Schema.Number),
                          opacity: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(1),
                            ),
                          ),
                          shadow: Schema.optionalKey(
                            Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          ),
                          border: Schema.optionalKey(
                            Schema.Struct({
                              thickness: Schema.optionalKey(Schema.Number),
                              color: Schema.optionalKey(Schema.String),
                              roundeness: Schema.optionalKey(
                                Schema.Literals(['none', 'medium', 'large', 'custom']),
                              ),
                              customRoundeness: Schema.optionalKey(Schema.Number),
                              opacity: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isGreaterThanOrEqualTo(0),
                                  Schema.isLessThanOrEqualTo(1),
                                ),
                              ),
                            }),
                          ),
                        }),
                      ),
                      buttons: Schema.optionalKey(
                        Schema.Struct({
                          backgroundColor: Schema.optionalKey(Schema.String),
                          color: Schema.optionalKey(Schema.String),
                          blur: Schema.optionalKey(Schema.Number),
                          opacity: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(1),
                            ),
                          ),
                          shadow: Schema.optionalKey(
                            Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          ),
                          border: Schema.optionalKey(
                            Schema.Struct({
                              thickness: Schema.optionalKey(Schema.Number),
                              color: Schema.optionalKey(Schema.String),
                              roundeness: Schema.optionalKey(
                                Schema.Literals(['none', 'medium', 'large', 'custom']),
                              ),
                              customRoundeness: Schema.optionalKey(Schema.Number),
                              opacity: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isGreaterThanOrEqualTo(0),
                                  Schema.isLessThanOrEqualTo(1),
                                ),
                              ),
                            }),
                          ),
                        }),
                      ),
                      inputs: Schema.optionalKey(
                        Schema.Struct({
                          backgroundColor: Schema.optionalKey(Schema.String),
                          color: Schema.optionalKey(Schema.String),
                          blur: Schema.optionalKey(Schema.Number),
                          opacity: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(1),
                            ),
                          ),
                          shadow: Schema.optionalKey(
                            Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          ),
                          border: Schema.optionalKey(
                            Schema.Struct({
                              thickness: Schema.optionalKey(Schema.Number),
                              color: Schema.optionalKey(Schema.String),
                              roundeness: Schema.optionalKey(
                                Schema.Literals(['none', 'medium', 'large', 'custom']),
                              ),
                              customRoundeness: Schema.optionalKey(Schema.Number),
                              opacity: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isGreaterThanOrEqualTo(0),
                                  Schema.isLessThanOrEqualTo(1),
                                ),
                              ),
                            }),
                          ),
                          placeholderColor: Schema.optionalKey(Schema.String),
                        }),
                      ),
                      roundness: Schema.optionalKey(
                        Schema.Literals(['none', 'medium', 'large']).annotate({
                          description: 'Deprecated, use `container.border.roundeness` instead',
                        }),
                      ),
                      buttonsInput: Schema.optionalKey(
                        Schema.Struct({
                          layout: Schema.optionalKey(Schema.Literals(['wrap', 'vertical'])),
                        }),
                      ),
                    }),
                  ),
                  customCss: Schema.optionalKey(Schema.String),
                }),
                settings: Schema.Struct({
                  general: Schema.optionalKey(
                    Schema.Struct({
                      isBrandingEnabled: Schema.optionalKey(Schema.Boolean),
                      isTypingEmulationEnabled: Schema.optionalKey(Schema.Boolean),
                      isInputPrefillEnabled: Schema.optionalKey(Schema.Boolean),
                      isHideQueryParamsEnabled: Schema.optionalKey(Schema.Boolean),
                      isNewResultOnRefreshEnabled: Schema.optionalKey(Schema.Boolean),
                      rememberUser: Schema.optionalKey(
                        Schema.Struct({
                          isEnabled: Schema.optionalKey(Schema.Boolean),
                          storage: Schema.optionalKey(Schema.Literals(['session', 'local'])),
                        }),
                      ),
                      systemMessages: Schema.optionalKey(
                        Schema.Struct({
                          invalidMessage: Schema.optionalKey(Schema.String),
                          botClosed: Schema.optionalKey(Schema.String),
                          networkErrorTitle: Schema.optionalKey(Schema.String),
                          networkErrorMessage: Schema.optionalKey(Schema.String),
                          popupBlockedTitle: Schema.optionalKey(Schema.String),
                          popupBlockedDescription: Schema.optionalKey(Schema.String),
                          popupBlockedButtonLabel: Schema.optionalKey(Schema.String),
                          fileUploadError: Schema.optionalKey(Schema.String),
                          fileUploadSizeError: Schema.optionalKey(Schema.String),
                          whatsAppPictureChoiceSelectLabel: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    }),
                  ),
                  typingEmulation: Schema.optionalKey(
                    Schema.Struct({
                      enabled: Schema.optionalKey(Schema.Boolean),
                      speed: Schema.optionalKey(Schema.Number),
                      maxDelay: Schema.optionalKey(Schema.Number),
                      delayBetweenBubbles: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isGreaterThanOrEqualTo(0),
                          Schema.isLessThanOrEqualTo(5),
                        ),
                      ),
                      isDisabledOnFirstMessage: Schema.optionalKey(Schema.Boolean),
                    }),
                  ),
                  metadata: Schema.optionalKey(
                    Schema.Struct({
                      title: Schema.optionalKey(Schema.String),
                      description: Schema.optionalKey(Schema.String),
                      imageUrl: Schema.optionalKey(Schema.String),
                      favIconUrl: Schema.optionalKey(Schema.String),
                      customHeadCode: Schema.optionalKey(Schema.String),
                      googleTagManagerId: Schema.optionalKey(Schema.String),
                      allowIndexing: Schema.optionalKey(Schema.Boolean),
                    }),
                  ),
                  whatsApp: Schema.optionalKey(Schema.Unknown),
                  publicShare: Schema.optionalKey(
                    Schema.Struct({ isEnabled: Schema.optionalKey(Schema.Boolean) }),
                  ),
                  security: Schema.optionalKey(
                    Schema.Struct({
                      allowedOrigins: Schema.optionalKey(Schema.Array(Schema.String)),
                    }),
                  ),
                }),
              }),
              Schema.Struct({
                id: Schema.String,
                version: Schema.Literals(['3', '4', '5']),
                createdAt: Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                updatedAt: Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                lastActivityAt: Schema.optionalKey(
                  Schema.Union([
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    Schema.Null,
                  ]),
                ),
                typebotId: Schema.String,
                groups: Schema.Array(
                  Schema.Struct({
                    id: Schema.String,
                    title: Schema.String,
                    graphCoordinates: Schema.Struct({ x: Schema.Number, y: Schema.Number }),
                    blocks: Schema.Array(
                      Schema.Union([
                        StartSchema,
                        Schema.Union([
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('text'),
                            content: Schema.optionalKey(
                              Schema.Struct({
                                html: Schema.optionalKey(Schema.String),
                                richText: Schema.optionalKey(
                                  Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                                ),
                                plainText: Schema.optionalKey(Schema.String),
                              }),
                            ),
                          }),
                          ImageSchema,
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('video'),
                            content: Schema.optionalKey(
                              Schema.Struct({
                                url: Schema.optionalKey(Schema.String),
                                id: Schema.optionalKey(Schema.String),
                                type: Schema.optionalKey(
                                  Schema.Literals(['url', 'youtube', 'vimeo', 'tiktok', 'gumlet']),
                                ),
                                height: Schema.optionalKey(Schema.Unknown),
                                aspectRatio: Schema.optionalKey(Schema.String),
                                maxWidth: Schema.optionalKey(Schema.String),
                                queryParamsStr: Schema.optionalKey(Schema.String),
                                areControlsDisplayed: Schema.optionalKey(Schema.Boolean),
                                isAutoplayEnabled: Schema.optionalKey(Schema.Boolean),
                              }),
                            ),
                          }),
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('embed'),
                            content: Schema.optionalKey(
                              Schema.Struct({
                                url: Schema.optionalKey(Schema.String),
                                height: Schema.optionalKey(Schema.Unknown),
                                waitForEvent: Schema.optionalKey(
                                  Schema.Struct({
                                    isEnabled: Schema.optionalKey(Schema.Unknown),
                                    name: Schema.optionalKey(Schema.Unknown),
                                    saveDataInVariableId: Schema.optionalKey(Schema.Unknown),
                                  }),
                                ),
                              }),
                            ),
                          }),
                          AudioSchema,
                        ]),
                        Schema.Union([
                          TextInputSchema,
                          EmailInputSchema,
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('number input'),
                            options: Schema.optionalKey(
                              Schema.Struct({
                                variableId: Schema.optionalKey(Schema.String),
                                labels: Schema.optionalKey(
                                  Schema.Struct({
                                    placeholder: Schema.optionalKey(Schema.Unknown),
                                    button: Schema.optionalKey(Schema.Unknown),
                                  }),
                                ),
                                min: Schema.optionalKey(Schema.Unknown),
                                max: Schema.optionalKey(Schema.Unknown),
                                step: Schema.optionalKey(Schema.Unknown),
                                locale: Schema.optionalKey(
                                  Schema.String.check(Schema.isPattern(/^[a-z]{2}(-[A-Z]{2})?$/)),
                                ),
                                style: Schema.optionalKey(
                                  Schema.Literals(['decimal', 'currency', 'percent', 'unit']),
                                ),
                                currency: Schema.optionalKey(Schema.String),
                                unit: Schema.optionalKey(
                                  Schema.Literals([
                                    'acre',
                                    'bit',
                                    'byte',
                                    'celsius',
                                    'centimeter',
                                    'day',
                                    'degree',
                                    'fahrenheit',
                                    'fluid-ounce',
                                    'foot',
                                    'gallon',
                                    'gigabit',
                                    'gigabyte',
                                    'gram',
                                    'hectare',
                                    'hour',
                                    'inch',
                                    'kilobit',
                                    'kilobyte',
                                    'kilogram',
                                    'kilometer',
                                    'liter',
                                    'megabit',
                                    'megabyte',
                                    'meter',
                                    'microsecond',
                                    'mile',
                                    'mile-scandinavian',
                                    'milliliter',
                                    'millimeter',
                                    'millisecond',
                                    'minute',
                                    'month',
                                    'nanosecond',
                                    'ounce',
                                    'percent',
                                    'petabyte',
                                    'pound',
                                    'second',
                                    'stone',
                                    'terabit',
                                    'terabyte',
                                    'week',
                                    'yard',
                                    'year',
                                  ]),
                                ),
                              }),
                            ),
                          }),
                          UrlInputSchema,
                          PhoneNumberInputSchema,
                          DateInputSchema,
                          TimeInputSchema,
                          PaymentInputSchema,
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('rating input'),
                            options: Schema.optionalKey(
                              Schema.Struct({
                                variableId: Schema.optionalKey(Schema.String),
                                buttonType: Schema.optionalKey(
                                  Schema.Union([Schema.Unknown, Schema.Unknown]),
                                ),
                                length: Schema.optionalKey(Schema.Number),
                                startsAt: Schema.optionalKey(Schema.Unknown),
                                labels: Schema.optionalKey(
                                  Schema.Struct({
                                    left: Schema.optionalKey(Schema.Unknown),
                                    right: Schema.optionalKey(Schema.Unknown),
                                    button: Schema.optionalKey(Schema.Unknown),
                                  }),
                                ),
                                customIcon: Schema.optionalKey(
                                  Schema.Struct({
                                    isEnabled: Schema.optionalKey(Schema.Unknown),
                                    svg: Schema.optionalKey(Schema.Unknown),
                                  }),
                                ),
                                isOneClickSubmitEnabled: Schema.optionalKey(Schema.Boolean),
                              }),
                            ),
                          }),
                          CardsSchema,
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('choice input'),
                            items: Schema.Array(
                              Schema.Struct({
                                id: Schema.optionalKey(Schema.Unknown),
                                blockId: Schema.optionalKey(Schema.Unknown),
                                outgoingEdgeId: Schema.optionalKey(Schema.Unknown),
                                content: Schema.optionalKey(Schema.Unknown),
                                value: Schema.optionalKey(Schema.Unknown),
                                displayCondition: Schema.optionalKey(Schema.Unknown),
                              }),
                            ),
                            options: Schema.optionalKey(
                              Schema.Struct({
                                variableId: Schema.optionalKey(Schema.String),
                                isMultipleChoice: Schema.optionalKey(Schema.Boolean),
                                buttonLabel: Schema.optionalKey(Schema.String),
                                dynamicVariableId: Schema.optionalKey(Schema.String),
                                isSearchable: Schema.optionalKey(Schema.Boolean),
                                searchInputPlaceholder: Schema.optionalKey(Schema.String),
                                areInitialSearchButtonsVisible: Schema.optionalKey(Schema.Boolean),
                              }),
                            ),
                          }),
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('file input'),
                            options: Schema.optionalKey(
                              Schema.Struct({
                                variableId: Schema.optionalKey(Schema.String),
                                isRequired: Schema.optionalKey(Schema.Boolean),
                                isMultipleAllowed: Schema.optionalKey(Schema.Boolean),
                                labels: Schema.optionalKey(
                                  Schema.Struct({
                                    placeholder: Schema.optionalKey(Schema.Unknown),
                                    button: Schema.optionalKey(Schema.Unknown),
                                    clear: Schema.optionalKey(Schema.Unknown),
                                    skip: Schema.optionalKey(Schema.Unknown),
                                    success: Schema.optionalKey(Schema.Unknown),
                                  }),
                                ),
                                allowedFileTypes: Schema.optionalKey(
                                  Schema.Struct({
                                    isEnabled: Schema.optionalKey(Schema.Unknown),
                                    types: Schema.optionalKey(Schema.Unknown),
                                  }),
                                ),
                                capture: Schema.optionalKey(
                                  Schema.Literals(['environment', 'user']),
                                ),
                                sizeLimit: Schema.optionalKey(Schema.Number),
                                visibility: Schema.optionalKey(
                                  Schema.Literals(['Auto', 'Public', 'Private']),
                                ),
                              }),
                            ),
                          }),
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('picture choice input'),
                            items: Schema.Array(
                              Schema.Struct({
                                id: Schema.optionalKey(Schema.Unknown),
                                blockId: Schema.optionalKey(Schema.Unknown),
                                outgoingEdgeId: Schema.optionalKey(Schema.Unknown),
                                pictureSrc: Schema.optionalKey(Schema.Unknown),
                                title: Schema.optionalKey(Schema.Unknown),
                                description: Schema.optionalKey(Schema.Unknown),
                                value: Schema.optionalKey(Schema.Unknown),
                                displayCondition: Schema.optionalKey(Schema.Unknown),
                              }),
                            ),
                            options: Schema.optionalKey(
                              Schema.Struct({
                                variableId: Schema.optionalKey(Schema.String),
                                isMultipleChoice: Schema.optionalKey(Schema.Boolean),
                                isSearchable: Schema.optionalKey(Schema.Boolean),
                                buttonLabel: Schema.optionalKey(Schema.String),
                                searchInputPlaceholder: Schema.optionalKey(Schema.String),
                                dynamicItems: Schema.optionalKey(
                                  Schema.Struct({
                                    isEnabled: Schema.optionalKey(Schema.Unknown),
                                    titlesVariableId: Schema.optionalKey(Schema.Unknown),
                                    descriptionsVariableId: Schema.optionalKey(Schema.Unknown),
                                    pictureSrcsVariableId: Schema.optionalKey(Schema.Unknown),
                                  }),
                                ),
                              }),
                            ),
                          }),
                        ]),
                        Schema.Union([
                          CodeSchema,
                          RedirectSchema,
                          SetVariableSchema,
                          TypebotLinkSchema,
                          WaitSchema,
                          JumpSchema,
                          ReturnSchema,
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('Condition'),
                            items: Schema.Array(
                              Schema.Struct({
                                id: Schema.optionalKey(Schema.Unknown),
                                blockId: Schema.optionalKey(Schema.Unknown),
                                outgoingEdgeId: Schema.optionalKey(Schema.Unknown),
                                content: Schema.optionalKey(Schema.Unknown),
                              }),
                            ),
                            options: Schema.optionalKey(Schema.Unknown),
                          }),
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('AB test'),
                            items: Schema.Tuple([
                              Schema.Struct({
                                id: Schema.optionalKey(Schema.Unknown),
                                blockId: Schema.optionalKey(Schema.Unknown),
                                outgoingEdgeId: Schema.optionalKey(Schema.Unknown),
                                path: Schema.optionalKey(Schema.Unknown),
                              }),
                              Schema.Struct({
                                id: Schema.optionalKey(Schema.Unknown),
                                blockId: Schema.optionalKey(Schema.Unknown),
                                outgoingEdgeId: Schema.optionalKey(Schema.Unknown),
                                path: Schema.optionalKey(Schema.Unknown),
                              }),
                            ]),
                            options: Schema.optionalKey(
                              Schema.Struct({
                                aPercent: Schema.optionalKey(
                                  Schema.Number.check(
                                    Schema.isGreaterThanOrEqualTo(0),
                                    Schema.isLessThanOrEqualTo(100),
                                  ),
                                ),
                              }),
                            ),
                          }),
                        ]),
                        Schema.Union([
                          ChatwootSchema,
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('Google Analytics'),
                            options: Schema.optionalKey(
                              Schema.Struct({
                                trackingId: Schema.optionalKey(Schema.String),
                                category: Schema.optionalKey(Schema.String),
                                action: Schema.optionalKey(Schema.String),
                                label: Schema.optionalKey(Schema.String),
                                value: Schema.optionalKey(Schema.Unknown),
                                sendTo: Schema.optionalKey(Schema.String),
                              }),
                            ),
                          }),
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('OpenAI'),
                            options: Schema.optionalKey(
                              Schema.Union([
                                Schema.Struct({
                                  task: Schema.optionalKey(Schema.Unknown),
                                  credentialsId: Schema.optionalKey(Schema.Unknown),
                                  baseUrl: Schema.optionalKey(Schema.Unknown),
                                  apiVersion: Schema.optionalKey(Schema.Unknown),
                                }),
                                Schema.Struct({
                                  task: Schema.optionalKey(Schema.Unknown),
                                  model: Schema.optionalKey(Schema.Unknown),
                                  messages: Schema.optionalKey(Schema.Unknown),
                                  advancedSettings: Schema.optionalKey(Schema.Unknown),
                                  responseMapping: Schema.optionalKey(Schema.Unknown),
                                  credentialsId: Schema.optionalKey(Schema.Unknown),
                                  baseUrl: Schema.optionalKey(Schema.Unknown),
                                  apiVersion: Schema.optionalKey(Schema.Unknown),
                                }),
                                CreateImageSchema,
                                CreateSpeechSchema,
                              ]),
                            ),
                          }),
                          EmailSchema,
                          PixelSchema,
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('Google Sheets'),
                            options: Schema.optionalKey(
                              Schema.Union([
                                Schema.Struct({
                                  credentialsId: Schema.optionalKey(Schema.Unknown),
                                  sheetId: Schema.optionalKey(Schema.Unknown),
                                  spreadsheetId: Schema.optionalKey(Schema.Unknown),
                                  action: Schema.optionalKey(Schema.Unknown),
                                  referenceCell: Schema.optionalKey(Schema.Unknown),
                                  filter: Schema.optionalKey(Schema.Unknown),
                                  cellsToExtract: Schema.optionalKey(Schema.Unknown),
                                  totalRowsToExtract: Schema.optionalKey(Schema.Unknown),
                                }),
                                InsertARowSchema,
                                Schema.Struct({
                                  credentialsId: Schema.optionalKey(Schema.Unknown),
                                  sheetId: Schema.optionalKey(Schema.Unknown),
                                  spreadsheetId: Schema.optionalKey(Schema.Unknown),
                                  action: Schema.optionalKey(Schema.Unknown),
                                  cellsToUpsert: Schema.optionalKey(Schema.Unknown),
                                  referenceCell: Schema.optionalKey(Schema.Unknown),
                                  filter: Schema.optionalKey(Schema.Unknown),
                                }),
                                Schema.Struct({
                                  credentialsId: Schema.optionalKey(Schema.Unknown),
                                  sheetId: Schema.optionalKey(Schema.Unknown),
                                  spreadsheetId: Schema.optionalKey(Schema.Unknown),
                                  action: Schema.optionalKey(Schema.Unknown),
                                }),
                              ]),
                            ),
                          }),
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('Make.com'),
                            options: Schema.optionalKey(
                              Schema.Struct({
                                variablesForTest: Schema.optionalKey(
                                  Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                                ),
                                responseVariableMapping: Schema.optionalKey(
                                  Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                                ),
                                isCustomBody: Schema.optionalKey(Schema.Boolean),
                                isExecutedOnClient: Schema.optionalKey(Schema.Boolean),
                                webhook: Schema.optionalKey(
                                  Schema.Struct({
                                    id: Schema.optionalKey(Schema.Unknown),
                                    queryParams: Schema.optionalKey(Schema.Unknown),
                                    headers: Schema.optionalKey(Schema.Unknown),
                                    method: Schema.optionalKey(Schema.Unknown),
                                    url: Schema.optionalKey(Schema.Unknown),
                                    body: Schema.optionalKey(Schema.Unknown),
                                  }),
                                ),
                                timeout: Schema.optionalKey(
                                  Schema.Number.check(
                                    Schema.isGreaterThanOrEqualTo(1),
                                    Schema.isLessThanOrEqualTo(120),
                                  ),
                                ),
                                proxyCredentialsId: Schema.optionalKey(Schema.String),
                              }),
                            ),
                            webhookId: Schema.optionalKey(Schema.String),
                          }),
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('Pabbly'),
                            options: Schema.optionalKey(
                              Schema.Struct({
                                variablesForTest: Schema.optionalKey(
                                  Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                                ),
                                responseVariableMapping: Schema.optionalKey(
                                  Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                                ),
                                isCustomBody: Schema.optionalKey(Schema.Boolean),
                                isExecutedOnClient: Schema.optionalKey(Schema.Boolean),
                                webhook: Schema.optionalKey(
                                  Schema.Struct({
                                    id: Schema.optionalKey(Schema.Unknown),
                                    queryParams: Schema.optionalKey(Schema.Unknown),
                                    headers: Schema.optionalKey(Schema.Unknown),
                                    method: Schema.optionalKey(Schema.Unknown),
                                    url: Schema.optionalKey(Schema.Unknown),
                                    body: Schema.optionalKey(Schema.Unknown),
                                  }),
                                ),
                                timeout: Schema.optionalKey(
                                  Schema.Number.check(
                                    Schema.isGreaterThanOrEqualTo(1),
                                    Schema.isLessThanOrEqualTo(120),
                                  ),
                                ),
                                proxyCredentialsId: Schema.optionalKey(Schema.String),
                              }),
                            ),
                            webhookId: Schema.optionalKey(Schema.String),
                          }),
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('Webhook').annotate({
                              description: 'Legacy name for HTTP Request block',
                            }),
                            options: Schema.optionalKey(
                              Schema.Struct({
                                variablesForTest: Schema.optionalKey(
                                  Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                                ),
                                responseVariableMapping: Schema.optionalKey(
                                  Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                                ),
                                isCustomBody: Schema.optionalKey(Schema.Boolean),
                                isExecutedOnClient: Schema.optionalKey(Schema.Boolean),
                                webhook: Schema.optionalKey(
                                  Schema.Struct({
                                    id: Schema.optionalKey(Schema.Unknown),
                                    queryParams: Schema.optionalKey(Schema.Unknown),
                                    headers: Schema.optionalKey(Schema.Unknown),
                                    method: Schema.optionalKey(Schema.Unknown),
                                    url: Schema.optionalKey(Schema.Unknown),
                                    body: Schema.optionalKey(Schema.Unknown),
                                  }),
                                ),
                                timeout: Schema.optionalKey(
                                  Schema.Number.check(
                                    Schema.isGreaterThanOrEqualTo(1),
                                    Schema.isLessThanOrEqualTo(120),
                                  ),
                                ),
                                proxyCredentialsId: Schema.optionalKey(Schema.String),
                              }),
                            ),
                            webhookId: Schema.optionalKey(Schema.String),
                          }),
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('Zapier'),
                            options: Schema.optionalKey(
                              Schema.Struct({
                                variablesForTest: Schema.optionalKey(
                                  Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                                ),
                                responseVariableMapping: Schema.optionalKey(
                                  Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                                ),
                                isCustomBody: Schema.optionalKey(Schema.Boolean),
                                isExecutedOnClient: Schema.optionalKey(Schema.Boolean),
                                webhook: Schema.optionalKey(
                                  Schema.Struct({
                                    id: Schema.optionalKey(Schema.Unknown),
                                    queryParams: Schema.optionalKey(Schema.Unknown),
                                    headers: Schema.optionalKey(Schema.Unknown),
                                    method: Schema.optionalKey(Schema.Unknown),
                                    url: Schema.optionalKey(Schema.Unknown),
                                    body: Schema.optionalKey(Schema.Unknown),
                                  }),
                                ),
                                timeout: Schema.optionalKey(
                                  Schema.Number.check(
                                    Schema.isGreaterThanOrEqualTo(1),
                                    Schema.isLessThanOrEqualTo(120),
                                  ),
                                ),
                                proxyCredentialsId: Schema.optionalKey(Schema.String),
                              }),
                            ),
                            webhookId: Schema.optionalKey(Schema.String),
                          }),
                        ]),
                      ]),
                    ),
                  }),
                ),
                events: Schema.Null,
                edges: Schema.Array(
                  Schema.Struct({
                    id: Schema.String,
                    from: Schema.Union([
                      Schema.Struct({
                        blockId: Schema.String,
                        itemId: Schema.optionalKey(Schema.String),
                        pathId: Schema.optionalKey(Schema.String),
                      }),
                      Schema.Struct({ eventId: Schema.String }),
                    ]),
                    to: Schema.Struct({
                      groupId: Schema.String,
                      blockId: Schema.optionalKey(Schema.String),
                    }),
                  }),
                ),
                variables: Schema.Array(
                  Schema.Struct({
                    id: Schema.String,
                    name: Schema.String,
                    isSessionVariable: Schema.optionalKey(Schema.Boolean),
                    value: Schema.optionalKey(
                      Schema.Union([
                        Schema.Union([
                          Schema.String,
                          Schema.Array(Schema.Union([Schema.String, Schema.Null])),
                        ]),
                        Schema.Null,
                      ]),
                    ),
                  }),
                ),
                theme: Schema.Struct({
                  general: Schema.optionalKey(
                    Schema.Struct({
                      font: Schema.optionalKey(
                        Schema.Union([
                          Schema.String,
                          Schema.Union([
                            GoogleSchema,
                            Schema.Struct({
                              type: Schema.Literal('Custom'),
                              family: Schema.optionalKey(Schema.String),
                              css: Schema.optionalKey(Schema.String),
                              url: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'Deprecated, use `css` instead',
                                }),
                              ),
                            }),
                          ]),
                        ]),
                      ),
                      background: Schema.optionalKey(
                        Schema.Struct({
                          type: Schema.optionalKey(Schema.Literals(['Color', 'Image', 'None'])),
                          content: Schema.optionalKey(Schema.String),
                        }),
                      ),
                      progressBar: Schema.optionalKey(
                        Schema.Struct({
                          isEnabled: Schema.optionalKey(Schema.Boolean),
                          color: Schema.optionalKey(Schema.String),
                          backgroundColor: Schema.optionalKey(Schema.String),
                          placement: Schema.optionalKey(Schema.Literals(['Top', 'Bottom'])),
                          thickness: Schema.optionalKey(Schema.Number),
                          position: Schema.optionalKey(Schema.Literals(['fixed', 'absolute'])),
                        }),
                      ),
                    }),
                  ),
                  chat: Schema.optionalKey(
                    Schema.Struct({
                      container: Schema.optionalKey(
                        Schema.Struct({
                          maxWidth: Schema.optionalKey(Schema.String),
                          maxHeight: Schema.optionalKey(Schema.String),
                          backgroundColor: Schema.optionalKey(Schema.String),
                          color: Schema.optionalKey(Schema.String),
                          blur: Schema.optionalKey(Schema.Number),
                          opacity: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(1),
                            ),
                          ),
                          shadow: Schema.optionalKey(
                            Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          ),
                          border: Schema.optionalKey(
                            Schema.Struct({
                              thickness: Schema.optionalKey(Schema.Number),
                              color: Schema.optionalKey(Schema.String),
                              roundeness: Schema.optionalKey(
                                Schema.Literals(['none', 'medium', 'large', 'custom']),
                              ),
                              customRoundeness: Schema.optionalKey(Schema.Number),
                              opacity: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isGreaterThanOrEqualTo(0),
                                  Schema.isLessThanOrEqualTo(1),
                                ),
                              ),
                            }),
                          ),
                        }),
                      ),
                      hostAvatar: Schema.optionalKey(
                        Schema.Struct({
                          isEnabled: Schema.optionalKey(Schema.Boolean),
                          url: Schema.optionalKey(Schema.String),
                        }),
                      ),
                      guestAvatar: Schema.optionalKey(
                        Schema.Struct({
                          isEnabled: Schema.optionalKey(Schema.Boolean),
                          url: Schema.optionalKey(Schema.String),
                        }),
                      ),
                      hostBubbles: Schema.optionalKey(
                        Schema.Struct({
                          backgroundColor: Schema.optionalKey(Schema.String),
                          color: Schema.optionalKey(Schema.String),
                          blur: Schema.optionalKey(Schema.Number),
                          opacity: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(1),
                            ),
                          ),
                          shadow: Schema.optionalKey(
                            Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          ),
                          border: Schema.optionalKey(
                            Schema.Struct({
                              thickness: Schema.optionalKey(Schema.Number),
                              color: Schema.optionalKey(Schema.String),
                              roundeness: Schema.optionalKey(
                                Schema.Literals(['none', 'medium', 'large', 'custom']),
                              ),
                              customRoundeness: Schema.optionalKey(Schema.Number),
                              opacity: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isGreaterThanOrEqualTo(0),
                                  Schema.isLessThanOrEqualTo(1),
                                ),
                              ),
                            }),
                          ),
                        }),
                      ),
                      guestBubbles: Schema.optionalKey(
                        Schema.Struct({
                          backgroundColor: Schema.optionalKey(Schema.String),
                          color: Schema.optionalKey(Schema.String),
                          blur: Schema.optionalKey(Schema.Number),
                          opacity: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(1),
                            ),
                          ),
                          shadow: Schema.optionalKey(
                            Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          ),
                          border: Schema.optionalKey(
                            Schema.Struct({
                              thickness: Schema.optionalKey(Schema.Number),
                              color: Schema.optionalKey(Schema.String),
                              roundeness: Schema.optionalKey(
                                Schema.Literals(['none', 'medium', 'large', 'custom']),
                              ),
                              customRoundeness: Schema.optionalKey(Schema.Number),
                              opacity: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isGreaterThanOrEqualTo(0),
                                  Schema.isLessThanOrEqualTo(1),
                                ),
                              ),
                            }),
                          ),
                        }),
                      ),
                      buttons: Schema.optionalKey(
                        Schema.Struct({
                          backgroundColor: Schema.optionalKey(Schema.String),
                          color: Schema.optionalKey(Schema.String),
                          blur: Schema.optionalKey(Schema.Number),
                          opacity: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(1),
                            ),
                          ),
                          shadow: Schema.optionalKey(
                            Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          ),
                          border: Schema.optionalKey(
                            Schema.Struct({
                              thickness: Schema.optionalKey(Schema.Number),
                              color: Schema.optionalKey(Schema.String),
                              roundeness: Schema.optionalKey(
                                Schema.Literals(['none', 'medium', 'large', 'custom']),
                              ),
                              customRoundeness: Schema.optionalKey(Schema.Number),
                              opacity: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isGreaterThanOrEqualTo(0),
                                  Schema.isLessThanOrEqualTo(1),
                                ),
                              ),
                            }),
                          ),
                        }),
                      ),
                      inputs: Schema.optionalKey(
                        Schema.Struct({
                          backgroundColor: Schema.optionalKey(Schema.String),
                          color: Schema.optionalKey(Schema.String),
                          blur: Schema.optionalKey(Schema.Number),
                          opacity: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(1),
                            ),
                          ),
                          shadow: Schema.optionalKey(
                            Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          ),
                          border: Schema.optionalKey(
                            Schema.Struct({
                              thickness: Schema.optionalKey(Schema.Number),
                              color: Schema.optionalKey(Schema.String),
                              roundeness: Schema.optionalKey(
                                Schema.Literals(['none', 'medium', 'large', 'custom']),
                              ),
                              customRoundeness: Schema.optionalKey(Schema.Number),
                              opacity: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isGreaterThanOrEqualTo(0),
                                  Schema.isLessThanOrEqualTo(1),
                                ),
                              ),
                            }),
                          ),
                          placeholderColor: Schema.optionalKey(Schema.String),
                        }),
                      ),
                      roundness: Schema.optionalKey(
                        Schema.Literals(['none', 'medium', 'large']).annotate({
                          description: 'Deprecated, use `container.border.roundeness` instead',
                        }),
                      ),
                      buttonsInput: Schema.optionalKey(
                        Schema.Struct({
                          layout: Schema.optionalKey(Schema.Literals(['wrap', 'vertical'])),
                        }),
                      ),
                    }),
                  ),
                  customCss: Schema.optionalKey(Schema.String),
                }),
                settings: Schema.Struct({
                  general: Schema.optionalKey(
                    Schema.Struct({
                      isBrandingEnabled: Schema.optionalKey(Schema.Boolean),
                      isTypingEmulationEnabled: Schema.optionalKey(Schema.Boolean),
                      isInputPrefillEnabled: Schema.optionalKey(Schema.Boolean),
                      isHideQueryParamsEnabled: Schema.optionalKey(Schema.Boolean),
                      isNewResultOnRefreshEnabled: Schema.optionalKey(Schema.Boolean),
                      rememberUser: Schema.optionalKey(
                        Schema.Struct({
                          isEnabled: Schema.optionalKey(Schema.Boolean),
                          storage: Schema.optionalKey(Schema.Literals(['session', 'local'])),
                        }),
                      ),
                      systemMessages: Schema.optionalKey(
                        Schema.Struct({
                          invalidMessage: Schema.optionalKey(Schema.String),
                          botClosed: Schema.optionalKey(Schema.String),
                          networkErrorTitle: Schema.optionalKey(Schema.String),
                          networkErrorMessage: Schema.optionalKey(Schema.String),
                          popupBlockedTitle: Schema.optionalKey(Schema.String),
                          popupBlockedDescription: Schema.optionalKey(Schema.String),
                          popupBlockedButtonLabel: Schema.optionalKey(Schema.String),
                          fileUploadError: Schema.optionalKey(Schema.String),
                          fileUploadSizeError: Schema.optionalKey(Schema.String),
                          whatsAppPictureChoiceSelectLabel: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    }),
                  ),
                  typingEmulation: Schema.optionalKey(
                    Schema.Struct({
                      enabled: Schema.optionalKey(Schema.Boolean),
                      speed: Schema.optionalKey(Schema.Number),
                      maxDelay: Schema.optionalKey(Schema.Number),
                      delayBetweenBubbles: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isGreaterThanOrEqualTo(0),
                          Schema.isLessThanOrEqualTo(5),
                        ),
                      ),
                      isDisabledOnFirstMessage: Schema.optionalKey(Schema.Boolean),
                    }),
                  ),
                  metadata: Schema.optionalKey(
                    Schema.Struct({
                      title: Schema.optionalKey(Schema.String),
                      description: Schema.optionalKey(Schema.String),
                      imageUrl: Schema.optionalKey(Schema.String),
                      favIconUrl: Schema.optionalKey(Schema.String),
                      customHeadCode: Schema.optionalKey(Schema.String),
                      googleTagManagerId: Schema.optionalKey(Schema.String),
                      allowIndexing: Schema.optionalKey(Schema.Boolean),
                    }),
                  ),
                  whatsApp: Schema.optionalKey(Schema.Unknown),
                  publicShare: Schema.optionalKey(
                    Schema.Struct({ isEnabled: Schema.optionalKey(Schema.Boolean) }),
                  ),
                  security: Schema.optionalKey(
                    Schema.Struct({
                      allowedOrigins: Schema.optionalKey(Schema.Array(Schema.String)),
                    }),
                  ),
                }),
              }),
            ]),
            Schema.Null,
          ]),
          version: Schema.optionalKey(
            Schema.Union([
              Schema.Literals(['3', '4', '5']),
              Schema.Literals(['6', '6.1']),
            ]).annotate({
              description:
                'Provides the version the published bot was migrated from if `migrateToLatestVersion` is set to `true`.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TypebotsImport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspaceId: Schema.String.annotate({
            description: '[Where to find my workspace ID?](../how-to#how-to-find-my-workspaceid)',
          }),
          typebot: Schema.optionalKey(
            Schema.Union([
              Schema.Struct({
                version: Schema.Literals(['6', '6.1']),
                name: Schema.String,
                events: Schema.Tuple([
                  Schema.Struct({
                    id: Schema.String,
                    outgoingEdgeId: Schema.optionalKey(Schema.String),
                    graphCoordinates: Schema.Struct({ x: Schema.Number, y: Schema.Number }),
                    type: Schema.Literal('start'),
                  }),
                ]),
                groups: Schema.Array(
                  Schema.Struct({
                    id: Schema.String,
                    title: Schema.String,
                    graphCoordinates: Schema.Struct({ x: Schema.Number, y: Schema.Number }),
                    blocks: Schema.Array(
                      Schema.Union([
                        StartSchema,
                        Schema.Union([
                          TextSchema,
                          ImageSchema,
                          VideoSchema,
                          EmbedSchema,
                          AudioSchema,
                        ]),
                        Schema.Union([
                          TextInputSchema,
                          EmailInputSchema,
                          NumberInputSchema,
                          UrlInputSchema,
                          PhoneNumberInputSchema,
                          DateInputSchema,
                          TimeInputSchema,
                          PaymentInputSchema,
                          RatingInputSchema,
                          CardsSchema,
                          ChoiceInputSchema,
                          FileInputSchema,
                          PictureChoiceInputSchema,
                        ]),
                        Schema.Union([
                          CodeSchema,
                          RedirectSchema,
                          SetVariableSchema,
                          TypebotLinkSchema,
                          WaitSchema,
                          JumpSchema,
                          ReturnSchema,
                          ConditionSchema,
                          AbTestSchema,
                          WebhookSchema,
                        ]),
                        Schema.Union([
                          ChatwootSchema,
                          GoogleAnalyticsSchema,
                          OpenaiSchema,
                          EmailSchema,
                          PixelSchema,
                          GoogleSheetsSchema,
                          MakeComSchema,
                          PabblySchema,
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('Webhook').annotate({
                              description: 'Legacy name for HTTP Request block',
                            }),
                            options: Schema.optionalKey(
                              Schema.Struct({
                                variablesForTest: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                                responseVariableMapping: Schema.optionalKey(
                                  Schema.Array(Schema.Unknown),
                                ),
                                isCustomBody: Schema.optionalKey(Schema.Boolean),
                                isExecutedOnClient: Schema.optionalKey(Schema.Boolean),
                                webhook: Schema.optionalKey(
                                  Schema.Struct({
                                    queryParams: Schema.optionalKey(Schema.Unknown),
                                    headers: Schema.optionalKey(Schema.Unknown),
                                    method: Schema.optionalKey(Schema.Unknown),
                                    url: Schema.optionalKey(Schema.Unknown),
                                    body: Schema.optionalKey(Schema.Unknown),
                                  }),
                                ),
                                timeout: Schema.optionalKey(
                                  Schema.Number.check(
                                    Schema.isGreaterThanOrEqualTo(1),
                                    Schema.isLessThanOrEqualTo(120),
                                  ),
                                ),
                                proxyCredentialsId: Schema.optionalKey(Schema.String),
                              }),
                            ),
                          }),
                          ZapierSchema,
                        ]),
                        Schema.Union([
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('openai'),
                            options: Schema.optionalKey(
                              Schema.Union([
                                Schema.Struct({
                                  baseUrl: Schema.optionalKey(Schema.Unknown),
                                  apiVersion: Schema.optionalKey(Schema.Unknown),
                                  credentialsId: Schema.optionalKey(Schema.Unknown),
                                  action: Schema.optionalKey(Schema.Unknown),
                                }),
                                Schema.Struct({
                                  baseUrl: Schema.optionalKey(Schema.Unknown),
                                  apiVersion: Schema.optionalKey(Schema.Unknown),
                                  credentialsId: Schema.optionalKey(Schema.Unknown),
                                  action: Schema.optionalKey(Schema.Unknown),
                                  model: Schema.optionalKey(Schema.Unknown),
                                  messages: Schema.optionalKey(Schema.Unknown),
                                  tools: Schema.optionalKey(Schema.Unknown),
                                  temperature: Schema.optionalKey(Schema.Unknown),
                                  responseMapping: Schema.optionalKey(Schema.Unknown),
                                }),
                                AskAssistantSchema,
                                AskModelSchema,
                                GenerateVariablesSchema,
                                Schema.Struct({
                                  baseUrl: Schema.optionalKey(Schema.Unknown),
                                  apiVersion: Schema.optionalKey(Schema.Unknown),
                                  credentialsId: Schema.optionalKey(Schema.Unknown),
                                  action: Schema.optionalKey(Schema.Unknown),
                                  model: Schema.optionalKey(Schema.Unknown),
                                  input: Schema.optionalKey(Schema.Unknown),
                                  instructions: Schema.optionalKey(Schema.Unknown),
                                  voice: Schema.optionalKey(Schema.Unknown),
                                  saveUrlInVariableId: Schema.optionalKey(Schema.Unknown),
                                }),
                                CreateTranscriptionSchema,
                              ]),
                            ),
                          }),
                          CalComSchema,
                          ChatNodeSchema,
                          QrCodeSchema,
                          DifyAiSchema,
                          MistralSchema,
                          ElevenlabsSchema,
                          AnthropicSchema,
                          TogetherAiSchema,
                          OpenRouterSchema,
                          NocodbSchema,
                          SegmentSchema,
                          GroqSchema,
                          ZendeskSchema,
                          PosthogSchema,
                          PerplexitySchema,
                          DeepseekSchema,
                          BlinkSchema,
                          GmailSchema,
                        ]),
                      ]),
                    ),
                  }),
                ),
                edges: Schema.Array(
                  Schema.Struct({
                    id: Schema.String,
                    from: Schema.Union([
                      Schema.Struct({
                        blockId: Schema.String,
                        itemId: Schema.optionalKey(Schema.String),
                        pathId: Schema.optionalKey(Schema.String),
                      }),
                      Schema.Struct({ eventId: Schema.String }),
                    ]),
                    to: Schema.Struct({
                      groupId: Schema.String,
                      blockId: Schema.optionalKey(Schema.String),
                    }),
                  }),
                ),
                variables: Schema.Array(
                  Schema.Struct({
                    id: Schema.String,
                    name: Schema.String,
                    isSessionVariable: Schema.optionalKey(Schema.Boolean),
                    value: Schema.optionalKey(
                      Schema.Union([
                        Schema.Union([
                          Schema.String,
                          Schema.Array(Schema.Union([Schema.String, Schema.Null])),
                        ]),
                        Schema.Null,
                      ]),
                    ),
                  }),
                ),
                theme: Schema.Struct({
                  general: Schema.optionalKey(
                    Schema.Struct({
                      font: Schema.optionalKey(
                        Schema.Union([
                          Schema.String,
                          Schema.Union([
                            GoogleSchema,
                            Schema.Struct({
                              type: Schema.Literal('Custom'),
                              family: Schema.optionalKey(Schema.String),
                              css: Schema.optionalKey(Schema.String),
                              url: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'Deprecated, use `css` instead',
                                }),
                              ),
                            }),
                          ]),
                        ]),
                      ),
                      background: Schema.optionalKey(
                        Schema.Struct({
                          type: Schema.optionalKey(Schema.Literals(['Color', 'Image', 'None'])),
                          content: Schema.optionalKey(Schema.String),
                        }),
                      ),
                      progressBar: Schema.optionalKey(
                        Schema.Struct({
                          isEnabled: Schema.optionalKey(Schema.Boolean),
                          color: Schema.optionalKey(Schema.String),
                          backgroundColor: Schema.optionalKey(Schema.String),
                          placement: Schema.optionalKey(Schema.Literals(['Top', 'Bottom'])),
                          thickness: Schema.optionalKey(Schema.Number),
                          position: Schema.optionalKey(Schema.Literals(['fixed', 'absolute'])),
                        }),
                      ),
                    }),
                  ),
                  chat: Schema.optionalKey(
                    Schema.Struct({
                      container: Schema.optionalKey(
                        Schema.Struct({
                          maxWidth: Schema.optionalKey(Schema.String),
                          maxHeight: Schema.optionalKey(Schema.String),
                          backgroundColor: Schema.optionalKey(Schema.String),
                          color: Schema.optionalKey(Schema.String),
                          blur: Schema.optionalKey(Schema.Number),
                          opacity: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(1),
                            ),
                          ),
                          shadow: Schema.optionalKey(
                            Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          ),
                          border: Schema.optionalKey(
                            Schema.Struct({
                              thickness: Schema.optionalKey(Schema.Number),
                              color: Schema.optionalKey(Schema.String),
                              roundeness: Schema.optionalKey(
                                Schema.Literals(['none', 'medium', 'large', 'custom']),
                              ),
                              customRoundeness: Schema.optionalKey(Schema.Number),
                              opacity: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isGreaterThanOrEqualTo(0),
                                  Schema.isLessThanOrEqualTo(1),
                                ),
                              ),
                            }),
                          ),
                        }),
                      ),
                      hostAvatar: Schema.optionalKey(
                        Schema.Struct({
                          isEnabled: Schema.optionalKey(Schema.Boolean),
                          url: Schema.optionalKey(Schema.String),
                        }),
                      ),
                      guestAvatar: Schema.optionalKey(
                        Schema.Struct({
                          isEnabled: Schema.optionalKey(Schema.Boolean),
                          url: Schema.optionalKey(Schema.String),
                        }),
                      ),
                      hostBubbles: Schema.optionalKey(
                        Schema.Struct({
                          backgroundColor: Schema.optionalKey(Schema.String),
                          color: Schema.optionalKey(Schema.String),
                          blur: Schema.optionalKey(Schema.Number),
                          opacity: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(1),
                            ),
                          ),
                          shadow: Schema.optionalKey(
                            Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          ),
                          border: Schema.optionalKey(
                            Schema.Struct({
                              thickness: Schema.optionalKey(Schema.Number),
                              color: Schema.optionalKey(Schema.String),
                              roundeness: Schema.optionalKey(
                                Schema.Literals(['none', 'medium', 'large', 'custom']),
                              ),
                              customRoundeness: Schema.optionalKey(Schema.Number),
                              opacity: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isGreaterThanOrEqualTo(0),
                                  Schema.isLessThanOrEqualTo(1),
                                ),
                              ),
                            }),
                          ),
                        }),
                      ),
                      guestBubbles: Schema.optionalKey(
                        Schema.Struct({
                          backgroundColor: Schema.optionalKey(Schema.String),
                          color: Schema.optionalKey(Schema.String),
                          blur: Schema.optionalKey(Schema.Number),
                          opacity: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(1),
                            ),
                          ),
                          shadow: Schema.optionalKey(
                            Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          ),
                          border: Schema.optionalKey(
                            Schema.Struct({
                              thickness: Schema.optionalKey(Schema.Number),
                              color: Schema.optionalKey(Schema.String),
                              roundeness: Schema.optionalKey(
                                Schema.Literals(['none', 'medium', 'large', 'custom']),
                              ),
                              customRoundeness: Schema.optionalKey(Schema.Number),
                              opacity: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isGreaterThanOrEqualTo(0),
                                  Schema.isLessThanOrEqualTo(1),
                                ),
                              ),
                            }),
                          ),
                        }),
                      ),
                      buttons: Schema.optionalKey(
                        Schema.Struct({
                          backgroundColor: Schema.optionalKey(Schema.String),
                          color: Schema.optionalKey(Schema.String),
                          blur: Schema.optionalKey(Schema.Number),
                          opacity: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(1),
                            ),
                          ),
                          shadow: Schema.optionalKey(
                            Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          ),
                          border: Schema.optionalKey(
                            Schema.Struct({
                              thickness: Schema.optionalKey(Schema.Number),
                              color: Schema.optionalKey(Schema.String),
                              roundeness: Schema.optionalKey(
                                Schema.Literals(['none', 'medium', 'large', 'custom']),
                              ),
                              customRoundeness: Schema.optionalKey(Schema.Number),
                              opacity: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isGreaterThanOrEqualTo(0),
                                  Schema.isLessThanOrEqualTo(1),
                                ),
                              ),
                            }),
                          ),
                        }),
                      ),
                      inputs: Schema.optionalKey(
                        Schema.Struct({
                          backgroundColor: Schema.optionalKey(Schema.String),
                          color: Schema.optionalKey(Schema.String),
                          blur: Schema.optionalKey(Schema.Number),
                          opacity: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(1),
                            ),
                          ),
                          shadow: Schema.optionalKey(
                            Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          ),
                          border: Schema.optionalKey(
                            Schema.Struct({
                              thickness: Schema.optionalKey(Schema.Number),
                              color: Schema.optionalKey(Schema.String),
                              roundeness: Schema.optionalKey(
                                Schema.Literals(['none', 'medium', 'large', 'custom']),
                              ),
                              customRoundeness: Schema.optionalKey(Schema.Number),
                              opacity: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isGreaterThanOrEqualTo(0),
                                  Schema.isLessThanOrEqualTo(1),
                                ),
                              ),
                            }),
                          ),
                          placeholderColor: Schema.optionalKey(Schema.String),
                        }),
                      ),
                      roundness: Schema.optionalKey(
                        Schema.Literals(['none', 'medium', 'large']).annotate({
                          description: 'Deprecated, use `container.border.roundeness` instead',
                        }),
                      ),
                      buttonsInput: Schema.optionalKey(
                        Schema.Struct({
                          layout: Schema.optionalKey(Schema.Literals(['wrap', 'vertical'])),
                        }),
                      ),
                    }),
                  ),
                  customCss: Schema.optionalKey(Schema.String),
                }),
                settings: Schema.Struct({
                  general: Schema.optionalKey(
                    Schema.Struct({
                      isBrandingEnabled: Schema.optionalKey(Schema.Boolean),
                      isTypingEmulationEnabled: Schema.optionalKey(Schema.Boolean),
                      isInputPrefillEnabled: Schema.optionalKey(Schema.Boolean),
                      isHideQueryParamsEnabled: Schema.optionalKey(Schema.Boolean),
                      isNewResultOnRefreshEnabled: Schema.optionalKey(Schema.Boolean),
                      rememberUser: Schema.optionalKey(
                        Schema.Struct({
                          isEnabled: Schema.optionalKey(Schema.Boolean),
                          storage: Schema.optionalKey(Schema.Literals(['session', 'local'])),
                        }),
                      ),
                      systemMessages: Schema.optionalKey(
                        Schema.Struct({
                          invalidMessage: Schema.optionalKey(Schema.String),
                          botClosed: Schema.optionalKey(Schema.String),
                          networkErrorTitle: Schema.optionalKey(Schema.String),
                          networkErrorMessage: Schema.optionalKey(Schema.String),
                          popupBlockedTitle: Schema.optionalKey(Schema.String),
                          popupBlockedDescription: Schema.optionalKey(Schema.String),
                          popupBlockedButtonLabel: Schema.optionalKey(Schema.String),
                          fileUploadError: Schema.optionalKey(Schema.String),
                          fileUploadSizeError: Schema.optionalKey(Schema.String),
                          whatsAppPictureChoiceSelectLabel: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    }),
                  ),
                  typingEmulation: Schema.optionalKey(
                    Schema.Struct({
                      enabled: Schema.optionalKey(Schema.Boolean),
                      speed: Schema.optionalKey(Schema.Number),
                      maxDelay: Schema.optionalKey(Schema.Number),
                      delayBetweenBubbles: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isGreaterThanOrEqualTo(0),
                          Schema.isLessThanOrEqualTo(5),
                        ),
                      ),
                      isDisabledOnFirstMessage: Schema.optionalKey(Schema.Boolean),
                    }),
                  ),
                  metadata: Schema.optionalKey(
                    Schema.Struct({
                      title: Schema.optionalKey(Schema.String),
                      description: Schema.optionalKey(Schema.String),
                      imageUrl: Schema.optionalKey(Schema.String),
                      favIconUrl: Schema.optionalKey(Schema.String),
                      customHeadCode: Schema.optionalKey(Schema.String),
                      googleTagManagerId: Schema.optionalKey(Schema.String),
                      allowIndexing: Schema.optionalKey(Schema.Boolean),
                    }),
                  ),
                  whatsApp: Schema.optionalKey(
                    Schema.Struct({
                      isEnabled: Schema.optionalKey(Schema.Boolean),
                      startCondition: Schema.optionalKey(
                        Schema.Struct({
                          logicalOperator: Schema.optionalKey(Schema.Literals(['OR', 'AND'])),
                          comparisons: Schema.Array(
                            Schema.Struct({
                              id: Schema.String,
                              comparisonOperator: Schema.optionalKey(
                                Schema.Literals([
                                  'Equal to',
                                  'Not equal',
                                  'Contains',
                                  'Does not contain',
                                  'Greater than',
                                  'Greater or equal to',
                                  'Less than',
                                  'Less or equal to',
                                  'Is set',
                                  'Is empty',
                                  'Starts with',
                                  'Ends with',
                                  'Matches regex',
                                  'Does not match regex',
                                ]),
                              ),
                              value: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        }),
                      ),
                      sessionExpiryTimeout: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isGreaterThanOrEqualTo(0.01),
                          Schema.isLessThanOrEqualTo(48),
                        ).annotate({
                          description: 'Expiration delay in hours after latest interaction',
                        }),
                      ),
                      errorAndMarketingStatusWebhookForwardUrl: Schema.optionalKey(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                      isWebhookForwardingEnabled: Schema.optionalKey(Schema.Boolean),
                      webhookForwardingEventTypes: Schema.optionalKey(
                        Schema.Array(
                          Schema.Literals(['all', 'errorStatuses', 'marketingStatuses']),
                        ),
                      ),
                    }),
                  ),
                  publicShare: Schema.optionalKey(
                    Schema.Struct({ isEnabled: Schema.optionalKey(Schema.Boolean) }),
                  ),
                  security: Schema.optionalKey(
                    Schema.Struct({
                      allowedOrigins: Schema.optionalKey(Schema.Array(Schema.String)),
                    }),
                  ),
                }),
                icon: Schema.Union([Schema.String, Schema.Null]),
                folderId: Schema.Union([Schema.String, Schema.Null]),
                resultsTablePreferences: Schema.optionalKey(
                  Schema.Union([
                    Schema.Struct({
                      columnsOrder: Schema.Array(Schema.String),
                      columnsVisibility: Schema.Record(Schema.String, Schema.Boolean),
                      columnsWidth: Schema.Record(Schema.String, Schema.Number),
                    }),
                    Schema.Null,
                  ]),
                ),
                selectedThemeTemplateId: Schema.optionalKey(
                  Schema.Union([Schema.String, Schema.Null]),
                ),
                workspaceId: Schema.optionalKey(Schema.String),
                id: Schema.optionalKey(Schema.String),
              }),
              Schema.Struct({
                version: Schema.Literals(['3', '4', '5']),
                name: Schema.String,
                events: Schema.Null,
                groups: Schema.Array(
                  Schema.Struct({
                    id: Schema.String,
                    title: Schema.String,
                    graphCoordinates: Schema.Struct({ x: Schema.Number, y: Schema.Number }),
                    blocks: Schema.Array(
                      Schema.Union([
                        StartSchema,
                        Schema.Union([
                          TextSchema,
                          ImageSchema,
                          VideoSchema,
                          EmbedSchema,
                          AudioSchema,
                        ]),
                        Schema.Union([
                          TextInputSchema,
                          EmailInputSchema,
                          NumberInputSchema,
                          UrlInputSchema,
                          PhoneNumberInputSchema,
                          DateInputSchema,
                          TimeInputSchema,
                          PaymentInputSchema,
                          RatingInputSchema,
                          CardsSchema,
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('choice input'),
                            items: Schema.Array(
                              Schema.Struct({
                                id: Schema.optionalKey(Schema.Unknown),
                                blockId: Schema.optionalKey(Schema.Unknown),
                                outgoingEdgeId: Schema.optionalKey(Schema.Unknown),
                                content: Schema.optionalKey(Schema.Unknown),
                                value: Schema.optionalKey(Schema.Unknown),
                                displayCondition: Schema.optionalKey(Schema.Unknown),
                              }),
                            ),
                            options: Schema.optionalKey(
                              Schema.Struct({
                                variableId: Schema.optionalKey(Schema.String),
                                isMultipleChoice: Schema.optionalKey(Schema.Boolean),
                                buttonLabel: Schema.optionalKey(Schema.String),
                                dynamicVariableId: Schema.optionalKey(Schema.String),
                                isSearchable: Schema.optionalKey(Schema.Boolean),
                                searchInputPlaceholder: Schema.optionalKey(Schema.String),
                                areInitialSearchButtonsVisible: Schema.optionalKey(Schema.Boolean),
                              }),
                            ),
                          }),
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('file input'),
                            options: Schema.optionalKey(
                              Schema.Struct({
                                variableId: Schema.optionalKey(Schema.String),
                                isRequired: Schema.optionalKey(Schema.Boolean),
                                isMultipleAllowed: Schema.optionalKey(Schema.Boolean),
                                labels: Schema.optionalKey(
                                  Schema.Struct({
                                    placeholder: Schema.optionalKey(Schema.Unknown),
                                    button: Schema.optionalKey(Schema.Unknown),
                                    clear: Schema.optionalKey(Schema.Unknown),
                                    skip: Schema.optionalKey(Schema.Unknown),
                                    success: Schema.optionalKey(Schema.Unknown),
                                  }),
                                ),
                                allowedFileTypes: Schema.optionalKey(
                                  Schema.Struct({
                                    isEnabled: Schema.optionalKey(Schema.Unknown),
                                    types: Schema.optionalKey(Schema.Unknown),
                                  }),
                                ),
                                capture: Schema.optionalKey(
                                  Schema.Literals(['environment', 'user']),
                                ),
                                sizeLimit: Schema.optionalKey(Schema.Number),
                                visibility: Schema.optionalKey(
                                  Schema.Literals(['Auto', 'Public', 'Private']),
                                ),
                              }),
                            ),
                          }),
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('picture choice input'),
                            items: Schema.Array(
                              Schema.Struct({
                                id: Schema.optionalKey(Schema.Unknown),
                                blockId: Schema.optionalKey(Schema.Unknown),
                                outgoingEdgeId: Schema.optionalKey(Schema.Unknown),
                                pictureSrc: Schema.optionalKey(Schema.Unknown),
                                title: Schema.optionalKey(Schema.Unknown),
                                description: Schema.optionalKey(Schema.Unknown),
                                value: Schema.optionalKey(Schema.Unknown),
                                displayCondition: Schema.optionalKey(Schema.Unknown),
                              }),
                            ),
                            options: Schema.optionalKey(
                              Schema.Struct({
                                variableId: Schema.optionalKey(Schema.String),
                                isMultipleChoice: Schema.optionalKey(Schema.Boolean),
                                isSearchable: Schema.optionalKey(Schema.Boolean),
                                buttonLabel: Schema.optionalKey(Schema.String),
                                searchInputPlaceholder: Schema.optionalKey(Schema.String),
                                dynamicItems: Schema.optionalKey(
                                  Schema.Struct({
                                    isEnabled: Schema.optionalKey(Schema.Unknown),
                                    titlesVariableId: Schema.optionalKey(Schema.Unknown),
                                    descriptionsVariableId: Schema.optionalKey(Schema.Unknown),
                                    pictureSrcsVariableId: Schema.optionalKey(Schema.Unknown),
                                  }),
                                ),
                              }),
                            ),
                          }),
                        ]),
                        Schema.Union([
                          CodeSchema,
                          RedirectSchema,
                          SetVariableSchema,
                          TypebotLinkSchema,
                          WaitSchema,
                          JumpSchema,
                          ReturnSchema,
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('Condition'),
                            items: Schema.Array(
                              Schema.Struct({
                                id: Schema.optionalKey(Schema.Unknown),
                                blockId: Schema.optionalKey(Schema.Unknown),
                                outgoingEdgeId: Schema.optionalKey(Schema.Unknown),
                                content: Schema.optionalKey(Schema.Unknown),
                              }),
                            ),
                            options: Schema.optionalKey(Schema.Unknown),
                          }),
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('AB test'),
                            items: Schema.Tuple([
                              Schema.Struct({
                                id: Schema.optionalKey(Schema.Unknown),
                                blockId: Schema.optionalKey(Schema.Unknown),
                                outgoingEdgeId: Schema.optionalKey(Schema.Unknown),
                                path: Schema.optionalKey(Schema.Unknown),
                              }),
                              Schema.Struct({
                                id: Schema.optionalKey(Schema.Unknown),
                                blockId: Schema.optionalKey(Schema.Unknown),
                                outgoingEdgeId: Schema.optionalKey(Schema.Unknown),
                                path: Schema.optionalKey(Schema.Unknown),
                              }),
                            ]),
                            options: Schema.optionalKey(
                              Schema.Struct({
                                aPercent: Schema.optionalKey(
                                  Schema.Number.check(
                                    Schema.isGreaterThanOrEqualTo(0),
                                    Schema.isLessThanOrEqualTo(100),
                                  ),
                                ),
                              }),
                            ),
                          }),
                        ]),
                        Schema.Union([
                          ChatwootSchema,
                          GoogleAnalyticsSchema,
                          OpenaiSchema,
                          EmailSchema,
                          PixelSchema,
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('Google Sheets'),
                            options: Schema.optionalKey(
                              Schema.Union([
                                Schema.Struct({
                                  credentialsId: Schema.optionalKey(Schema.Unknown),
                                  sheetId: Schema.optionalKey(Schema.Unknown),
                                  spreadsheetId: Schema.optionalKey(Schema.Unknown),
                                  action: Schema.optionalKey(Schema.Unknown),
                                  referenceCell: Schema.optionalKey(Schema.Unknown),
                                  filter: Schema.optionalKey(Schema.Unknown),
                                  cellsToExtract: Schema.optionalKey(Schema.Unknown),
                                  totalRowsToExtract: Schema.optionalKey(Schema.Unknown),
                                }),
                                InsertARowSchema,
                                Schema.Struct({
                                  credentialsId: Schema.optionalKey(Schema.Unknown),
                                  sheetId: Schema.optionalKey(Schema.Unknown),
                                  spreadsheetId: Schema.optionalKey(Schema.Unknown),
                                  action: Schema.optionalKey(Schema.Unknown),
                                  cellsToUpsert: Schema.optionalKey(Schema.Unknown),
                                  referenceCell: Schema.optionalKey(Schema.Unknown),
                                  filter: Schema.optionalKey(Schema.Unknown),
                                }),
                                Schema.Struct({
                                  credentialsId: Schema.optionalKey(Schema.Unknown),
                                  sheetId: Schema.optionalKey(Schema.Unknown),
                                  spreadsheetId: Schema.optionalKey(Schema.Unknown),
                                  action: Schema.optionalKey(Schema.Unknown),
                                }),
                              ]),
                            ),
                          }),
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('Make.com'),
                            options: Schema.optionalKey(
                              Schema.Struct({
                                variablesForTest: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                                responseVariableMapping: Schema.optionalKey(
                                  Schema.Array(Schema.Unknown),
                                ),
                                isCustomBody: Schema.optionalKey(Schema.Boolean),
                                isExecutedOnClient: Schema.optionalKey(Schema.Boolean),
                                webhook: Schema.optionalKey(
                                  Schema.Struct({
                                    id: Schema.optionalKey(Schema.Unknown),
                                    queryParams: Schema.optionalKey(Schema.Unknown),
                                    headers: Schema.optionalKey(Schema.Unknown),
                                    method: Schema.optionalKey(Schema.Unknown),
                                    url: Schema.optionalKey(Schema.Unknown),
                                    body: Schema.optionalKey(Schema.Unknown),
                                  }),
                                ),
                                timeout: Schema.optionalKey(
                                  Schema.Number.check(
                                    Schema.isGreaterThanOrEqualTo(1),
                                    Schema.isLessThanOrEqualTo(120),
                                  ),
                                ),
                                proxyCredentialsId: Schema.optionalKey(Schema.String),
                              }),
                            ),
                            webhookId: Schema.optionalKey(Schema.String),
                          }),
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('Pabbly'),
                            options: Schema.optionalKey(
                              Schema.Struct({
                                variablesForTest: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                                responseVariableMapping: Schema.optionalKey(
                                  Schema.Array(Schema.Unknown),
                                ),
                                isCustomBody: Schema.optionalKey(Schema.Boolean),
                                isExecutedOnClient: Schema.optionalKey(Schema.Boolean),
                                webhook: Schema.optionalKey(
                                  Schema.Struct({
                                    id: Schema.optionalKey(Schema.Unknown),
                                    queryParams: Schema.optionalKey(Schema.Unknown),
                                    headers: Schema.optionalKey(Schema.Unknown),
                                    method: Schema.optionalKey(Schema.Unknown),
                                    url: Schema.optionalKey(Schema.Unknown),
                                    body: Schema.optionalKey(Schema.Unknown),
                                  }),
                                ),
                                timeout: Schema.optionalKey(
                                  Schema.Number.check(
                                    Schema.isGreaterThanOrEqualTo(1),
                                    Schema.isLessThanOrEqualTo(120),
                                  ),
                                ),
                                proxyCredentialsId: Schema.optionalKey(Schema.String),
                              }),
                            ),
                            webhookId: Schema.optionalKey(Schema.String),
                          }),
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('Webhook').annotate({
                              description: 'Legacy name for HTTP Request block',
                            }),
                            options: Schema.optionalKey(
                              Schema.Struct({
                                variablesForTest: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                                responseVariableMapping: Schema.optionalKey(
                                  Schema.Array(Schema.Unknown),
                                ),
                                isCustomBody: Schema.optionalKey(Schema.Boolean),
                                isExecutedOnClient: Schema.optionalKey(Schema.Boolean),
                                webhook: Schema.optionalKey(
                                  Schema.Struct({
                                    id: Schema.optionalKey(Schema.Unknown),
                                    queryParams: Schema.optionalKey(Schema.Unknown),
                                    headers: Schema.optionalKey(Schema.Unknown),
                                    method: Schema.optionalKey(Schema.Unknown),
                                    url: Schema.optionalKey(Schema.Unknown),
                                    body: Schema.optionalKey(Schema.Unknown),
                                  }),
                                ),
                                timeout: Schema.optionalKey(
                                  Schema.Number.check(
                                    Schema.isGreaterThanOrEqualTo(1),
                                    Schema.isLessThanOrEqualTo(120),
                                  ),
                                ),
                                proxyCredentialsId: Schema.optionalKey(Schema.String),
                              }),
                            ),
                            webhookId: Schema.optionalKey(Schema.String),
                          }),
                          Schema.Struct({
                            id: Schema.String,
                            outgoingEdgeId: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('Zapier'),
                            options: Schema.optionalKey(
                              Schema.Struct({
                                variablesForTest: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                                responseVariableMapping: Schema.optionalKey(
                                  Schema.Array(Schema.Unknown),
                                ),
                                isCustomBody: Schema.optionalKey(Schema.Boolean),
                                isExecutedOnClient: Schema.optionalKey(Schema.Boolean),
                                webhook: Schema.optionalKey(
                                  Schema.Struct({
                                    id: Schema.optionalKey(Schema.Unknown),
                                    queryParams: Schema.optionalKey(Schema.Unknown),
                                    headers: Schema.optionalKey(Schema.Unknown),
                                    method: Schema.optionalKey(Schema.Unknown),
                                    url: Schema.optionalKey(Schema.Unknown),
                                    body: Schema.optionalKey(Schema.Unknown),
                                  }),
                                ),
                                timeout: Schema.optionalKey(
                                  Schema.Number.check(
                                    Schema.isGreaterThanOrEqualTo(1),
                                    Schema.isLessThanOrEqualTo(120),
                                  ),
                                ),
                                proxyCredentialsId: Schema.optionalKey(Schema.String),
                              }),
                            ),
                            webhookId: Schema.optionalKey(Schema.String),
                          }),
                        ]),
                      ]),
                    ),
                  }),
                ),
                edges: Schema.Array(
                  Schema.Struct({
                    id: Schema.String,
                    from: Schema.Union([
                      Schema.Struct({
                        blockId: Schema.String,
                        itemId: Schema.optionalKey(Schema.String),
                        pathId: Schema.optionalKey(Schema.String),
                      }),
                      Schema.Struct({ eventId: Schema.String }),
                    ]),
                    to: Schema.Struct({
                      groupId: Schema.String,
                      blockId: Schema.optionalKey(Schema.String),
                    }),
                  }),
                ),
                variables: Schema.Array(
                  Schema.Struct({
                    id: Schema.String,
                    name: Schema.String,
                    isSessionVariable: Schema.optionalKey(Schema.Boolean),
                    value: Schema.optionalKey(
                      Schema.Union([
                        Schema.Union([
                          Schema.String,
                          Schema.Array(Schema.Union([Schema.String, Schema.Null])),
                        ]),
                        Schema.Null,
                      ]),
                    ),
                  }),
                ),
                theme: Schema.Struct({
                  general: Schema.optionalKey(
                    Schema.Struct({
                      font: Schema.optionalKey(
                        Schema.Union([
                          Schema.String,
                          Schema.Union([
                            GoogleSchema,
                            Schema.Struct({
                              type: Schema.Literal('Custom'),
                              family: Schema.optionalKey(Schema.String),
                              css: Schema.optionalKey(Schema.String),
                              url: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'Deprecated, use `css` instead',
                                }),
                              ),
                            }),
                          ]),
                        ]),
                      ),
                      background: Schema.optionalKey(
                        Schema.Struct({
                          type: Schema.optionalKey(Schema.Literals(['Color', 'Image', 'None'])),
                          content: Schema.optionalKey(Schema.String),
                        }),
                      ),
                      progressBar: Schema.optionalKey(
                        Schema.Struct({
                          isEnabled: Schema.optionalKey(Schema.Boolean),
                          color: Schema.optionalKey(Schema.String),
                          backgroundColor: Schema.optionalKey(Schema.String),
                          placement: Schema.optionalKey(Schema.Literals(['Top', 'Bottom'])),
                          thickness: Schema.optionalKey(Schema.Number),
                          position: Schema.optionalKey(Schema.Literals(['fixed', 'absolute'])),
                        }),
                      ),
                    }),
                  ),
                  chat: Schema.optionalKey(
                    Schema.Struct({
                      container: Schema.optionalKey(
                        Schema.Struct({
                          maxWidth: Schema.optionalKey(Schema.String),
                          maxHeight: Schema.optionalKey(Schema.String),
                          backgroundColor: Schema.optionalKey(Schema.String),
                          color: Schema.optionalKey(Schema.String),
                          blur: Schema.optionalKey(Schema.Number),
                          opacity: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(1),
                            ),
                          ),
                          shadow: Schema.optionalKey(
                            Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          ),
                          border: Schema.optionalKey(
                            Schema.Struct({
                              thickness: Schema.optionalKey(Schema.Number),
                              color: Schema.optionalKey(Schema.String),
                              roundeness: Schema.optionalKey(
                                Schema.Literals(['none', 'medium', 'large', 'custom']),
                              ),
                              customRoundeness: Schema.optionalKey(Schema.Number),
                              opacity: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isGreaterThanOrEqualTo(0),
                                  Schema.isLessThanOrEqualTo(1),
                                ),
                              ),
                            }),
                          ),
                        }),
                      ),
                      hostAvatar: Schema.optionalKey(
                        Schema.Struct({
                          isEnabled: Schema.optionalKey(Schema.Boolean),
                          url: Schema.optionalKey(Schema.String),
                        }),
                      ),
                      guestAvatar: Schema.optionalKey(
                        Schema.Struct({
                          isEnabled: Schema.optionalKey(Schema.Boolean),
                          url: Schema.optionalKey(Schema.String),
                        }),
                      ),
                      hostBubbles: Schema.optionalKey(
                        Schema.Struct({
                          backgroundColor: Schema.optionalKey(Schema.String),
                          color: Schema.optionalKey(Schema.String),
                          blur: Schema.optionalKey(Schema.Number),
                          opacity: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(1),
                            ),
                          ),
                          shadow: Schema.optionalKey(
                            Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          ),
                          border: Schema.optionalKey(
                            Schema.Struct({
                              thickness: Schema.optionalKey(Schema.Number),
                              color: Schema.optionalKey(Schema.String),
                              roundeness: Schema.optionalKey(
                                Schema.Literals(['none', 'medium', 'large', 'custom']),
                              ),
                              customRoundeness: Schema.optionalKey(Schema.Number),
                              opacity: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isGreaterThanOrEqualTo(0),
                                  Schema.isLessThanOrEqualTo(1),
                                ),
                              ),
                            }),
                          ),
                        }),
                      ),
                      guestBubbles: Schema.optionalKey(
                        Schema.Struct({
                          backgroundColor: Schema.optionalKey(Schema.String),
                          color: Schema.optionalKey(Schema.String),
                          blur: Schema.optionalKey(Schema.Number),
                          opacity: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(1),
                            ),
                          ),
                          shadow: Schema.optionalKey(
                            Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          ),
                          border: Schema.optionalKey(
                            Schema.Struct({
                              thickness: Schema.optionalKey(Schema.Number),
                              color: Schema.optionalKey(Schema.String),
                              roundeness: Schema.optionalKey(
                                Schema.Literals(['none', 'medium', 'large', 'custom']),
                              ),
                              customRoundeness: Schema.optionalKey(Schema.Number),
                              opacity: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isGreaterThanOrEqualTo(0),
                                  Schema.isLessThanOrEqualTo(1),
                                ),
                              ),
                            }),
                          ),
                        }),
                      ),
                      buttons: Schema.optionalKey(
                        Schema.Struct({
                          backgroundColor: Schema.optionalKey(Schema.String),
                          color: Schema.optionalKey(Schema.String),
                          blur: Schema.optionalKey(Schema.Number),
                          opacity: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(1),
                            ),
                          ),
                          shadow: Schema.optionalKey(
                            Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          ),
                          border: Schema.optionalKey(
                            Schema.Struct({
                              thickness: Schema.optionalKey(Schema.Number),
                              color: Schema.optionalKey(Schema.String),
                              roundeness: Schema.optionalKey(
                                Schema.Literals(['none', 'medium', 'large', 'custom']),
                              ),
                              customRoundeness: Schema.optionalKey(Schema.Number),
                              opacity: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isGreaterThanOrEqualTo(0),
                                  Schema.isLessThanOrEqualTo(1),
                                ),
                              ),
                            }),
                          ),
                        }),
                      ),
                      inputs: Schema.optionalKey(
                        Schema.Struct({
                          backgroundColor: Schema.optionalKey(Schema.String),
                          color: Schema.optionalKey(Schema.String),
                          blur: Schema.optionalKey(Schema.Number),
                          opacity: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(1),
                            ),
                          ),
                          shadow: Schema.optionalKey(
                            Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          ),
                          border: Schema.optionalKey(
                            Schema.Struct({
                              thickness: Schema.optionalKey(Schema.Number),
                              color: Schema.optionalKey(Schema.String),
                              roundeness: Schema.optionalKey(
                                Schema.Literals(['none', 'medium', 'large', 'custom']),
                              ),
                              customRoundeness: Schema.optionalKey(Schema.Number),
                              opacity: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isGreaterThanOrEqualTo(0),
                                  Schema.isLessThanOrEqualTo(1),
                                ),
                              ),
                            }),
                          ),
                          placeholderColor: Schema.optionalKey(Schema.String),
                        }),
                      ),
                      roundness: Schema.optionalKey(
                        Schema.Literals(['none', 'medium', 'large']).annotate({
                          description: 'Deprecated, use `container.border.roundeness` instead',
                        }),
                      ),
                      buttonsInput: Schema.optionalKey(
                        Schema.Struct({
                          layout: Schema.optionalKey(Schema.Literals(['wrap', 'vertical'])),
                        }),
                      ),
                    }),
                  ),
                  customCss: Schema.optionalKey(Schema.String),
                }),
                settings: Schema.Struct({
                  general: Schema.optionalKey(
                    Schema.Struct({
                      isBrandingEnabled: Schema.optionalKey(Schema.Boolean),
                      isTypingEmulationEnabled: Schema.optionalKey(Schema.Boolean),
                      isInputPrefillEnabled: Schema.optionalKey(Schema.Boolean),
                      isHideQueryParamsEnabled: Schema.optionalKey(Schema.Boolean),
                      isNewResultOnRefreshEnabled: Schema.optionalKey(Schema.Boolean),
                      rememberUser: Schema.optionalKey(
                        Schema.Struct({
                          isEnabled: Schema.optionalKey(Schema.Boolean),
                          storage: Schema.optionalKey(Schema.Literals(['session', 'local'])),
                        }),
                      ),
                      systemMessages: Schema.optionalKey(
                        Schema.Struct({
                          invalidMessage: Schema.optionalKey(Schema.String),
                          botClosed: Schema.optionalKey(Schema.String),
                          networkErrorTitle: Schema.optionalKey(Schema.String),
                          networkErrorMessage: Schema.optionalKey(Schema.String),
                          popupBlockedTitle: Schema.optionalKey(Schema.String),
                          popupBlockedDescription: Schema.optionalKey(Schema.String),
                          popupBlockedButtonLabel: Schema.optionalKey(Schema.String),
                          fileUploadError: Schema.optionalKey(Schema.String),
                          fileUploadSizeError: Schema.optionalKey(Schema.String),
                          whatsAppPictureChoiceSelectLabel: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    }),
                  ),
                  typingEmulation: Schema.optionalKey(
                    Schema.Struct({
                      enabled: Schema.optionalKey(Schema.Boolean),
                      speed: Schema.optionalKey(Schema.Number),
                      maxDelay: Schema.optionalKey(Schema.Number),
                      delayBetweenBubbles: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isGreaterThanOrEqualTo(0),
                          Schema.isLessThanOrEqualTo(5),
                        ),
                      ),
                      isDisabledOnFirstMessage: Schema.optionalKey(Schema.Boolean),
                    }),
                  ),
                  metadata: Schema.optionalKey(
                    Schema.Struct({
                      title: Schema.optionalKey(Schema.String),
                      description: Schema.optionalKey(Schema.String),
                      imageUrl: Schema.optionalKey(Schema.String),
                      favIconUrl: Schema.optionalKey(Schema.String),
                      customHeadCode: Schema.optionalKey(Schema.String),
                      googleTagManagerId: Schema.optionalKey(Schema.String),
                      allowIndexing: Schema.optionalKey(Schema.Boolean),
                    }),
                  ),
                  whatsApp: Schema.optionalKey(
                    Schema.Struct({
                      isEnabled: Schema.optionalKey(Schema.Boolean),
                      startCondition: Schema.optionalKey(
                        Schema.Struct({
                          logicalOperator: Schema.optionalKey(Schema.Literals(['OR', 'AND'])),
                          comparisons: Schema.Array(
                            Schema.Struct({
                              id: Schema.String,
                              comparisonOperator: Schema.optionalKey(
                                Schema.Literals([
                                  'Equal to',
                                  'Not equal',
                                  'Contains',
                                  'Does not contain',
                                  'Greater than',
                                  'Greater or equal to',
                                  'Less than',
                                  'Less or equal to',
                                  'Is set',
                                  'Is empty',
                                  'Starts with',
                                  'Ends with',
                                  'Matches regex',
                                  'Does not match regex',
                                ]),
                              ),
                              value: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        }),
                      ),
                      sessionExpiryTimeout: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isGreaterThanOrEqualTo(0.01),
                          Schema.isLessThanOrEqualTo(48),
                        ).annotate({
                          description: 'Expiration delay in hours after latest interaction',
                        }),
                      ),
                      errorAndMarketingStatusWebhookForwardUrl: Schema.optionalKey(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                      isWebhookForwardingEnabled: Schema.optionalKey(Schema.Boolean),
                      webhookForwardingEventTypes: Schema.optionalKey(
                        Schema.Array(
                          Schema.Literals(['all', 'errorStatuses', 'marketingStatuses']),
                        ),
                      ),
                    }),
                  ),
                  publicShare: Schema.optionalKey(
                    Schema.Struct({ isEnabled: Schema.optionalKey(Schema.Boolean) }),
                  ),
                  security: Schema.optionalKey(
                    Schema.Struct({
                      allowedOrigins: Schema.optionalKey(Schema.Array(Schema.String)),
                    }),
                  ),
                }),
                icon: Schema.Union([Schema.String, Schema.Null]),
                folderId: Schema.Union([Schema.String, Schema.Null]),
                resultsTablePreferences: Schema.optionalKey(
                  Schema.Union([
                    Schema.Struct({
                      columnsOrder: Schema.Array(Schema.String),
                      columnsVisibility: Schema.Record(Schema.String, Schema.Boolean),
                      columnsWidth: Schema.Record(Schema.String, Schema.Number),
                    }),
                    Schema.Null,
                  ]),
                ),
                selectedThemeTemplateId: Schema.optionalKey(
                  Schema.Union([Schema.String, Schema.Null]),
                ),
                workspaceId: Schema.optionalKey(Schema.String),
                id: Schema.optionalKey(Schema.String),
              }),
            ]),
          ),
          templateSlug: Schema.optionalKey(Schema.String),
          folderId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          fromTemplate: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          typebot: Schema.Struct({
            version: Schema.Literals(['6', '6.1']),
            id: Schema.String,
            name: Schema.String,
            events: Schema.Tuple([
              Schema.Struct({
                id: Schema.String,
                outgoingEdgeId: Schema.optionalKey(Schema.String),
                graphCoordinates: Schema.Struct({ x: Schema.Number, y: Schema.Number }),
                type: Schema.Literal('start'),
              }),
            ]),
            groups: Schema.Array(
              Schema.Struct({
                id: Schema.String,
                title: Schema.String,
                graphCoordinates: Schema.Struct({ x: Schema.Number, y: Schema.Number }),
                blocks: Schema.Array(
                  Schema.Union([
                    StartSchema,
                    Schema.Union([
                      Schema.Struct({
                        id: Schema.String,
                        outgoingEdgeId: Schema.optionalKey(Schema.String),
                        type: Schema.Literal('text'),
                        content: Schema.optionalKey(
                          Schema.Struct({
                            html: Schema.optionalKey(Schema.String),
                            richText: Schema.optionalKey(
                              Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                            ),
                            plainText: Schema.optionalKey(Schema.String),
                          }),
                        ),
                      }),
                      ImageSchema,
                      Schema.Struct({
                        id: Schema.String,
                        outgoingEdgeId: Schema.optionalKey(Schema.String),
                        type: Schema.Literal('video'),
                        content: Schema.optionalKey(
                          Schema.Struct({
                            url: Schema.optionalKey(Schema.String),
                            id: Schema.optionalKey(Schema.String),
                            type: Schema.optionalKey(
                              Schema.Literals(['url', 'youtube', 'vimeo', 'tiktok', 'gumlet']),
                            ),
                            height: Schema.optionalKey(Schema.Unknown),
                            aspectRatio: Schema.optionalKey(Schema.String),
                            maxWidth: Schema.optionalKey(Schema.String),
                            queryParamsStr: Schema.optionalKey(Schema.String),
                            areControlsDisplayed: Schema.optionalKey(Schema.Boolean),
                            isAutoplayEnabled: Schema.optionalKey(Schema.Boolean),
                          }),
                        ),
                      }),
                      Schema.Struct({
                        id: Schema.String,
                        outgoingEdgeId: Schema.optionalKey(Schema.String),
                        type: Schema.Literal('embed'),
                        content: Schema.optionalKey(
                          Schema.Struct({
                            url: Schema.optionalKey(Schema.String),
                            height: Schema.optionalKey(Schema.Unknown),
                            waitForEvent: Schema.optionalKey(
                              Schema.Struct({
                                isEnabled: Schema.optionalKey(Schema.Boolean),
                                name: Schema.optionalKey(Schema.String),
                                saveDataInVariableId: Schema.optionalKey(Schema.String),
                              }),
                            ),
                          }),
                        ),
                      }),
                      AudioSchema,
                    ]),
                    Schema.Union([
                      TextInputSchema,
                      EmailInputSchema,
                      Schema.Struct({
                        id: Schema.String,
                        outgoingEdgeId: Schema.optionalKey(Schema.String),
                        type: Schema.Literal('number input'),
                        options: Schema.optionalKey(
                          Schema.Struct({
                            variableId: Schema.optionalKey(Schema.String),
                            labels: Schema.optionalKey(
                              Schema.Struct({
                                placeholder: Schema.optionalKey(Schema.String),
                                button: Schema.optionalKey(Schema.String),
                              }),
                            ),
                            min: Schema.optionalKey(Schema.Unknown),
                            max: Schema.optionalKey(Schema.Unknown),
                            step: Schema.optionalKey(Schema.Unknown),
                            locale: Schema.optionalKey(
                              Schema.String.check(Schema.isPattern(/^[a-z]{2}(-[A-Z]{2})?$/)),
                            ),
                            style: Schema.optionalKey(
                              Schema.Literals(['decimal', 'currency', 'percent', 'unit']),
                            ),
                            currency: Schema.optionalKey(Schema.String),
                            unit: Schema.optionalKey(
                              Schema.Literals([
                                'acre',
                                'bit',
                                'byte',
                                'celsius',
                                'centimeter',
                                'day',
                                'degree',
                                'fahrenheit',
                                'fluid-ounce',
                                'foot',
                                'gallon',
                                'gigabit',
                                'gigabyte',
                                'gram',
                                'hectare',
                                'hour',
                                'inch',
                                'kilobit',
                                'kilobyte',
                                'kilogram',
                                'kilometer',
                                'liter',
                                'megabit',
                                'megabyte',
                                'meter',
                                'microsecond',
                                'mile',
                                'mile-scandinavian',
                                'milliliter',
                                'millimeter',
                                'millisecond',
                                'minute',
                                'month',
                                'nanosecond',
                                'ounce',
                                'percent',
                                'petabyte',
                                'pound',
                                'second',
                                'stone',
                                'terabit',
                                'terabyte',
                                'week',
                                'yard',
                                'year',
                              ]),
                            ),
                          }),
                        ),
                      }),
                      UrlInputSchema,
                      PhoneNumberInputSchema,
                      DateInputSchema,
                      TimeInputSchema,
                      PaymentInputSchema,
                      Schema.Struct({
                        id: Schema.String,
                        outgoingEdgeId: Schema.optionalKey(Schema.String),
                        type: Schema.Literal('rating input'),
                        options: Schema.optionalKey(
                          Schema.Struct({
                            variableId: Schema.optionalKey(Schema.String),
                            buttonType: Schema.optionalKey(
                              Schema.Union([Schema.Literal('Icons'), Schema.Literal('Numbers')]),
                            ),
                            length: Schema.optionalKey(Schema.Number),
                            startsAt: Schema.optionalKey(Schema.Unknown),
                            labels: Schema.optionalKey(
                              Schema.Struct({
                                left: Schema.optionalKey(Schema.String),
                                right: Schema.optionalKey(Schema.String),
                                button: Schema.optionalKey(Schema.String),
                              }),
                            ),
                            customIcon: Schema.optionalKey(
                              Schema.Struct({
                                isEnabled: Schema.optionalKey(Schema.Boolean),
                                svg: Schema.optionalKey(Schema.String),
                              }),
                            ),
                            isOneClickSubmitEnabled: Schema.optionalKey(Schema.Boolean),
                          }),
                        ),
                      }),
                      CardsSchema,
                      ChoiceInputSchema,
                      FileInputSchema,
                      PictureChoiceInputSchema,
                    ]),
                    Schema.Union([
                      CodeSchema,
                      RedirectSchema,
                      SetVariableSchema,
                      TypebotLinkSchema,
                      WaitSchema,
                      JumpSchema,
                      ReturnSchema,
                      ConditionSchema,
                      AbTestSchema,
                      WebhookSchema,
                    ]),
                    Schema.Union([
                      ChatwootSchema,
                      Schema.Struct({
                        id: Schema.String,
                        outgoingEdgeId: Schema.optionalKey(Schema.String),
                        type: Schema.Literal('Google Analytics'),
                        options: Schema.optionalKey(
                          Schema.Struct({
                            trackingId: Schema.optionalKey(Schema.String),
                            category: Schema.optionalKey(Schema.String),
                            action: Schema.optionalKey(Schema.String),
                            label: Schema.optionalKey(Schema.String),
                            value: Schema.optionalKey(Schema.Unknown),
                            sendTo: Schema.optionalKey(Schema.String),
                          }),
                        ),
                      }),
                      Schema.Struct({
                        id: Schema.String,
                        outgoingEdgeId: Schema.optionalKey(Schema.String),
                        type: Schema.Literal('OpenAI'),
                        options: Schema.optionalKey(
                          Schema.Union([
                            Schema.Struct({
                              task: Schema.optionalKey(Schema.Unknown),
                              credentialsId: Schema.optionalKey(Schema.String),
                              baseUrl: Schema.optionalKey(Schema.String),
                              apiVersion: Schema.optionalKey(Schema.String),
                            }),
                            Schema.Struct({
                              task: Schema.Literal('Create chat completion'),
                              model: Schema.optionalKey(Schema.String),
                              messages: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                              advancedSettings: Schema.optionalKey(
                                Schema.Struct({ temperature: Schema.optionalKey(Schema.Unknown) }),
                              ),
                              responseMapping: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                              credentialsId: Schema.optionalKey(Schema.String),
                              baseUrl: Schema.optionalKey(Schema.String),
                              apiVersion: Schema.optionalKey(Schema.String),
                            }),
                            CreateImageSchema,
                            CreateSpeechSchema,
                          ]),
                        ),
                      }),
                      EmailSchema,
                      PixelSchema,
                      GoogleSheetsSchema,
                      MakeComSchema,
                      PabblySchema,
                      Schema.Struct({
                        id: Schema.String,
                        outgoingEdgeId: Schema.optionalKey(Schema.String),
                        type: Schema.Literal('Webhook').annotate({
                          description: 'Legacy name for HTTP Request block',
                        }),
                        options: Schema.optionalKey(
                          Schema.Struct({
                            variablesForTest: Schema.optionalKey(
                              Schema.Array(
                                Schema.Struct({
                                  id: Schema.optionalKey(Schema.Unknown),
                                  variableId: Schema.optionalKey(Schema.Unknown),
                                  value: Schema.optionalKey(Schema.Unknown),
                                }),
                              ),
                            ),
                            responseVariableMapping: Schema.optionalKey(
                              Schema.Array(
                                Schema.Struct({
                                  id: Schema.optionalKey(Schema.Unknown),
                                  variableId: Schema.optionalKey(Schema.Unknown),
                                  bodyPath: Schema.optionalKey(Schema.Unknown),
                                }),
                              ),
                            ),
                            isCustomBody: Schema.optionalKey(Schema.Boolean),
                            isExecutedOnClient: Schema.optionalKey(Schema.Boolean),
                            webhook: Schema.optionalKey(
                              Schema.Struct({
                                queryParams: Schema.optionalKey(
                                  Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                                ),
                                headers: Schema.optionalKey(
                                  Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                                ),
                                method: Schema.optionalKey(
                                  Schema.Literals([
                                    'POST',
                                    'GET',
                                    'PUT',
                                    'DELETE',
                                    'PATCH',
                                    'HEAD',
                                    'CONNECT',
                                    'OPTIONS',
                                    'TRACE',
                                  ]),
                                ),
                                url: Schema.optionalKey(Schema.String),
                                body: Schema.optionalKey(Schema.String),
                              }),
                            ),
                            timeout: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isGreaterThanOrEqualTo(1),
                                Schema.isLessThanOrEqualTo(120),
                              ),
                            ),
                            proxyCredentialsId: Schema.optionalKey(Schema.String),
                          }),
                        ),
                      }),
                      ZapierSchema,
                    ]),
                    Schema.Union([
                      Schema.Struct({
                        id: Schema.String,
                        outgoingEdgeId: Schema.optionalKey(Schema.String),
                        type: Schema.Literal('openai'),
                        options: Schema.optionalKey(
                          Schema.Union([
                            Schema.Struct({
                              baseUrl: Schema.optionalKey(Schema.String),
                              apiVersion: Schema.optionalKey(Schema.String),
                              credentialsId: Schema.optionalKey(Schema.String),
                              action: Schema.optionalKey(Schema.Unknown),
                            }),
                            Schema.Struct({
                              baseUrl: Schema.optionalKey(Schema.String),
                              apiVersion: Schema.optionalKey(Schema.String),
                              credentialsId: Schema.optionalKey(Schema.String),
                              action: Schema.Literal('Create chat completion'),
                              model: Schema.optionalKey(Schema.String),
                              messages: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                              tools: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                              temperature: Schema.optionalKey(Schema.Unknown),
                              responseMapping: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                            }),
                            AskAssistantSchema,
                            Schema.Struct({
                              baseUrl: Schema.optionalKey(Schema.String),
                              apiVersion: Schema.optionalKey(Schema.String),
                              credentialsId: Schema.optionalKey(Schema.String),
                              action: Schema.Literal('Ask Model'),
                              model: Schema.optionalKey(Schema.String),
                              message: Schema.optionalKey(Schema.String),
                              instructions: Schema.optionalKey(Schema.String),
                              responseIdVariableId: Schema.optionalKey(Schema.String),
                              fileSearchVectorStoreIds: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                              fileSearchMaxNumResults: Schema.optionalKey(Schema.Unknown),
                              fileSearchScoreThreshold: Schema.optionalKey(Schema.Unknown),
                              webSearchEnabled: Schema.optionalKey(Schema.Boolean),
                              codeInterpreterEnabled: Schema.optionalKey(Schema.Boolean),
                              functions: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                              temperature: Schema.optionalKey(Schema.Unknown),
                              responseMapping: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                            }),
                            Schema.Struct({
                              baseUrl: Schema.optionalKey(Schema.String),
                              apiVersion: Schema.optionalKey(Schema.String),
                              credentialsId: Schema.optionalKey(Schema.String),
                              action: Schema.Literal('Generate variables'),
                              model: Schema.optionalKey(Schema.String),
                              prompt: Schema.optionalKey(Schema.String),
                              variablesToExtract: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                            }),
                            Schema.Struct({
                              baseUrl: Schema.optionalKey(Schema.String),
                              apiVersion: Schema.optionalKey(Schema.String),
                              credentialsId: Schema.optionalKey(Schema.String),
                              action: Schema.Literal('Create speech'),
                              model: Schema.optionalKey(Schema.String),
                              input: Schema.optionalKey(Schema.String),
                              instructions: Schema.optionalKey(Schema.String),
                              voice: Schema.optionalKey(
                                Schema.Literals([
                                  'alloy',
                                  'echo',
                                  'fable',
                                  'onyx',
                                  'nova',
                                  'shimmer',
                                ]),
                              ),
                              saveUrlInVariableId: Schema.optionalKey(Schema.String),
                            }),
                            CreateTranscriptionSchema,
                          ]),
                        ),
                      }),
                      CalComSchema,
                      ChatNodeSchema,
                      QrCodeSchema,
                      Schema.Struct({
                        id: Schema.String,
                        outgoingEdgeId: Schema.optionalKey(Schema.String),
                        type: Schema.Literal('dify-ai'),
                        options: Schema.optionalKey(
                          Schema.Union([
                            Schema.Struct({
                              credentialsId: Schema.optionalKey(Schema.String),
                              action: Schema.optionalKey(Schema.Unknown),
                            }),
                            Schema.Struct({
                              credentialsId: Schema.optionalKey(Schema.String),
                              action: Schema.Literal('Create Chat Message'),
                              query: Schema.optionalKey(Schema.String),
                              conversationVariableId: Schema.optionalKey(Schema.String),
                              user: Schema.optionalKey(Schema.String),
                              inputs: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                              responseMapping: Schema.optionalKey(Schema.Unknown),
                            }),
                            QueryKnowledgeBaseSchema,
                          ]),
                        ),
                      }),
                      Schema.Struct({
                        id: Schema.String,
                        outgoingEdgeId: Schema.optionalKey(Schema.String),
                        type: Schema.Literal('mistral'),
                        options: Schema.optionalKey(
                          Schema.Union([
                            Schema.Struct({
                              credentialsId: Schema.optionalKey(Schema.String),
                              action: Schema.optionalKey(Schema.Unknown),
                            }),
                            Schema.Struct({
                              credentialsId: Schema.optionalKey(Schema.String),
                              action: Schema.Literal('Create chat completion'),
                              model: Schema.optionalKey(Schema.String),
                              messages: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                              tools: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                              temperature: Schema.optionalKey(Schema.Unknown),
                              responseMapping: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                            }),
                            Schema.Struct({
                              credentialsId: Schema.optionalKey(Schema.String),
                              action: Schema.Literal('Generate variables'),
                              model: Schema.optionalKey(Schema.String),
                              prompt: Schema.optionalKey(Schema.String),
                              variablesToExtract: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                            }),
                          ]),
                        ),
                      }),
                      ElevenlabsSchema,
                      Schema.Struct({
                        id: Schema.String,
                        outgoingEdgeId: Schema.optionalKey(Schema.String),
                        type: Schema.Literal('anthropic'),
                        options: Schema.optionalKey(
                          Schema.Union([
                            Schema.Struct({
                              credentialsId: Schema.optionalKey(Schema.String),
                              action: Schema.optionalKey(Schema.Unknown),
                            }),
                            Schema.Struct({
                              credentialsId: Schema.optionalKey(Schema.String),
                              action: Schema.Literal('Create Chat Message'),
                              model: Schema.optionalKey(Schema.String),
                              messages: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                              tools: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                              systemMessage: Schema.optionalKey(Schema.String),
                              temperature: Schema.optionalKey(Schema.Unknown),
                              maxTokens: Schema.optionalKey(Schema.Unknown),
                              responseMapping: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                            }),
                            Schema.Struct({
                              credentialsId: Schema.optionalKey(Schema.String),
                              action: Schema.Literal('Generate variables'),
                              model: Schema.optionalKey(Schema.String),
                              prompt: Schema.optionalKey(Schema.String),
                              variablesToExtract: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                            }),
                          ]),
                        ),
                      }),
                      Schema.Struct({
                        id: Schema.String,
                        outgoingEdgeId: Schema.optionalKey(Schema.String),
                        type: Schema.Literal('together-ai'),
                        options: Schema.optionalKey(
                          Schema.Union([
                            Schema.Struct({
                              credentialsId: Schema.optionalKey(Schema.String),
                              action: Schema.optionalKey(Schema.Unknown),
                            }),
                            Schema.Struct({
                              credentialsId: Schema.optionalKey(Schema.String),
                              action: Schema.Literal('Create chat completion'),
                              model: Schema.optionalKey(Schema.String),
                              messages: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                              tools: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                              temperature: Schema.optionalKey(Schema.Unknown),
                              responseMapping: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                            }),
                          ]),
                        ),
                      }),
                      Schema.Struct({
                        id: Schema.String,
                        outgoingEdgeId: Schema.optionalKey(Schema.String),
                        type: Schema.Literal('open-router'),
                        options: Schema.optionalKey(
                          Schema.Union([
                            Schema.Struct({
                              credentialsId: Schema.optionalKey(Schema.String),
                              action: Schema.optionalKey(Schema.Unknown),
                            }),
                            Schema.Struct({
                              credentialsId: Schema.optionalKey(Schema.String),
                              action: Schema.Literal('Create chat completion'),
                              model: Schema.optionalKey(Schema.String),
                              messages: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                              tools: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                              temperature: Schema.optionalKey(Schema.Unknown),
                              responseMapping: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                            }),
                          ]),
                        ),
                      }),
                      NocodbSchema,
                      SegmentSchema,
                      Schema.Struct({
                        id: Schema.String,
                        outgoingEdgeId: Schema.optionalKey(Schema.String),
                        type: Schema.Literal('groq'),
                        options: Schema.optionalKey(
                          Schema.Union([
                            Schema.Struct({
                              credentialsId: Schema.optionalKey(Schema.String),
                              action: Schema.optionalKey(Schema.Unknown),
                            }),
                            Schema.Struct({
                              credentialsId: Schema.optionalKey(Schema.String),
                              action: Schema.Literal('Create chat completion'),
                              model: Schema.optionalKey(Schema.String),
                              messages: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                              tools: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                              temperature: Schema.optionalKey(Schema.Unknown),
                              responseMapping: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                            }),
                          ]),
                        ),
                      }),
                      ZendeskSchema,
                      PosthogSchema,
                      Schema.Struct({
                        id: Schema.String,
                        outgoingEdgeId: Schema.optionalKey(Schema.String),
                        type: Schema.Literal('perplexity'),
                        options: Schema.optionalKey(
                          Schema.Union([
                            Schema.Struct({
                              credentialsId: Schema.optionalKey(Schema.String),
                              action: Schema.optionalKey(Schema.Unknown),
                            }),
                            Schema.Struct({
                              credentialsId: Schema.optionalKey(Schema.String),
                              action: Schema.Literal('Create chat completion'),
                              model: Schema.optionalKey(Schema.String),
                              messages: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                              tools: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                              temperature: Schema.optionalKey(Schema.Unknown),
                              responseMapping: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                            }),
                          ]),
                        ),
                      }),
                      Schema.Struct({
                        id: Schema.String,
                        outgoingEdgeId: Schema.optionalKey(Schema.String),
                        type: Schema.Literal('deepseek'),
                        options: Schema.optionalKey(
                          Schema.Union([
                            Schema.Struct({
                              credentialsId: Schema.optionalKey(Schema.String),
                              action: Schema.optionalKey(Schema.Unknown),
                            }),
                            Schema.Struct({
                              credentialsId: Schema.optionalKey(Schema.String),
                              action: Schema.Literal('Create chat completion'),
                              model: Schema.optionalKey(Schema.String),
                              messages: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                              tools: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                              temperature: Schema.optionalKey(Schema.Unknown),
                              responseMapping: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                            }),
                          ]),
                        ),
                      }),
                      Schema.Struct({
                        id: Schema.String,
                        outgoingEdgeId: Schema.optionalKey(Schema.String),
                        type: Schema.Literal('blink'),
                        options: Schema.optionalKey(
                          Schema.Union([
                            Schema.Struct({
                              credentialsId: Schema.optionalKey(Schema.String),
                              action: Schema.optionalKey(Schema.Unknown),
                            }),
                            GetUsersSchema,
                            Schema.Struct({
                              credentialsId: Schema.optionalKey(Schema.String),
                              action: Schema.Literal('Send Feed Event'),
                              categoryId: Schema.optionalKey(Schema.String),
                              ribbonColor: Schema.optionalKey(Schema.String),
                              sections: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                              allowComments: Schema.optionalKey(Schema.Boolean),
                              allowReactions: Schema.optionalKey(Schema.Boolean),
                              userIds: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                              groupIds: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                              pushNotification: Schema.optionalKey(
                                Schema.Struct({
                                  title: Schema.optionalKey(Schema.Unknown),
                                  text: Schema.optionalKey(Schema.Unknown),
                                }),
                              ),
                              responseMapping: Schema.optionalKey(
                                Schema.Array(Schema.Union([Schema.Unknown, Schema.Null])),
                              ),
                            }),
                            SendChatMessageSchema,
                            Schema.Struct({
                              credentialsId: Schema.optionalKey(Schema.String),
                              action: Schema.Literal('Redirect'),
                              url: Schema.optionalKey(Schema.String),
                            }),
                          ]),
                        ),
                      }),
                      GmailSchema,
                    ]),
                  ]),
                ),
              }),
            ),
            edges: Schema.Array(
              Schema.Struct({
                id: Schema.String,
                from: Schema.Union([
                  Schema.Struct({
                    blockId: Schema.String,
                    itemId: Schema.optionalKey(Schema.String),
                    pathId: Schema.optionalKey(Schema.String),
                  }),
                  Schema.Struct({ eventId: Schema.String }),
                ]),
                to: Schema.Struct({
                  groupId: Schema.String,
                  blockId: Schema.optionalKey(Schema.String),
                }),
              }),
            ),
            variables: Schema.Array(
              Schema.Struct({
                id: Schema.String,
                name: Schema.String,
                isSessionVariable: Schema.optionalKey(Schema.Boolean),
                value: Schema.optionalKey(
                  Schema.Union([
                    Schema.Union([
                      Schema.String,
                      Schema.Array(Schema.Union([Schema.String, Schema.Null])),
                    ]),
                    Schema.Null,
                  ]),
                ),
              }),
            ),
            theme: Schema.Struct({
              general: Schema.optionalKey(
                Schema.Struct({
                  font: Schema.optionalKey(
                    Schema.Union([
                      Schema.String,
                      Schema.Union([
                        GoogleSchema,
                        Schema.Struct({
                          type: Schema.Literal('Custom'),
                          family: Schema.optionalKey(Schema.String),
                          css: Schema.optionalKey(Schema.String),
                          url: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Deprecated, use `css` instead',
                            }),
                          ),
                        }),
                      ]),
                    ]),
                  ),
                  background: Schema.optionalKey(
                    Schema.Struct({
                      type: Schema.optionalKey(Schema.Literals(['Color', 'Image', 'None'])),
                      content: Schema.optionalKey(Schema.String),
                    }),
                  ),
                  progressBar: Schema.optionalKey(
                    Schema.Struct({
                      isEnabled: Schema.optionalKey(Schema.Boolean),
                      color: Schema.optionalKey(Schema.String),
                      backgroundColor: Schema.optionalKey(Schema.String),
                      placement: Schema.optionalKey(Schema.Literals(['Top', 'Bottom'])),
                      thickness: Schema.optionalKey(Schema.Number),
                      position: Schema.optionalKey(Schema.Literals(['fixed', 'absolute'])),
                    }),
                  ),
                }),
              ),
              chat: Schema.optionalKey(
                Schema.Struct({
                  container: Schema.optionalKey(
                    Schema.Struct({
                      maxWidth: Schema.optionalKey(Schema.String),
                      maxHeight: Schema.optionalKey(Schema.String),
                      backgroundColor: Schema.optionalKey(Schema.String),
                      color: Schema.optionalKey(Schema.String),
                      blur: Schema.optionalKey(Schema.Number),
                      opacity: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isGreaterThanOrEqualTo(0),
                          Schema.isLessThanOrEqualTo(1),
                        ),
                      ),
                      shadow: Schema.optionalKey(
                        Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                      ),
                      border: Schema.optionalKey(
                        Schema.Struct({
                          thickness: Schema.optionalKey(Schema.Number),
                          color: Schema.optionalKey(Schema.String),
                          roundeness: Schema.optionalKey(
                            Schema.Literals(['none', 'medium', 'large', 'custom']),
                          ),
                          customRoundeness: Schema.optionalKey(Schema.Number),
                          opacity: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(1),
                            ),
                          ),
                        }),
                      ),
                    }),
                  ),
                  hostAvatar: Schema.optionalKey(
                    Schema.Struct({
                      isEnabled: Schema.optionalKey(Schema.Boolean),
                      url: Schema.optionalKey(Schema.String),
                    }),
                  ),
                  guestAvatar: Schema.optionalKey(
                    Schema.Struct({
                      isEnabled: Schema.optionalKey(Schema.Boolean),
                      url: Schema.optionalKey(Schema.String),
                    }),
                  ),
                  hostBubbles: Schema.optionalKey(
                    Schema.Struct({
                      backgroundColor: Schema.optionalKey(Schema.String),
                      color: Schema.optionalKey(Schema.String),
                      blur: Schema.optionalKey(Schema.Number),
                      opacity: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isGreaterThanOrEqualTo(0),
                          Schema.isLessThanOrEqualTo(1),
                        ),
                      ),
                      shadow: Schema.optionalKey(
                        Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                      ),
                      border: Schema.optionalKey(
                        Schema.Struct({
                          thickness: Schema.optionalKey(Schema.Number),
                          color: Schema.optionalKey(Schema.String),
                          roundeness: Schema.optionalKey(
                            Schema.Literals(['none', 'medium', 'large', 'custom']),
                          ),
                          customRoundeness: Schema.optionalKey(Schema.Number),
                          opacity: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(1),
                            ),
                          ),
                        }),
                      ),
                    }),
                  ),
                  guestBubbles: Schema.optionalKey(
                    Schema.Struct({
                      backgroundColor: Schema.optionalKey(Schema.String),
                      color: Schema.optionalKey(Schema.String),
                      blur: Schema.optionalKey(Schema.Number),
                      opacity: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isGreaterThanOrEqualTo(0),
                          Schema.isLessThanOrEqualTo(1),
                        ),
                      ),
                      shadow: Schema.optionalKey(
                        Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                      ),
                      border: Schema.optionalKey(
                        Schema.Struct({
                          thickness: Schema.optionalKey(Schema.Number),
                          color: Schema.optionalKey(Schema.String),
                          roundeness: Schema.optionalKey(
                            Schema.Literals(['none', 'medium', 'large', 'custom']),
                          ),
                          customRoundeness: Schema.optionalKey(Schema.Number),
                          opacity: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(1),
                            ),
                          ),
                        }),
                      ),
                    }),
                  ),
                  buttons: Schema.optionalKey(
                    Schema.Struct({
                      backgroundColor: Schema.optionalKey(Schema.String),
                      color: Schema.optionalKey(Schema.String),
                      blur: Schema.optionalKey(Schema.Number),
                      opacity: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isGreaterThanOrEqualTo(0),
                          Schema.isLessThanOrEqualTo(1),
                        ),
                      ),
                      shadow: Schema.optionalKey(
                        Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                      ),
                      border: Schema.optionalKey(
                        Schema.Struct({
                          thickness: Schema.optionalKey(Schema.Number),
                          color: Schema.optionalKey(Schema.String),
                          roundeness: Schema.optionalKey(
                            Schema.Literals(['none', 'medium', 'large', 'custom']),
                          ),
                          customRoundeness: Schema.optionalKey(Schema.Number),
                          opacity: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(1),
                            ),
                          ),
                        }),
                      ),
                    }),
                  ),
                  inputs: Schema.optionalKey(
                    Schema.Struct({
                      backgroundColor: Schema.optionalKey(Schema.String),
                      color: Schema.optionalKey(Schema.String),
                      blur: Schema.optionalKey(Schema.Number),
                      opacity: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isGreaterThanOrEqualTo(0),
                          Schema.isLessThanOrEqualTo(1),
                        ),
                      ),
                      shadow: Schema.optionalKey(
                        Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                      ),
                      border: Schema.optionalKey(
                        Schema.Struct({
                          thickness: Schema.optionalKey(Schema.Number),
                          color: Schema.optionalKey(Schema.String),
                          roundeness: Schema.optionalKey(
                            Schema.Literals(['none', 'medium', 'large', 'custom']),
                          ),
                          customRoundeness: Schema.optionalKey(Schema.Number),
                          opacity: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(1),
                            ),
                          ),
                        }),
                      ),
                      placeholderColor: Schema.optionalKey(Schema.String),
                    }),
                  ),
                  roundness: Schema.optionalKey(
                    Schema.Literals(['none', 'medium', 'large']).annotate({
                      description: 'Deprecated, use `container.border.roundeness` instead',
                    }),
                  ),
                  buttonsInput: Schema.optionalKey(
                    Schema.Struct({
                      layout: Schema.optionalKey(Schema.Literals(['wrap', 'vertical'])),
                    }),
                  ),
                }),
              ),
              customCss: Schema.optionalKey(Schema.String),
            }),
            selectedThemeTemplateId: Schema.Union([Schema.String, Schema.Null]),
            settings: Schema.Struct({
              general: Schema.optionalKey(
                Schema.Struct({
                  isBrandingEnabled: Schema.optionalKey(Schema.Boolean),
                  isTypingEmulationEnabled: Schema.optionalKey(Schema.Boolean),
                  isInputPrefillEnabled: Schema.optionalKey(Schema.Boolean),
                  isHideQueryParamsEnabled: Schema.optionalKey(Schema.Boolean),
                  isNewResultOnRefreshEnabled: Schema.optionalKey(Schema.Boolean),
                  rememberUser: Schema.optionalKey(
                    Schema.Struct({
                      isEnabled: Schema.optionalKey(Schema.Boolean),
                      storage: Schema.optionalKey(Schema.Literals(['session', 'local'])),
                    }),
                  ),
                  systemMessages: Schema.optionalKey(
                    Schema.Struct({
                      invalidMessage: Schema.optionalKey(Schema.String),
                      botClosed: Schema.optionalKey(Schema.String),
                      networkErrorTitle: Schema.optionalKey(Schema.String),
                      networkErrorMessage: Schema.optionalKey(Schema.String),
                      popupBlockedTitle: Schema.optionalKey(Schema.String),
                      popupBlockedDescription: Schema.optionalKey(Schema.String),
                      popupBlockedButtonLabel: Schema.optionalKey(Schema.String),
                      fileUploadError: Schema.optionalKey(Schema.String),
                      fileUploadSizeError: Schema.optionalKey(Schema.String),
                      whatsAppPictureChoiceSelectLabel: Schema.optionalKey(Schema.String),
                    }),
                  ),
                }),
              ),
              typingEmulation: Schema.optionalKey(
                Schema.Struct({
                  enabled: Schema.optionalKey(Schema.Boolean),
                  speed: Schema.optionalKey(Schema.Number),
                  maxDelay: Schema.optionalKey(Schema.Number),
                  delayBetweenBubbles: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isGreaterThanOrEqualTo(0),
                      Schema.isLessThanOrEqualTo(5),
                    ),
                  ),
                  isDisabledOnFirstMessage: Schema.optionalKey(Schema.Boolean),
                }),
              ),
              metadata: Schema.optionalKey(
                Schema.Struct({
                  title: Schema.optionalKey(Schema.String),
                  description: Schema.optionalKey(Schema.String),
                  imageUrl: Schema.optionalKey(Schema.String),
                  favIconUrl: Schema.optionalKey(Schema.String),
                  customHeadCode: Schema.optionalKey(Schema.String),
                  googleTagManagerId: Schema.optionalKey(Schema.String),
                  allowIndexing: Schema.optionalKey(Schema.Boolean),
                }),
              ),
              whatsApp: Schema.optionalKey(Schema.Unknown),
              publicShare: Schema.optionalKey(
                Schema.Struct({ isEnabled: Schema.optionalKey(Schema.Boolean) }),
              ),
              security: Schema.optionalKey(
                Schema.Struct({ allowedOrigins: Schema.optionalKey(Schema.Array(Schema.String)) }),
              ),
            }),
            createdAt: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            updatedAt: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            icon: Schema.Union([Schema.String, Schema.Null]),
            folderId: Schema.Union([Schema.String, Schema.Null]),
            publicId: Schema.Union([Schema.String, Schema.Null]),
            customDomain: Schema.Union([Schema.String, Schema.Null]),
            workspaceId: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
            resultsTablePreferences: Schema.Union([
              Schema.Struct({
                columnsOrder: Schema.Array(Schema.String),
                columnsVisibility: Schema.Record(Schema.String, Schema.Boolean),
                columnsWidth: Schema.Record(Schema.String, Schema.Number),
              }),
              Schema.Null,
            ]),
            isArchived: Schema.Boolean,
            isClosed: Schema.Boolean,
            whatsAppCredentialsId: Schema.Union([Schema.String, Schema.Null]),
            riskLevel: Schema.Union([Schema.Number, Schema.Null]),
            spaceId: Schema.Union([Schema.String, Schema.Null]),
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TypebotsTypebotIdWebhookBlocks: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ typebotId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          webhookBlocks: Schema.Array(
            Schema.Struct({
              id: Schema.String,
              type: Schema.Literals(['Webhook', 'Zapier', 'Make.com', 'Pabbly']),
              label: Schema.String,
              url: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TypebotsTypebotIdWebhookBlocksBlockIdGetResultExample: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ typebotId: Schema.String, blockId: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resultExample: Schema.Record(Schema.String, Schema.Unknown).annotate({
            description: 'Can contain any fields.',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TypebotsTypebotIdWebhookBlocksBlockIdSubscribe: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ typebotId: Schema.String, blockId: Schema.String, url: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, url: Schema.Union([Schema.String, Schema.Null]) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TypebotsTypebotIdWebhookBlocksBlockIdUnsubscribe: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ typebotId: Schema.String, blockId: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, url: Schema.Union([Schema.String, Schema.Null]) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TypebotsTypebotIdResults: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          typebotId: Schema.String.annotate({
            description: "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)",
          }),
          limit: Schema.Number.check(
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(500),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
          cursor: Schema.optionalKey(Schema.Number),
          timeFilter: Schema.Literals([
            'today',
            'last7Days',
            'last30Days',
            'monthToDate',
            'lastMonth',
            'yearToDate',
            'allTime',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('last7Days'))),
          timeZone: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          results: Schema.Array(
            Schema.Struct({
              id: Schema.String,
              createdAt: Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              typebotId: Schema.String,
              variables: Schema.Array(
                Schema.Struct({
                  id: Schema.String,
                  name: Schema.String,
                  isSessionVariable: Schema.optionalKey(Schema.Boolean),
                  value: Schema.Union([
                    Schema.String,
                    Schema.Array(Schema.Union([Schema.String, Schema.Null])),
                  ]),
                }),
              ),
              isCompleted: Schema.Boolean,
              hasStarted: Schema.Union([Schema.Boolean, Schema.Null]),
              isArchived: Schema.Union([Schema.Boolean, Schema.Null]),
              lastChatSessionId: Schema.Union([Schema.String, Schema.Null]),
              answers: Schema.Array(
                Schema.Struct({
                  blockId: Schema.String,
                  content: Schema.String,
                  attachedFileUrls: Schema.optionalKey(Schema.Array(Schema.String)),
                }),
              ),
            }),
          ),
          nextCursor: Schema.optionalKey(Schema.Union([Schema.Number, Schema.Null])),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TypebotsTypebotIdResults: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          typebotId: Schema.String.annotate({
            description: "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)",
          }),
          resultIds: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma separated list of ids. If not provided, all results will be deleted. ⚠️',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Union([Schema.Unknown, Schema.Unknown])))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TypebotsTypebotIdResultsResultId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          typebotId: Schema.String.annotate({
            description: "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)",
          }),
          resultId: Schema.String.annotate({
            description:
              'The `resultId` is returned by the /startChat endpoint or you can find it by listing results with `/results` endpoint',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.Struct({
            id: Schema.String,
            createdAt: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            typebotId: Schema.String,
            variables: Schema.Array(
              Schema.Struct({
                id: Schema.String,
                name: Schema.String,
                isSessionVariable: Schema.optionalKey(Schema.Boolean),
                value: Schema.Union([
                  Schema.String,
                  Schema.Array(Schema.Union([Schema.String, Schema.Null])),
                ]),
              }),
            ),
            isCompleted: Schema.Boolean,
            hasStarted: Schema.Union([Schema.Boolean, Schema.Null]),
            isArchived: Schema.Union([Schema.Boolean, Schema.Null]),
            lastChatSessionId: Schema.Union([Schema.String, Schema.Null]),
            answers: Schema.Array(
              Schema.Struct({
                blockId: Schema.String,
                content: Schema.String,
                attachedFileUrls: Schema.optionalKey(Schema.Array(Schema.String)),
              }),
            ),
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TypebotsTypebotIdResultsResultIdTranscript: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          typebotId: Schema.String.annotate({
            description: "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)",
          }),
          resultId: Schema.String.annotate({
            description:
              'The `resultId` is returned by the /startChat endpoint or you can find it by listing results with `/results` endpoint',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transcript: Schema.Array(
            Schema.Struct({
              role: Schema.Literals(['bot', 'user']),
              type: Schema.Literals(['text', 'image', 'video', 'audio']),
              text: Schema.optionalKey(Schema.String),
              image: Schema.optionalKey(Schema.String),
              video: Schema.optionalKey(Schema.String),
              audio: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TypebotsTypebotIdResultsResultIdLogs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          typebotId: Schema.String.annotate({
            description: "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)",
          }),
          resultId: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          logs: Schema.Array(
            Schema.Struct({
              id: Schema.String,
              createdAt: Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              resultId: Schema.String,
              status: Schema.String,
              description: Schema.String,
              details: Schema.Union([Schema.String, Schema.Null]),
              context: Schema.Union([Schema.String, Schema.Null]),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ThemeTemplates: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workspaceId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          themeTemplates: Schema.Array(
            Schema.Struct({
              id: Schema.String,
              name: Schema.String,
              theme: Schema.Struct({
                general: Schema.optionalKey(
                  Schema.Struct({
                    font: Schema.optionalKey(
                      Schema.Union([
                        Schema.String,
                        Schema.Union([
                          GoogleSchema,
                          Schema.Struct({
                            type: Schema.Literal('Custom'),
                            family: Schema.optionalKey(Schema.String),
                            css: Schema.optionalKey(Schema.String),
                            url: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'Deprecated, use `css` instead',
                              }),
                            ),
                          }),
                        ]),
                      ]),
                    ),
                    background: Schema.optionalKey(
                      Schema.Struct({
                        type: Schema.optionalKey(Schema.Literals(['Color', 'Image', 'None'])),
                        content: Schema.optionalKey(Schema.String),
                      }),
                    ),
                    progressBar: Schema.optionalKey(
                      Schema.Struct({
                        isEnabled: Schema.optionalKey(Schema.Boolean),
                        color: Schema.optionalKey(Schema.String),
                        backgroundColor: Schema.optionalKey(Schema.String),
                        placement: Schema.optionalKey(Schema.Literals(['Top', 'Bottom'])),
                        thickness: Schema.optionalKey(Schema.Number),
                        position: Schema.optionalKey(Schema.Literals(['fixed', 'absolute'])),
                      }),
                    ),
                  }),
                ),
                chat: Schema.optionalKey(
                  Schema.Struct({
                    container: Schema.optionalKey(
                      Schema.Struct({
                        maxWidth: Schema.optionalKey(Schema.String),
                        maxHeight: Schema.optionalKey(Schema.String),
                        backgroundColor: Schema.optionalKey(Schema.String),
                        color: Schema.optionalKey(Schema.String),
                        blur: Schema.optionalKey(Schema.Number),
                        opacity: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isGreaterThanOrEqualTo(0),
                            Schema.isLessThanOrEqualTo(1),
                          ),
                        ),
                        shadow: Schema.optionalKey(
                          Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                        ),
                        border: Schema.optionalKey(
                          Schema.Struct({
                            thickness: Schema.optionalKey(Schema.Number),
                            color: Schema.optionalKey(Schema.String),
                            roundeness: Schema.optionalKey(
                              Schema.Literals(['none', 'medium', 'large', 'custom']),
                            ),
                            customRoundeness: Schema.optionalKey(Schema.Number),
                            opacity: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isGreaterThanOrEqualTo(0),
                                Schema.isLessThanOrEqualTo(1),
                              ),
                            ),
                          }),
                        ),
                      }),
                    ),
                    hostAvatar: Schema.optionalKey(
                      Schema.Struct({
                        isEnabled: Schema.optionalKey(Schema.Boolean),
                        url: Schema.optionalKey(Schema.String),
                      }),
                    ),
                    guestAvatar: Schema.optionalKey(
                      Schema.Struct({
                        isEnabled: Schema.optionalKey(Schema.Boolean),
                        url: Schema.optionalKey(Schema.String),
                      }),
                    ),
                    hostBubbles: Schema.optionalKey(
                      Schema.Struct({
                        backgroundColor: Schema.optionalKey(Schema.String),
                        color: Schema.optionalKey(Schema.String),
                        blur: Schema.optionalKey(Schema.Number),
                        opacity: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isGreaterThanOrEqualTo(0),
                            Schema.isLessThanOrEqualTo(1),
                          ),
                        ),
                        shadow: Schema.optionalKey(
                          Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                        ),
                        border: Schema.optionalKey(
                          Schema.Struct({
                            thickness: Schema.optionalKey(Schema.Number),
                            color: Schema.optionalKey(Schema.String),
                            roundeness: Schema.optionalKey(
                              Schema.Literals(['none', 'medium', 'large', 'custom']),
                            ),
                            customRoundeness: Schema.optionalKey(Schema.Number),
                            opacity: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isGreaterThanOrEqualTo(0),
                                Schema.isLessThanOrEqualTo(1),
                              ),
                            ),
                          }),
                        ),
                      }),
                    ),
                    guestBubbles: Schema.optionalKey(
                      Schema.Struct({
                        backgroundColor: Schema.optionalKey(Schema.String),
                        color: Schema.optionalKey(Schema.String),
                        blur: Schema.optionalKey(Schema.Number),
                        opacity: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isGreaterThanOrEqualTo(0),
                            Schema.isLessThanOrEqualTo(1),
                          ),
                        ),
                        shadow: Schema.optionalKey(
                          Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                        ),
                        border: Schema.optionalKey(
                          Schema.Struct({
                            thickness: Schema.optionalKey(Schema.Number),
                            color: Schema.optionalKey(Schema.String),
                            roundeness: Schema.optionalKey(
                              Schema.Literals(['none', 'medium', 'large', 'custom']),
                            ),
                            customRoundeness: Schema.optionalKey(Schema.Number),
                            opacity: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isGreaterThanOrEqualTo(0),
                                Schema.isLessThanOrEqualTo(1),
                              ),
                            ),
                          }),
                        ),
                      }),
                    ),
                    buttons: Schema.optionalKey(
                      Schema.Struct({
                        backgroundColor: Schema.optionalKey(Schema.String),
                        color: Schema.optionalKey(Schema.String),
                        blur: Schema.optionalKey(Schema.Number),
                        opacity: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isGreaterThanOrEqualTo(0),
                            Schema.isLessThanOrEqualTo(1),
                          ),
                        ),
                        shadow: Schema.optionalKey(
                          Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                        ),
                        border: Schema.optionalKey(
                          Schema.Struct({
                            thickness: Schema.optionalKey(Schema.Number),
                            color: Schema.optionalKey(Schema.String),
                            roundeness: Schema.optionalKey(
                              Schema.Literals(['none', 'medium', 'large', 'custom']),
                            ),
                            customRoundeness: Schema.optionalKey(Schema.Number),
                            opacity: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isGreaterThanOrEqualTo(0),
                                Schema.isLessThanOrEqualTo(1),
                              ),
                            ),
                          }),
                        ),
                      }),
                    ),
                    inputs: Schema.optionalKey(
                      Schema.Struct({
                        backgroundColor: Schema.optionalKey(Schema.String),
                        color: Schema.optionalKey(Schema.String),
                        blur: Schema.optionalKey(Schema.Number),
                        opacity: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isGreaterThanOrEqualTo(0),
                            Schema.isLessThanOrEqualTo(1),
                          ),
                        ),
                        shadow: Schema.optionalKey(
                          Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                        ),
                        border: Schema.optionalKey(
                          Schema.Struct({
                            thickness: Schema.optionalKey(Schema.Number),
                            color: Schema.optionalKey(Schema.String),
                            roundeness: Schema.optionalKey(
                              Schema.Literals(['none', 'medium', 'large', 'custom']),
                            ),
                            customRoundeness: Schema.optionalKey(Schema.Number),
                            opacity: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isGreaterThanOrEqualTo(0),
                                Schema.isLessThanOrEqualTo(1),
                              ),
                            ),
                          }),
                        ),
                        placeholderColor: Schema.optionalKey(Schema.String),
                      }),
                    ),
                    roundness: Schema.optionalKey(
                      Schema.Literals(['none', 'medium', 'large']).annotate({
                        description: 'Deprecated, use `container.border.roundeness` instead',
                      }),
                    ),
                    buttonsInput: Schema.optionalKey(
                      Schema.Struct({
                        layout: Schema.optionalKey(Schema.Literals(['wrap', 'vertical'])),
                      }),
                    ),
                  }),
                ),
                customCss: Schema.optionalKey(Schema.String),
              }),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ThemeTemplatesThemeTemplateId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          themeTemplateId: Schema.String,
          workspaceId: Schema.String,
          name: Schema.String,
          theme: Schema.Struct({
            general: Schema.optionalKey(
              Schema.Struct({
                font: Schema.optionalKey(
                  Schema.Union([
                    Schema.String,
                    Schema.Union([
                      GoogleSchema,
                      Schema.Struct({
                        type: Schema.Literal('Custom'),
                        family: Schema.optionalKey(Schema.String),
                        css: Schema.optionalKey(Schema.String),
                        url: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Deprecated, use `css` instead' }),
                        ),
                      }),
                    ]),
                  ]),
                ),
                background: Schema.optionalKey(
                  Schema.Struct({
                    type: Schema.optionalKey(Schema.Literals(['Color', 'Image', 'None'])),
                    content: Schema.optionalKey(Schema.String),
                  }),
                ),
                progressBar: Schema.optionalKey(
                  Schema.Struct({
                    isEnabled: Schema.optionalKey(Schema.Boolean),
                    color: Schema.optionalKey(Schema.String),
                    backgroundColor: Schema.optionalKey(Schema.String),
                    placement: Schema.optionalKey(Schema.Literals(['Top', 'Bottom'])),
                    thickness: Schema.optionalKey(Schema.Number),
                    position: Schema.optionalKey(Schema.Literals(['fixed', 'absolute'])),
                  }),
                ),
              }),
            ),
            chat: Schema.optionalKey(
              Schema.Struct({
                container: Schema.optionalKey(
                  Schema.Struct({
                    maxWidth: Schema.optionalKey(Schema.String),
                    maxHeight: Schema.optionalKey(Schema.String),
                    backgroundColor: Schema.optionalKey(Schema.String),
                    color: Schema.optionalKey(Schema.String),
                    blur: Schema.optionalKey(Schema.Number),
                    opacity: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isGreaterThanOrEqualTo(0),
                        Schema.isLessThanOrEqualTo(1),
                      ),
                    ),
                    shadow: Schema.optionalKey(
                      Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                    ),
                    border: Schema.optionalKey(
                      Schema.Struct({
                        thickness: Schema.optionalKey(Schema.Number),
                        color: Schema.optionalKey(Schema.String),
                        roundeness: Schema.optionalKey(
                          Schema.Literals(['none', 'medium', 'large', 'custom']),
                        ),
                        customRoundeness: Schema.optionalKey(Schema.Number),
                        opacity: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isGreaterThanOrEqualTo(0),
                            Schema.isLessThanOrEqualTo(1),
                          ),
                        ),
                      }),
                    ),
                  }),
                ),
                hostAvatar: Schema.optionalKey(
                  Schema.Struct({
                    isEnabled: Schema.optionalKey(Schema.Boolean),
                    url: Schema.optionalKey(Schema.String),
                  }),
                ),
                guestAvatar: Schema.optionalKey(
                  Schema.Struct({
                    isEnabled: Schema.optionalKey(Schema.Boolean),
                    url: Schema.optionalKey(Schema.String),
                  }),
                ),
                hostBubbles: Schema.optionalKey(
                  Schema.Struct({
                    backgroundColor: Schema.optionalKey(Schema.String),
                    color: Schema.optionalKey(Schema.String),
                    blur: Schema.optionalKey(Schema.Number),
                    opacity: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isGreaterThanOrEqualTo(0),
                        Schema.isLessThanOrEqualTo(1),
                      ),
                    ),
                    shadow: Schema.optionalKey(
                      Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                    ),
                    border: Schema.optionalKey(
                      Schema.Struct({
                        thickness: Schema.optionalKey(Schema.Number),
                        color: Schema.optionalKey(Schema.String),
                        roundeness: Schema.optionalKey(
                          Schema.Literals(['none', 'medium', 'large', 'custom']),
                        ),
                        customRoundeness: Schema.optionalKey(Schema.Number),
                        opacity: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isGreaterThanOrEqualTo(0),
                            Schema.isLessThanOrEqualTo(1),
                          ),
                        ),
                      }),
                    ),
                  }),
                ),
                guestBubbles: Schema.optionalKey(
                  Schema.Struct({
                    backgroundColor: Schema.optionalKey(Schema.String),
                    color: Schema.optionalKey(Schema.String),
                    blur: Schema.optionalKey(Schema.Number),
                    opacity: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isGreaterThanOrEqualTo(0),
                        Schema.isLessThanOrEqualTo(1),
                      ),
                    ),
                    shadow: Schema.optionalKey(
                      Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                    ),
                    border: Schema.optionalKey(
                      Schema.Struct({
                        thickness: Schema.optionalKey(Schema.Number),
                        color: Schema.optionalKey(Schema.String),
                        roundeness: Schema.optionalKey(
                          Schema.Literals(['none', 'medium', 'large', 'custom']),
                        ),
                        customRoundeness: Schema.optionalKey(Schema.Number),
                        opacity: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isGreaterThanOrEqualTo(0),
                            Schema.isLessThanOrEqualTo(1),
                          ),
                        ),
                      }),
                    ),
                  }),
                ),
                buttons: Schema.optionalKey(
                  Schema.Struct({
                    backgroundColor: Schema.optionalKey(Schema.String),
                    color: Schema.optionalKey(Schema.String),
                    blur: Schema.optionalKey(Schema.Number),
                    opacity: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isGreaterThanOrEqualTo(0),
                        Schema.isLessThanOrEqualTo(1),
                      ),
                    ),
                    shadow: Schema.optionalKey(
                      Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                    ),
                    border: Schema.optionalKey(
                      Schema.Struct({
                        thickness: Schema.optionalKey(Schema.Number),
                        color: Schema.optionalKey(Schema.String),
                        roundeness: Schema.optionalKey(
                          Schema.Literals(['none', 'medium', 'large', 'custom']),
                        ),
                        customRoundeness: Schema.optionalKey(Schema.Number),
                        opacity: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isGreaterThanOrEqualTo(0),
                            Schema.isLessThanOrEqualTo(1),
                          ),
                        ),
                      }),
                    ),
                  }),
                ),
                inputs: Schema.optionalKey(
                  Schema.Struct({
                    backgroundColor: Schema.optionalKey(Schema.String),
                    color: Schema.optionalKey(Schema.String),
                    blur: Schema.optionalKey(Schema.Number),
                    opacity: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isGreaterThanOrEqualTo(0),
                        Schema.isLessThanOrEqualTo(1),
                      ),
                    ),
                    shadow: Schema.optionalKey(
                      Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                    ),
                    border: Schema.optionalKey(
                      Schema.Struct({
                        thickness: Schema.optionalKey(Schema.Number),
                        color: Schema.optionalKey(Schema.String),
                        roundeness: Schema.optionalKey(
                          Schema.Literals(['none', 'medium', 'large', 'custom']),
                        ),
                        customRoundeness: Schema.optionalKey(Schema.Number),
                        opacity: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isGreaterThanOrEqualTo(0),
                            Schema.isLessThanOrEqualTo(1),
                          ),
                        ),
                      }),
                    ),
                    placeholderColor: Schema.optionalKey(Schema.String),
                  }),
                ),
                roundness: Schema.optionalKey(
                  Schema.Literals(['none', 'medium', 'large']).annotate({
                    description: 'Deprecated, use `container.border.roundeness` instead',
                  }),
                ),
                buttonsInput: Schema.optionalKey(
                  Schema.Struct({
                    layout: Schema.optionalKey(Schema.Literals(['wrap', 'vertical'])),
                  }),
                ),
              }),
            ),
            customCss: Schema.optionalKey(Schema.String),
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          themeTemplate: Schema.Struct({
            id: Schema.String,
            name: Schema.String,
            theme: Schema.Struct({
              general: Schema.optionalKey(
                Schema.Struct({
                  font: Schema.optionalKey(
                    Schema.Union([
                      Schema.String,
                      Schema.Union([
                        GoogleSchema,
                        Schema.Struct({
                          type: Schema.Literal('Custom'),
                          family: Schema.optionalKey(Schema.String),
                          css: Schema.optionalKey(Schema.String),
                          url: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Deprecated, use `css` instead',
                            }),
                          ),
                        }),
                      ]),
                    ]),
                  ),
                  background: Schema.optionalKey(
                    Schema.Struct({
                      type: Schema.optionalKey(Schema.Literals(['Color', 'Image', 'None'])),
                      content: Schema.optionalKey(Schema.String),
                    }),
                  ),
                  progressBar: Schema.optionalKey(
                    Schema.Struct({
                      isEnabled: Schema.optionalKey(Schema.Boolean),
                      color: Schema.optionalKey(Schema.String),
                      backgroundColor: Schema.optionalKey(Schema.String),
                      placement: Schema.optionalKey(Schema.Literals(['Top', 'Bottom'])),
                      thickness: Schema.optionalKey(Schema.Number),
                      position: Schema.optionalKey(Schema.Literals(['fixed', 'absolute'])),
                    }),
                  ),
                }),
              ),
              chat: Schema.optionalKey(
                Schema.Struct({
                  container: Schema.optionalKey(
                    Schema.Struct({
                      maxWidth: Schema.optionalKey(Schema.String),
                      maxHeight: Schema.optionalKey(Schema.String),
                      backgroundColor: Schema.optionalKey(Schema.String),
                      color: Schema.optionalKey(Schema.String),
                      blur: Schema.optionalKey(Schema.Number),
                      opacity: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isGreaterThanOrEqualTo(0),
                          Schema.isLessThanOrEqualTo(1),
                        ),
                      ),
                      shadow: Schema.optionalKey(
                        Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                      ),
                      border: Schema.optionalKey(
                        Schema.Struct({
                          thickness: Schema.optionalKey(Schema.Number),
                          color: Schema.optionalKey(Schema.String),
                          roundeness: Schema.optionalKey(
                            Schema.Literals(['none', 'medium', 'large', 'custom']),
                          ),
                          customRoundeness: Schema.optionalKey(Schema.Number),
                          opacity: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(1),
                            ),
                          ),
                        }),
                      ),
                    }),
                  ),
                  hostAvatar: Schema.optionalKey(
                    Schema.Struct({
                      isEnabled: Schema.optionalKey(Schema.Boolean),
                      url: Schema.optionalKey(Schema.String),
                    }),
                  ),
                  guestAvatar: Schema.optionalKey(
                    Schema.Struct({
                      isEnabled: Schema.optionalKey(Schema.Boolean),
                      url: Schema.optionalKey(Schema.String),
                    }),
                  ),
                  hostBubbles: Schema.optionalKey(
                    Schema.Struct({
                      backgroundColor: Schema.optionalKey(Schema.String),
                      color: Schema.optionalKey(Schema.String),
                      blur: Schema.optionalKey(Schema.Number),
                      opacity: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isGreaterThanOrEqualTo(0),
                          Schema.isLessThanOrEqualTo(1),
                        ),
                      ),
                      shadow: Schema.optionalKey(
                        Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                      ),
                      border: Schema.optionalKey(
                        Schema.Struct({
                          thickness: Schema.optionalKey(Schema.Number),
                          color: Schema.optionalKey(Schema.String),
                          roundeness: Schema.optionalKey(
                            Schema.Literals(['none', 'medium', 'large', 'custom']),
                          ),
                          customRoundeness: Schema.optionalKey(Schema.Number),
                          opacity: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(1),
                            ),
                          ),
                        }),
                      ),
                    }),
                  ),
                  guestBubbles: Schema.optionalKey(
                    Schema.Struct({
                      backgroundColor: Schema.optionalKey(Schema.String),
                      color: Schema.optionalKey(Schema.String),
                      blur: Schema.optionalKey(Schema.Number),
                      opacity: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isGreaterThanOrEqualTo(0),
                          Schema.isLessThanOrEqualTo(1),
                        ),
                      ),
                      shadow: Schema.optionalKey(
                        Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                      ),
                      border: Schema.optionalKey(
                        Schema.Struct({
                          thickness: Schema.optionalKey(Schema.Number),
                          color: Schema.optionalKey(Schema.String),
                          roundeness: Schema.optionalKey(
                            Schema.Literals(['none', 'medium', 'large', 'custom']),
                          ),
                          customRoundeness: Schema.optionalKey(Schema.Number),
                          opacity: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(1),
                            ),
                          ),
                        }),
                      ),
                    }),
                  ),
                  buttons: Schema.optionalKey(
                    Schema.Struct({
                      backgroundColor: Schema.optionalKey(Schema.String),
                      color: Schema.optionalKey(Schema.String),
                      blur: Schema.optionalKey(Schema.Number),
                      opacity: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isGreaterThanOrEqualTo(0),
                          Schema.isLessThanOrEqualTo(1),
                        ),
                      ),
                      shadow: Schema.optionalKey(
                        Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                      ),
                      border: Schema.optionalKey(
                        Schema.Struct({
                          thickness: Schema.optionalKey(Schema.Number),
                          color: Schema.optionalKey(Schema.String),
                          roundeness: Schema.optionalKey(
                            Schema.Literals(['none', 'medium', 'large', 'custom']),
                          ),
                          customRoundeness: Schema.optionalKey(Schema.Number),
                          opacity: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(1),
                            ),
                          ),
                        }),
                      ),
                    }),
                  ),
                  inputs: Schema.optionalKey(
                    Schema.Struct({
                      backgroundColor: Schema.optionalKey(Schema.String),
                      color: Schema.optionalKey(Schema.String),
                      blur: Schema.optionalKey(Schema.Number),
                      opacity: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isGreaterThanOrEqualTo(0),
                          Schema.isLessThanOrEqualTo(1),
                        ),
                      ),
                      shadow: Schema.optionalKey(
                        Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                      ),
                      border: Schema.optionalKey(
                        Schema.Struct({
                          thickness: Schema.optionalKey(Schema.Number),
                          color: Schema.optionalKey(Schema.String),
                          roundeness: Schema.optionalKey(
                            Schema.Literals(['none', 'medium', 'large', 'custom']),
                          ),
                          customRoundeness: Schema.optionalKey(Schema.Number),
                          opacity: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(1),
                            ),
                          ),
                        }),
                      ),
                      placeholderColor: Schema.optionalKey(Schema.String),
                    }),
                  ),
                  roundness: Schema.optionalKey(
                    Schema.Literals(['none', 'medium', 'large']).annotate({
                      description: 'Deprecated, use `container.border.roundeness` instead',
                    }),
                  ),
                  buttonsInput: Schema.optionalKey(
                    Schema.Struct({
                      layout: Schema.optionalKey(Schema.Literals(['wrap', 'vertical'])),
                    }),
                  ),
                }),
              ),
              customCss: Schema.optionalKey(Schema.String),
            }),
            workspaceId: Schema.String,
            createdAt: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            updatedAt: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ThemeTemplatesThemeTemplateId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ themeTemplateId: Schema.String, workspaceId: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          themeTemplate: Schema.Struct({
            id: Schema.String,
            name: Schema.String,
            theme: Schema.Struct({
              general: Schema.optionalKey(
                Schema.Struct({
                  font: Schema.optionalKey(
                    Schema.Union([
                      Schema.String,
                      Schema.Union([
                        GoogleSchema,
                        Schema.Struct({
                          type: Schema.Literal('Custom'),
                          family: Schema.optionalKey(Schema.String),
                          css: Schema.optionalKey(Schema.String),
                          url: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Deprecated, use `css` instead',
                            }),
                          ),
                        }),
                      ]),
                    ]),
                  ),
                  background: Schema.optionalKey(
                    Schema.Struct({
                      type: Schema.optionalKey(Schema.Literals(['Color', 'Image', 'None'])),
                      content: Schema.optionalKey(Schema.String),
                    }),
                  ),
                  progressBar: Schema.optionalKey(
                    Schema.Struct({
                      isEnabled: Schema.optionalKey(Schema.Boolean),
                      color: Schema.optionalKey(Schema.String),
                      backgroundColor: Schema.optionalKey(Schema.String),
                      placement: Schema.optionalKey(Schema.Literals(['Top', 'Bottom'])),
                      thickness: Schema.optionalKey(Schema.Number),
                      position: Schema.optionalKey(Schema.Literals(['fixed', 'absolute'])),
                    }),
                  ),
                }),
              ),
              chat: Schema.optionalKey(
                Schema.Struct({
                  container: Schema.optionalKey(
                    Schema.Struct({
                      maxWidth: Schema.optionalKey(Schema.String),
                      maxHeight: Schema.optionalKey(Schema.String),
                      backgroundColor: Schema.optionalKey(Schema.String),
                      color: Schema.optionalKey(Schema.String),
                      blur: Schema.optionalKey(Schema.Number),
                      opacity: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isGreaterThanOrEqualTo(0),
                          Schema.isLessThanOrEqualTo(1),
                        ),
                      ),
                      shadow: Schema.optionalKey(
                        Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                      ),
                      border: Schema.optionalKey(
                        Schema.Struct({
                          thickness: Schema.optionalKey(Schema.Number),
                          color: Schema.optionalKey(Schema.String),
                          roundeness: Schema.optionalKey(
                            Schema.Literals(['none', 'medium', 'large', 'custom']),
                          ),
                          customRoundeness: Schema.optionalKey(Schema.Number),
                          opacity: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(1),
                            ),
                          ),
                        }),
                      ),
                    }),
                  ),
                  hostAvatar: Schema.optionalKey(
                    Schema.Struct({
                      isEnabled: Schema.optionalKey(Schema.Boolean),
                      url: Schema.optionalKey(Schema.String),
                    }),
                  ),
                  guestAvatar: Schema.optionalKey(
                    Schema.Struct({
                      isEnabled: Schema.optionalKey(Schema.Boolean),
                      url: Schema.optionalKey(Schema.String),
                    }),
                  ),
                  hostBubbles: Schema.optionalKey(
                    Schema.Struct({
                      backgroundColor: Schema.optionalKey(Schema.String),
                      color: Schema.optionalKey(Schema.String),
                      blur: Schema.optionalKey(Schema.Number),
                      opacity: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isGreaterThanOrEqualTo(0),
                          Schema.isLessThanOrEqualTo(1),
                        ),
                      ),
                      shadow: Schema.optionalKey(
                        Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                      ),
                      border: Schema.optionalKey(
                        Schema.Struct({
                          thickness: Schema.optionalKey(Schema.Number),
                          color: Schema.optionalKey(Schema.String),
                          roundeness: Schema.optionalKey(
                            Schema.Literals(['none', 'medium', 'large', 'custom']),
                          ),
                          customRoundeness: Schema.optionalKey(Schema.Number),
                          opacity: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(1),
                            ),
                          ),
                        }),
                      ),
                    }),
                  ),
                  guestBubbles: Schema.optionalKey(
                    Schema.Struct({
                      backgroundColor: Schema.optionalKey(Schema.String),
                      color: Schema.optionalKey(Schema.String),
                      blur: Schema.optionalKey(Schema.Number),
                      opacity: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isGreaterThanOrEqualTo(0),
                          Schema.isLessThanOrEqualTo(1),
                        ),
                      ),
                      shadow: Schema.optionalKey(
                        Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                      ),
                      border: Schema.optionalKey(
                        Schema.Struct({
                          thickness: Schema.optionalKey(Schema.Number),
                          color: Schema.optionalKey(Schema.String),
                          roundeness: Schema.optionalKey(
                            Schema.Literals(['none', 'medium', 'large', 'custom']),
                          ),
                          customRoundeness: Schema.optionalKey(Schema.Number),
                          opacity: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(1),
                            ),
                          ),
                        }),
                      ),
                    }),
                  ),
                  buttons: Schema.optionalKey(
                    Schema.Struct({
                      backgroundColor: Schema.optionalKey(Schema.String),
                      color: Schema.optionalKey(Schema.String),
                      blur: Schema.optionalKey(Schema.Number),
                      opacity: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isGreaterThanOrEqualTo(0),
                          Schema.isLessThanOrEqualTo(1),
                        ),
                      ),
                      shadow: Schema.optionalKey(
                        Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                      ),
                      border: Schema.optionalKey(
                        Schema.Struct({
                          thickness: Schema.optionalKey(Schema.Number),
                          color: Schema.optionalKey(Schema.String),
                          roundeness: Schema.optionalKey(
                            Schema.Literals(['none', 'medium', 'large', 'custom']),
                          ),
                          customRoundeness: Schema.optionalKey(Schema.Number),
                          opacity: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(1),
                            ),
                          ),
                        }),
                      ),
                    }),
                  ),
                  inputs: Schema.optionalKey(
                    Schema.Struct({
                      backgroundColor: Schema.optionalKey(Schema.String),
                      color: Schema.optionalKey(Schema.String),
                      blur: Schema.optionalKey(Schema.Number),
                      opacity: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isGreaterThanOrEqualTo(0),
                          Schema.isLessThanOrEqualTo(1),
                        ),
                      ),
                      shadow: Schema.optionalKey(
                        Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                      ),
                      border: Schema.optionalKey(
                        Schema.Struct({
                          thickness: Schema.optionalKey(Schema.Number),
                          color: Schema.optionalKey(Schema.String),
                          roundeness: Schema.optionalKey(
                            Schema.Literals(['none', 'medium', 'large', 'custom']),
                          ),
                          customRoundeness: Schema.optionalKey(Schema.Number),
                          opacity: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(1),
                            ),
                          ),
                        }),
                      ),
                      placeholderColor: Schema.optionalKey(Schema.String),
                    }),
                  ),
                  roundness: Schema.optionalKey(
                    Schema.Literals(['none', 'medium', 'large']).annotate({
                      description: 'Deprecated, use `container.border.roundeness` instead',
                    }),
                  ),
                  buttonsInput: Schema.optionalKey(
                    Schema.Struct({
                      layout: Schema.optionalKey(Schema.Literals(['wrap', 'vertical'])),
                    }),
                  ),
                }),
              ),
              customCss: Schema.optionalKey(Schema.String),
            }),
            workspaceId: Schema.String,
            createdAt: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            updatedAt: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TypebotsTypebotIdCollaborators: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ typebotId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collaborators: Schema.Array(
            Schema.Struct({
              type: Schema.Literals(['READ', 'WRITE', 'FULL_ACCESS']),
              userId: Schema.String,
              typebotId: Schema.String,
              createdAt: Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              updatedAt: Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              user: Schema.Struct({
                name: Schema.Union([Schema.String, Schema.Null]),
                image: Schema.Union([Schema.String, Schema.Null]),
                email: Schema.Union([Schema.String, Schema.Null]),
              }),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomDomains: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workspaceId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customDomains: Schema.Array(
            Schema.Struct({
              name: Schema.optionalKey(Schema.Unknown),
              createdAt: Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomDomains: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspaceId: Schema.String, name: Schema.String })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customDomain: Schema.Struct({
            name: Schema.optionalKey(Schema.Unknown),
            createdAt: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CustomDomainsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String, workspaceId: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.Literal('success') })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomDomainsNameVerify: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String, workspaceId: Schema.String })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.Literals([
            'Valid Configuration',
            'Invalid Configuration',
            'Domain Not Found',
            'Pending Verification',
            'Unknown Error',
          ]),
          domainJson: Schema.Struct({
            name: Schema.String,
            apexName: Schema.String,
            projectId: Schema.String,
            redirect: Schema.Union([Schema.String, Schema.Null]),
            redirectStatusCode: Schema.Union([Schema.Number, Schema.Null]),
            gitBranch: Schema.Union([Schema.String, Schema.Null]),
            updatedAt: Schema.Union([Schema.Number, Schema.Null]),
            createdAt: Schema.Union([Schema.Number, Schema.Null]),
            verified: Schema.Boolean,
            verification: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  type: Schema.String,
                  domain: Schema.String,
                  value: Schema.String,
                  reason: Schema.String,
                }),
              ),
            ),
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WhatsappPreviewWebhook: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'hub.challenge': Schema.String, 'hub.verify_token': Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Number))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WhatsappPreviewWebhook: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.String))
    .output(Schema.toStandardSchemaV1(Schema.Literal('Message received')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TypebotsTypebotIdWhatsappStartPreview: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          typebotId: Schema.String,
          to: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          startFrom: Schema.optionalKey(
            Schema.Union([
              Schema.Struct({ type: Schema.Literal('group'), groupId: Schema.String }),
              Schema.Struct({ type: Schema.Literal('event'), eventId: Schema.String }),
            ]),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FoldersFolderId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ folderId: Schema.String, workspaceId: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folder: Schema.Struct({
            id: Schema.String,
            createdAt: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            updatedAt: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            name: Schema.String,
            parentFolderId: Schema.Union([Schema.String, Schema.Null]),
            workspaceId: Schema.String,
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1FoldersFolderId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ folderId: Schema.String, workspaceId: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folder: Schema.Struct({
            id: Schema.String,
            createdAt: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            updatedAt: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            name: Schema.String,
            parentFolderId: Schema.Union([Schema.String, Schema.Null]),
            workspaceId: Schema.String,
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1FoldersFolderId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folderId: Schema.String,
          workspaceId: Schema.String,
          folder: Schema.Struct({
            name: Schema.optionalKey(Schema.String),
            parentFolderId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folder: Schema.Struct({
            id: Schema.String,
            createdAt: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            updatedAt: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            name: Schema.String,
            parentFolderId: Schema.Union([Schema.String, Schema.Null]),
            workspaceId: Schema.String,
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Folders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspaceId: Schema.String,
          parentFolderId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folders: Schema.Array(
            Schema.Struct({
              id: Schema.String,
              name: Schema.String,
              createdAt: Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Folders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[0-9a-z]+$/))),
          folderName: Schema.optionalKey(Schema.String),
          workspaceId: Schema.String,
          parentFolderId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folder: Schema.Struct({
            id: Schema.String,
            createdAt: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            updatedAt: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            name: Schema.String,
            parentFolderId: Schema.Union([Schema.String, Schema.Null]),
            workspaceId: Schema.String,
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1UsersMe: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          updates: Schema.Struct({
            onboardingCategories: Schema.optionalKey(Schema.Array(Schema.String)),
            displayedInAppNotifications: Schema.optionalKey(
              Schema.Union([Schema.Record(Schema.String, Schema.Boolean), Schema.Null]),
            ),
            groupTitlesAutoGeneration: Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  isEnabled: Schema.optionalKey(Schema.Boolean),
                  provider: Schema.optionalKey(Schema.String),
                  credentialsId: Schema.optionalKey(Schema.String),
                  model: Schema.optionalKey(Schema.String),
                  prompt: Schema.optionalKey(Schema.String),
                }),
                Schema.Null,
              ]),
            ),
            name: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
            image: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
            company: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
            graphNavigation: Schema.optionalKey(
              Schema.Union([Schema.Literals(['MOUSE', 'TRACKPAD']), Schema.Null]),
            ),
            preferredAppAppearance: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
            preferredLanguage: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
            referral: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          name: Schema.Union([Schema.String, Schema.Null]),
          email: Schema.String,
          image: Schema.Union([Schema.String, Schema.Null]),
          company: Schema.Union([Schema.String, Schema.Null]),
          createdAt: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          lastActivityAt: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          graphNavigation: Schema.Union([Schema.Literals(['MOUSE', 'TRACKPAD']), Schema.Null]),
          preferredAppAppearance: Schema.Union([Schema.String, Schema.Null]),
          displayedInAppNotifications: Schema.Union([
            Schema.Record(Schema.String, Schema.Boolean),
            Schema.Null,
          ]),
          groupTitlesAutoGeneration: Schema.Union([
            Schema.Struct({
              isEnabled: Schema.optionalKey(Schema.Boolean),
              provider: Schema.optionalKey(Schema.String),
              credentialsId: Schema.optionalKey(Schema.String),
              model: Schema.optionalKey(Schema.String),
              prompt: Schema.optionalKey(Schema.String),
            }),
            Schema.Null,
          ]),
          preferredLanguage: Schema.Union([Schema.String, Schema.Null]),
          termsAcceptedAt: Schema.Union([
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            Schema.Null,
          ]),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UsersMeApiTokens: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiTokens: Schema.Array(
            Schema.Struct({
              id: Schema.String,
              name: Schema.String,
              createdAt: Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1UsersMeApiTokens: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiToken: Schema.Struct({
            id: Schema.String,
            name: Schema.String,
            createdAt: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            token: Schema.String,
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1UsersMeApiTokensTokenId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ tokenId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiToken: Schema.Struct({
            id: Schema.String,
            name: Schema.String,
            createdAt: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            token: Schema.String,
            ownerId: Schema.String,
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SessionsSessionIdContinueChat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sessionId: Schema.String.annotate({
            description: 'The session ID you got from the [startChat](./start-chat) response.',
          }),
          message: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.Struct({
                  type: Schema.Literal('text'),
                  text: Schema.String,
                  metadata: Schema.optionalKey(
                    Schema.Struct({ replyId: Schema.optionalKey(Schema.String) }),
                  ),
                  attachedFileUrls: Schema.optionalKey(
                    Schema.Array(Schema.String).annotate({
                      description:
                        'Can only be provided if current input block is a text input block that allows attachments',
                    }),
                  ),
                }),
                Schema.Struct({ type: Schema.Literal('audio'), url: Schema.String }).annotate({
                  description:
                    'Can only be provided if current input block is a text input block that allows audio clips',
                }),
                Schema.Struct({ type: Schema.Literal('command'), command: Schema.String }),
              ]),
              Schema.Null,
            ]),
          ),
          textBubbleContentFormat: Schema.Literals(['richText', 'markdown']).pipe(
            Schema.withDecodingDefault(Effect.succeed('richText')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          lastMessageNewFormat: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The sent message is validated and formatted on the backend. For example, if for a date input you replied something like `tomorrow`, the backend will convert it to a date string. This field returns the formatted message.',
            }),
          ),
          messages: Schema.Array(
            Schema.Struct({ id: Schema.String }).check(
              Schema.makeFilter((input) =>
                Schema.is(
                  Schema.Union([
                    Schema.Struct({
                      type: Schema.Literal('text'),
                      content: Schema.Union([
                        Schema.Struct({
                          type: Schema.Literal('richText'),
                          richText: Schema.optionalKey(Schema.Unknown),
                        }),
                        Schema.Struct({
                          type: Schema.Literal('markdown'),
                          markdown: Schema.String,
                        }),
                      ]),
                    }),
                    Schema.Struct({
                      type: Schema.Literal('image'),
                      content: Schema.Struct({
                        url: Schema.optionalKey(Schema.String),
                        clickLink: Schema.optionalKey(
                          Schema.Struct({
                            url: Schema.optionalKey(Schema.String),
                            alt: Schema.optionalKey(Schema.String),
                          }),
                        ),
                      }),
                    }),
                    Schema.Struct({
                      type: Schema.Literal('video'),
                      content: Schema.Struct({
                        url: Schema.optionalKey(Schema.String),
                        id: Schema.optionalKey(Schema.String),
                        type: Schema.optionalKey(
                          Schema.Literals(['url', 'youtube', 'vimeo', 'tiktok', 'gumlet']),
                        ),
                        height: Schema.optionalKey(Schema.Unknown),
                        aspectRatio: Schema.optionalKey(Schema.String),
                        maxWidth: Schema.optionalKey(Schema.String),
                        queryParamsStr: Schema.optionalKey(Schema.String),
                        areControlsDisplayed: Schema.optionalKey(Schema.Boolean),
                        isAutoplayEnabled: Schema.optionalKey(Schema.Boolean),
                      }),
                    }),
                    Schema.Struct({
                      type: Schema.Literal('audio'),
                      content: Schema.Struct({
                        url: Schema.optionalKey(Schema.String),
                        isAutoplayEnabled: Schema.optionalKey(Schema.Boolean),
                      }),
                    }),
                    Schema.Struct({
                      type: Schema.Literal('embed'),
                      content: Schema.Struct({
                        url: Schema.optionalKey(Schema.String),
                        height: Schema.optionalKey(Schema.Unknown),
                        waitForEvent: Schema.optionalKey(
                          Schema.Struct({
                            isEnabled: Schema.optionalKey(Schema.Boolean),
                            name: Schema.optionalKey(Schema.String),
                            saveDataInVariableId: Schema.optionalKey(Schema.String),
                          }),
                        ),
                      }),
                    }),
                    Schema.Struct({
                      type: Schema.Literal('custom-embed'),
                      content: Schema.Struct({
                        url: Schema.optionalKey(Schema.String),
                        waitForEventFunction: Schema.optionalKey(
                          Schema.Struct({
                            args: Schema.Record(Schema.String, Schema.Unknown),
                            content: Schema.String,
                          }),
                        ),
                        initFunction: Schema.Struct({
                          args: Schema.Record(Schema.String, Schema.Unknown),
                          content: Schema.String,
                        }),
                      }),
                    }),
                  ]),
                )(input),
              ),
            ),
          ),
          input: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                TextInputSchema,
                ChoiceInputSchema,
                EmailInputSchema,
                Schema.Struct({
                  id: Schema.String,
                  outgoingEdgeId: Schema.optionalKey(Schema.String),
                  type: Schema.Literal('number input'),
                  options: Schema.optionalKey(
                    Schema.Struct({
                      variableId: Schema.optionalKey(Schema.String),
                      labels: Schema.optionalKey(
                        Schema.Struct({
                          placeholder: Schema.optionalKey(Schema.String),
                          button: Schema.optionalKey(Schema.String),
                        }),
                      ),
                      min: Schema.optionalKey(Schema.Unknown),
                      max: Schema.optionalKey(Schema.Unknown),
                      step: Schema.optionalKey(Schema.Unknown),
                      locale: Schema.optionalKey(
                        Schema.String.check(Schema.isPattern(/^[a-z]{2}(-[A-Z]{2})?$/)),
                      ),
                      style: Schema.optionalKey(
                        Schema.Literals(['decimal', 'currency', 'percent', 'unit']),
                      ),
                      currency: Schema.optionalKey(Schema.String),
                      unit: Schema.optionalKey(
                        Schema.Literals([
                          'acre',
                          'bit',
                          'byte',
                          'celsius',
                          'centimeter',
                          'day',
                          'degree',
                          'fahrenheit',
                          'fluid-ounce',
                          'foot',
                          'gallon',
                          'gigabit',
                          'gigabyte',
                          'gram',
                          'hectare',
                          'hour',
                          'inch',
                          'kilobit',
                          'kilobyte',
                          'kilogram',
                          'kilometer',
                          'liter',
                          'megabit',
                          'megabyte',
                          'meter',
                          'microsecond',
                          'mile',
                          'mile-scandinavian',
                          'milliliter',
                          'millimeter',
                          'millisecond',
                          'minute',
                          'month',
                          'nanosecond',
                          'ounce',
                          'percent',
                          'petabyte',
                          'pound',
                          'second',
                          'stone',
                          'terabit',
                          'terabyte',
                          'week',
                          'yard',
                          'year',
                        ]),
                      ),
                    }),
                  ),
                }),
                UrlInputSchema,
                PhoneNumberInputSchema,
                DateInputSchema,
                TimeInputSchema,
                PaymentInputSchema,
                Schema.Struct({
                  id: Schema.String,
                  outgoingEdgeId: Schema.optionalKey(Schema.String),
                  type: Schema.Literal('rating input'),
                  options: Schema.optionalKey(
                    Schema.Struct({
                      variableId: Schema.optionalKey(Schema.String),
                      buttonType: Schema.optionalKey(
                        Schema.Union([Schema.Literal('Icons'), Schema.Literal('Numbers')]),
                      ),
                      length: Schema.optionalKey(Schema.Number),
                      startsAt: Schema.optionalKey(Schema.Unknown),
                      labels: Schema.optionalKey(
                        Schema.Struct({
                          left: Schema.optionalKey(Schema.String),
                          right: Schema.optionalKey(Schema.String),
                          button: Schema.optionalKey(Schema.String),
                        }),
                      ),
                      customIcon: Schema.optionalKey(
                        Schema.Struct({
                          isEnabled: Schema.optionalKey(Schema.Boolean),
                          svg: Schema.optionalKey(Schema.String),
                        }),
                      ),
                      isOneClickSubmitEnabled: Schema.optionalKey(Schema.Boolean),
                    }),
                  ),
                }),
                FileInputSchema,
                PictureChoiceInputSchema,
                CardsSchema,
              ]),
              Schema.Union([
                Schema.Struct({
                  id: Schema.String,
                  outgoingEdgeId: Schema.optionalKey(Schema.String),
                  type: Schema.Literal('choice input'),
                  items: Schema.Array(
                    Schema.Struct({
                      id: Schema.String,
                      blockId: Schema.optionalKey(Schema.String),
                      outgoingEdgeId: Schema.optionalKey(Schema.String),
                      content: Schema.optionalKey(Schema.String),
                      value: Schema.optionalKey(Schema.String),
                      displayCondition: Schema.optionalKey(
                        Schema.Struct({
                          isEnabled: Schema.optionalKey(Schema.Boolean),
                          condition: Schema.optionalKey(
                            Schema.Struct({
                              logicalOperator: Schema.optionalKey(Schema.Literals(['OR', 'AND'])),
                              comparisons: Schema.optionalKey(
                                Schema.Array(
                                  Schema.Struct({
                                    id: Schema.optionalKey(Schema.Unknown),
                                    variableId: Schema.optionalKey(Schema.Unknown),
                                    comparisonOperator: Schema.optionalKey(Schema.Unknown),
                                    value: Schema.optionalKey(Schema.Unknown),
                                  }),
                                ),
                              ),
                            }),
                          ),
                        }),
                      ),
                    }),
                  ),
                  options: Schema.optionalKey(
                    Schema.Struct({
                      variableId: Schema.optionalKey(Schema.String),
                      isMultipleChoice: Schema.optionalKey(Schema.Boolean),
                      buttonLabel: Schema.optionalKey(Schema.String),
                      dynamicVariableId: Schema.optionalKey(Schema.String),
                      isSearchable: Schema.optionalKey(Schema.Boolean),
                      searchInputPlaceholder: Schema.optionalKey(Schema.String),
                      areInitialSearchButtonsVisible: Schema.optionalKey(Schema.Boolean),
                    }),
                  ),
                }),
                Schema.Struct({
                  id: Schema.String,
                  outgoingEdgeId: Schema.optionalKey(Schema.String),
                  type: Schema.Literal('file input'),
                  options: Schema.optionalKey(
                    Schema.Struct({
                      variableId: Schema.optionalKey(Schema.String),
                      isRequired: Schema.optionalKey(Schema.Boolean),
                      isMultipleAllowed: Schema.optionalKey(Schema.Boolean),
                      labels: Schema.optionalKey(
                        Schema.Struct({
                          placeholder: Schema.optionalKey(Schema.String),
                          button: Schema.optionalKey(Schema.String),
                          clear: Schema.optionalKey(Schema.String),
                          skip: Schema.optionalKey(Schema.String),
                          success: Schema.optionalKey(
                            Schema.Struct({
                              single: Schema.optionalKey(Schema.String),
                              multiple: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        }),
                      ),
                      allowedFileTypes: Schema.optionalKey(
                        Schema.Struct({
                          isEnabled: Schema.optionalKey(Schema.Boolean),
                          types: Schema.optionalKey(Schema.Array(Schema.String)),
                        }),
                      ),
                      capture: Schema.optionalKey(Schema.Literals(['environment', 'user'])),
                      sizeLimit: Schema.optionalKey(Schema.Number),
                      visibility: Schema.optionalKey(
                        Schema.Literals(['Auto', 'Public', 'Private']),
                      ),
                    }),
                  ),
                }),
                Schema.Struct({
                  id: Schema.String,
                  outgoingEdgeId: Schema.optionalKey(Schema.String),
                  type: Schema.Literal('picture choice input'),
                  items: Schema.Array(
                    Schema.Struct({
                      id: Schema.String,
                      blockId: Schema.optionalKey(Schema.String),
                      outgoingEdgeId: Schema.optionalKey(Schema.String),
                      pictureSrc: Schema.optionalKey(Schema.String),
                      title: Schema.optionalKey(Schema.String),
                      description: Schema.optionalKey(Schema.String),
                      value: Schema.optionalKey(Schema.String),
                      displayCondition: Schema.optionalKey(
                        Schema.Struct({
                          isEnabled: Schema.optionalKey(Schema.Boolean),
                          condition: Schema.optionalKey(
                            Schema.Struct({
                              logicalOperator: Schema.optionalKey(Schema.Literals(['OR', 'AND'])),
                              comparisons: Schema.optionalKey(
                                Schema.Array(
                                  Schema.Struct({
                                    id: Schema.optionalKey(Schema.Unknown),
                                    variableId: Schema.optionalKey(Schema.Unknown),
                                    comparisonOperator: Schema.optionalKey(Schema.Unknown),
                                    value: Schema.optionalKey(Schema.Unknown),
                                  }),
                                ),
                              ),
                            }),
                          ),
                        }),
                      ),
                    }),
                  ),
                  options: Schema.optionalKey(
                    Schema.Struct({
                      variableId: Schema.optionalKey(Schema.String),
                      isMultipleChoice: Schema.optionalKey(Schema.Boolean),
                      isSearchable: Schema.optionalKey(Schema.Boolean),
                      buttonLabel: Schema.optionalKey(Schema.String),
                      searchInputPlaceholder: Schema.optionalKey(Schema.String),
                      dynamicItems: Schema.optionalKey(
                        Schema.Struct({
                          isEnabled: Schema.optionalKey(Schema.Boolean),
                          titlesVariableId: Schema.optionalKey(Schema.String),
                          descriptionsVariableId: Schema.optionalKey(Schema.String),
                          pictureSrcsVariableId: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    }),
                  ),
                }),
              ]),
            ]).check(
              Schema.makeFilter((input) =>
                Schema.is(
                  Schema.Struct({
                    prefilledValue: Schema.optionalKey(Schema.String),
                    runtimeOptions: Schema.optionalKey(
                      Schema.Struct({
                        paymentIntentSecret: Schema.String,
                        amountLabel: Schema.String,
                        publicKey: Schema.String,
                      }),
                    ),
                  }),
                )(input),
              ),
            ),
          ),
          clientSideActions: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.Struct({
                  type: Schema.Literal('scriptToExecute'),
                  scriptToExecute: Schema.Struct({
                    content: Schema.String,
                    isUnsafe: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'Deprecated compatibility field. Servers emit true so older preview clients keep using their sandbox. Current clients ignore this field.',
                      }),
                    ),
                    isCode: Schema.optionalKey(Schema.Boolean),
                    args: Schema.Array(
                      Schema.Struct({
                        id: Schema.String,
                        value: Schema.optionalKey(
                          Schema.Union([
                            Schema.Union([
                              Schema.Union([
                                Schema.Union([Schema.String, Schema.Number]),
                                Schema.Boolean,
                              ]),
                              Schema.Array(Schema.Union([Schema.String, Schema.Null])),
                            ]),
                            Schema.Null,
                          ]),
                        ),
                      }),
                    ),
                  }),
                  lastBubbleBlockId: Schema.optionalKey(Schema.String),
                  expectsDedicatedReply: Schema.optionalKey(Schema.Boolean),
                }),
                Schema.Struct({
                  type: Schema.Literal('redirect'),
                  redirect: Schema.Struct({
                    url: Schema.optionalKey(Schema.String),
                    isNewTab: Schema.optionalKey(Schema.Boolean),
                  }),
                  lastBubbleBlockId: Schema.optionalKey(Schema.String),
                  expectsDedicatedReply: Schema.optionalKey(Schema.Boolean),
                }),
                Schema.Struct({
                  type: Schema.Literal('chatwoot'),
                  chatwoot: Schema.Struct({
                    scriptToExecute: Schema.Struct({
                      content: Schema.String,
                      isUnsafe: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            'Deprecated compatibility field. Servers emit true so older preview clients keep using their sandbox. Current clients ignore this field.',
                        }),
                      ),
                      isCode: Schema.optionalKey(Schema.Boolean),
                      args: Schema.Array(
                        Schema.Struct({
                          id: Schema.String,
                          value: Schema.optionalKey(
                            Schema.Union([
                              Schema.Union([
                                Schema.Union([
                                  Schema.Union([Schema.Unknown, Schema.Unknown]),
                                  Schema.Boolean,
                                ]),
                                Schema.Array(Schema.Union([Schema.String, Schema.Null])),
                              ]),
                              Schema.Null,
                            ]),
                          ),
                        }),
                      ),
                    }),
                  }),
                  lastBubbleBlockId: Schema.optionalKey(Schema.String),
                  expectsDedicatedReply: Schema.optionalKey(Schema.Boolean),
                }),
                Schema.Struct({
                  type: Schema.Literal('googleAnalytics'),
                  googleAnalytics: Schema.Struct({
                    trackingId: Schema.optionalKey(Schema.String),
                    category: Schema.optionalKey(Schema.String),
                    action: Schema.optionalKey(Schema.String),
                    label: Schema.optionalKey(Schema.String),
                    value: Schema.optionalKey(Schema.Unknown),
                    sendTo: Schema.optionalKey(Schema.String),
                  }),
                  lastBubbleBlockId: Schema.optionalKey(Schema.String),
                  expectsDedicatedReply: Schema.optionalKey(Schema.Boolean),
                }),
                Schema.Struct({
                  type: Schema.Literal('wait'),
                  wait: Schema.Struct({ secondsToWaitFor: Schema.Number }),
                  lastBubbleBlockId: Schema.optionalKey(Schema.String),
                  expectsDedicatedReply: Schema.optionalKey(Schema.Boolean),
                }),
                Schema.Struct({
                  type: Schema.Literal('setVariable'),
                  setVariable: Schema.Struct({
                    scriptToExecute: Schema.Struct({
                      content: Schema.String,
                      isUnsafe: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            'Deprecated compatibility field. Servers emit true so older preview clients keep using their sandbox. Current clients ignore this field.',
                        }),
                      ),
                      isCode: Schema.optionalKey(Schema.Boolean),
                      args: Schema.Array(
                        Schema.Struct({
                          id: Schema.String,
                          value: Schema.optionalKey(
                            Schema.Union([
                              Schema.Union([
                                Schema.Union([
                                  Schema.Union([Schema.Unknown, Schema.Unknown]),
                                  Schema.Boolean,
                                ]),
                                Schema.Array(Schema.Union([Schema.String, Schema.Null])),
                              ]),
                              Schema.Null,
                            ]),
                          ),
                        }),
                      ),
                    }),
                  }),
                  lastBubbleBlockId: Schema.optionalKey(Schema.String),
                  expectsDedicatedReply: Schema.optionalKey(Schema.Boolean),
                }),
                Schema.Struct({
                  type: Schema.Literal('streamOpenAiChatCompletion'),
                  streamOpenAiChatCompletion: Schema.Struct({
                    messages: Schema.Array(
                      Schema.Struct({
                        content: Schema.optionalKey(Schema.String),
                        role: Schema.optionalKey(Schema.Literals(['system', 'user', 'assistant'])),
                      }),
                    ),
                  }),
                  lastBubbleBlockId: Schema.optionalKey(Schema.String),
                  expectsDedicatedReply: Schema.optionalKey(Schema.Boolean),
                }),
                Schema.Struct({
                  type: Schema.Literal('httpRequestToExecute'),
                  httpRequestToExecute: Schema.Struct({
                    url: Schema.String,
                    headers: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
                    body: Schema.optionalKey(Schema.Unknown),
                    method: Schema.optionalKey(
                      Schema.Literals([
                        'POST',
                        'GET',
                        'PUT',
                        'DELETE',
                        'PATCH',
                        'HEAD',
                        'CONNECT',
                        'OPTIONS',
                        'TRACE',
                      ]),
                    ),
                  }),
                  lastBubbleBlockId: Schema.optionalKey(Schema.String),
                  expectsDedicatedReply: Schema.optionalKey(Schema.Boolean),
                }),
                Schema.Struct({
                  type: Schema.Literal('startPropsToInject'),
                  startPropsToInject: Schema.Struct({
                    googleAnalyticsId: Schema.optionalKey(Schema.String),
                    pixelIds: Schema.optionalKey(Schema.Array(Schema.String)),
                    gtmId: Schema.optionalKey(Schema.String),
                    customHeadCode: Schema.optionalKey(Schema.String),
                  }),
                  lastBubbleBlockId: Schema.optionalKey(Schema.String),
                  expectsDedicatedReply: Schema.optionalKey(Schema.Boolean),
                }),
                Schema.Struct({
                  type: Schema.Literal('pixel'),
                  pixel: Schema.Union([
                    Schema.Struct({
                      pixelId: Schema.optionalKey(Schema.String),
                      isInitSkip: Schema.optionalKey(Schema.Boolean),
                      params: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            id: Schema.String,
                            key: Schema.optionalKey(Schema.String),
                            value: Schema.optionalKey(Schema.Unknown),
                          }),
                        ),
                      ),
                      eventType: Schema.optionalKey(Schema.Unknown),
                    }),
                    LeadSchema,
                    Schema.Struct({
                      pixelId: Schema.optionalKey(Schema.String),
                      isInitSkip: Schema.optionalKey(Schema.Boolean),
                      params: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            id: Schema.String,
                            key: Schema.optionalKey(Schema.String),
                            value: Schema.optionalKey(Schema.Unknown),
                          }),
                        ),
                      ),
                      eventType: Schema.Literal('Custom'),
                      name: Schema.optionalKey(Schema.String),
                    }),
                  ]),
                  lastBubbleBlockId: Schema.optionalKey(Schema.String),
                  expectsDedicatedReply: Schema.optionalKey(Schema.Boolean),
                }),
                Schema.Struct({
                  type: Schema.Literal('stream'),
                  stream: Schema.Literal(true),
                  lastBubbleBlockId: Schema.optionalKey(Schema.String),
                  expectsDedicatedReply: Schema.optionalKey(Schema.Boolean),
                }),
                Schema.Struct({
                  type: Schema.Literal('codeToExecute'),
                  codeToExecute: Schema.Struct({
                    args: Schema.Record(Schema.String, Schema.Unknown),
                    content: Schema.String,
                  }),
                  lastBubbleBlockId: Schema.optionalKey(Schema.String),
                  expectsDedicatedReply: Schema.optionalKey(Schema.Boolean),
                }),
                Schema.Struct({
                  type: Schema.Literal('listenForWebhook'),
                  room: Schema.String,
                  token: Schema.String,
                  lastBubbleBlockId: Schema.optionalKey(Schema.String),
                  expectsDedicatedReply: Schema.optionalKey(Schema.Boolean),
                }),
              ]),
            ).annotate({ description: 'Actions to execute on the client side' }),
          ),
          logs: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                status: Schema.optionalKey(Schema.String),
                description: Schema.String,
                details: Schema.optionalKey(Schema.String),
                context: Schema.optionalKey(Schema.String),
              }),
            ).annotate({ description: 'Logs that were saved during the last execution' }),
          ),
          dynamicTheme: Schema.optionalKey(
            Schema.Struct({
              hostAvatarUrl: Schema.optionalKey(Schema.String),
              guestAvatarUrl: Schema.optionalKey(Schema.String),
              backgroundUrl: Schema.optionalKey(Schema.String),
            }).annotate({
              description:
                'If the typebot contains dynamic avatars, dynamicTheme returns the new avatar URLs whenever their variables are updated.',
            }),
          ),
          progress: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'If progress bar is enabled, this field will return a number between 0 and 100 indicating the current progress based on the longest remaining path of the flow.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TypebotsTypebotIdPreviewStartChat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          typebotId: Schema.String.annotate({
            description: "[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)",
          }),
          sessionId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Deprecated and ignored. Preview creation always returns a new session ID. Use the returned sessionId to continue the conversation; existing sessions are never replaced.',
            }),
          ),
          startFrom: Schema.optionalKey(
            Schema.Union([
              Schema.Struct({ type: Schema.Literal('group'), groupId: Schema.String }),
              Schema.Struct({ type: Schema.Literal('event'), eventId: Schema.String }),
            ]),
          ),
          message: Schema.optionalKey(
            Schema.Union([
              Schema.Struct({
                type: Schema.Literal('text'),
                text: Schema.String,
                metadata: Schema.optionalKey(
                  Schema.Struct({ replyId: Schema.optionalKey(Schema.String) }),
                ),
                attachedFileUrls: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description:
                      'Can only be provided if current input block is a text input block that allows attachments',
                  }),
                ),
              }),
              Schema.Struct({ type: Schema.Literal('audio'), url: Schema.String }).annotate({
                description:
                  'Can only be provided if current input block is a text input block that allows audio clips',
              }),
              Schema.Struct({ type: Schema.Literal('command'), command: Schema.String }),
            ]).annotate({
              description:
                "Only provide it if your flow starts with an input block and you'd like to directly provide an answer to it.",
            }),
          ),
          isStreamEnabled: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'If enabled, you will be required to stream OpenAI completions on a client and send the generated response back to the API.',
          }),
          isOnlyRegistering: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'If set to `true`, it will only register the session and not start the bot. This is used for 3rd party chat platforms as it can require a session to be registered before sending the first message.',
          }),
          prefilledVariables: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Unknown).annotate({
              description:
                '[More info about prefilled variables.](../../editor/variables#prefilled-variables)',
            }),
          ),
          isProgressBarEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Override whether progress tracking is enabled for this preview session.',
            }),
          ),
          textBubbleContentFormat: Schema.Literals(['richText', 'markdown']).pipe(
            Schema.withDecodingDefault(Effect.succeed('richText')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          previewWebhookRoom: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Webhook channel for a preview, independent of its session ID.',
            }),
          ),
          sessionId: Schema.String.annotate({
            description: 'To save and use for /continueChat requests.',
          }),
          typebot: Schema.Struct({
            id: Schema.String,
            version: Schema.Union([
              Schema.Literals(['3', '4', '5']),
              Schema.Literals(['6', '6.1']),
            ]),
            theme: Schema.Struct({
              general: Schema.optionalKey(
                Schema.Struct({
                  font: Schema.optionalKey(
                    Schema.Union([
                      Schema.String,
                      Schema.Union([
                        GoogleSchema,
                        Schema.Struct({
                          type: Schema.Literal('Custom'),
                          family: Schema.optionalKey(Schema.String),
                          css: Schema.optionalKey(Schema.String),
                          url: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Deprecated, use `css` instead',
                            }),
                          ),
                        }),
                      ]),
                    ]),
                  ),
                  background: Schema.optionalKey(
                    Schema.Struct({
                      type: Schema.optionalKey(Schema.Literals(['Color', 'Image', 'None'])),
                      content: Schema.optionalKey(Schema.String),
                    }),
                  ),
                  progressBar: Schema.optionalKey(
                    Schema.Struct({
                      isEnabled: Schema.optionalKey(Schema.Boolean),
                      color: Schema.optionalKey(Schema.String),
                      backgroundColor: Schema.optionalKey(Schema.String),
                      placement: Schema.optionalKey(Schema.Literals(['Top', 'Bottom'])),
                      thickness: Schema.optionalKey(Schema.Number),
                      position: Schema.optionalKey(Schema.Literals(['fixed', 'absolute'])),
                    }),
                  ),
                }),
              ),
              chat: Schema.optionalKey(
                Schema.Struct({
                  container: Schema.optionalKey(
                    Schema.Struct({
                      maxWidth: Schema.optionalKey(Schema.String),
                      maxHeight: Schema.optionalKey(Schema.String),
                      backgroundColor: Schema.optionalKey(Schema.String),
                      color: Schema.optionalKey(Schema.String),
                      blur: Schema.optionalKey(Schema.Number),
                      opacity: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isGreaterThanOrEqualTo(0),
                          Schema.isLessThanOrEqualTo(1),
                        ),
                      ),
                      shadow: Schema.optionalKey(
                        Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                      ),
                      border: Schema.optionalKey(
                        Schema.Struct({
                          thickness: Schema.optionalKey(Schema.Number),
                          color: Schema.optionalKey(Schema.String),
                          roundeness: Schema.optionalKey(
                            Schema.Literals(['none', 'medium', 'large', 'custom']),
                          ),
                          customRoundeness: Schema.optionalKey(Schema.Number),
                          opacity: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(1),
                            ),
                          ),
                        }),
                      ),
                    }),
                  ),
                  hostAvatar: Schema.optionalKey(
                    Schema.Struct({
                      isEnabled: Schema.optionalKey(Schema.Boolean),
                      url: Schema.optionalKey(Schema.String),
                    }),
                  ),
                  guestAvatar: Schema.optionalKey(
                    Schema.Struct({
                      isEnabled: Schema.optionalKey(Schema.Boolean),
                      url: Schema.optionalKey(Schema.String),
                    }),
                  ),
                  hostBubbles: Schema.optionalKey(
                    Schema.Struct({
                      backgroundColor: Schema.optionalKey(Schema.String),
                      color: Schema.optionalKey(Schema.String),
                      blur: Schema.optionalKey(Schema.Number),
                      opacity: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isGreaterThanOrEqualTo(0),
                          Schema.isLessThanOrEqualTo(1),
                        ),
                      ),
                      shadow: Schema.optionalKey(
                        Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                      ),
                      border: Schema.optionalKey(
                        Schema.Struct({
                          thickness: Schema.optionalKey(Schema.Number),
                          color: Schema.optionalKey(Schema.String),
                          roundeness: Schema.optionalKey(
                            Schema.Literals(['none', 'medium', 'large', 'custom']),
                          ),
                          customRoundeness: Schema.optionalKey(Schema.Number),
                          opacity: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(1),
                            ),
                          ),
                        }),
                      ),
                    }),
                  ),
                  guestBubbles: Schema.optionalKey(
                    Schema.Struct({
                      backgroundColor: Schema.optionalKey(Schema.String),
                      color: Schema.optionalKey(Schema.String),
                      blur: Schema.optionalKey(Schema.Number),
                      opacity: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isGreaterThanOrEqualTo(0),
                          Schema.isLessThanOrEqualTo(1),
                        ),
                      ),
                      shadow: Schema.optionalKey(
                        Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                      ),
                      border: Schema.optionalKey(
                        Schema.Struct({
                          thickness: Schema.optionalKey(Schema.Number),
                          color: Schema.optionalKey(Schema.String),
                          roundeness: Schema.optionalKey(
                            Schema.Literals(['none', 'medium', 'large', 'custom']),
                          ),
                          customRoundeness: Schema.optionalKey(Schema.Number),
                          opacity: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(1),
                            ),
                          ),
                        }),
                      ),
                    }),
                  ),
                  buttons: Schema.optionalKey(
                    Schema.Struct({
                      backgroundColor: Schema.optionalKey(Schema.String),
                      color: Schema.optionalKey(Schema.String),
                      blur: Schema.optionalKey(Schema.Number),
                      opacity: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isGreaterThanOrEqualTo(0),
                          Schema.isLessThanOrEqualTo(1),
                        ),
                      ),
                      shadow: Schema.optionalKey(
                        Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                      ),
                      border: Schema.optionalKey(
                        Schema.Struct({
                          thickness: Schema.optionalKey(Schema.Number),
                          color: Schema.optionalKey(Schema.String),
                          roundeness: Schema.optionalKey(
                            Schema.Literals(['none', 'medium', 'large', 'custom']),
                          ),
                          customRoundeness: Schema.optionalKey(Schema.Number),
                          opacity: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(1),
                            ),
                          ),
                        }),
                      ),
                    }),
                  ),
                  inputs: Schema.optionalKey(
                    Schema.Struct({
                      backgroundColor: Schema.optionalKey(Schema.String),
                      color: Schema.optionalKey(Schema.String),
                      blur: Schema.optionalKey(Schema.Number),
                      opacity: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isGreaterThanOrEqualTo(0),
                          Schema.isLessThanOrEqualTo(1),
                        ),
                      ),
                      shadow: Schema.optionalKey(
                        Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                      ),
                      border: Schema.optionalKey(
                        Schema.Struct({
                          thickness: Schema.optionalKey(Schema.Number),
                          color: Schema.optionalKey(Schema.String),
                          roundeness: Schema.optionalKey(
                            Schema.Literals(['none', 'medium', 'large', 'custom']),
                          ),
                          customRoundeness: Schema.optionalKey(Schema.Number),
                          opacity: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(1),
                            ),
                          ),
                        }),
                      ),
                      placeholderColor: Schema.optionalKey(Schema.String),
                    }),
                  ),
                  roundness: Schema.optionalKey(
                    Schema.Literals(['none', 'medium', 'large']).annotate({
                      description: 'Deprecated, use `container.border.roundeness` instead',
                    }),
                  ),
                  buttonsInput: Schema.optionalKey(
                    Schema.Struct({
                      layout: Schema.optionalKey(Schema.Literals(['wrap', 'vertical'])),
                    }),
                  ),
                }),
              ),
              customCss: Schema.optionalKey(Schema.String),
            }),
            settings: Schema.Struct({
              general: Schema.optionalKey(
                Schema.Struct({
                  isBrandingEnabled: Schema.optionalKey(Schema.Boolean),
                  isTypingEmulationEnabled: Schema.optionalKey(Schema.Boolean),
                  isInputPrefillEnabled: Schema.optionalKey(Schema.Boolean),
                  isHideQueryParamsEnabled: Schema.optionalKey(Schema.Boolean),
                  isNewResultOnRefreshEnabled: Schema.optionalKey(Schema.Boolean),
                  rememberUser: Schema.optionalKey(
                    Schema.Struct({
                      isEnabled: Schema.optionalKey(Schema.Boolean),
                      storage: Schema.optionalKey(Schema.Literals(['session', 'local'])),
                    }),
                  ),
                  systemMessages: Schema.optionalKey(
                    Schema.Struct({
                      invalidMessage: Schema.optionalKey(Schema.String),
                      botClosed: Schema.optionalKey(Schema.String),
                      networkErrorTitle: Schema.optionalKey(Schema.String),
                      networkErrorMessage: Schema.optionalKey(Schema.String),
                      popupBlockedTitle: Schema.optionalKey(Schema.String),
                      popupBlockedDescription: Schema.optionalKey(Schema.String),
                      popupBlockedButtonLabel: Schema.optionalKey(Schema.String),
                      fileUploadError: Schema.optionalKey(Schema.String),
                      fileUploadSizeError: Schema.optionalKey(Schema.String),
                      whatsAppPictureChoiceSelectLabel: Schema.optionalKey(Schema.String),
                    }),
                  ),
                }),
              ),
              typingEmulation: Schema.optionalKey(
                Schema.Struct({
                  enabled: Schema.optionalKey(Schema.Boolean),
                  speed: Schema.optionalKey(Schema.Number),
                  maxDelay: Schema.optionalKey(Schema.Number),
                  delayBetweenBubbles: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isGreaterThanOrEqualTo(0),
                      Schema.isLessThanOrEqualTo(5),
                    ),
                  ),
                  isDisabledOnFirstMessage: Schema.optionalKey(Schema.Boolean),
                }),
              ),
            }),
            publishedAt: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          }),
          lastMessageNewFormat: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The sent message is validated and formatted on the backend. For example, if for a date input you replied something like `tomorrow`, the backend will convert it to a date string. This field returns the formatted message.',
            }),
          ),
          messages: Schema.Array(
            Schema.Struct({ id: Schema.String }).check(
              Schema.makeFilter((input) =>
                Schema.is(
                  Schema.Union([
                    Schema.Struct({
                      type: Schema.Literal('text'),
                      content: Schema.Union([
                        Schema.Struct({
                          type: Schema.Literal('richText'),
                          richText: Schema.optionalKey(Schema.Unknown),
                        }),
                        Schema.Struct({
                          type: Schema.Literal('markdown'),
                          markdown: Schema.String,
                        }),
                      ]),
                    }),
                    Schema.Struct({
                      type: Schema.Literal('image'),
                      content: Schema.Struct({
                        url: Schema.optionalKey(Schema.String),
                        clickLink: Schema.optionalKey(
                          Schema.Struct({
                            url: Schema.optionalKey(Schema.String),
                            alt: Schema.optionalKey(Schema.String),
                          }),
                        ),
                      }),
                    }),
                    Schema.Struct({
                      type: Schema.Literal('video'),
                      content: Schema.Struct({
                        url: Schema.optionalKey(Schema.String),
                        id: Schema.optionalKey(Schema.String),
                        type: Schema.optionalKey(
                          Schema.Literals(['url', 'youtube', 'vimeo', 'tiktok', 'gumlet']),
                        ),
                        height: Schema.optionalKey(Schema.Unknown),
                        aspectRatio: Schema.optionalKey(Schema.String),
                        maxWidth: Schema.optionalKey(Schema.String),
                        queryParamsStr: Schema.optionalKey(Schema.String),
                        areControlsDisplayed: Schema.optionalKey(Schema.Boolean),
                        isAutoplayEnabled: Schema.optionalKey(Schema.Boolean),
                      }),
                    }),
                    Schema.Struct({
                      type: Schema.Literal('audio'),
                      content: Schema.Struct({
                        url: Schema.optionalKey(Schema.String),
                        isAutoplayEnabled: Schema.optionalKey(Schema.Boolean),
                      }),
                    }),
                    Schema.Struct({
                      type: Schema.Literal('embed'),
                      content: Schema.Struct({
                        url: Schema.optionalKey(Schema.String),
                        height: Schema.optionalKey(Schema.Unknown),
                        waitForEvent: Schema.optionalKey(
                          Schema.Struct({
                            isEnabled: Schema.optionalKey(Schema.Boolean),
                            name: Schema.optionalKey(Schema.String),
                            saveDataInVariableId: Schema.optionalKey(Schema.String),
                          }),
                        ),
                      }),
                    }),
                    Schema.Struct({
                      type: Schema.Literal('custom-embed'),
                      content: Schema.Struct({
                        url: Schema.optionalKey(Schema.String),
                        waitForEventFunction: Schema.optionalKey(
                          Schema.Struct({
                            args: Schema.Record(Schema.String, Schema.Unknown),
                            content: Schema.String,
                          }),
                        ),
                        initFunction: Schema.Struct({
                          args: Schema.Record(Schema.String, Schema.Unknown),
                          content: Schema.String,
                        }),
                      }),
                    }),
                  ]),
                )(input),
              ),
            ),
          ),
          input: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                TextInputSchema,
                ChoiceInputSchema,
                EmailInputSchema,
                Schema.Struct({
                  id: Schema.String,
                  outgoingEdgeId: Schema.optionalKey(Schema.String),
                  type: Schema.Literal('number input'),
                  options: Schema.optionalKey(
                    Schema.Struct({
                      variableId: Schema.optionalKey(Schema.String),
                      labels: Schema.optionalKey(
                        Schema.Struct({
                          placeholder: Schema.optionalKey(Schema.String),
                          button: Schema.optionalKey(Schema.String),
                        }),
                      ),
                      min: Schema.optionalKey(Schema.Unknown),
                      max: Schema.optionalKey(Schema.Unknown),
                      step: Schema.optionalKey(Schema.Unknown),
                      locale: Schema.optionalKey(
                        Schema.String.check(Schema.isPattern(/^[a-z]{2}(-[A-Z]{2})?$/)),
                      ),
                      style: Schema.optionalKey(
                        Schema.Literals(['decimal', 'currency', 'percent', 'unit']),
                      ),
                      currency: Schema.optionalKey(Schema.String),
                      unit: Schema.optionalKey(
                        Schema.Literals([
                          'acre',
                          'bit',
                          'byte',
                          'celsius',
                          'centimeter',
                          'day',
                          'degree',
                          'fahrenheit',
                          'fluid-ounce',
                          'foot',
                          'gallon',
                          'gigabit',
                          'gigabyte',
                          'gram',
                          'hectare',
                          'hour',
                          'inch',
                          'kilobit',
                          'kilobyte',
                          'kilogram',
                          'kilometer',
                          'liter',
                          'megabit',
                          'megabyte',
                          'meter',
                          'microsecond',
                          'mile',
                          'mile-scandinavian',
                          'milliliter',
                          'millimeter',
                          'millisecond',
                          'minute',
                          'month',
                          'nanosecond',
                          'ounce',
                          'percent',
                          'petabyte',
                          'pound',
                          'second',
                          'stone',
                          'terabit',
                          'terabyte',
                          'week',
                          'yard',
                          'year',
                        ]),
                      ),
                    }),
                  ),
                }),
                UrlInputSchema,
                PhoneNumberInputSchema,
                DateInputSchema,
                TimeInputSchema,
                PaymentInputSchema,
                Schema.Struct({
                  id: Schema.String,
                  outgoingEdgeId: Schema.optionalKey(Schema.String),
                  type: Schema.Literal('rating input'),
                  options: Schema.optionalKey(
                    Schema.Struct({
                      variableId: Schema.optionalKey(Schema.String),
                      buttonType: Schema.optionalKey(
                        Schema.Union([Schema.Literal('Icons'), Schema.Literal('Numbers')]),
                      ),
                      length: Schema.optionalKey(Schema.Number),
                      startsAt: Schema.optionalKey(Schema.Unknown),
                      labels: Schema.optionalKey(
                        Schema.Struct({
                          left: Schema.optionalKey(Schema.String),
                          right: Schema.optionalKey(Schema.String),
                          button: Schema.optionalKey(Schema.String),
                        }),
                      ),
                      customIcon: Schema.optionalKey(
                        Schema.Struct({
                          isEnabled: Schema.optionalKey(Schema.Boolean),
                          svg: Schema.optionalKey(Schema.String),
                        }),
                      ),
                      isOneClickSubmitEnabled: Schema.optionalKey(Schema.Boolean),
                    }),
                  ),
                }),
                FileInputSchema,
                PictureChoiceInputSchema,
                CardsSchema,
              ]),
              Schema.Union([
                Schema.Struct({
                  id: Schema.String,
                  outgoingEdgeId: Schema.optionalKey(Schema.String),
                  type: Schema.Literal('choice input'),
                  items: Schema.Array(
                    Schema.Struct({
                      id: Schema.String,
                      blockId: Schema.optionalKey(Schema.String),
                      outgoingEdgeId: Schema.optionalKey(Schema.String),
                      content: Schema.optionalKey(Schema.String),
                      value: Schema.optionalKey(Schema.String),
                      displayCondition: Schema.optionalKey(
                        Schema.Struct({
                          isEnabled: Schema.optionalKey(Schema.Boolean),
                          condition: Schema.optionalKey(
                            Schema.Struct({
                              logicalOperator: Schema.optionalKey(Schema.Literals(['OR', 'AND'])),
                              comparisons: Schema.optionalKey(
                                Schema.Array(
                                  Schema.Struct({
                                    id: Schema.optionalKey(Schema.Unknown),
                                    variableId: Schema.optionalKey(Schema.Unknown),
                                    comparisonOperator: Schema.optionalKey(Schema.Unknown),
                                    value: Schema.optionalKey(Schema.Unknown),
                                  }),
                                ),
                              ),
                            }),
                          ),
                        }),
                      ),
                    }),
                  ),
                  options: Schema.optionalKey(
                    Schema.Struct({
                      variableId: Schema.optionalKey(Schema.String),
                      isMultipleChoice: Schema.optionalKey(Schema.Boolean),
                      buttonLabel: Schema.optionalKey(Schema.String),
                      dynamicVariableId: Schema.optionalKey(Schema.String),
                      isSearchable: Schema.optionalKey(Schema.Boolean),
                      searchInputPlaceholder: Schema.optionalKey(Schema.String),
                      areInitialSearchButtonsVisible: Schema.optionalKey(Schema.Boolean),
                    }),
                  ),
                }),
                Schema.Struct({
                  id: Schema.String,
                  outgoingEdgeId: Schema.optionalKey(Schema.String),
                  type: Schema.Literal('file input'),
                  options: Schema.optionalKey(
                    Schema.Struct({
                      variableId: Schema.optionalKey(Schema.String),
                      isRequired: Schema.optionalKey(Schema.Boolean),
                      isMultipleAllowed: Schema.optionalKey(Schema.Boolean),
                      labels: Schema.optionalKey(
                        Schema.Struct({
                          placeholder: Schema.optionalKey(Schema.String),
                          button: Schema.optionalKey(Schema.String),
                          clear: Schema.optionalKey(Schema.String),
                          skip: Schema.optionalKey(Schema.String),
                          success: Schema.optionalKey(
                            Schema.Struct({
                              single: Schema.optionalKey(Schema.String),
                              multiple: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        }),
                      ),
                      allowedFileTypes: Schema.optionalKey(
                        Schema.Struct({
                          isEnabled: Schema.optionalKey(Schema.Boolean),
                          types: Schema.optionalKey(Schema.Array(Schema.String)),
                        }),
                      ),
                      capture: Schema.optionalKey(Schema.Literals(['environment', 'user'])),
                      sizeLimit: Schema.optionalKey(Schema.Number),
                      visibility: Schema.optionalKey(
                        Schema.Literals(['Auto', 'Public', 'Private']),
                      ),
                    }),
                  ),
                }),
                Schema.Struct({
                  id: Schema.String,
                  outgoingEdgeId: Schema.optionalKey(Schema.String),
                  type: Schema.Literal('picture choice input'),
                  items: Schema.Array(
                    Schema.Struct({
                      id: Schema.String,
                      blockId: Schema.optionalKey(Schema.String),
                      outgoingEdgeId: Schema.optionalKey(Schema.String),
                      pictureSrc: Schema.optionalKey(Schema.String),
                      title: Schema.optionalKey(Schema.String),
                      description: Schema.optionalKey(Schema.String),
                      value: Schema.optionalKey(Schema.String),
                      displayCondition: Schema.optionalKey(
                        Schema.Struct({
                          isEnabled: Schema.optionalKey(Schema.Boolean),
                          condition: Schema.optionalKey(
                            Schema.Struct({
                              logicalOperator: Schema.optionalKey(Schema.Literals(['OR', 'AND'])),
                              comparisons: Schema.optionalKey(
                                Schema.Array(
                                  Schema.Struct({
                                    id: Schema.optionalKey(Schema.Unknown),
                                    variableId: Schema.optionalKey(Schema.Unknown),
                                    comparisonOperator: Schema.optionalKey(Schema.Unknown),
                                    value: Schema.optionalKey(Schema.Unknown),
                                  }),
                                ),
                              ),
                            }),
                          ),
                        }),
                      ),
                    }),
                  ),
                  options: Schema.optionalKey(
                    Schema.Struct({
                      variableId: Schema.optionalKey(Schema.String),
                      isMultipleChoice: Schema.optionalKey(Schema.Boolean),
                      isSearchable: Schema.optionalKey(Schema.Boolean),
                      buttonLabel: Schema.optionalKey(Schema.String),
                      searchInputPlaceholder: Schema.optionalKey(Schema.String),
                      dynamicItems: Schema.optionalKey(
                        Schema.Struct({
                          isEnabled: Schema.optionalKey(Schema.Boolean),
                          titlesVariableId: Schema.optionalKey(Schema.String),
                          descriptionsVariableId: Schema.optionalKey(Schema.String),
                          pictureSrcsVariableId: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    }),
                  ),
                }),
              ]),
            ]).check(
              Schema.makeFilter((input) =>
                Schema.is(
                  Schema.Struct({
                    prefilledValue: Schema.optionalKey(Schema.String),
                    runtimeOptions: Schema.optionalKey(
                      Schema.Struct({
                        paymentIntentSecret: Schema.String,
                        amountLabel: Schema.String,
                        publicKey: Schema.String,
                      }),
                    ),
                  }),
                )(input),
              ),
            ),
          ),
          clientSideActions: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.Struct({
                  type: Schema.Literal('scriptToExecute'),
                  scriptToExecute: Schema.Struct({
                    content: Schema.String,
                    isUnsafe: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'Deprecated compatibility field. Servers emit true so older preview clients keep using their sandbox. Current clients ignore this field.',
                      }),
                    ),
                    isCode: Schema.optionalKey(Schema.Boolean),
                    args: Schema.Array(
                      Schema.Struct({
                        id: Schema.String,
                        value: Schema.optionalKey(
                          Schema.Union([
                            Schema.Union([
                              Schema.Union([
                                Schema.Union([Schema.String, Schema.Number]),
                                Schema.Boolean,
                              ]),
                              Schema.Array(Schema.Union([Schema.String, Schema.Null])),
                            ]),
                            Schema.Null,
                          ]),
                        ),
                      }),
                    ),
                  }),
                  lastBubbleBlockId: Schema.optionalKey(Schema.String),
                  expectsDedicatedReply: Schema.optionalKey(Schema.Boolean),
                }),
                Schema.Struct({
                  type: Schema.Literal('redirect'),
                  redirect: Schema.Struct({
                    url: Schema.optionalKey(Schema.String),
                    isNewTab: Schema.optionalKey(Schema.Boolean),
                  }),
                  lastBubbleBlockId: Schema.optionalKey(Schema.String),
                  expectsDedicatedReply: Schema.optionalKey(Schema.Boolean),
                }),
                Schema.Struct({
                  type: Schema.Literal('chatwoot'),
                  chatwoot: Schema.Struct({
                    scriptToExecute: Schema.Struct({
                      content: Schema.String,
                      isUnsafe: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            'Deprecated compatibility field. Servers emit true so older preview clients keep using their sandbox. Current clients ignore this field.',
                        }),
                      ),
                      isCode: Schema.optionalKey(Schema.Boolean),
                      args: Schema.Array(
                        Schema.Struct({
                          id: Schema.String,
                          value: Schema.optionalKey(
                            Schema.Union([
                              Schema.Union([
                                Schema.Union([
                                  Schema.Union([Schema.Unknown, Schema.Unknown]),
                                  Schema.Boolean,
                                ]),
                                Schema.Array(Schema.Union([Schema.String, Schema.Null])),
                              ]),
                              Schema.Null,
                            ]),
                          ),
                        }),
                      ),
                    }),
                  }),
                  lastBubbleBlockId: Schema.optionalKey(Schema.String),
                  expectsDedicatedReply: Schema.optionalKey(Schema.Boolean),
                }),
                Schema.Struct({
                  type: Schema.Literal('googleAnalytics'),
                  googleAnalytics: Schema.Struct({
                    trackingId: Schema.optionalKey(Schema.String),
                    category: Schema.optionalKey(Schema.String),
                    action: Schema.optionalKey(Schema.String),
                    label: Schema.optionalKey(Schema.String),
                    value: Schema.optionalKey(Schema.Unknown),
                    sendTo: Schema.optionalKey(Schema.String),
                  }),
                  lastBubbleBlockId: Schema.optionalKey(Schema.String),
                  expectsDedicatedReply: Schema.optionalKey(Schema.Boolean),
                }),
                Schema.Struct({
                  type: Schema.Literal('wait'),
                  wait: Schema.Struct({ secondsToWaitFor: Schema.Number }),
                  lastBubbleBlockId: Schema.optionalKey(Schema.String),
                  expectsDedicatedReply: Schema.optionalKey(Schema.Boolean),
                }),
                Schema.Struct({
                  type: Schema.Literal('setVariable'),
                  setVariable: Schema.Struct({
                    scriptToExecute: Schema.Struct({
                      content: Schema.String,
                      isUnsafe: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            'Deprecated compatibility field. Servers emit true so older preview clients keep using their sandbox. Current clients ignore this field.',
                        }),
                      ),
                      isCode: Schema.optionalKey(Schema.Boolean),
                      args: Schema.Array(
                        Schema.Struct({
                          id: Schema.String,
                          value: Schema.optionalKey(
                            Schema.Union([
                              Schema.Union([
                                Schema.Union([
                                  Schema.Union([Schema.Unknown, Schema.Unknown]),
                                  Schema.Boolean,
                                ]),
                                Schema.Array(Schema.Union([Schema.String, Schema.Null])),
                              ]),
                              Schema.Null,
                            ]),
                          ),
                        }),
                      ),
                    }),
                  }),
                  lastBubbleBlockId: Schema.optionalKey(Schema.String),
                  expectsDedicatedReply: Schema.optionalKey(Schema.Boolean),
                }),
                Schema.Struct({
                  type: Schema.Literal('streamOpenAiChatCompletion'),
                  streamOpenAiChatCompletion: Schema.Struct({
                    messages: Schema.Array(
                      Schema.Struct({
                        content: Schema.optionalKey(Schema.String),
                        role: Schema.optionalKey(Schema.Literals(['system', 'user', 'assistant'])),
                      }),
                    ),
                  }),
                  lastBubbleBlockId: Schema.optionalKey(Schema.String),
                  expectsDedicatedReply: Schema.optionalKey(Schema.Boolean),
                }),
                Schema.Struct({
                  type: Schema.Literal('httpRequestToExecute'),
                  httpRequestToExecute: Schema.Struct({
                    url: Schema.String,
                    headers: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
                    body: Schema.optionalKey(Schema.Unknown),
                    method: Schema.optionalKey(
                      Schema.Literals([
                        'POST',
                        'GET',
                        'PUT',
                        'DELETE',
                        'PATCH',
                        'HEAD',
                        'CONNECT',
                        'OPTIONS',
                        'TRACE',
                      ]),
                    ),
                  }),
                  lastBubbleBlockId: Schema.optionalKey(Schema.String),
                  expectsDedicatedReply: Schema.optionalKey(Schema.Boolean),
                }),
                Schema.Struct({
                  type: Schema.Literal('startPropsToInject'),
                  startPropsToInject: Schema.Struct({
                    googleAnalyticsId: Schema.optionalKey(Schema.String),
                    pixelIds: Schema.optionalKey(Schema.Array(Schema.String)),
                    gtmId: Schema.optionalKey(Schema.String),
                    customHeadCode: Schema.optionalKey(Schema.String),
                  }),
                  lastBubbleBlockId: Schema.optionalKey(Schema.String),
                  expectsDedicatedReply: Schema.optionalKey(Schema.Boolean),
                }),
                Schema.Struct({
                  type: Schema.Literal('pixel'),
                  pixel: Schema.Union([
                    Schema.Struct({
                      pixelId: Schema.optionalKey(Schema.String),
                      isInitSkip: Schema.optionalKey(Schema.Boolean),
                      params: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            id: Schema.String,
                            key: Schema.optionalKey(Schema.String),
                            value: Schema.optionalKey(Schema.Unknown),
                          }),
                        ),
                      ),
                      eventType: Schema.optionalKey(Schema.Unknown),
                    }),
                    LeadSchema,
                    Schema.Struct({
                      pixelId: Schema.optionalKey(Schema.String),
                      isInitSkip: Schema.optionalKey(Schema.Boolean),
                      params: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            id: Schema.String,
                            key: Schema.optionalKey(Schema.String),
                            value: Schema.optionalKey(Schema.Unknown),
                          }),
                        ),
                      ),
                      eventType: Schema.Literal('Custom'),
                      name: Schema.optionalKey(Schema.String),
                    }),
                  ]),
                  lastBubbleBlockId: Schema.optionalKey(Schema.String),
                  expectsDedicatedReply: Schema.optionalKey(Schema.Boolean),
                }),
                Schema.Struct({
                  type: Schema.Literal('stream'),
                  stream: Schema.Literal(true),
                  lastBubbleBlockId: Schema.optionalKey(Schema.String),
                  expectsDedicatedReply: Schema.optionalKey(Schema.Boolean),
                }),
                Schema.Struct({
                  type: Schema.Literal('codeToExecute'),
                  codeToExecute: Schema.Struct({
                    args: Schema.Record(Schema.String, Schema.Unknown),
                    content: Schema.String,
                  }),
                  lastBubbleBlockId: Schema.optionalKey(Schema.String),
                  expectsDedicatedReply: Schema.optionalKey(Schema.Boolean),
                }),
                Schema.Struct({
                  type: Schema.Literal('listenForWebhook'),
                  room: Schema.String,
                  token: Schema.String,
                  lastBubbleBlockId: Schema.optionalKey(Schema.String),
                  expectsDedicatedReply: Schema.optionalKey(Schema.Boolean),
                }),
              ]),
            ).annotate({ description: 'Actions to execute on the client side' }),
          ),
          logs: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                status: Schema.optionalKey(Schema.String),
                description: Schema.String,
                details: Schema.optionalKey(Schema.String),
                context: Schema.optionalKey(Schema.String),
              }),
            ).annotate({ description: 'Logs that were saved during the last execution' }),
          ),
          dynamicTheme: Schema.optionalKey(
            Schema.Struct({
              hostAvatarUrl: Schema.optionalKey(Schema.String),
              guestAvatarUrl: Schema.optionalKey(Schema.String),
              backgroundUrl: Schema.optionalKey(Schema.String),
            }).annotate({
              description:
                'If the typebot contains dynamic avatars, dynamicTheme returns the new avatar URLs whenever their variables are updated.',
            }),
          ),
          progress: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'If progress bar is enabled, this field will return a number between 0 and 100 indicating the current progress based on the longest remaining path of the flow.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TemplatesTemplateSlugPreviewStartChat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          templateSlug: Schema.String,
          sessionId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Deprecated and ignored. Preview creation always returns a new session ID. Use the returned sessionId to continue the conversation; existing sessions are never replaced.',
            }),
          ),
          startFrom: Schema.optionalKey(
            Schema.Union([
              Schema.Struct({ type: Schema.Literal('group'), groupId: Schema.String }),
              Schema.Struct({ type: Schema.Literal('event'), eventId: Schema.String }),
            ]),
          ),
          message: Schema.optionalKey(
            Schema.Union([
              Schema.Struct({
                type: Schema.Literal('text'),
                text: Schema.String,
                metadata: Schema.optionalKey(
                  Schema.Struct({ replyId: Schema.optionalKey(Schema.String) }),
                ),
                attachedFileUrls: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description:
                      'Can only be provided if current input block is a text input block that allows attachments',
                  }),
                ),
              }),
              Schema.Struct({ type: Schema.Literal('audio'), url: Schema.String }).annotate({
                description:
                  'Can only be provided if current input block is a text input block that allows audio clips',
              }),
              Schema.Struct({ type: Schema.Literal('command'), command: Schema.String }),
            ]).annotate({
              description:
                "Only provide it if your flow starts with an input block and you'd like to directly provide an answer to it.",
            }),
          ),
          isStreamEnabled: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'If enabled, you will be required to stream OpenAI completions on a client and send the generated response back to the API.',
          }),
          isOnlyRegistering: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'If set to `true`, it will only register the session and not start the bot. This is used for 3rd party chat platforms as it can require a session to be registered before sending the first message.',
          }),
          prefilledVariables: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Unknown).annotate({
              description:
                '[More info about prefilled variables.](../../editor/variables#prefilled-variables)',
            }),
          ),
          textBubbleContentFormat: Schema.Literals(['richText', 'markdown']).pipe(
            Schema.withDecodingDefault(Effect.succeed('richText')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          previewWebhookRoom: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Webhook channel for a preview, independent of its session ID.',
            }),
          ),
          sessionId: Schema.String.annotate({
            description: 'To save and use for /continueChat requests.',
          }),
          typebot: Schema.Struct({
            id: Schema.String,
            version: Schema.Union([
              Schema.Literals(['3', '4', '5']),
              Schema.Literals(['6', '6.1']),
            ]),
            theme: Schema.Struct({
              general: Schema.optionalKey(
                Schema.Struct({
                  font: Schema.optionalKey(
                    Schema.Union([
                      Schema.String,
                      Schema.Union([
                        GoogleSchema,
                        Schema.Struct({
                          type: Schema.Literal('Custom'),
                          family: Schema.optionalKey(Schema.String),
                          css: Schema.optionalKey(Schema.String),
                          url: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Deprecated, use `css` instead',
                            }),
                          ),
                        }),
                      ]),
                    ]),
                  ),
                  background: Schema.optionalKey(
                    Schema.Struct({
                      type: Schema.optionalKey(Schema.Literals(['Color', 'Image', 'None'])),
                      content: Schema.optionalKey(Schema.String),
                    }),
                  ),
                  progressBar: Schema.optionalKey(
                    Schema.Struct({
                      isEnabled: Schema.optionalKey(Schema.Boolean),
                      color: Schema.optionalKey(Schema.String),
                      backgroundColor: Schema.optionalKey(Schema.String),
                      placement: Schema.optionalKey(Schema.Literals(['Top', 'Bottom'])),
                      thickness: Schema.optionalKey(Schema.Number),
                      position: Schema.optionalKey(Schema.Literals(['fixed', 'absolute'])),
                    }),
                  ),
                }),
              ),
              chat: Schema.optionalKey(
                Schema.Struct({
                  container: Schema.optionalKey(
                    Schema.Struct({
                      maxWidth: Schema.optionalKey(Schema.String),
                      maxHeight: Schema.optionalKey(Schema.String),
                      backgroundColor: Schema.optionalKey(Schema.String),
                      color: Schema.optionalKey(Schema.String),
                      blur: Schema.optionalKey(Schema.Number),
                      opacity: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isGreaterThanOrEqualTo(0),
                          Schema.isLessThanOrEqualTo(1),
                        ),
                      ),
                      shadow: Schema.optionalKey(
                        Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                      ),
                      border: Schema.optionalKey(
                        Schema.Struct({
                          thickness: Schema.optionalKey(Schema.Number),
                          color: Schema.optionalKey(Schema.String),
                          roundeness: Schema.optionalKey(
                            Schema.Literals(['none', 'medium', 'large', 'custom']),
                          ),
                          customRoundeness: Schema.optionalKey(Schema.Number),
                          opacity: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(1),
                            ),
                          ),
                        }),
                      ),
                    }),
                  ),
                  hostAvatar: Schema.optionalKey(
                    Schema.Struct({
                      isEnabled: Schema.optionalKey(Schema.Boolean),
                      url: Schema.optionalKey(Schema.String),
                    }),
                  ),
                  guestAvatar: Schema.optionalKey(
                    Schema.Struct({
                      isEnabled: Schema.optionalKey(Schema.Boolean),
                      url: Schema.optionalKey(Schema.String),
                    }),
                  ),
                  hostBubbles: Schema.optionalKey(
                    Schema.Struct({
                      backgroundColor: Schema.optionalKey(Schema.String),
                      color: Schema.optionalKey(Schema.String),
                      blur: Schema.optionalKey(Schema.Number),
                      opacity: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isGreaterThanOrEqualTo(0),
                          Schema.isLessThanOrEqualTo(1),
                        ),
                      ),
                      shadow: Schema.optionalKey(
                        Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                      ),
                      border: Schema.optionalKey(
                        Schema.Struct({
                          thickness: Schema.optionalKey(Schema.Number),
                          color: Schema.optionalKey(Schema.String),
                          roundeness: Schema.optionalKey(
                            Schema.Literals(['none', 'medium', 'large', 'custom']),
                          ),
                          customRoundeness: Schema.optionalKey(Schema.Number),
                          opacity: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(1),
                            ),
                          ),
                        }),
                      ),
                    }),
                  ),
                  guestBubbles: Schema.optionalKey(
                    Schema.Struct({
                      backgroundColor: Schema.optionalKey(Schema.String),
                      color: Schema.optionalKey(Schema.String),
                      blur: Schema.optionalKey(Schema.Number),
                      opacity: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isGreaterThanOrEqualTo(0),
                          Schema.isLessThanOrEqualTo(1),
                        ),
                      ),
                      shadow: Schema.optionalKey(
                        Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                      ),
                      border: Schema.optionalKey(
                        Schema.Struct({
                          thickness: Schema.optionalKey(Schema.Number),
                          color: Schema.optionalKey(Schema.String),
                          roundeness: Schema.optionalKey(
                            Schema.Literals(['none', 'medium', 'large', 'custom']),
                          ),
                          customRoundeness: Schema.optionalKey(Schema.Number),
                          opacity: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(1),
                            ),
                          ),
                        }),
                      ),
                    }),
                  ),
                  buttons: Schema.optionalKey(
                    Schema.Struct({
                      backgroundColor: Schema.optionalKey(Schema.String),
                      color: Schema.optionalKey(Schema.String),
                      blur: Schema.optionalKey(Schema.Number),
                      opacity: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isGreaterThanOrEqualTo(0),
                          Schema.isLessThanOrEqualTo(1),
                        ),
                      ),
                      shadow: Schema.optionalKey(
                        Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                      ),
                      border: Schema.optionalKey(
                        Schema.Struct({
                          thickness: Schema.optionalKey(Schema.Number),
                          color: Schema.optionalKey(Schema.String),
                          roundeness: Schema.optionalKey(
                            Schema.Literals(['none', 'medium', 'large', 'custom']),
                          ),
                          customRoundeness: Schema.optionalKey(Schema.Number),
                          opacity: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(1),
                            ),
                          ),
                        }),
                      ),
                    }),
                  ),
                  inputs: Schema.optionalKey(
                    Schema.Struct({
                      backgroundColor: Schema.optionalKey(Schema.String),
                      color: Schema.optionalKey(Schema.String),
                      blur: Schema.optionalKey(Schema.Number),
                      opacity: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isGreaterThanOrEqualTo(0),
                          Schema.isLessThanOrEqualTo(1),
                        ),
                      ),
                      shadow: Schema.optionalKey(
                        Schema.Literals(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                      ),
                      border: Schema.optionalKey(
                        Schema.Struct({
                          thickness: Schema.optionalKey(Schema.Number),
                          color: Schema.optionalKey(Schema.String),
                          roundeness: Schema.optionalKey(
                            Schema.Literals(['none', 'medium', 'large', 'custom']),
                          ),
                          customRoundeness: Schema.optionalKey(Schema.Number),
                          opacity: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(1),
                            ),
                          ),
                        }),
                      ),
                      placeholderColor: Schema.optionalKey(Schema.String),
                    }),
                  ),
                  roundness: Schema.optionalKey(
                    Schema.Literals(['none', 'medium', 'large']).annotate({
                      description: 'Deprecated, use `container.border.roundeness` instead',
                    }),
                  ),
                  buttonsInput: Schema.optionalKey(
                    Schema.Struct({
                      layout: Schema.optionalKey(Schema.Literals(['wrap', 'vertical'])),
                    }),
                  ),
                }),
              ),
              customCss: Schema.optionalKey(Schema.String),
            }),
            settings: Schema.Struct({
              general: Schema.optionalKey(
                Schema.Struct({
                  isBrandingEnabled: Schema.optionalKey(Schema.Boolean),
                  isTypingEmulationEnabled: Schema.optionalKey(Schema.Boolean),
                  isInputPrefillEnabled: Schema.optionalKey(Schema.Boolean),
                  isHideQueryParamsEnabled: Schema.optionalKey(Schema.Boolean),
                  isNewResultOnRefreshEnabled: Schema.optionalKey(Schema.Boolean),
                  rememberUser: Schema.optionalKey(
                    Schema.Struct({
                      isEnabled: Schema.optionalKey(Schema.Boolean),
                      storage: Schema.optionalKey(Schema.Literals(['session', 'local'])),
                    }),
                  ),
                  systemMessages: Schema.optionalKey(
                    Schema.Struct({
                      invalidMessage: Schema.optionalKey(Schema.String),
                      botClosed: Schema.optionalKey(Schema.String),
                      networkErrorTitle: Schema.optionalKey(Schema.String),
                      networkErrorMessage: Schema.optionalKey(Schema.String),
                      popupBlockedTitle: Schema.optionalKey(Schema.String),
                      popupBlockedDescription: Schema.optionalKey(Schema.String),
                      popupBlockedButtonLabel: Schema.optionalKey(Schema.String),
                      fileUploadError: Schema.optionalKey(Schema.String),
                      fileUploadSizeError: Schema.optionalKey(Schema.String),
                      whatsAppPictureChoiceSelectLabel: Schema.optionalKey(Schema.String),
                    }),
                  ),
                }),
              ),
              typingEmulation: Schema.optionalKey(
                Schema.Struct({
                  enabled: Schema.optionalKey(Schema.Boolean),
                  speed: Schema.optionalKey(Schema.Number),
                  maxDelay: Schema.optionalKey(Schema.Number),
                  delayBetweenBubbles: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isGreaterThanOrEqualTo(0),
                      Schema.isLessThanOrEqualTo(5),
                    ),
                  ),
                  isDisabledOnFirstMessage: Schema.optionalKey(Schema.Boolean),
                }),
              ),
            }),
            publishedAt: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          }),
          lastMessageNewFormat: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The sent message is validated and formatted on the backend. For example, if for a date input you replied something like `tomorrow`, the backend will convert it to a date string. This field returns the formatted message.',
            }),
          ),
          messages: Schema.Array(
            Schema.Struct({ id: Schema.String }).check(
              Schema.makeFilter((input) =>
                Schema.is(
                  Schema.Union([
                    Schema.Struct({
                      type: Schema.Literal('text'),
                      content: Schema.Union([
                        Schema.Struct({
                          type: Schema.Literal('richText'),
                          richText: Schema.optionalKey(Schema.Unknown),
                        }),
                        Schema.Struct({
                          type: Schema.Literal('markdown'),
                          markdown: Schema.String,
                        }),
                      ]),
                    }),
                    Schema.Struct({
                      type: Schema.Literal('image'),
                      content: Schema.Struct({
                        url: Schema.optionalKey(Schema.String),
                        clickLink: Schema.optionalKey(
                          Schema.Struct({
                            url: Schema.optionalKey(Schema.String),
                            alt: Schema.optionalKey(Schema.String),
                          }),
                        ),
                      }),
                    }),
                    Schema.Struct({
                      type: Schema.Literal('video'),
                      content: Schema.Struct({
                        url: Schema.optionalKey(Schema.String),
                        id: Schema.optionalKey(Schema.String),
                        type: Schema.optionalKey(
                          Schema.Literals(['url', 'youtube', 'vimeo', 'tiktok', 'gumlet']),
                        ),
                        height: Schema.optionalKey(Schema.Unknown),
                        aspectRatio: Schema.optionalKey(Schema.String),
                        maxWidth: Schema.optionalKey(Schema.String),
                        queryParamsStr: Schema.optionalKey(Schema.String),
                        areControlsDisplayed: Schema.optionalKey(Schema.Boolean),
                        isAutoplayEnabled: Schema.optionalKey(Schema.Boolean),
                      }),
                    }),
                    Schema.Struct({
                      type: Schema.Literal('audio'),
                      content: Schema.Struct({
                        url: Schema.optionalKey(Schema.String),
                        isAutoplayEnabled: Schema.optionalKey(Schema.Boolean),
                      }),
                    }),
                    Schema.Struct({
                      type: Schema.Literal('embed'),
                      content: Schema.Struct({
                        url: Schema.optionalKey(Schema.String),
                        height: Schema.optionalKey(Schema.Unknown),
                        waitForEvent: Schema.optionalKey(
                          Schema.Struct({
                            isEnabled: Schema.optionalKey(Schema.Boolean),
                            name: Schema.optionalKey(Schema.String),
                            saveDataInVariableId: Schema.optionalKey(Schema.String),
                          }),
                        ),
                      }),
                    }),
                    Schema.Struct({
                      type: Schema.Literal('custom-embed'),
                      content: Schema.Struct({
                        url: Schema.optionalKey(Schema.String),
                        waitForEventFunction: Schema.optionalKey(
                          Schema.Struct({
                            args: Schema.Record(Schema.String, Schema.Unknown),
                            content: Schema.String,
                          }),
                        ),
                        initFunction: Schema.Struct({
                          args: Schema.Record(Schema.String, Schema.Unknown),
                          content: Schema.String,
                        }),
                      }),
                    }),
                  ]),
                )(input),
              ),
            ),
          ),
          input: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                TextInputSchema,
                ChoiceInputSchema,
                EmailInputSchema,
                Schema.Struct({
                  id: Schema.String,
                  outgoingEdgeId: Schema.optionalKey(Schema.String),
                  type: Schema.Literal('number input'),
                  options: Schema.optionalKey(
                    Schema.Struct({
                      variableId: Schema.optionalKey(Schema.String),
                      labels: Schema.optionalKey(
                        Schema.Struct({
                          placeholder: Schema.optionalKey(Schema.String),
                          button: Schema.optionalKey(Schema.String),
                        }),
                      ),
                      min: Schema.optionalKey(Schema.Unknown),
                      max: Schema.optionalKey(Schema.Unknown),
                      step: Schema.optionalKey(Schema.Unknown),
                      locale: Schema.optionalKey(
                        Schema.String.check(Schema.isPattern(/^[a-z]{2}(-[A-Z]{2})?$/)),
                      ),
                      style: Schema.optionalKey(
                        Schema.Literals(['decimal', 'currency', 'percent', 'unit']),
                      ),
                      currency: Schema.optionalKey(Schema.String),
                      unit: Schema.optionalKey(
                        Schema.Literals([
                          'acre',
                          'bit',
                          'byte',
                          'celsius',
                          'centimeter',
                          'day',
                          'degree',
                          'fahrenheit',
                          'fluid-ounce',
                          'foot',
                          'gallon',
                          'gigabit',
                          'gigabyte',
                          'gram',
                          'hectare',
                          'hour',
                          'inch',
                          'kilobit',
                          'kilobyte',
                          'kilogram',
                          'kilometer',
                          'liter',
                          'megabit',
                          'megabyte',
                          'meter',
                          'microsecond',
                          'mile',
                          'mile-scandinavian',
                          'milliliter',
                          'millimeter',
                          'millisecond',
                          'minute',
                          'month',
                          'nanosecond',
                          'ounce',
                          'percent',
                          'petabyte',
                          'pound',
                          'second',
                          'stone',
                          'terabit',
                          'terabyte',
                          'week',
                          'yard',
                          'year',
                        ]),
                      ),
                    }),
                  ),
                }),
                UrlInputSchema,
                PhoneNumberInputSchema,
                DateInputSchema,
                TimeInputSchema,
                PaymentInputSchema,
                Schema.Struct({
                  id: Schema.String,
                  outgoingEdgeId: Schema.optionalKey(Schema.String),
                  type: Schema.Literal('rating input'),
                  options: Schema.optionalKey(
                    Schema.Struct({
                      variableId: Schema.optionalKey(Schema.String),
                      buttonType: Schema.optionalKey(
                        Schema.Union([Schema.Literal('Icons'), Schema.Literal('Numbers')]),
                      ),
                      length: Schema.optionalKey(Schema.Number),
                      startsAt: Schema.optionalKey(Schema.Unknown),
                      labels: Schema.optionalKey(
                        Schema.Struct({
                          left: Schema.optionalKey(Schema.String),
                          right: Schema.optionalKey(Schema.String),
                          button: Schema.optionalKey(Schema.String),
                        }),
                      ),
                      customIcon: Schema.optionalKey(
                        Schema.Struct({
                          isEnabled: Schema.optionalKey(Schema.Boolean),
                          svg: Schema.optionalKey(Schema.String),
                        }),
                      ),
                      isOneClickSubmitEnabled: Schema.optionalKey(Schema.Boolean),
                    }),
                  ),
                }),
                FileInputSchema,
                PictureChoiceInputSchema,
                CardsSchema,
              ]),
              Schema.Union([
                Schema.Struct({
                  id: Schema.String,
                  outgoingEdgeId: Schema.optionalKey(Schema.String),
                  type: Schema.Literal('choice input'),
                  items: Schema.Array(
                    Schema.Struct({
                      id: Schema.String,
                      blockId: Schema.optionalKey(Schema.String),
                      outgoingEdgeId: Schema.optionalKey(Schema.String),
                      content: Schema.optionalKey(Schema.String),
                      value: Schema.optionalKey(Schema.String),
                      displayCondition: Schema.optionalKey(
                        Schema.Struct({
                          isEnabled: Schema.optionalKey(Schema.Boolean),
                          condition: Schema.optionalKey(
                            Schema.Struct({
                              logicalOperator: Schema.optionalKey(Schema.Literals(['OR', 'AND'])),
                              comparisons: Schema.optionalKey(
                                Schema.Array(
                                  Schema.Struct({
                                    id: Schema.optionalKey(Schema.Unknown),
                                    variableId: Schema.optionalKey(Schema.Unknown),
                                    comparisonOperator: Schema.optionalKey(Schema.Unknown),
                                    value: Schema.optionalKey(Schema.Unknown),
                                  }),
                                ),
                              ),
                            }),
                          ),
                        }),
                      ),
                    }),
                  ),
                  options: Schema.optionalKey(
                    Schema.Struct({
                      variableId: Schema.optionalKey(Schema.String),
                      isMultipleChoice: Schema.optionalKey(Schema.Boolean),
                      buttonLabel: Schema.optionalKey(Schema.String),
                      dynamicVariableId: Schema.optionalKey(Schema.String),
                      isSearchable: Schema.optionalKey(Schema.Boolean),
                      searchInputPlaceholder: Schema.optionalKey(Schema.String),
                      areInitialSearchButtonsVisible: Schema.optionalKey(Schema.Boolean),
                    }),
                  ),
                }),
                Schema.Struct({
                  id: Schema.String,
                  outgoingEdgeId: Schema.optionalKey(Schema.String),
                  type: Schema.Literal('file input'),
                  options: Schema.optionalKey(
                    Schema.Struct({
                      variableId: Schema.optionalKey(Schema.String),
                      isRequired: Schema.optionalKey(Schema.Boolean),
                      isMultipleAllowed: Schema.optionalKey(Schema.Boolean),
                      labels: Schema.optionalKey(
                        Schema.Struct({
                          placeholder: Schema.optionalKey(Schema.String),
                          button: Schema.optionalKey(Schema.String),
                          clear: Schema.optionalKey(Schema.String),
                          skip: Schema.optionalKey(Schema.String),
                          success: Schema.optionalKey(
                            Schema.Struct({
                              single: Schema.optionalKey(Schema.String),
                              multiple: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        }),
                      ),
                      allowedFileTypes: Schema.optionalKey(
                        Schema.Struct({
                          isEnabled: Schema.optionalKey(Schema.Boolean),
                          types: Schema.optionalKey(Schema.Array(Schema.String)),
                        }),
                      ),
                      capture: Schema.optionalKey(Schema.Literals(['environment', 'user'])),
                      sizeLimit: Schema.optionalKey(Schema.Number),
                      visibility: Schema.optionalKey(
                        Schema.Literals(['Auto', 'Public', 'Private']),
                      ),
                    }),
                  ),
                }),
                Schema.Struct({
                  id: Schema.String,
                  outgoingEdgeId: Schema.optionalKey(Schema.String),
                  type: Schema.Literal('picture choice input'),
                  items: Schema.Array(
                    Schema.Struct({
                      id: Schema.String,
                      blockId: Schema.optionalKey(Schema.String),
                      outgoingEdgeId: Schema.optionalKey(Schema.String),
                      pictureSrc: Schema.optionalKey(Schema.String),
                      title: Schema.optionalKey(Schema.String),
                      description: Schema.optionalKey(Schema.String),
                      value: Schema.optionalKey(Schema.String),
                      displayCondition: Schema.optionalKey(
                        Schema.Struct({
                          isEnabled: Schema.optionalKey(Schema.Boolean),
                          condition: Schema.optionalKey(
                            Schema.Struct({
                              logicalOperator: Schema.optionalKey(Schema.Literals(['OR', 'AND'])),
                              comparisons: Schema.optionalKey(
                                Schema.Array(
                                  Schema.Struct({
                                    id: Schema.optionalKey(Schema.Unknown),
                                    variableId: Schema.optionalKey(Schema.Unknown),
                                    comparisonOperator: Schema.optionalKey(Schema.Unknown),
                                    value: Schema.optionalKey(Schema.Unknown),
                                  }),
                                ),
                              ),
                            }),
                          ),
                        }),
                      ),
                    }),
                  ),
                  options: Schema.optionalKey(
                    Schema.Struct({
                      variableId: Schema.optionalKey(Schema.String),
                      isMultipleChoice: Schema.optionalKey(Schema.Boolean),
                      isSearchable: Schema.optionalKey(Schema.Boolean),
                      buttonLabel: Schema.optionalKey(Schema.String),
                      searchInputPlaceholder: Schema.optionalKey(Schema.String),
                      dynamicItems: Schema.optionalKey(
                        Schema.Struct({
                          isEnabled: Schema.optionalKey(Schema.Boolean),
                          titlesVariableId: Schema.optionalKey(Schema.String),
                          descriptionsVariableId: Schema.optionalKey(Schema.String),
                          pictureSrcsVariableId: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    }),
                  ),
                }),
              ]),
            ]).check(
              Schema.makeFilter((input) =>
                Schema.is(
                  Schema.Struct({
                    prefilledValue: Schema.optionalKey(Schema.String),
                    runtimeOptions: Schema.optionalKey(
                      Schema.Struct({
                        paymentIntentSecret: Schema.String,
                        amountLabel: Schema.String,
                        publicKey: Schema.String,
                      }),
                    ),
                  }),
                )(input),
              ),
            ),
          ),
          clientSideActions: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.Struct({
                  type: Schema.Literal('scriptToExecute'),
                  scriptToExecute: Schema.Struct({
                    content: Schema.String,
                    isUnsafe: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'Deprecated compatibility field. Servers emit true so older preview clients keep using their sandbox. Current clients ignore this field.',
                      }),
                    ),
                    isCode: Schema.optionalKey(Schema.Boolean),
                    args: Schema.Array(
                      Schema.Struct({
                        id: Schema.String,
                        value: Schema.optionalKey(
                          Schema.Union([
                            Schema.Union([
                              Schema.Union([
                                Schema.Union([Schema.String, Schema.Number]),
                                Schema.Boolean,
                              ]),
                              Schema.Array(Schema.Union([Schema.String, Schema.Null])),
                            ]),
                            Schema.Null,
                          ]),
                        ),
                      }),
                    ),
                  }),
                  lastBubbleBlockId: Schema.optionalKey(Schema.String),
                  expectsDedicatedReply: Schema.optionalKey(Schema.Boolean),
                }),
                Schema.Struct({
                  type: Schema.Literal('redirect'),
                  redirect: Schema.Struct({
                    url: Schema.optionalKey(Schema.String),
                    isNewTab: Schema.optionalKey(Schema.Boolean),
                  }),
                  lastBubbleBlockId: Schema.optionalKey(Schema.String),
                  expectsDedicatedReply: Schema.optionalKey(Schema.Boolean),
                }),
                Schema.Struct({
                  type: Schema.Literal('chatwoot'),
                  chatwoot: Schema.Struct({
                    scriptToExecute: Schema.Struct({
                      content: Schema.String,
                      isUnsafe: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            'Deprecated compatibility field. Servers emit true so older preview clients keep using their sandbox. Current clients ignore this field.',
                        }),
                      ),
                      isCode: Schema.optionalKey(Schema.Boolean),
                      args: Schema.Array(
                        Schema.Struct({
                          id: Schema.String,
                          value: Schema.optionalKey(
                            Schema.Union([
                              Schema.Union([
                                Schema.Union([
                                  Schema.Union([Schema.Unknown, Schema.Unknown]),
                                  Schema.Boolean,
                                ]),
                                Schema.Array(Schema.Union([Schema.String, Schema.Null])),
                              ]),
                              Schema.Null,
                            ]),
                          ),
                        }),
                      ),
                    }),
                  }),
                  lastBubbleBlockId: Schema.optionalKey(Schema.String),
                  expectsDedicatedReply: Schema.optionalKey(Schema.Boolean),
                }),
                Schema.Struct({
                  type: Schema.Literal('googleAnalytics'),
                  googleAnalytics: Schema.Struct({
                    trackingId: Schema.optionalKey(Schema.String),
                    category: Schema.optionalKey(Schema.String),
                    action: Schema.optionalKey(Schema.String),
                    label: Schema.optionalKey(Schema.String),
                    value: Schema.optionalKey(Schema.Unknown),
                    sendTo: Schema.optionalKey(Schema.String),
                  }),
                  lastBubbleBlockId: Schema.optionalKey(Schema.String),
                  expectsDedicatedReply: Schema.optionalKey(Schema.Boolean),
                }),
                Schema.Struct({
                  type: Schema.Literal('wait'),
                  wait: Schema.Struct({ secondsToWaitFor: Schema.Number }),
                  lastBubbleBlockId: Schema.optionalKey(Schema.String),
                  expectsDedicatedReply: Schema.optionalKey(Schema.Boolean),
                }),
                Schema.Struct({
                  type: Schema.Literal('setVariable'),
                  setVariable: Schema.Struct({
                    scriptToExecute: Schema.Struct({
                      content: Schema.String,
                      isUnsafe: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            'Deprecated compatibility field. Servers emit true so older preview clients keep using their sandbox. Current clients ignore this field.',
                        }),
                      ),
                      isCode: Schema.optionalKey(Schema.Boolean),
                      args: Schema.Array(
                        Schema.Struct({
                          id: Schema.String,
                          value: Schema.optionalKey(
                            Schema.Union([
                              Schema.Union([
                                Schema.Union([
                                  Schema.Union([Schema.Unknown, Schema.Unknown]),
                                  Schema.Boolean,
                                ]),
                                Schema.Array(Schema.Union([Schema.String, Schema.Null])),
                              ]),
                              Schema.Null,
                            ]),
                          ),
                        }),
                      ),
                    }),
                  }),
                  lastBubbleBlockId: Schema.optionalKey(Schema.String),
                  expectsDedicatedReply: Schema.optionalKey(Schema.Boolean),
                }),
                Schema.Struct({
                  type: Schema.Literal('streamOpenAiChatCompletion'),
                  streamOpenAiChatCompletion: Schema.Struct({
                    messages: Schema.Array(
                      Schema.Struct({
                        content: Schema.optionalKey(Schema.String),
                        role: Schema.optionalKey(Schema.Literals(['system', 'user', 'assistant'])),
                      }),
                    ),
                  }),
                  lastBubbleBlockId: Schema.optionalKey(Schema.String),
                  expectsDedicatedReply: Schema.optionalKey(Schema.Boolean),
                }),
                Schema.Struct({
                  type: Schema.Literal('httpRequestToExecute'),
                  httpRequestToExecute: Schema.Struct({
                    url: Schema.String,
                    headers: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
                    body: Schema.optionalKey(Schema.Unknown),
                    method: Schema.optionalKey(
                      Schema.Literals([
                        'POST',
                        'GET',
                        'PUT',
                        'DELETE',
                        'PATCH',
                        'HEAD',
                        'CONNECT',
                        'OPTIONS',
                        'TRACE',
                      ]),
                    ),
                  }),
                  lastBubbleBlockId: Schema.optionalKey(Schema.String),
                  expectsDedicatedReply: Schema.optionalKey(Schema.Boolean),
                }),
                Schema.Struct({
                  type: Schema.Literal('startPropsToInject'),
                  startPropsToInject: Schema.Struct({
                    googleAnalyticsId: Schema.optionalKey(Schema.String),
                    pixelIds: Schema.optionalKey(Schema.Array(Schema.String)),
                    gtmId: Schema.optionalKey(Schema.String),
                    customHeadCode: Schema.optionalKey(Schema.String),
                  }),
                  lastBubbleBlockId: Schema.optionalKey(Schema.String),
                  expectsDedicatedReply: Schema.optionalKey(Schema.Boolean),
                }),
                Schema.Struct({
                  type: Schema.Literal('pixel'),
                  pixel: Schema.Union([
                    Schema.Struct({
                      pixelId: Schema.optionalKey(Schema.String),
                      isInitSkip: Schema.optionalKey(Schema.Boolean),
                      params: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            id: Schema.String,
                            key: Schema.optionalKey(Schema.String),
                            value: Schema.optionalKey(Schema.Unknown),
                          }),
                        ),
                      ),
                      eventType: Schema.optionalKey(Schema.Unknown),
                    }),
                    LeadSchema,
                    Schema.Struct({
                      pixelId: Schema.optionalKey(Schema.String),
                      isInitSkip: Schema.optionalKey(Schema.Boolean),
                      params: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            id: Schema.String,
                            key: Schema.optionalKey(Schema.String),
                            value: Schema.optionalKey(Schema.Unknown),
                          }),
                        ),
                      ),
                      eventType: Schema.Literal('Custom'),
                      name: Schema.optionalKey(Schema.String),
                    }),
                  ]),
                  lastBubbleBlockId: Schema.optionalKey(Schema.String),
                  expectsDedicatedReply: Schema.optionalKey(Schema.Boolean),
                }),
                Schema.Struct({
                  type: Schema.Literal('stream'),
                  stream: Schema.Literal(true),
                  lastBubbleBlockId: Schema.optionalKey(Schema.String),
                  expectsDedicatedReply: Schema.optionalKey(Schema.Boolean),
                }),
                Schema.Struct({
                  type: Schema.Literal('codeToExecute'),
                  codeToExecute: Schema.Struct({
                    args: Schema.Record(Schema.String, Schema.Unknown),
                    content: Schema.String,
                  }),
                  lastBubbleBlockId: Schema.optionalKey(Schema.String),
                  expectsDedicatedReply: Schema.optionalKey(Schema.Boolean),
                }),
                Schema.Struct({
                  type: Schema.Literal('listenForWebhook'),
                  room: Schema.String,
                  token: Schema.String,
                  lastBubbleBlockId: Schema.optionalKey(Schema.String),
                  expectsDedicatedReply: Schema.optionalKey(Schema.Boolean),
                }),
              ]),
            ).annotate({ description: 'Actions to execute on the client side' }),
          ),
          logs: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                status: Schema.optionalKey(Schema.String),
                description: Schema.String,
                details: Schema.optionalKey(Schema.String),
                context: Schema.optionalKey(Schema.String),
              }),
            ).annotate({ description: 'Logs that were saved during the last execution' }),
          ),
          dynamicTheme: Schema.optionalKey(
            Schema.Struct({
              hostAvatarUrl: Schema.optionalKey(Schema.String),
              guestAvatarUrl: Schema.optionalKey(Schema.String),
              backgroundUrl: Schema.optionalKey(Schema.String),
            }).annotate({
              description:
                'If the typebot contains dynamic avatars, dynamicTheme returns the new avatar URLs whenever their variables are updated.',
            }),
          ),
          progress: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'If progress bar is enabled, this field will return a number between 0 and 100 indicating the current progress based on the longest remaining path of the flow.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BillingUsage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspaceId: Schema.String.annotate({
            description: '[Where to find my workspace ID?](../how-to#how-to-find-my-workspaceid)',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          totalChatsUsed: Schema.Number,
          resetsAt: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BillingInvoices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspaceId: Schema.String.annotate({
            description: '[Where to find my workspace ID?](../how-to#how-to-find-my-workspaceid)',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invoices: Schema.Array(
            Schema.Struct({
              id: Schema.String,
              url: Schema.String,
              amount: Schema.Number,
              currency: Schema.String,
              date: Schema.Union([Schema.Number, Schema.Null]),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
