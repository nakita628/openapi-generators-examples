import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
} from './components'

export const contract = {
  getV1TypebotsTypebotIdLinkedTypebots: oc
    .route({
      method: 'GET',
      path: '/v1/typebots/{typebotId}/linkedTypebots',
      tags: ['Typebot'],
      summary: 'Get linked typebots',
    })
    .input(v.object({ typebotId: v.string() }))
    .output(
      v.object({
        typebots: v.array(
          v.union([
            v.object({
              version: v.picklist(['3', '4', '5']),
              groups: v.array(
                v.object({
                  id: v.string(),
                  title: v.string(),
                  graphCoordinates: v.object({ x: v.number(), y: v.number() }),
                  blocks: v.array(
                    v.union([
                      StartSchema,
                      v.union([
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('text'),
                          content: v.optional(
                            v.partial(
                              v.object({ html: v.any(), richText: v.any(), plainText: v.any() }),
                            ),
                          ),
                        }),
                        ImageSchema,
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('video'),
                          content: v.optional(
                            v.partial(
                              v.object({
                                url: v.any(),
                                id: v.any(),
                                type: v.any(),
                                height: v.any(),
                                aspectRatio: v.any(),
                                maxWidth: v.any(),
                                queryParamsStr: v.any(),
                                areControlsDisplayed: v.any(),
                                isAutoplayEnabled: v.any(),
                              }),
                            ),
                          ),
                        }),
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('embed'),
                          content: v.optional(
                            v.partial(
                              v.object({ url: v.any(), height: v.any(), waitForEvent: v.any() }),
                            ),
                          ),
                        }),
                        AudioSchema,
                      ]),
                      v.union([
                        TextInputSchema,
                        EmailInputSchema,
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('number input'),
                          options: v.optional(
                            v.partial(
                              v.object({
                                variableId: v.any(),
                                labels: v.any(),
                                min: v.any(),
                                max: v.any(),
                                step: v.any(),
                                locale: v.any(),
                                style: v.any(),
                                currency: v.any(),
                                unit: v.any(),
                              }),
                            ),
                          ),
                        }),
                        UrlInputSchema,
                        PhoneNumberInputSchema,
                        DateInputSchema,
                        TimeInputSchema,
                        PaymentInputSchema,
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('rating input'),
                          options: v.optional(
                            v.partial(
                              v.object({
                                variableId: v.any(),
                                buttonType: v.any(),
                                length: v.any(),
                                startsAt: v.any(),
                                labels: v.any(),
                                customIcon: v.any(),
                                isOneClickSubmitEnabled: v.any(),
                              }),
                            ),
                          ),
                        }),
                        CardsSchema,
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('choice input'),
                          items: v.array(v.union([v.any(), v.null()])),
                          options: v.optional(
                            v.partial(
                              v.object({
                                variableId: v.any(),
                                isMultipleChoice: v.any(),
                                buttonLabel: v.any(),
                                dynamicVariableId: v.any(),
                                isSearchable: v.any(),
                                searchInputPlaceholder: v.any(),
                                areInitialSearchButtonsVisible: v.any(),
                              }),
                            ),
                          ),
                        }),
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('file input'),
                          options: v.optional(
                            v.partial(
                              v.object({
                                variableId: v.any(),
                                isRequired: v.any(),
                                isMultipleAllowed: v.any(),
                                labels: v.any(),
                                allowedFileTypes: v.any(),
                                capture: v.any(),
                                sizeLimit: v.any(),
                                visibility: v.any(),
                              }),
                            ),
                          ),
                        }),
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('picture choice input'),
                          items: v.array(v.union([v.any(), v.null()])),
                          options: v.optional(
                            v.partial(
                              v.object({
                                variableId: v.any(),
                                isMultipleChoice: v.any(),
                                isSearchable: v.any(),
                                buttonLabel: v.any(),
                                searchInputPlaceholder: v.any(),
                                dynamicItems: v.any(),
                              }),
                            ),
                          ),
                        }),
                      ]),
                      v.union([
                        CodeSchema,
                        RedirectSchema,
                        SetVariableSchema,
                        TypebotLinkSchema,
                        WaitSchema,
                        JumpSchema,
                        ReturnSchema,
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('Condition'),
                          items: v.array(v.union([v.any(), v.null()])),
                          options: v.optional(
                            v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
                          ),
                        }),
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('AB test'),
                          items: v.tuple([
                            v.union([v.any(), v.null()]),
                            v.union([v.any(), v.null()]),
                          ]),
                          options: v.optional(v.partial(v.object({ aPercent: v.any() }))),
                        }),
                      ]),
                      v.union([
                        ChatwootSchema,
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('Google Analytics'),
                          options: v.optional(
                            v.partial(
                              v.object({
                                trackingId: v.any(),
                                category: v.any(),
                                action: v.any(),
                                label: v.any(),
                                value: v.any(),
                                sendTo: v.any(),
                              }),
                            ),
                          ),
                        }),
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('OpenAI'),
                          options: v.optional(v.union([v.any(), v.any(), v.any(), v.any()])),
                        }),
                        EmailSchema,
                        PixelSchema,
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('Google Sheets'),
                          options: v.optional(v.union([v.any(), v.any(), v.any(), v.any()])),
                        }),
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('Make.com'),
                          options: v.optional(
                            v.partial(
                              v.object({
                                variablesForTest: v.any(),
                                responseVariableMapping: v.any(),
                                isCustomBody: v.any(),
                                isExecutedOnClient: v.any(),
                                webhook: v.any(),
                                timeout: v.any(),
                                proxyCredentialsId: v.any(),
                              }),
                            ),
                          ),
                          webhookId: v.optional(v.string()),
                        }),
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('Pabbly'),
                          options: v.optional(
                            v.partial(
                              v.object({
                                variablesForTest: v.any(),
                                responseVariableMapping: v.any(),
                                isCustomBody: v.any(),
                                isExecutedOnClient: v.any(),
                                webhook: v.any(),
                                timeout: v.any(),
                                proxyCredentialsId: v.any(),
                              }),
                            ),
                          ),
                          webhookId: v.optional(v.string()),
                        }),
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.pipe(
                            v.literal('Webhook'),
                            v.description('Legacy name for HTTP Request block'),
                          ),
                          options: v.optional(
                            v.partial(
                              v.object({
                                variablesForTest: v.any(),
                                responseVariableMapping: v.any(),
                                isCustomBody: v.any(),
                                isExecutedOnClient: v.any(),
                                webhook: v.any(),
                                timeout: v.any(),
                                proxyCredentialsId: v.any(),
                              }),
                            ),
                          ),
                          webhookId: v.optional(v.string()),
                        }),
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('Zapier'),
                          options: v.optional(
                            v.partial(
                              v.object({
                                variablesForTest: v.any(),
                                responseVariableMapping: v.any(),
                                isCustomBody: v.any(),
                                isExecutedOnClient: v.any(),
                                webhook: v.any(),
                                timeout: v.any(),
                                proxyCredentialsId: v.any(),
                              }),
                            ),
                          ),
                          webhookId: v.optional(v.string()),
                        }),
                      ]),
                    ]),
                  ),
                }),
              ),
              variables: v.array(
                v.object({
                  id: v.string(),
                  name: v.string(),
                  isSessionVariable: v.optional(v.boolean()),
                  value: v.optional(
                    v.union([
                      v.union([v.string(), v.array(v.union([v.string(), v.null()]))]),
                      v.null(),
                    ]),
                  ),
                }),
              ),
              name: v.string(),
            }),
            v.object({
              version: v.picklist(['6', '6.1']),
              groups: v.array(
                v.object({
                  id: v.string(),
                  title: v.string(),
                  graphCoordinates: v.object({ x: v.number(), y: v.number() }),
                  blocks: v.array(
                    v.union([
                      StartSchema,
                      v.union([
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('text'),
                          content: v.optional(
                            v.partial(
                              v.object({ html: v.any(), richText: v.any(), plainText: v.any() }),
                            ),
                          ),
                        }),
                        ImageSchema,
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('video'),
                          content: v.optional(
                            v.partial(
                              v.object({
                                url: v.any(),
                                id: v.any(),
                                type: v.any(),
                                height: v.any(),
                                aspectRatio: v.any(),
                                maxWidth: v.any(),
                                queryParamsStr: v.any(),
                                areControlsDisplayed: v.any(),
                                isAutoplayEnabled: v.any(),
                              }),
                            ),
                          ),
                        }),
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('embed'),
                          content: v.optional(
                            v.partial(
                              v.object({ url: v.any(), height: v.any(), waitForEvent: v.any() }),
                            ),
                          ),
                        }),
                        AudioSchema,
                      ]),
                      v.union([
                        TextInputSchema,
                        EmailInputSchema,
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('number input'),
                          options: v.optional(
                            v.partial(
                              v.object({
                                variableId: v.any(),
                                labels: v.any(),
                                min: v.any(),
                                max: v.any(),
                                step: v.any(),
                                locale: v.any(),
                                style: v.any(),
                                currency: v.any(),
                                unit: v.any(),
                              }),
                            ),
                          ),
                        }),
                        UrlInputSchema,
                        PhoneNumberInputSchema,
                        DateInputSchema,
                        TimeInputSchema,
                        PaymentInputSchema,
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('rating input'),
                          options: v.optional(
                            v.partial(
                              v.object({
                                variableId: v.any(),
                                buttonType: v.any(),
                                length: v.any(),
                                startsAt: v.any(),
                                labels: v.any(),
                                customIcon: v.any(),
                                isOneClickSubmitEnabled: v.any(),
                              }),
                            ),
                          ),
                        }),
                        CardsSchema,
                        ChoiceInputSchema,
                        FileInputSchema,
                        PictureChoiceInputSchema,
                      ]),
                      v.union([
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
                      v.union([
                        ChatwootSchema,
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('Google Analytics'),
                          options: v.optional(
                            v.partial(
                              v.object({
                                trackingId: v.any(),
                                category: v.any(),
                                action: v.any(),
                                label: v.any(),
                                value: v.any(),
                                sendTo: v.any(),
                              }),
                            ),
                          ),
                        }),
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('OpenAI'),
                          options: v.optional(v.union([v.any(), v.any(), v.any(), v.any()])),
                        }),
                        EmailSchema,
                        PixelSchema,
                        GoogleSheetsSchema,
                        MakeComSchema,
                        PabblySchema,
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.pipe(
                            v.literal('Webhook'),
                            v.description('Legacy name for HTTP Request block'),
                          ),
                          options: v.optional(
                            v.partial(
                              v.object({
                                variablesForTest: v.any(),
                                responseVariableMapping: v.any(),
                                isCustomBody: v.any(),
                                isExecutedOnClient: v.any(),
                                webhook: v.any(),
                                timeout: v.any(),
                                proxyCredentialsId: v.any(),
                              }),
                            ),
                          ),
                        }),
                        ZapierSchema,
                      ]),
                      v.union([
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('openai'),
                          options: v.optional(
                            v.union([
                              v.any(),
                              v.any(),
                              v.any(),
                              v.any(),
                              v.any(),
                              v.any(),
                              v.any(),
                            ]),
                          ),
                        }),
                        CalComSchema,
                        ChatNodeSchema,
                        QrCodeSchema,
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('dify-ai'),
                          options: v.optional(v.union([v.any(), v.any(), v.any()])),
                        }),
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('mistral'),
                          options: v.optional(v.union([v.any(), v.any(), v.any()])),
                        }),
                        ElevenlabsSchema,
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('anthropic'),
                          options: v.optional(v.union([v.any(), v.any(), v.any()])),
                        }),
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('together-ai'),
                          options: v.optional(v.union([v.any(), v.any()])),
                        }),
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('open-router'),
                          options: v.optional(v.union([v.any(), v.any()])),
                        }),
                        NocodbSchema,
                        SegmentSchema,
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('groq'),
                          options: v.optional(v.union([v.any(), v.any()])),
                        }),
                        ZendeskSchema,
                        PosthogSchema,
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('perplexity'),
                          options: v.optional(v.union([v.any(), v.any()])),
                        }),
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('deepseek'),
                          options: v.optional(v.union([v.any(), v.any()])),
                        }),
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('blink'),
                          options: v.optional(
                            v.union([v.any(), v.any(), v.any(), v.any(), v.any()]),
                          ),
                        }),
                        GmailSchema,
                      ]),
                    ]),
                  ),
                }),
              ),
              variables: v.array(
                v.object({
                  id: v.string(),
                  name: v.string(),
                  isSessionVariable: v.optional(v.boolean()),
                  value: v.optional(
                    v.union([
                      v.union([v.string(), v.array(v.union([v.string(), v.null()]))]),
                      v.null(),
                    ]),
                  ),
                }),
              ),
              name: v.string(),
            }),
          ]),
        ),
      }),
    ),
  getV1TypebotsTypebotIdAnalyticsInDepthData: oc
    .route({
      method: 'GET',
      path: '/v1/typebots/{typebotId}/analytics/inDepthData',
      tags: ['Analytics'],
      summary: 'List total answers in blocks and off-default paths visited edges',
    })
    .input(
      v.object({
        typebotId: v.string(),
        timeFilter: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.optional(
              v.picklist([
                'today',
                'last7Days',
                'last30Days',
                'monthToDate',
                'lastMonth',
                'yearToDate',
                'allTime',
              ]),
              'last7Days',
            ),
          ),
        ),
        timeZone: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.string(),
          ),
        ),
      }),
    )
    .output(
      v.object({
        totalAnswers: v.array(
          v.object({ blockId: v.string(), itemId: v.optional(v.string()), total: v.number() }),
        ),
        offDefaultPathVisitedEdges: v.array(
          v.object({
            id: v.string(),
            total: v.number(),
            to: v.union([
              v.object({ groupId: v.string(), blockId: v.optional(v.string()) }),
              v.null(),
            ]),
          }),
        ),
      }),
    ),
  getV1TypebotsTypebotIdAnalyticsStats: oc
    .route({
      method: 'GET',
      path: '/v1/typebots/{typebotId}/analytics/stats',
      tags: ['Analytics'],
      summary: 'Get results stats',
    })
    .input(
      v.object({
        typebotId: v.string(),
        timeFilter: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.optional(
              v.picklist([
                'today',
                'last7Days',
                'last30Days',
                'monthToDate',
                'lastMonth',
                'yearToDate',
                'allTime',
              ]),
              'last7Days',
            ),
          ),
        ),
        timeZone: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.string(),
          ),
        ),
      }),
    )
    .output(
      v.object({
        stats: v.object({
          totalViews: v.number(),
          totalStarts: v.number(),
          totalCompleted: v.number(),
        }),
      }),
    ),
  patchV1WorkspacesWorkspaceIdSpacesSpaceId: oc
    .route({
      method: 'PATCH',
      path: '/v1/workspaces/{workspaceId}/spaces/{spaceId}',
      tags: ['Space'],
      summary: 'Update a space',
    })
    .input(
      v.object({
        workspaceId: v.pipe(v.string(), v.minCodePoints(1)),
        spaceId: v.pipe(v.string(), v.minCodePoints(1)),
        name: v.optional(
          v.union([
            v.pipe(
              v.any(),
              v.check((input) => typeof input !== 'string' || input.length >= 1),
            ),
            v.null(),
          ]),
        ),
        icon: v.optional(
          v.union([v.union([v.union([v.string(), v.string()]), v.null()]), v.null()]),
        ),
      }),
    )
    .output(v.union([v.any(), v.custom<unknown>((input) => !v.safeParse(v.any(), input).success)])),
  getV1Workspaces: oc
    .route({
      method: 'GET',
      path: '/v1/workspaces',
      tags: ['Workspace'],
      summary: 'List workspaces',
    })
    .output(
      v.object({
        workspaces: v.array(
          v.object({
            id: v.string(),
            name: v.string(),
            icon: v.union([v.string(), v.null()]),
            plan: v.picklist([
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
  postV1Workspaces: oc
    .route({
      method: 'POST',
      path: '/v1/workspaces',
      tags: ['Workspace'],
      summary: 'Create workspace',
    })
    .input(v.object({ icon: v.optional(v.string()), name: v.string() }))
    .output(
      v.object({
        workspace: v.object({
          id: v.string(),
          createdAt: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          updatedAt: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          name: v.string(),
          icon: v.union([v.string(), v.null()]),
          plan: v.picklist([
            'FREE',
            'STARTER',
            'PRO',
            'LIFETIME',
            'OFFERED',
            'CUSTOM',
            'UNLIMITED',
            'ENTERPRISE',
          ]),
          stripeId: v.union([v.string(), v.null()]),
          settings: v.union([v.object({}), v.null()]),
          isSuspended: v.boolean(),
          isPastDue: v.boolean(),
          isVerified: v.union([v.boolean(), v.null()]),
          chatsHardLimit: v.union([v.number(), v.null()]),
          lastActivityAt: v.union([
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.null(),
          ]),
        }),
      }),
    ),
  getV1WorkspacesWorkspaceId: oc
    .route({
      method: 'GET',
      path: '/v1/workspaces/{workspaceId}',
      tags: ['Workspace'],
      summary: 'Get workspace',
    })
    .input(
      v.object({
        workspaceId: v.pipe(
          v.string(),
          v.description('[Where to find my workspace ID?](../how-to#how-to-find-my-workspaceid)'),
        ),
      }),
    )
    .output(
      v.object({
        workspace: v.union([
          v.object({
            id: v.string(),
            createdAt: v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            updatedAt: v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            name: v.string(),
            icon: v.union([v.string(), v.null()]),
            plan: v.picklist([
              'FREE',
              'STARTER',
              'PRO',
              'LIFETIME',
              'OFFERED',
              'CUSTOM',
              'UNLIMITED',
              'ENTERPRISE',
            ]),
            stripeId: v.union([v.string(), v.null()]),
            settings: v.union([v.object({}), v.null()]),
            customChatsLimit: v.union([v.number(), v.null()]),
            customSeatsLimit: v.union([v.number(), v.null()]),
            isSuspended: v.boolean(),
            isPastDue: v.boolean(),
            isVerified: v.union([v.boolean(), v.null()]),
            chatsHardLimit: v.union([v.number(), v.null()]),
            lastActivityAt: v.union([
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.null(),
            ]),
          }),
          v.object({
            id: v.string(),
            name: v.string(),
            icon: v.union([v.string(), v.null()]),
            plan: v.picklist([
              'FREE',
              'STARTER',
              'PRO',
              'LIFETIME',
              'OFFERED',
              'CUSTOM',
              'UNLIMITED',
              'ENTERPRISE',
            ]),
            isSuspended: v.boolean(),
            isPastDue: v.boolean(),
            isVerified: v.union([v.boolean(), v.null()]),
          }),
        ]),
        currentUserMode: v.picklist(['read', 'write', 'guest']),
      }),
    ),
  deleteV1WorkspacesWorkspaceId: oc
    .route({
      method: 'DELETE',
      path: '/v1/workspaces/{workspaceId}',
      tags: ['Workspace'],
      summary: 'Delete workspace',
    })
    .input(
      v.object({
        workspaceId: v.pipe(
          v.string(),
          v.description('[Where to find my workspace ID?](../how-to#how-to-find-my-workspaceid)'),
        ),
      }),
    )
    .output(v.object({ message: v.string() })),
  patchV1WorkspacesWorkspaceId: oc
    .route({
      method: 'PATCH',
      path: '/v1/workspaces/{workspaceId}',
      tags: ['Workspace'],
      summary: 'Update workspace',
    })
    .input(
      v.object({
        workspaceId: v.pipe(
          v.string(),
          v.description('[Where to find my workspace ID?](../how-to#how-to-find-my-workspaceid)'),
        ),
        name: v.optional(v.string()),
        icon: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        workspace: v.object({ name: v.string(), icon: v.union([v.string(), v.null()]) }),
      }),
    ),
  getV1WorkspacesWorkspaceIdMembers: oc
    .route({
      method: 'GET',
      path: '/v1/workspaces/{workspaceId}/members',
      tags: ['Workspace'],
      summary: 'List members in workspace',
    })
    .input(
      v.object({
        workspaceId: v.pipe(
          v.string(),
          v.description('[Where to find my workspace ID?](../how-to#how-to-find-my-workspaceid)'),
        ),
      }),
    )
    .output(
      v.object({
        members: v.array(
          v.object({
            workspaceId: v.string(),
            userId: v.string(),
            user: v.object({
              name: v.union([v.string(), v.null()]),
              email: v.union([v.string(), v.null()]),
              image: v.union([v.string(), v.null()]),
            }),
            role: v.picklist(['ADMIN', 'MEMBER', 'GUEST']),
          }),
        ),
      }),
    ),
  getV1WorkspacesWorkspaceIdInvitations: oc
    .route({
      method: 'GET',
      path: '/v1/workspaces/{workspaceId}/invitations',
      tags: ['Workspace'],
      summary: 'List invitations in workspace',
    })
    .input(
      v.object({
        workspaceId: v.pipe(
          v.string(),
          v.description('[Where to find my workspace ID?](../how-to#how-to-find-my-workspaceid)'),
        ),
      }),
    )
    .output(
      v.object({
        invitations: v.array(
          v.object({
            id: v.string(),
            createdAt: v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            updatedAt: v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            email: v.string(),
            type: v.picklist(['ADMIN', 'MEMBER', 'GUEST']),
          }),
        ),
      }),
    ),
  getV1Typebots: oc
    .route({ method: 'GET', path: '/v1/typebots', tags: ['Typebot'], summary: 'List typebots' })
    .input(
      v.object({
        workspaceId: v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.description('[Where to find my workspace ID?](../how-to#how-to-find-my-workspaceid)'),
        ),
        folderId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.string(),
          ),
        ),
      }),
    )
    .output(
      v.object({
        typebots: v.array(
          v.object({
            name: v.string(),
            icon: v.union([v.string(), v.null()]),
            id: v.string(),
            spaceId: v.union([v.string(), v.null()]),
            createdAt: v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            publishedTypebotId: v.optional(v.string()),
            accessRight: v.picklist(['read', 'write', 'guest']),
          }),
        ),
      }),
    ),
  postV1Typebots: oc
    .route({ method: 'POST', path: '/v1/typebots', tags: ['Typebot'], summary: 'Create a typebot' })
    .input(
      v.object({
        workspaceId: v.string(),
        typebot: v.partial(
          v.object({
            name: v.string(),
            icon: v.union([v.string(), v.null()]),
            selectedThemeTemplateId: v.union([v.string(), v.null()]),
            groups: v.array(
              v.object({
                id: v.string(),
                title: v.string(),
                graphCoordinates: v.object({ x: v.number(), y: v.number() }),
                blocks: v.array(
                  v.union([
                    StartSchema,
                    v.union([TextSchema, ImageSchema, VideoSchema, EmbedSchema, AudioSchema]),
                    v.union([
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
                    v.union([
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
                    v.union([
                      ChatwootSchema,
                      GoogleAnalyticsSchema,
                      OpenaiSchema,
                      EmailSchema,
                      PixelSchema,
                      GoogleSheetsSchema,
                      MakeComSchema,
                      PabblySchema,
                      v.object({
                        id: v.string(),
                        outgoingEdgeId: v.optional(v.string()),
                        type: v.pipe(
                          v.literal('Webhook'),
                          v.description('Legacy name for HTTP Request block'),
                        ),
                        options: v.optional(
                          v.partial(
                            v.object({
                              variablesForTest: v.array(
                                v.partial(
                                  v.object({ id: v.any(), variableId: v.any(), value: v.any() }),
                                ),
                              ),
                              responseVariableMapping: v.array(
                                v.partial(
                                  v.object({ id: v.any(), variableId: v.any(), bodyPath: v.any() }),
                                ),
                              ),
                              isCustomBody: v.boolean(),
                              isExecutedOnClient: v.boolean(),
                              webhook: v.partial(
                                v.object({
                                  queryParams: v.array(v.any()),
                                  headers: v.array(v.any()),
                                  method: v.picklist([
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
                                  url: v.string(),
                                  body: v.string(),
                                }),
                              ),
                              timeout: v.pipe(v.number(), v.minValue(1), v.maxValue(120)),
                              proxyCredentialsId: v.string(),
                            }),
                          ),
                        ),
                      }),
                      ZapierSchema,
                    ]),
                    v.union([
                      v.object({
                        id: v.string(),
                        outgoingEdgeId: v.optional(v.string()),
                        type: v.literal('openai'),
                        options: v.optional(
                          v.union([
                            v.partial(
                              v.object({
                                baseUrl: v.string(),
                                apiVersion: v.string(),
                                credentialsId: v.string(),
                                action: v.custom<unknown>(
                                  (input) => !v.safeParse(v.any(), input).success,
                                ),
                              }),
                            ),
                            v.object({
                              baseUrl: v.optional(v.string()),
                              apiVersion: v.optional(v.string()),
                              credentialsId: v.optional(v.string()),
                              action: v.literal('Create chat completion'),
                              model: v.optional(v.string()),
                              messages: v.optional(v.array(v.any())),
                              tools: v.optional(v.array(v.any())),
                              temperature: v.optional(v.union([v.any(), v.any()])),
                              responseMapping: v.optional(v.array(v.any())),
                            }),
                            AskAssistantSchema,
                            AskModelSchema,
                            GenerateVariablesSchema,
                            v.object({
                              baseUrl: v.optional(v.string()),
                              apiVersion: v.optional(v.string()),
                              credentialsId: v.optional(v.string()),
                              action: v.literal('Create speech'),
                              model: v.optional(v.string()),
                              input: v.optional(v.string()),
                              instructions: v.optional(v.string()),
                              voice: v.optional(
                                v.picklist(['alloy', 'echo', 'fable', 'onyx', 'nova', 'shimmer']),
                              ),
                              saveUrlInVariableId: v.optional(v.string()),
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
            events: v.tuple([
              v.object({
                id: v.string(),
                outgoingEdgeId: v.optional(v.string()),
                graphCoordinates: v.object({ x: v.number(), y: v.number() }),
                type: v.literal('start'),
              }),
            ]),
            theme: v.partial(
              v.object({
                general: v.partial(
                  v.object({
                    font: v.union([
                      v.string(),
                      v.union([
                        GoogleSchema,
                        v.object({
                          type: v.literal('Custom'),
                          family: v.optional(v.string()),
                          css: v.optional(v.string()),
                          url: v.optional(
                            v.pipe(v.string(), v.description('Deprecated, use `css` instead')),
                          ),
                        }),
                      ]),
                    ]),
                    background: v.partial(
                      v.object({
                        type: v.picklist(['Color', 'Image', 'None']),
                        content: v.string(),
                      }),
                    ),
                    progressBar: v.partial(
                      v.object({
                        isEnabled: v.boolean(),
                        color: v.string(),
                        backgroundColor: v.string(),
                        placement: v.picklist(['Top', 'Bottom']),
                        thickness: v.number(),
                        position: v.picklist(['fixed', 'absolute']),
                      }),
                    ),
                  }),
                ),
                chat: v.partial(
                  v.object({
                    container: v.partial(
                      v.object({
                        maxWidth: v.string(),
                        maxHeight: v.string(),
                        backgroundColor: v.string(),
                        color: v.string(),
                        blur: v.number(),
                        opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                        shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                        border: v.partial(
                          v.object({
                            thickness: v.number(),
                            color: v.string(),
                            roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                            customRoundeness: v.number(),
                            opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                          }),
                        ),
                      }),
                    ),
                    hostAvatar: v.partial(v.object({ isEnabled: v.boolean(), url: v.string() })),
                    guestAvatar: v.partial(v.object({ isEnabled: v.boolean(), url: v.string() })),
                    hostBubbles: v.partial(
                      v.object({
                        backgroundColor: v.string(),
                        color: v.string(),
                        blur: v.number(),
                        opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                        shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                        border: v.partial(
                          v.object({
                            thickness: v.number(),
                            color: v.string(),
                            roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                            customRoundeness: v.number(),
                            opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                          }),
                        ),
                      }),
                    ),
                    guestBubbles: v.partial(
                      v.object({
                        backgroundColor: v.string(),
                        color: v.string(),
                        blur: v.number(),
                        opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                        shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                        border: v.partial(
                          v.object({
                            thickness: v.number(),
                            color: v.string(),
                            roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                            customRoundeness: v.number(),
                            opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                          }),
                        ),
                      }),
                    ),
                    buttons: v.partial(
                      v.object({
                        backgroundColor: v.string(),
                        color: v.string(),
                        blur: v.number(),
                        opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                        shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                        border: v.partial(
                          v.object({
                            thickness: v.number(),
                            color: v.string(),
                            roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                            customRoundeness: v.number(),
                            opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                          }),
                        ),
                      }),
                    ),
                    inputs: v.partial(
                      v.object({
                        backgroundColor: v.string(),
                        color: v.string(),
                        blur: v.number(),
                        opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                        shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                        border: v.partial(
                          v.object({
                            thickness: v.number(),
                            color: v.string(),
                            roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                            customRoundeness: v.number(),
                            opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                          }),
                        ),
                        placeholderColor: v.string(),
                      }),
                    ),
                    roundness: v.pipe(
                      v.picklist(['none', 'medium', 'large']),
                      v.description('Deprecated, use `container.border.roundeness` instead'),
                    ),
                    buttonsInput: v.partial(v.object({ layout: v.picklist(['wrap', 'vertical']) })),
                  }),
                ),
                customCss: v.string(),
              }),
            ),
            settings: v.partial(
              v.object({
                general: v.partial(
                  v.object({
                    isBrandingEnabled: v.boolean(),
                    isTypingEmulationEnabled: v.boolean(),
                    isInputPrefillEnabled: v.boolean(),
                    isHideQueryParamsEnabled: v.boolean(),
                    isNewResultOnRefreshEnabled: v.boolean(),
                    rememberUser: v.partial(
                      v.object({
                        isEnabled: v.boolean(),
                        storage: v.picklist(['session', 'local']),
                      }),
                    ),
                    systemMessages: v.partial(
                      v.object({
                        invalidMessage: v.string(),
                        botClosed: v.string(),
                        networkErrorTitle: v.string(),
                        networkErrorMessage: v.string(),
                        popupBlockedTitle: v.string(),
                        popupBlockedDescription: v.string(),
                        popupBlockedButtonLabel: v.string(),
                        fileUploadError: v.string(),
                        fileUploadSizeError: v.string(),
                        whatsAppPictureChoiceSelectLabel: v.string(),
                      }),
                    ),
                  }),
                ),
                typingEmulation: v.partial(
                  v.object({
                    enabled: v.boolean(),
                    speed: v.number(),
                    maxDelay: v.number(),
                    delayBetweenBubbles: v.pipe(v.number(), v.minValue(0), v.maxValue(5)),
                    isDisabledOnFirstMessage: v.boolean(),
                  }),
                ),
                metadata: v.partial(
                  v.object({
                    title: v.string(),
                    description: v.string(),
                    imageUrl: v.string(),
                    favIconUrl: v.string(),
                    customHeadCode: v.string(),
                    googleTagManagerId: v.string(),
                    allowIndexing: v.boolean(),
                  }),
                ),
                whatsApp: v.partial(
                  v.object({
                    isEnabled: v.boolean(),
                    startCondition: v.object({
                      logicalOperator: v.optional(v.picklist(['OR', 'AND'])),
                      comparisons: v.array(
                        v.object({
                          id: v.string(),
                          comparisonOperator: v.optional(
                            v.picklist([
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
                          value: v.optional(v.string()),
                        }),
                      ),
                    }),
                    sessionExpiryTimeout: v.pipe(
                      v.pipe(v.number(), v.minValue(0.01), v.maxValue(48)),
                      v.description('Expiration delay in hours after latest interaction'),
                    ),
                    errorAndMarketingStatusWebhookForwardUrl: v.pipe(v.string(), v.url()),
                    isWebhookForwardingEnabled: v.boolean(),
                    webhookForwardingEventTypes: v.array(
                      v.picklist(['all', 'errorStatuses', 'marketingStatuses']),
                    ),
                  }),
                ),
                publicShare: v.partial(v.object({ isEnabled: v.boolean() })),
                security: v.partial(v.object({ allowedOrigins: v.array(v.string()) })),
              }),
            ),
            folderId: v.union([v.string(), v.null()]),
            variables: v.array(
              v.object({
                id: v.string(),
                name: v.string(),
                isSessionVariable: v.optional(v.boolean()),
                value: v.optional(
                  v.union([
                    v.union([v.string(), v.array(v.union([v.string(), v.null()]))]),
                    v.null(),
                  ]),
                ),
              }),
            ),
            edges: v.array(
              v.object({
                id: v.string(),
                from: v.union([
                  v.object({
                    blockId: v.string(),
                    itemId: v.optional(v.string()),
                    pathId: v.optional(v.string()),
                  }),
                  v.object({ eventId: v.string() }),
                ]),
                to: v.object({ groupId: v.string(), blockId: v.optional(v.string()) }),
              }),
            ),
            resultsTablePreferences: v.union([
              v.object({
                columnsOrder: v.array(v.string()),
                columnsVisibility: v.record(v.string(), v.boolean()),
                columnsWidth: v.record(v.string(), v.number()),
              }),
              v.null(),
            ]),
            publicId: v.union([v.string(), v.null()]),
            customDomain: v.union([v.string(), v.null()]),
          }),
        ),
      }),
    )
    .output(
      v.object({
        typebot: v.object({
          version: v.picklist(['6', '6.1']),
          id: v.string(),
          name: v.string(),
          events: v.tuple([
            v.object({
              id: v.string(),
              outgoingEdgeId: v.optional(v.string()),
              graphCoordinates: v.object({ x: v.number(), y: v.number() }),
              type: v.literal('start'),
            }),
          ]),
          groups: v.array(
            v.object({
              id: v.string(),
              title: v.string(),
              graphCoordinates: v.object({ x: v.number(), y: v.number() }),
              blocks: v.array(
                v.union([
                  StartSchema,
                  v.union([
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('text'),
                      content: v.optional(
                        v.partial(
                          v.object({
                            html: v.string(),
                            richText: v.array(v.union([v.any(), v.null()])),
                            plainText: v.string(),
                          }),
                        ),
                      ),
                    }),
                    ImageSchema,
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('video'),
                      content: v.optional(
                        v.partial(
                          v.object({
                            url: v.string(),
                            id: v.string(),
                            type: v.picklist(['url', 'youtube', 'vimeo', 'tiktok', 'gumlet']),
                            height: v.any(),
                            aspectRatio: v.string(),
                            maxWidth: v.string(),
                            queryParamsStr: v.string(),
                            areControlsDisplayed: v.boolean(),
                            isAutoplayEnabled: v.boolean(),
                          }),
                        ),
                      ),
                    }),
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('embed'),
                      content: v.optional(
                        v.partial(
                          v.object({
                            url: v.string(),
                            height: v.any(),
                            waitForEvent: v.partial(
                              v.object({
                                isEnabled: v.boolean(),
                                name: v.string(),
                                saveDataInVariableId: v.string(),
                              }),
                            ),
                          }),
                        ),
                      ),
                    }),
                    AudioSchema,
                  ]),
                  v.union([
                    TextInputSchema,
                    EmailInputSchema,
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('number input'),
                      options: v.optional(
                        v.partial(
                          v.object({
                            variableId: v.string(),
                            labels: v.partial(
                              v.object({ placeholder: v.string(), button: v.string() }),
                            ),
                            min: v.any(),
                            max: v.any(),
                            step: v.any(),
                            locale: v.pipe(v.string(), v.regex(/^[a-z]{2}(-[A-Z]{2})?$/)),
                            style: v.picklist(['decimal', 'currency', 'percent', 'unit']),
                            currency: v.string(),
                            unit: v.picklist([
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
                          }),
                        ),
                      ),
                    }),
                    UrlInputSchema,
                    PhoneNumberInputSchema,
                    DateInputSchema,
                    TimeInputSchema,
                    PaymentInputSchema,
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('rating input'),
                      options: v.optional(
                        v.partial(
                          v.object({
                            variableId: v.string(),
                            buttonType: v.union([v.literal('Icons'), v.literal('Numbers')]),
                            length: v.number(),
                            startsAt: v.any(),
                            labels: v.partial(
                              v.object({ left: v.string(), right: v.string(), button: v.string() }),
                            ),
                            customIcon: v.partial(
                              v.object({ isEnabled: v.boolean(), svg: v.string() }),
                            ),
                            isOneClickSubmitEnabled: v.boolean(),
                          }),
                        ),
                      ),
                    }),
                    CardsSchema,
                    ChoiceInputSchema,
                    FileInputSchema,
                    PictureChoiceInputSchema,
                  ]),
                  v.union([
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
                  v.union([
                    ChatwootSchema,
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('Google Analytics'),
                      options: v.optional(
                        v.partial(
                          v.object({
                            trackingId: v.string(),
                            category: v.string(),
                            action: v.string(),
                            label: v.string(),
                            value: v.any(),
                            sendTo: v.string(),
                          }),
                        ),
                      ),
                    }),
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('OpenAI'),
                      options: v.optional(
                        v.union([
                          v.partial(
                            v.object({
                              task: v.custom<unknown>(
                                (input) => !v.safeParse(v.any(), input).success,
                              ),
                              credentialsId: v.string(),
                              baseUrl: v.string(),
                              apiVersion: v.string(),
                            }),
                          ),
                          v.object({
                            task: v.literal('Create chat completion'),
                            model: v.optional(v.string()),
                            messages: v.optional(v.array(v.union([v.any(), v.null()]))),
                            advancedSettings: v.optional(
                              v.partial(v.object({ temperature: v.any() })),
                            ),
                            responseMapping: v.optional(v.array(v.union([v.any(), v.null()]))),
                            credentialsId: v.optional(v.string()),
                            baseUrl: v.optional(v.string()),
                            apiVersion: v.optional(v.string()),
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
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.pipe(
                        v.literal('Webhook'),
                        v.description('Legacy name for HTTP Request block'),
                      ),
                      options: v.optional(
                        v.partial(
                          v.object({
                            variablesForTest: v.array(
                              v.partial(
                                v.object({ id: v.any(), variableId: v.any(), value: v.any() }),
                              ),
                            ),
                            responseVariableMapping: v.array(
                              v.partial(
                                v.object({ id: v.any(), variableId: v.any(), bodyPath: v.any() }),
                              ),
                            ),
                            isCustomBody: v.boolean(),
                            isExecutedOnClient: v.boolean(),
                            webhook: v.partial(
                              v.object({
                                queryParams: v.array(v.union([v.any(), v.null()])),
                                headers: v.array(v.union([v.any(), v.null()])),
                                method: v.picklist([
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
                                url: v.string(),
                                body: v.string(),
                              }),
                            ),
                            timeout: v.pipe(v.number(), v.minValue(1), v.maxValue(120)),
                            proxyCredentialsId: v.string(),
                          }),
                        ),
                      ),
                    }),
                    ZapierSchema,
                  ]),
                  v.union([
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('openai'),
                      options: v.optional(
                        v.union([
                          v.partial(
                            v.object({
                              baseUrl: v.string(),
                              apiVersion: v.string(),
                              credentialsId: v.string(),
                              action: v.custom<unknown>(
                                (input) => !v.safeParse(v.any(), input).success,
                              ),
                            }),
                          ),
                          v.object({
                            baseUrl: v.optional(v.string()),
                            apiVersion: v.optional(v.string()),
                            credentialsId: v.optional(v.string()),
                            action: v.literal('Create chat completion'),
                            model: v.optional(v.string()),
                            messages: v.optional(v.array(v.union([v.any(), v.null()]))),
                            tools: v.optional(v.array(v.union([v.any(), v.null()]))),
                            temperature: v.optional(v.any()),
                            responseMapping: v.optional(v.array(v.union([v.any(), v.null()]))),
                          }),
                          AskAssistantSchema,
                          v.object({
                            baseUrl: v.optional(v.string()),
                            apiVersion: v.optional(v.string()),
                            credentialsId: v.optional(v.string()),
                            action: v.literal('Ask Model'),
                            model: v.optional(v.string()),
                            message: v.optional(v.string()),
                            instructions: v.optional(v.string()),
                            responseIdVariableId: v.optional(v.string()),
                            fileSearchVectorStoreIds: v.optional(
                              v.array(v.union([v.any(), v.null()])),
                            ),
                            fileSearchMaxNumResults: v.optional(v.any()),
                            fileSearchScoreThreshold: v.optional(v.any()),
                            webSearchEnabled: v.optional(v.boolean()),
                            codeInterpreterEnabled: v.optional(v.boolean()),
                            functions: v.optional(v.array(v.union([v.any(), v.null()]))),
                            temperature: v.optional(v.any()),
                            responseMapping: v.optional(v.array(v.union([v.any(), v.null()]))),
                          }),
                          v.object({
                            baseUrl: v.optional(v.string()),
                            apiVersion: v.optional(v.string()),
                            credentialsId: v.optional(v.string()),
                            action: v.literal('Generate variables'),
                            model: v.optional(v.string()),
                            prompt: v.optional(v.string()),
                            variablesToExtract: v.optional(v.array(v.union([v.any(), v.null()]))),
                          }),
                          v.object({
                            baseUrl: v.optional(v.string()),
                            apiVersion: v.optional(v.string()),
                            credentialsId: v.optional(v.string()),
                            action: v.literal('Create speech'),
                            model: v.optional(v.string()),
                            input: v.optional(v.string()),
                            instructions: v.optional(v.string()),
                            voice: v.optional(
                              v.picklist(['alloy', 'echo', 'fable', 'onyx', 'nova', 'shimmer']),
                            ),
                            saveUrlInVariableId: v.optional(v.string()),
                          }),
                          CreateTranscriptionSchema,
                        ]),
                      ),
                    }),
                    CalComSchema,
                    ChatNodeSchema,
                    QrCodeSchema,
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('dify-ai'),
                      options: v.optional(
                        v.union([
                          v.partial(
                            v.object({
                              credentialsId: v.string(),
                              action: v.custom<unknown>(
                                (input) => !v.safeParse(v.any(), input).success,
                              ),
                            }),
                          ),
                          v.object({
                            credentialsId: v.optional(v.string()),
                            action: v.literal('Create Chat Message'),
                            query: v.optional(v.string()),
                            conversationVariableId: v.optional(v.string()),
                            user: v.optional(v.string()),
                            inputs: v.optional(v.array(v.union([v.any(), v.null()]))),
                            responseMapping: v.optional(v.any()),
                          }),
                          QueryKnowledgeBaseSchema,
                        ]),
                      ),
                    }),
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('mistral'),
                      options: v.optional(
                        v.union([
                          v.partial(
                            v.object({
                              credentialsId: v.string(),
                              action: v.custom<unknown>(
                                (input) => !v.safeParse(v.any(), input).success,
                              ),
                            }),
                          ),
                          v.object({
                            credentialsId: v.optional(v.string()),
                            action: v.literal('Create chat completion'),
                            model: v.optional(v.string()),
                            messages: v.optional(v.array(v.union([v.any(), v.null()]))),
                            tools: v.optional(v.array(v.union([v.any(), v.null()]))),
                            temperature: v.optional(v.any()),
                            responseMapping: v.optional(v.array(v.union([v.any(), v.null()]))),
                          }),
                          v.object({
                            credentialsId: v.optional(v.string()),
                            action: v.literal('Generate variables'),
                            model: v.optional(v.string()),
                            prompt: v.optional(v.string()),
                            variablesToExtract: v.optional(v.array(v.union([v.any(), v.null()]))),
                          }),
                        ]),
                      ),
                    }),
                    ElevenlabsSchema,
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('anthropic'),
                      options: v.optional(
                        v.union([
                          v.partial(
                            v.object({
                              credentialsId: v.string(),
                              action: v.custom<unknown>(
                                (input) => !v.safeParse(v.any(), input).success,
                              ),
                            }),
                          ),
                          v.object({
                            credentialsId: v.optional(v.string()),
                            action: v.literal('Create Chat Message'),
                            model: v.optional(v.string()),
                            messages: v.optional(v.array(v.union([v.any(), v.null()]))),
                            tools: v.optional(v.array(v.union([v.any(), v.null()]))),
                            systemMessage: v.optional(v.string()),
                            temperature: v.optional(v.any()),
                            maxTokens: v.optional(v.any()),
                            responseMapping: v.optional(v.array(v.union([v.any(), v.null()]))),
                          }),
                          v.object({
                            credentialsId: v.optional(v.string()),
                            action: v.literal('Generate variables'),
                            model: v.optional(v.string()),
                            prompt: v.optional(v.string()),
                            variablesToExtract: v.optional(v.array(v.union([v.any(), v.null()]))),
                          }),
                        ]),
                      ),
                    }),
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('together-ai'),
                      options: v.optional(
                        v.union([
                          v.partial(
                            v.object({
                              credentialsId: v.string(),
                              action: v.custom<unknown>(
                                (input) => !v.safeParse(v.any(), input).success,
                              ),
                            }),
                          ),
                          v.object({
                            credentialsId: v.optional(v.string()),
                            action: v.literal('Create chat completion'),
                            model: v.optional(v.string()),
                            messages: v.optional(v.array(v.union([v.any(), v.null()]))),
                            tools: v.optional(v.array(v.union([v.any(), v.null()]))),
                            temperature: v.optional(v.any()),
                            responseMapping: v.optional(v.array(v.union([v.any(), v.null()]))),
                          }),
                        ]),
                      ),
                    }),
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('open-router'),
                      options: v.optional(
                        v.union([
                          v.partial(
                            v.object({
                              credentialsId: v.string(),
                              action: v.custom<unknown>(
                                (input) => !v.safeParse(v.any(), input).success,
                              ),
                            }),
                          ),
                          v.object({
                            credentialsId: v.optional(v.string()),
                            action: v.literal('Create chat completion'),
                            model: v.optional(v.string()),
                            messages: v.optional(v.array(v.union([v.any(), v.null()]))),
                            tools: v.optional(v.array(v.union([v.any(), v.null()]))),
                            temperature: v.optional(v.any()),
                            responseMapping: v.optional(v.array(v.union([v.any(), v.null()]))),
                          }),
                        ]),
                      ),
                    }),
                    NocodbSchema,
                    SegmentSchema,
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('groq'),
                      options: v.optional(
                        v.union([
                          v.partial(
                            v.object({
                              credentialsId: v.string(),
                              action: v.custom<unknown>(
                                (input) => !v.safeParse(v.any(), input).success,
                              ),
                            }),
                          ),
                          v.object({
                            credentialsId: v.optional(v.string()),
                            action: v.literal('Create chat completion'),
                            model: v.optional(v.string()),
                            messages: v.optional(v.array(v.union([v.any(), v.null()]))),
                            tools: v.optional(v.array(v.union([v.any(), v.null()]))),
                            temperature: v.optional(v.any()),
                            responseMapping: v.optional(v.array(v.union([v.any(), v.null()]))),
                          }),
                        ]),
                      ),
                    }),
                    ZendeskSchema,
                    PosthogSchema,
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('perplexity'),
                      options: v.optional(
                        v.union([
                          v.partial(
                            v.object({
                              credentialsId: v.string(),
                              action: v.custom<unknown>(
                                (input) => !v.safeParse(v.any(), input).success,
                              ),
                            }),
                          ),
                          v.object({
                            credentialsId: v.optional(v.string()),
                            action: v.literal('Create chat completion'),
                            model: v.optional(v.string()),
                            messages: v.optional(v.array(v.union([v.any(), v.null()]))),
                            tools: v.optional(v.array(v.union([v.any(), v.null()]))),
                            temperature: v.optional(v.any()),
                            responseMapping: v.optional(v.array(v.union([v.any(), v.null()]))),
                          }),
                        ]),
                      ),
                    }),
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('deepseek'),
                      options: v.optional(
                        v.union([
                          v.partial(
                            v.object({
                              credentialsId: v.string(),
                              action: v.custom<unknown>(
                                (input) => !v.safeParse(v.any(), input).success,
                              ),
                            }),
                          ),
                          v.object({
                            credentialsId: v.optional(v.string()),
                            action: v.literal('Create chat completion'),
                            model: v.optional(v.string()),
                            messages: v.optional(v.array(v.union([v.any(), v.null()]))),
                            tools: v.optional(v.array(v.union([v.any(), v.null()]))),
                            temperature: v.optional(v.any()),
                            responseMapping: v.optional(v.array(v.union([v.any(), v.null()]))),
                          }),
                        ]),
                      ),
                    }),
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('blink'),
                      options: v.optional(
                        v.union([
                          v.partial(
                            v.object({
                              credentialsId: v.string(),
                              action: v.custom<unknown>(
                                (input) => !v.safeParse(v.any(), input).success,
                              ),
                            }),
                          ),
                          GetUsersSchema,
                          v.object({
                            credentialsId: v.optional(v.string()),
                            action: v.literal('Send Feed Event'),
                            categoryId: v.optional(v.string()),
                            ribbonColor: v.optional(v.string()),
                            sections: v.optional(v.array(v.union([v.any(), v.null()]))),
                            allowComments: v.optional(v.boolean()),
                            allowReactions: v.optional(v.boolean()),
                            userIds: v.optional(v.array(v.union([v.any(), v.null()]))),
                            groupIds: v.optional(v.array(v.union([v.any(), v.null()]))),
                            pushNotification: v.optional(
                              v.partial(v.object({ title: v.any(), text: v.any() })),
                            ),
                            responseMapping: v.optional(v.array(v.union([v.any(), v.null()]))),
                          }),
                          SendChatMessageSchema,
                          v.object({
                            credentialsId: v.optional(v.string()),
                            action: v.literal('Redirect'),
                            url: v.optional(v.string()),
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
          edges: v.array(
            v.object({
              id: v.string(),
              from: v.union([
                v.object({
                  blockId: v.string(),
                  itemId: v.optional(v.string()),
                  pathId: v.optional(v.string()),
                }),
                v.object({ eventId: v.string() }),
              ]),
              to: v.object({ groupId: v.string(), blockId: v.optional(v.string()) }),
            }),
          ),
          variables: v.array(
            v.object({
              id: v.string(),
              name: v.string(),
              isSessionVariable: v.optional(v.boolean()),
              value: v.optional(
                v.union([
                  v.union([v.string(), v.array(v.union([v.string(), v.null()]))]),
                  v.null(),
                ]),
              ),
            }),
          ),
          theme: v.partial(
            v.object({
              general: v.partial(
                v.object({
                  font: v.union([
                    v.string(),
                    v.union([
                      GoogleSchema,
                      v.object({
                        type: v.literal('Custom'),
                        family: v.optional(v.string()),
                        css: v.optional(v.string()),
                        url: v.optional(
                          v.pipe(v.string(), v.description('Deprecated, use `css` instead')),
                        ),
                      }),
                    ]),
                  ]),
                  background: v.partial(
                    v.object({ type: v.picklist(['Color', 'Image', 'None']), content: v.string() }),
                  ),
                  progressBar: v.partial(
                    v.object({
                      isEnabled: v.boolean(),
                      color: v.string(),
                      backgroundColor: v.string(),
                      placement: v.picklist(['Top', 'Bottom']),
                      thickness: v.number(),
                      position: v.picklist(['fixed', 'absolute']),
                    }),
                  ),
                }),
              ),
              chat: v.partial(
                v.object({
                  container: v.partial(
                    v.object({
                      maxWidth: v.string(),
                      maxHeight: v.string(),
                      backgroundColor: v.string(),
                      color: v.string(),
                      blur: v.number(),
                      opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                      shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                      border: v.partial(
                        v.object({
                          thickness: v.number(),
                          color: v.string(),
                          roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                          customRoundeness: v.number(),
                          opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                        }),
                      ),
                    }),
                  ),
                  hostAvatar: v.partial(v.object({ isEnabled: v.boolean(), url: v.string() })),
                  guestAvatar: v.partial(v.object({ isEnabled: v.boolean(), url: v.string() })),
                  hostBubbles: v.partial(
                    v.object({
                      backgroundColor: v.string(),
                      color: v.string(),
                      blur: v.number(),
                      opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                      shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                      border: v.partial(
                        v.object({
                          thickness: v.number(),
                          color: v.string(),
                          roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                          customRoundeness: v.number(),
                          opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                        }),
                      ),
                    }),
                  ),
                  guestBubbles: v.partial(
                    v.object({
                      backgroundColor: v.string(),
                      color: v.string(),
                      blur: v.number(),
                      opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                      shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                      border: v.partial(
                        v.object({
                          thickness: v.number(),
                          color: v.string(),
                          roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                          customRoundeness: v.number(),
                          opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                        }),
                      ),
                    }),
                  ),
                  buttons: v.partial(
                    v.object({
                      backgroundColor: v.string(),
                      color: v.string(),
                      blur: v.number(),
                      opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                      shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                      border: v.partial(
                        v.object({
                          thickness: v.number(),
                          color: v.string(),
                          roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                          customRoundeness: v.number(),
                          opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                        }),
                      ),
                    }),
                  ),
                  inputs: v.partial(
                    v.object({
                      backgroundColor: v.string(),
                      color: v.string(),
                      blur: v.number(),
                      opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                      shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                      border: v.partial(
                        v.object({
                          thickness: v.number(),
                          color: v.string(),
                          roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                          customRoundeness: v.number(),
                          opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                        }),
                      ),
                      placeholderColor: v.string(),
                    }),
                  ),
                  roundness: v.pipe(
                    v.picklist(['none', 'medium', 'large']),
                    v.description('Deprecated, use `container.border.roundeness` instead'),
                  ),
                  buttonsInput: v.partial(v.object({ layout: v.picklist(['wrap', 'vertical']) })),
                }),
              ),
              customCss: v.string(),
            }),
          ),
          selectedThemeTemplateId: v.union([v.string(), v.null()]),
          settings: v.partial(
            v.object({
              general: v.partial(
                v.object({
                  isBrandingEnabled: v.boolean(),
                  isTypingEmulationEnabled: v.boolean(),
                  isInputPrefillEnabled: v.boolean(),
                  isHideQueryParamsEnabled: v.boolean(),
                  isNewResultOnRefreshEnabled: v.boolean(),
                  rememberUser: v.partial(
                    v.object({ isEnabled: v.boolean(), storage: v.picklist(['session', 'local']) }),
                  ),
                  systemMessages: v.partial(
                    v.object({
                      invalidMessage: v.string(),
                      botClosed: v.string(),
                      networkErrorTitle: v.string(),
                      networkErrorMessage: v.string(),
                      popupBlockedTitle: v.string(),
                      popupBlockedDescription: v.string(),
                      popupBlockedButtonLabel: v.string(),
                      fileUploadError: v.string(),
                      fileUploadSizeError: v.string(),
                      whatsAppPictureChoiceSelectLabel: v.string(),
                    }),
                  ),
                }),
              ),
              typingEmulation: v.partial(
                v.object({
                  enabled: v.boolean(),
                  speed: v.number(),
                  maxDelay: v.number(),
                  delayBetweenBubbles: v.pipe(v.number(), v.minValue(0), v.maxValue(5)),
                  isDisabledOnFirstMessage: v.boolean(),
                }),
              ),
              metadata: v.partial(
                v.object({
                  title: v.string(),
                  description: v.string(),
                  imageUrl: v.string(),
                  favIconUrl: v.string(),
                  customHeadCode: v.string(),
                  googleTagManagerId: v.string(),
                  allowIndexing: v.boolean(),
                }),
              ),
              whatsApp: v.any(),
              publicShare: v.partial(v.object({ isEnabled: v.boolean() })),
              security: v.partial(v.object({ allowedOrigins: v.array(v.string()) })),
            }),
          ),
          createdAt: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          updatedAt: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          icon: v.union([v.string(), v.null()]),
          folderId: v.union([v.string(), v.null()]),
          publicId: v.union([v.string(), v.null()]),
          customDomain: v.union([v.string(), v.null()]),
          workspaceId: v.pipe(v.string(), v.minCodePoints(1)),
          resultsTablePreferences: v.union([
            v.object({
              columnsOrder: v.array(v.string()),
              columnsVisibility: v.record(v.string(), v.boolean()),
              columnsWidth: v.record(v.string(), v.number()),
            }),
            v.null(),
          ]),
          isArchived: v.boolean(),
          isClosed: v.boolean(),
          whatsAppCredentialsId: v.union([v.string(), v.null()]),
          riskLevel: v.union([v.number(), v.null()]),
          spaceId: v.union([v.string(), v.null()]),
        }),
      }),
    ),
  getV1TypebotsTypebotId: oc
    .route({
      method: 'GET',
      path: '/v1/typebots/{typebotId}',
      tags: ['Typebot'],
      summary: 'Get a typebot',
    })
    .input(
      v.object({
        typebotId: v.pipe(
          v.string(),
          v.description("[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)"),
        ),
        migrateToLatestVersion: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description('If enabled, the typebot will be converted to the latest schema version'),
          ),
        ),
      }),
    )
    .output(
      v.object({
        typebot: v.union([
          v.object({
            version: v.picklist(['6', '6.1']),
            id: v.string(),
            name: v.string(),
            events: v.tuple([
              v.object({
                id: v.string(),
                outgoingEdgeId: v.optional(v.string()),
                graphCoordinates: v.object({ x: v.number(), y: v.number() }),
                type: v.literal('start'),
              }),
            ]),
            groups: v.array(
              v.object({
                id: v.string(),
                title: v.string(),
                graphCoordinates: v.object({ x: v.number(), y: v.number() }),
                blocks: v.array(
                  v.union([
                    StartSchema,
                    v.union([
                      v.object({
                        id: v.string(),
                        outgoingEdgeId: v.optional(v.string()),
                        type: v.literal('text'),
                        content: v.optional(
                          v.partial(
                            v.object({
                              html: v.string(),
                              richText: v.array(v.union([v.any(), v.null()])),
                              plainText: v.string(),
                            }),
                          ),
                        ),
                      }),
                      ImageSchema,
                      v.object({
                        id: v.string(),
                        outgoingEdgeId: v.optional(v.string()),
                        type: v.literal('video'),
                        content: v.optional(
                          v.partial(
                            v.object({
                              url: v.string(),
                              id: v.string(),
                              type: v.picklist(['url', 'youtube', 'vimeo', 'tiktok', 'gumlet']),
                              height: v.any(),
                              aspectRatio: v.string(),
                              maxWidth: v.string(),
                              queryParamsStr: v.string(),
                              areControlsDisplayed: v.boolean(),
                              isAutoplayEnabled: v.boolean(),
                            }),
                          ),
                        ),
                      }),
                      v.object({
                        id: v.string(),
                        outgoingEdgeId: v.optional(v.string()),
                        type: v.literal('embed'),
                        content: v.optional(
                          v.partial(
                            v.object({
                              url: v.string(),
                              height: v.any(),
                              waitForEvent: v.partial(
                                v.object({
                                  isEnabled: v.any(),
                                  name: v.any(),
                                  saveDataInVariableId: v.any(),
                                }),
                              ),
                            }),
                          ),
                        ),
                      }),
                      AudioSchema,
                    ]),
                    v.union([
                      TextInputSchema,
                      EmailInputSchema,
                      v.object({
                        id: v.string(),
                        outgoingEdgeId: v.optional(v.string()),
                        type: v.literal('number input'),
                        options: v.optional(
                          v.partial(
                            v.object({
                              variableId: v.string(),
                              labels: v.partial(
                                v.object({ placeholder: v.any(), button: v.any() }),
                              ),
                              min: v.any(),
                              max: v.any(),
                              step: v.any(),
                              locale: v.pipe(v.string(), v.regex(/^[a-z]{2}(-[A-Z]{2})?$/)),
                              style: v.picklist(['decimal', 'currency', 'percent', 'unit']),
                              currency: v.string(),
                              unit: v.picklist([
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
                            }),
                          ),
                        ),
                      }),
                      UrlInputSchema,
                      PhoneNumberInputSchema,
                      DateInputSchema,
                      TimeInputSchema,
                      PaymentInputSchema,
                      v.object({
                        id: v.string(),
                        outgoingEdgeId: v.optional(v.string()),
                        type: v.literal('rating input'),
                        options: v.optional(
                          v.partial(
                            v.object({
                              variableId: v.string(),
                              buttonType: v.union([v.any(), v.any()]),
                              length: v.number(),
                              startsAt: v.any(),
                              labels: v.partial(
                                v.object({ left: v.any(), right: v.any(), button: v.any() }),
                              ),
                              customIcon: v.partial(v.object({ isEnabled: v.any(), svg: v.any() })),
                              isOneClickSubmitEnabled: v.boolean(),
                            }),
                          ),
                        ),
                      }),
                      CardsSchema,
                      ChoiceInputSchema,
                      FileInputSchema,
                      PictureChoiceInputSchema,
                    ]),
                    v.union([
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
                    v.union([
                      ChatwootSchema,
                      v.object({
                        id: v.string(),
                        outgoingEdgeId: v.optional(v.string()),
                        type: v.literal('Google Analytics'),
                        options: v.optional(
                          v.partial(
                            v.object({
                              trackingId: v.string(),
                              category: v.string(),
                              action: v.string(),
                              label: v.string(),
                              value: v.any(),
                              sendTo: v.string(),
                            }),
                          ),
                        ),
                      }),
                      v.object({
                        id: v.string(),
                        outgoingEdgeId: v.optional(v.string()),
                        type: v.literal('OpenAI'),
                        options: v.optional(
                          v.union([
                            v.partial(
                              v.object({
                                task: v.any(),
                                credentialsId: v.any(),
                                baseUrl: v.any(),
                                apiVersion: v.any(),
                              }),
                            ),
                            v.partial(
                              v.object({
                                task: v.any(),
                                model: v.any(),
                                messages: v.any(),
                                advancedSettings: v.any(),
                                responseMapping: v.any(),
                                credentialsId: v.any(),
                                baseUrl: v.any(),
                                apiVersion: v.any(),
                              }),
                            ),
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
                      v.object({
                        id: v.string(),
                        outgoingEdgeId: v.optional(v.string()),
                        type: v.pipe(
                          v.literal('Webhook'),
                          v.description('Legacy name for HTTP Request block'),
                        ),
                        options: v.optional(
                          v.partial(
                            v.object({
                              variablesForTest: v.array(v.union([v.any(), v.null()])),
                              responseVariableMapping: v.array(v.union([v.any(), v.null()])),
                              isCustomBody: v.boolean(),
                              isExecutedOnClient: v.boolean(),
                              webhook: v.partial(
                                v.object({
                                  queryParams: v.any(),
                                  headers: v.any(),
                                  method: v.any(),
                                  url: v.any(),
                                  body: v.any(),
                                }),
                              ),
                              timeout: v.pipe(v.number(), v.minValue(1), v.maxValue(120)),
                              proxyCredentialsId: v.string(),
                            }),
                          ),
                        ),
                      }),
                      ZapierSchema,
                    ]),
                    v.union([
                      v.object({
                        id: v.string(),
                        outgoingEdgeId: v.optional(v.string()),
                        type: v.literal('openai'),
                        options: v.optional(
                          v.union([
                            v.partial(
                              v.object({
                                baseUrl: v.any(),
                                apiVersion: v.any(),
                                credentialsId: v.any(),
                                action: v.any(),
                              }),
                            ),
                            v.partial(
                              v.object({
                                baseUrl: v.any(),
                                apiVersion: v.any(),
                                credentialsId: v.any(),
                                action: v.any(),
                                model: v.any(),
                                messages: v.any(),
                                tools: v.any(),
                                temperature: v.any(),
                                responseMapping: v.any(),
                              }),
                            ),
                            AskAssistantSchema,
                            v.partial(
                              v.object({
                                baseUrl: v.any(),
                                apiVersion: v.any(),
                                credentialsId: v.any(),
                                action: v.any(),
                                model: v.any(),
                                message: v.any(),
                                instructions: v.any(),
                                responseIdVariableId: v.any(),
                                fileSearchVectorStoreIds: v.any(),
                                fileSearchMaxNumResults: v.any(),
                                fileSearchScoreThreshold: v.any(),
                                webSearchEnabled: v.any(),
                                codeInterpreterEnabled: v.any(),
                                functions: v.any(),
                                temperature: v.any(),
                                responseMapping: v.any(),
                              }),
                            ),
                            v.partial(
                              v.object({
                                baseUrl: v.any(),
                                apiVersion: v.any(),
                                credentialsId: v.any(),
                                action: v.any(),
                                model: v.any(),
                                prompt: v.any(),
                                variablesToExtract: v.any(),
                              }),
                            ),
                            v.partial(
                              v.object({
                                baseUrl: v.any(),
                                apiVersion: v.any(),
                                credentialsId: v.any(),
                                action: v.any(),
                                model: v.any(),
                                input: v.any(),
                                instructions: v.any(),
                                voice: v.any(),
                                saveUrlInVariableId: v.any(),
                              }),
                            ),
                            CreateTranscriptionSchema,
                          ]),
                        ),
                      }),
                      CalComSchema,
                      ChatNodeSchema,
                      QrCodeSchema,
                      v.object({
                        id: v.string(),
                        outgoingEdgeId: v.optional(v.string()),
                        type: v.literal('dify-ai'),
                        options: v.optional(
                          v.union([
                            v.partial(v.object({ credentialsId: v.any(), action: v.any() })),
                            v.partial(
                              v.object({
                                credentialsId: v.any(),
                                action: v.any(),
                                query: v.any(),
                                conversationVariableId: v.any(),
                                user: v.any(),
                                inputs: v.any(),
                                responseMapping: v.any(),
                              }),
                            ),
                            QueryKnowledgeBaseSchema,
                          ]),
                        ),
                      }),
                      v.object({
                        id: v.string(),
                        outgoingEdgeId: v.optional(v.string()),
                        type: v.literal('mistral'),
                        options: v.optional(
                          v.union([
                            v.partial(v.object({ credentialsId: v.any(), action: v.any() })),
                            v.partial(
                              v.object({
                                credentialsId: v.any(),
                                action: v.any(),
                                model: v.any(),
                                messages: v.any(),
                                tools: v.any(),
                                temperature: v.any(),
                                responseMapping: v.any(),
                              }),
                            ),
                            v.partial(
                              v.object({
                                credentialsId: v.any(),
                                action: v.any(),
                                model: v.any(),
                                prompt: v.any(),
                                variablesToExtract: v.any(),
                              }),
                            ),
                          ]),
                        ),
                      }),
                      ElevenlabsSchema,
                      v.object({
                        id: v.string(),
                        outgoingEdgeId: v.optional(v.string()),
                        type: v.literal('anthropic'),
                        options: v.optional(
                          v.union([
                            v.partial(v.object({ credentialsId: v.any(), action: v.any() })),
                            v.partial(
                              v.object({
                                credentialsId: v.any(),
                                action: v.any(),
                                model: v.any(),
                                messages: v.any(),
                                tools: v.any(),
                                systemMessage: v.any(),
                                temperature: v.any(),
                                maxTokens: v.any(),
                                responseMapping: v.any(),
                              }),
                            ),
                            v.partial(
                              v.object({
                                credentialsId: v.any(),
                                action: v.any(),
                                model: v.any(),
                                prompt: v.any(),
                                variablesToExtract: v.any(),
                              }),
                            ),
                          ]),
                        ),
                      }),
                      v.object({
                        id: v.string(),
                        outgoingEdgeId: v.optional(v.string()),
                        type: v.literal('together-ai'),
                        options: v.optional(
                          v.union([
                            v.partial(v.object({ credentialsId: v.any(), action: v.any() })),
                            v.partial(
                              v.object({
                                credentialsId: v.any(),
                                action: v.any(),
                                model: v.any(),
                                messages: v.any(),
                                tools: v.any(),
                                temperature: v.any(),
                                responseMapping: v.any(),
                              }),
                            ),
                          ]),
                        ),
                      }),
                      v.object({
                        id: v.string(),
                        outgoingEdgeId: v.optional(v.string()),
                        type: v.literal('open-router'),
                        options: v.optional(
                          v.union([
                            v.partial(v.object({ credentialsId: v.any(), action: v.any() })),
                            v.partial(
                              v.object({
                                credentialsId: v.any(),
                                action: v.any(),
                                model: v.any(),
                                messages: v.any(),
                                tools: v.any(),
                                temperature: v.any(),
                                responseMapping: v.any(),
                              }),
                            ),
                          ]),
                        ),
                      }),
                      NocodbSchema,
                      SegmentSchema,
                      v.object({
                        id: v.string(),
                        outgoingEdgeId: v.optional(v.string()),
                        type: v.literal('groq'),
                        options: v.optional(
                          v.union([
                            v.partial(v.object({ credentialsId: v.any(), action: v.any() })),
                            v.partial(
                              v.object({
                                credentialsId: v.any(),
                                action: v.any(),
                                model: v.any(),
                                messages: v.any(),
                                tools: v.any(),
                                temperature: v.any(),
                                responseMapping: v.any(),
                              }),
                            ),
                          ]),
                        ),
                      }),
                      ZendeskSchema,
                      PosthogSchema,
                      v.object({
                        id: v.string(),
                        outgoingEdgeId: v.optional(v.string()),
                        type: v.literal('perplexity'),
                        options: v.optional(
                          v.union([
                            v.partial(v.object({ credentialsId: v.any(), action: v.any() })),
                            v.partial(
                              v.object({
                                credentialsId: v.any(),
                                action: v.any(),
                                model: v.any(),
                                messages: v.any(),
                                tools: v.any(),
                                temperature: v.any(),
                                responseMapping: v.any(),
                              }),
                            ),
                          ]),
                        ),
                      }),
                      v.object({
                        id: v.string(),
                        outgoingEdgeId: v.optional(v.string()),
                        type: v.literal('deepseek'),
                        options: v.optional(
                          v.union([
                            v.partial(v.object({ credentialsId: v.any(), action: v.any() })),
                            v.partial(
                              v.object({
                                credentialsId: v.any(),
                                action: v.any(),
                                model: v.any(),
                                messages: v.any(),
                                tools: v.any(),
                                temperature: v.any(),
                                responseMapping: v.any(),
                              }),
                            ),
                          ]),
                        ),
                      }),
                      v.object({
                        id: v.string(),
                        outgoingEdgeId: v.optional(v.string()),
                        type: v.literal('blink'),
                        options: v.optional(
                          v.union([
                            v.partial(v.object({ credentialsId: v.any(), action: v.any() })),
                            GetUsersSchema,
                            v.partial(
                              v.object({
                                credentialsId: v.any(),
                                action: v.any(),
                                categoryId: v.any(),
                                ribbonColor: v.any(),
                                sections: v.any(),
                                allowComments: v.any(),
                                allowReactions: v.any(),
                                userIds: v.any(),
                                groupIds: v.any(),
                                pushNotification: v.any(),
                                responseMapping: v.any(),
                              }),
                            ),
                            SendChatMessageSchema,
                            v.partial(
                              v.object({ credentialsId: v.any(), action: v.any(), url: v.any() }),
                            ),
                          ]),
                        ),
                      }),
                      GmailSchema,
                    ]),
                  ]),
                ),
              }),
            ),
            edges: v.array(
              v.object({
                id: v.string(),
                from: v.union([
                  v.object({
                    blockId: v.string(),
                    itemId: v.optional(v.string()),
                    pathId: v.optional(v.string()),
                  }),
                  v.object({ eventId: v.string() }),
                ]),
                to: v.object({ groupId: v.string(), blockId: v.optional(v.string()) }),
              }),
            ),
            variables: v.array(
              v.object({
                id: v.string(),
                name: v.string(),
                isSessionVariable: v.optional(v.boolean()),
                value: v.optional(
                  v.union([
                    v.union([v.string(), v.array(v.union([v.string(), v.null()]))]),
                    v.null(),
                  ]),
                ),
              }),
            ),
            theme: v.partial(
              v.object({
                general: v.partial(
                  v.object({
                    font: v.union([
                      v.string(),
                      v.union([
                        GoogleSchema,
                        v.object({
                          type: v.literal('Custom'),
                          family: v.optional(v.string()),
                          css: v.optional(v.string()),
                          url: v.optional(
                            v.pipe(v.string(), v.description('Deprecated, use `css` instead')),
                          ),
                        }),
                      ]),
                    ]),
                    background: v.partial(
                      v.object({
                        type: v.picklist(['Color', 'Image', 'None']),
                        content: v.string(),
                      }),
                    ),
                    progressBar: v.partial(
                      v.object({
                        isEnabled: v.boolean(),
                        color: v.string(),
                        backgroundColor: v.string(),
                        placement: v.picklist(['Top', 'Bottom']),
                        thickness: v.number(),
                        position: v.picklist(['fixed', 'absolute']),
                      }),
                    ),
                  }),
                ),
                chat: v.partial(
                  v.object({
                    container: v.partial(
                      v.object({
                        maxWidth: v.string(),
                        maxHeight: v.string(),
                        backgroundColor: v.string(),
                        color: v.string(),
                        blur: v.number(),
                        opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                        shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                        border: v.partial(
                          v.object({
                            thickness: v.number(),
                            color: v.string(),
                            roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                            customRoundeness: v.number(),
                            opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                          }),
                        ),
                      }),
                    ),
                    hostAvatar: v.partial(v.object({ isEnabled: v.boolean(), url: v.string() })),
                    guestAvatar: v.partial(v.object({ isEnabled: v.boolean(), url: v.string() })),
                    hostBubbles: v.partial(
                      v.object({
                        backgroundColor: v.string(),
                        color: v.string(),
                        blur: v.number(),
                        opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                        shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                        border: v.partial(
                          v.object({
                            thickness: v.number(),
                            color: v.string(),
                            roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                            customRoundeness: v.number(),
                            opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                          }),
                        ),
                      }),
                    ),
                    guestBubbles: v.partial(
                      v.object({
                        backgroundColor: v.string(),
                        color: v.string(),
                        blur: v.number(),
                        opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                        shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                        border: v.partial(
                          v.object({
                            thickness: v.number(),
                            color: v.string(),
                            roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                            customRoundeness: v.number(),
                            opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                          }),
                        ),
                      }),
                    ),
                    buttons: v.partial(
                      v.object({
                        backgroundColor: v.string(),
                        color: v.string(),
                        blur: v.number(),
                        opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                        shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                        border: v.partial(
                          v.object({
                            thickness: v.number(),
                            color: v.string(),
                            roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                            customRoundeness: v.number(),
                            opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                          }),
                        ),
                      }),
                    ),
                    inputs: v.partial(
                      v.object({
                        backgroundColor: v.string(),
                        color: v.string(),
                        blur: v.number(),
                        opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                        shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                        border: v.partial(
                          v.object({
                            thickness: v.number(),
                            color: v.string(),
                            roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                            customRoundeness: v.number(),
                            opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                          }),
                        ),
                        placeholderColor: v.string(),
                      }),
                    ),
                    roundness: v.pipe(
                      v.picklist(['none', 'medium', 'large']),
                      v.description('Deprecated, use `container.border.roundeness` instead'),
                    ),
                    buttonsInput: v.partial(v.object({ layout: v.picklist(['wrap', 'vertical']) })),
                  }),
                ),
                customCss: v.string(),
              }),
            ),
            selectedThemeTemplateId: v.union([v.string(), v.null()]),
            settings: v.partial(
              v.object({
                general: v.partial(
                  v.object({
                    isBrandingEnabled: v.boolean(),
                    isTypingEmulationEnabled: v.boolean(),
                    isInputPrefillEnabled: v.boolean(),
                    isHideQueryParamsEnabled: v.boolean(),
                    isNewResultOnRefreshEnabled: v.boolean(),
                    rememberUser: v.partial(
                      v.object({
                        isEnabled: v.boolean(),
                        storage: v.picklist(['session', 'local']),
                      }),
                    ),
                    systemMessages: v.partial(
                      v.object({
                        invalidMessage: v.string(),
                        botClosed: v.string(),
                        networkErrorTitle: v.string(),
                        networkErrorMessage: v.string(),
                        popupBlockedTitle: v.string(),
                        popupBlockedDescription: v.string(),
                        popupBlockedButtonLabel: v.string(),
                        fileUploadError: v.string(),
                        fileUploadSizeError: v.string(),
                        whatsAppPictureChoiceSelectLabel: v.string(),
                      }),
                    ),
                  }),
                ),
                typingEmulation: v.partial(
                  v.object({
                    enabled: v.boolean(),
                    speed: v.number(),
                    maxDelay: v.number(),
                    delayBetweenBubbles: v.pipe(v.number(), v.minValue(0), v.maxValue(5)),
                    isDisabledOnFirstMessage: v.boolean(),
                  }),
                ),
                metadata: v.partial(
                  v.object({
                    title: v.string(),
                    description: v.string(),
                    imageUrl: v.string(),
                    favIconUrl: v.string(),
                    customHeadCode: v.string(),
                    googleTagManagerId: v.string(),
                    allowIndexing: v.boolean(),
                  }),
                ),
                whatsApp: v.any(),
                publicShare: v.partial(v.object({ isEnabled: v.boolean() })),
                security: v.partial(v.object({ allowedOrigins: v.array(v.string()) })),
              }),
            ),
            createdAt: v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            updatedAt: v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            icon: v.union([v.string(), v.null()]),
            folderId: v.union([v.string(), v.null()]),
            publicId: v.union([v.string(), v.null()]),
            customDomain: v.union([v.string(), v.null()]),
            workspaceId: v.pipe(v.string(), v.minCodePoints(1)),
            resultsTablePreferences: v.union([
              v.object({
                columnsOrder: v.array(v.string()),
                columnsVisibility: v.record(v.string(), v.boolean()),
                columnsWidth: v.record(v.string(), v.number()),
              }),
              v.null(),
            ]),
            isArchived: v.boolean(),
            isClosed: v.boolean(),
            whatsAppCredentialsId: v.union([v.string(), v.null()]),
            riskLevel: v.union([v.number(), v.null()]),
            spaceId: v.union([v.string(), v.null()]),
          }),
          v.object({
            version: v.picklist(['3', '4', '5']),
            id: v.string(),
            name: v.string(),
            events: v.null(),
            groups: v.array(
              v.object({
                id: v.string(),
                title: v.string(),
                graphCoordinates: v.object({ x: v.number(), y: v.number() }),
                blocks: v.array(
                  v.union([
                    StartSchema,
                    v.union([
                      v.object({
                        id: v.string(),
                        outgoingEdgeId: v.optional(v.string()),
                        type: v.literal('text'),
                        content: v.optional(
                          v.partial(
                            v.object({
                              html: v.string(),
                              richText: v.array(v.union([v.any(), v.null()])),
                              plainText: v.string(),
                            }),
                          ),
                        ),
                      }),
                      ImageSchema,
                      v.object({
                        id: v.string(),
                        outgoingEdgeId: v.optional(v.string()),
                        type: v.literal('video'),
                        content: v.optional(
                          v.partial(
                            v.object({
                              url: v.string(),
                              id: v.string(),
                              type: v.picklist(['url', 'youtube', 'vimeo', 'tiktok', 'gumlet']),
                              height: v.any(),
                              aspectRatio: v.string(),
                              maxWidth: v.string(),
                              queryParamsStr: v.string(),
                              areControlsDisplayed: v.boolean(),
                              isAutoplayEnabled: v.boolean(),
                            }),
                          ),
                        ),
                      }),
                      v.object({
                        id: v.string(),
                        outgoingEdgeId: v.optional(v.string()),
                        type: v.literal('embed'),
                        content: v.optional(
                          v.partial(
                            v.object({
                              url: v.string(),
                              height: v.any(),
                              waitForEvent: v.partial(
                                v.object({
                                  isEnabled: v.any(),
                                  name: v.any(),
                                  saveDataInVariableId: v.any(),
                                }),
                              ),
                            }),
                          ),
                        ),
                      }),
                      AudioSchema,
                    ]),
                    v.union([
                      TextInputSchema,
                      EmailInputSchema,
                      v.object({
                        id: v.string(),
                        outgoingEdgeId: v.optional(v.string()),
                        type: v.literal('number input'),
                        options: v.optional(
                          v.partial(
                            v.object({
                              variableId: v.string(),
                              labels: v.partial(
                                v.object({ placeholder: v.any(), button: v.any() }),
                              ),
                              min: v.any(),
                              max: v.any(),
                              step: v.any(),
                              locale: v.pipe(v.string(), v.regex(/^[a-z]{2}(-[A-Z]{2})?$/)),
                              style: v.picklist(['decimal', 'currency', 'percent', 'unit']),
                              currency: v.string(),
                              unit: v.picklist([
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
                            }),
                          ),
                        ),
                      }),
                      UrlInputSchema,
                      PhoneNumberInputSchema,
                      DateInputSchema,
                      TimeInputSchema,
                      PaymentInputSchema,
                      v.object({
                        id: v.string(),
                        outgoingEdgeId: v.optional(v.string()),
                        type: v.literal('rating input'),
                        options: v.optional(
                          v.partial(
                            v.object({
                              variableId: v.string(),
                              buttonType: v.union([v.any(), v.any()]),
                              length: v.number(),
                              startsAt: v.any(),
                              labels: v.partial(
                                v.object({ left: v.any(), right: v.any(), button: v.any() }),
                              ),
                              customIcon: v.partial(v.object({ isEnabled: v.any(), svg: v.any() })),
                              isOneClickSubmitEnabled: v.boolean(),
                            }),
                          ),
                        ),
                      }),
                      CardsSchema,
                      v.object({
                        id: v.string(),
                        outgoingEdgeId: v.optional(v.string()),
                        type: v.literal('choice input'),
                        items: v.array(
                          v.partial(
                            v.object({
                              id: v.any(),
                              blockId: v.any(),
                              outgoingEdgeId: v.any(),
                              content: v.any(),
                              value: v.any(),
                              displayCondition: v.any(),
                            }),
                          ),
                        ),
                        options: v.optional(
                          v.partial(
                            v.object({
                              variableId: v.string(),
                              isMultipleChoice: v.boolean(),
                              buttonLabel: v.string(),
                              dynamicVariableId: v.string(),
                              isSearchable: v.boolean(),
                              searchInputPlaceholder: v.string(),
                              areInitialSearchButtonsVisible: v.boolean(),
                            }),
                          ),
                        ),
                      }),
                      v.object({
                        id: v.string(),
                        outgoingEdgeId: v.optional(v.string()),
                        type: v.literal('file input'),
                        options: v.optional(
                          v.partial(
                            v.object({
                              variableId: v.string(),
                              isRequired: v.boolean(),
                              isMultipleAllowed: v.boolean(),
                              labels: v.partial(
                                v.object({
                                  placeholder: v.any(),
                                  button: v.any(),
                                  clear: v.any(),
                                  skip: v.any(),
                                  success: v.any(),
                                }),
                              ),
                              allowedFileTypes: v.partial(
                                v.object({ isEnabled: v.any(), types: v.any() }),
                              ),
                              capture: v.picklist(['environment', 'user']),
                              sizeLimit: v.number(),
                              visibility: v.picklist(['Auto', 'Public', 'Private']),
                            }),
                          ),
                        ),
                      }),
                      v.object({
                        id: v.string(),
                        outgoingEdgeId: v.optional(v.string()),
                        type: v.literal('picture choice input'),
                        items: v.array(
                          v.partial(
                            v.object({
                              id: v.any(),
                              blockId: v.any(),
                              outgoingEdgeId: v.any(),
                              pictureSrc: v.any(),
                              title: v.any(),
                              description: v.any(),
                              value: v.any(),
                              displayCondition: v.any(),
                            }),
                          ),
                        ),
                        options: v.optional(
                          v.partial(
                            v.object({
                              variableId: v.string(),
                              isMultipleChoice: v.boolean(),
                              isSearchable: v.boolean(),
                              buttonLabel: v.string(),
                              searchInputPlaceholder: v.string(),
                              dynamicItems: v.partial(
                                v.object({
                                  isEnabled: v.any(),
                                  titlesVariableId: v.any(),
                                  descriptionsVariableId: v.any(),
                                  pictureSrcsVariableId: v.any(),
                                }),
                              ),
                            }),
                          ),
                        ),
                      }),
                    ]),
                    v.union([
                      CodeSchema,
                      RedirectSchema,
                      SetVariableSchema,
                      TypebotLinkSchema,
                      WaitSchema,
                      JumpSchema,
                      ReturnSchema,
                      v.object({
                        id: v.string(),
                        outgoingEdgeId: v.optional(v.string()),
                        type: v.literal('Condition'),
                        items: v.array(
                          v.partial(
                            v.object({
                              id: v.any(),
                              blockId: v.any(),
                              outgoingEdgeId: v.any(),
                              content: v.any(),
                            }),
                          ),
                        ),
                        options: v.optional(
                          v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
                        ),
                      }),
                      v.object({
                        id: v.string(),
                        outgoingEdgeId: v.optional(v.string()),
                        type: v.literal('AB test'),
                        items: v.tuple([
                          v.partial(
                            v.object({
                              id: v.any(),
                              blockId: v.any(),
                              outgoingEdgeId: v.any(),
                              path: v.any(),
                            }),
                          ),
                          v.partial(
                            v.object({
                              id: v.any(),
                              blockId: v.any(),
                              outgoingEdgeId: v.any(),
                              path: v.any(),
                            }),
                          ),
                        ]),
                        options: v.optional(
                          v.partial(
                            v.object({
                              aPercent: v.pipe(v.number(), v.minValue(0), v.maxValue(100)),
                            }),
                          ),
                        ),
                      }),
                    ]),
                    v.union([
                      ChatwootSchema,
                      v.object({
                        id: v.string(),
                        outgoingEdgeId: v.optional(v.string()),
                        type: v.literal('Google Analytics'),
                        options: v.optional(
                          v.partial(
                            v.object({
                              trackingId: v.string(),
                              category: v.string(),
                              action: v.string(),
                              label: v.string(),
                              value: v.any(),
                              sendTo: v.string(),
                            }),
                          ),
                        ),
                      }),
                      v.object({
                        id: v.string(),
                        outgoingEdgeId: v.optional(v.string()),
                        type: v.literal('OpenAI'),
                        options: v.optional(
                          v.union([
                            v.partial(
                              v.object({
                                task: v.any(),
                                credentialsId: v.any(),
                                baseUrl: v.any(),
                                apiVersion: v.any(),
                              }),
                            ),
                            v.partial(
                              v.object({
                                task: v.any(),
                                model: v.any(),
                                messages: v.any(),
                                advancedSettings: v.any(),
                                responseMapping: v.any(),
                                credentialsId: v.any(),
                                baseUrl: v.any(),
                                apiVersion: v.any(),
                              }),
                            ),
                            CreateImageSchema,
                            CreateSpeechSchema,
                          ]),
                        ),
                      }),
                      EmailSchema,
                      PixelSchema,
                      v.object({
                        id: v.string(),
                        outgoingEdgeId: v.optional(v.string()),
                        type: v.literal('Google Sheets'),
                        options: v.optional(
                          v.union([
                            v.partial(
                              v.object({
                                credentialsId: v.any(),
                                sheetId: v.any(),
                                spreadsheetId: v.any(),
                                action: v.any(),
                                referenceCell: v.any(),
                                filter: v.any(),
                                cellsToExtract: v.any(),
                                totalRowsToExtract: v.any(),
                              }),
                            ),
                            InsertARowSchema,
                            v.partial(
                              v.object({
                                credentialsId: v.any(),
                                sheetId: v.any(),
                                spreadsheetId: v.any(),
                                action: v.any(),
                                cellsToUpsert: v.any(),
                                referenceCell: v.any(),
                                filter: v.any(),
                              }),
                            ),
                            v.partial(
                              v.object({
                                credentialsId: v.any(),
                                sheetId: v.any(),
                                spreadsheetId: v.any(),
                                action: v.any(),
                              }),
                            ),
                          ]),
                        ),
                      }),
                      v.object({
                        id: v.string(),
                        outgoingEdgeId: v.optional(v.string()),
                        type: v.literal('Make.com'),
                        options: v.optional(
                          v.partial(
                            v.object({
                              variablesForTest: v.array(v.union([v.any(), v.null()])),
                              responseVariableMapping: v.array(v.union([v.any(), v.null()])),
                              isCustomBody: v.boolean(),
                              isExecutedOnClient: v.boolean(),
                              webhook: v.partial(
                                v.object({
                                  id: v.any(),
                                  queryParams: v.any(),
                                  headers: v.any(),
                                  method: v.any(),
                                  url: v.any(),
                                  body: v.any(),
                                }),
                              ),
                              timeout: v.pipe(v.number(), v.minValue(1), v.maxValue(120)),
                              proxyCredentialsId: v.string(),
                            }),
                          ),
                        ),
                        webhookId: v.optional(v.string()),
                      }),
                      v.object({
                        id: v.string(),
                        outgoingEdgeId: v.optional(v.string()),
                        type: v.literal('Pabbly'),
                        options: v.optional(
                          v.partial(
                            v.object({
                              variablesForTest: v.array(v.union([v.any(), v.null()])),
                              responseVariableMapping: v.array(v.union([v.any(), v.null()])),
                              isCustomBody: v.boolean(),
                              isExecutedOnClient: v.boolean(),
                              webhook: v.partial(
                                v.object({
                                  id: v.any(),
                                  queryParams: v.any(),
                                  headers: v.any(),
                                  method: v.any(),
                                  url: v.any(),
                                  body: v.any(),
                                }),
                              ),
                              timeout: v.pipe(v.number(), v.minValue(1), v.maxValue(120)),
                              proxyCredentialsId: v.string(),
                            }),
                          ),
                        ),
                        webhookId: v.optional(v.string()),
                      }),
                      v.object({
                        id: v.string(),
                        outgoingEdgeId: v.optional(v.string()),
                        type: v.pipe(
                          v.literal('Webhook'),
                          v.description('Legacy name for HTTP Request block'),
                        ),
                        options: v.optional(
                          v.partial(
                            v.object({
                              variablesForTest: v.array(v.union([v.any(), v.null()])),
                              responseVariableMapping: v.array(v.union([v.any(), v.null()])),
                              isCustomBody: v.boolean(),
                              isExecutedOnClient: v.boolean(),
                              webhook: v.partial(
                                v.object({
                                  id: v.any(),
                                  queryParams: v.any(),
                                  headers: v.any(),
                                  method: v.any(),
                                  url: v.any(),
                                  body: v.any(),
                                }),
                              ),
                              timeout: v.pipe(v.number(), v.minValue(1), v.maxValue(120)),
                              proxyCredentialsId: v.string(),
                            }),
                          ),
                        ),
                        webhookId: v.optional(v.string()),
                      }),
                      v.object({
                        id: v.string(),
                        outgoingEdgeId: v.optional(v.string()),
                        type: v.literal('Zapier'),
                        options: v.optional(
                          v.partial(
                            v.object({
                              variablesForTest: v.array(v.union([v.any(), v.null()])),
                              responseVariableMapping: v.array(v.union([v.any(), v.null()])),
                              isCustomBody: v.boolean(),
                              isExecutedOnClient: v.boolean(),
                              webhook: v.partial(
                                v.object({
                                  id: v.any(),
                                  queryParams: v.any(),
                                  headers: v.any(),
                                  method: v.any(),
                                  url: v.any(),
                                  body: v.any(),
                                }),
                              ),
                              timeout: v.pipe(v.number(), v.minValue(1), v.maxValue(120)),
                              proxyCredentialsId: v.string(),
                            }),
                          ),
                        ),
                        webhookId: v.optional(v.string()),
                      }),
                    ]),
                  ]),
                ),
              }),
            ),
            edges: v.array(
              v.object({
                id: v.string(),
                from: v.union([
                  v.object({
                    blockId: v.string(),
                    itemId: v.optional(v.string()),
                    pathId: v.optional(v.string()),
                  }),
                  v.object({ eventId: v.string() }),
                ]),
                to: v.object({ groupId: v.string(), blockId: v.optional(v.string()) }),
              }),
            ),
            variables: v.array(
              v.object({
                id: v.string(),
                name: v.string(),
                isSessionVariable: v.optional(v.boolean()),
                value: v.optional(
                  v.union([
                    v.union([v.string(), v.array(v.union([v.string(), v.null()]))]),
                    v.null(),
                  ]),
                ),
              }),
            ),
            theme: v.partial(
              v.object({
                general: v.partial(
                  v.object({
                    font: v.union([
                      v.string(),
                      v.union([
                        GoogleSchema,
                        v.object({
                          type: v.literal('Custom'),
                          family: v.optional(v.string()),
                          css: v.optional(v.string()),
                          url: v.optional(
                            v.pipe(v.string(), v.description('Deprecated, use `css` instead')),
                          ),
                        }),
                      ]),
                    ]),
                    background: v.partial(
                      v.object({
                        type: v.picklist(['Color', 'Image', 'None']),
                        content: v.string(),
                      }),
                    ),
                    progressBar: v.partial(
                      v.object({
                        isEnabled: v.boolean(),
                        color: v.string(),
                        backgroundColor: v.string(),
                        placement: v.picklist(['Top', 'Bottom']),
                        thickness: v.number(),
                        position: v.picklist(['fixed', 'absolute']),
                      }),
                    ),
                  }),
                ),
                chat: v.partial(
                  v.object({
                    container: v.partial(
                      v.object({
                        maxWidth: v.string(),
                        maxHeight: v.string(),
                        backgroundColor: v.string(),
                        color: v.string(),
                        blur: v.number(),
                        opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                        shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                        border: v.partial(
                          v.object({
                            thickness: v.number(),
                            color: v.string(),
                            roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                            customRoundeness: v.number(),
                            opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                          }),
                        ),
                      }),
                    ),
                    hostAvatar: v.partial(v.object({ isEnabled: v.boolean(), url: v.string() })),
                    guestAvatar: v.partial(v.object({ isEnabled: v.boolean(), url: v.string() })),
                    hostBubbles: v.partial(
                      v.object({
                        backgroundColor: v.string(),
                        color: v.string(),
                        blur: v.number(),
                        opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                        shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                        border: v.partial(
                          v.object({
                            thickness: v.number(),
                            color: v.string(),
                            roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                            customRoundeness: v.number(),
                            opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                          }),
                        ),
                      }),
                    ),
                    guestBubbles: v.partial(
                      v.object({
                        backgroundColor: v.string(),
                        color: v.string(),
                        blur: v.number(),
                        opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                        shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                        border: v.partial(
                          v.object({
                            thickness: v.number(),
                            color: v.string(),
                            roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                            customRoundeness: v.number(),
                            opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                          }),
                        ),
                      }),
                    ),
                    buttons: v.partial(
                      v.object({
                        backgroundColor: v.string(),
                        color: v.string(),
                        blur: v.number(),
                        opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                        shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                        border: v.partial(
                          v.object({
                            thickness: v.number(),
                            color: v.string(),
                            roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                            customRoundeness: v.number(),
                            opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                          }),
                        ),
                      }),
                    ),
                    inputs: v.partial(
                      v.object({
                        backgroundColor: v.string(),
                        color: v.string(),
                        blur: v.number(),
                        opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                        shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                        border: v.partial(
                          v.object({
                            thickness: v.number(),
                            color: v.string(),
                            roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                            customRoundeness: v.number(),
                            opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                          }),
                        ),
                        placeholderColor: v.string(),
                      }),
                    ),
                    roundness: v.pipe(
                      v.picklist(['none', 'medium', 'large']),
                      v.description('Deprecated, use `container.border.roundeness` instead'),
                    ),
                    buttonsInput: v.partial(v.object({ layout: v.picklist(['wrap', 'vertical']) })),
                  }),
                ),
                customCss: v.string(),
              }),
            ),
            selectedThemeTemplateId: v.union([v.string(), v.null()]),
            settings: v.partial(
              v.object({
                general: v.partial(
                  v.object({
                    isBrandingEnabled: v.boolean(),
                    isTypingEmulationEnabled: v.boolean(),
                    isInputPrefillEnabled: v.boolean(),
                    isHideQueryParamsEnabled: v.boolean(),
                    isNewResultOnRefreshEnabled: v.boolean(),
                    rememberUser: v.partial(
                      v.object({
                        isEnabled: v.boolean(),
                        storage: v.picklist(['session', 'local']),
                      }),
                    ),
                    systemMessages: v.partial(
                      v.object({
                        invalidMessage: v.string(),
                        botClosed: v.string(),
                        networkErrorTitle: v.string(),
                        networkErrorMessage: v.string(),
                        popupBlockedTitle: v.string(),
                        popupBlockedDescription: v.string(),
                        popupBlockedButtonLabel: v.string(),
                        fileUploadError: v.string(),
                        fileUploadSizeError: v.string(),
                        whatsAppPictureChoiceSelectLabel: v.string(),
                      }),
                    ),
                  }),
                ),
                typingEmulation: v.partial(
                  v.object({
                    enabled: v.boolean(),
                    speed: v.number(),
                    maxDelay: v.number(),
                    delayBetweenBubbles: v.pipe(v.number(), v.minValue(0), v.maxValue(5)),
                    isDisabledOnFirstMessage: v.boolean(),
                  }),
                ),
                metadata: v.partial(
                  v.object({
                    title: v.string(),
                    description: v.string(),
                    imageUrl: v.string(),
                    favIconUrl: v.string(),
                    customHeadCode: v.string(),
                    googleTagManagerId: v.string(),
                    allowIndexing: v.boolean(),
                  }),
                ),
                whatsApp: v.any(),
                publicShare: v.partial(v.object({ isEnabled: v.boolean() })),
                security: v.partial(v.object({ allowedOrigins: v.array(v.string()) })),
              }),
            ),
            createdAt: v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            updatedAt: v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            icon: v.union([v.string(), v.null()]),
            folderId: v.union([v.string(), v.null()]),
            publicId: v.union([v.string(), v.null()]),
            customDomain: v.union([v.string(), v.null()]),
            workspaceId: v.pipe(v.string(), v.minCodePoints(1)),
            resultsTablePreferences: v.union([
              v.object({
                columnsOrder: v.array(v.string()),
                columnsVisibility: v.record(v.string(), v.boolean()),
                columnsWidth: v.record(v.string(), v.number()),
              }),
              v.null(),
            ]),
            isArchived: v.boolean(),
            isClosed: v.boolean(),
            whatsAppCredentialsId: v.union([v.string(), v.null()]),
            riskLevel: v.union([v.number(), v.null()]),
            spaceId: v.union([v.string(), v.null()]),
          }),
        ]),
        currentUserMode: v.picklist(['guest', 'read', 'write']),
      }),
    ),
  deleteV1TypebotsTypebotId: oc
    .route({
      method: 'DELETE',
      path: '/v1/typebots/{typebotId}',
      tags: ['Typebot'],
      summary: 'Delete a typebot',
    })
    .input(
      v.object({
        typebotId: v.pipe(
          v.string(),
          v.description("[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)"),
        ),
      }),
    )
    .output(v.object({ message: v.literal('success') })),
  patchV1TypebotsTypebotId: oc
    .route({
      method: 'PATCH',
      path: '/v1/typebots/{typebotId}',
      tags: ['Typebot'],
      summary: 'Update a typebot',
    })
    .input(
      v.object({
        typebotId: v.pipe(
          v.string(),
          v.description("[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)"),
        ),
        typebot: v.union([
          v.partial(
            v.object({
              version: v.picklist(['6', '6.1']),
              name: v.string(),
              icon: v.union([v.string(), v.null()]),
              selectedThemeTemplateId: v.union([v.string(), v.null()]),
              groups: v.array(
                v.object({
                  id: v.string(),
                  title: v.string(),
                  graphCoordinates: v.object({ x: v.number(), y: v.number() }),
                  blocks: v.array(
                    v.union([
                      StartSchema,
                      v.union([TextSchema, ImageSchema, VideoSchema, EmbedSchema, AudioSchema]),
                      v.union([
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
                      v.union([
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
                      v.union([
                        ChatwootSchema,
                        GoogleAnalyticsSchema,
                        OpenaiSchema,
                        EmailSchema,
                        PixelSchema,
                        GoogleSheetsSchema,
                        MakeComSchema,
                        PabblySchema,
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.pipe(
                            v.literal('Webhook'),
                            v.description('Legacy name for HTTP Request block'),
                          ),
                          options: v.optional(
                            v.partial(
                              v.object({
                                variablesForTest: v.array(v.any()),
                                responseVariableMapping: v.array(v.any()),
                                isCustomBody: v.boolean(),
                                isExecutedOnClient: v.boolean(),
                                webhook: v.partial(
                                  v.object({
                                    queryParams: v.any(),
                                    headers: v.any(),
                                    method: v.any(),
                                    url: v.any(),
                                    body: v.any(),
                                  }),
                                ),
                                timeout: v.pipe(v.number(), v.minValue(1), v.maxValue(120)),
                                proxyCredentialsId: v.string(),
                              }),
                            ),
                          ),
                        }),
                        ZapierSchema,
                      ]),
                      v.union([
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('openai'),
                          options: v.optional(
                            v.union([
                              v.partial(
                                v.object({
                                  baseUrl: v.any(),
                                  apiVersion: v.any(),
                                  credentialsId: v.any(),
                                  action: v.any(),
                                }),
                              ),
                              v.partial(
                                v.object({
                                  baseUrl: v.any(),
                                  apiVersion: v.any(),
                                  credentialsId: v.any(),
                                  action: v.any(),
                                  model: v.any(),
                                  messages: v.any(),
                                  tools: v.any(),
                                  temperature: v.any(),
                                  responseMapping: v.any(),
                                }),
                              ),
                              AskAssistantSchema,
                              AskModelSchema,
                              GenerateVariablesSchema,
                              v.partial(
                                v.object({
                                  baseUrl: v.any(),
                                  apiVersion: v.any(),
                                  credentialsId: v.any(),
                                  action: v.any(),
                                  model: v.any(),
                                  input: v.any(),
                                  instructions: v.any(),
                                  voice: v.any(),
                                  saveUrlInVariableId: v.any(),
                                }),
                              ),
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
              theme: v.partial(
                v.object({
                  general: v.partial(
                    v.object({
                      font: v.union([
                        v.string(),
                        v.union([
                          GoogleSchema,
                          v.object({
                            type: v.literal('Custom'),
                            family: v.optional(v.string()),
                            css: v.optional(v.string()),
                            url: v.optional(
                              v.pipe(v.string(), v.description('Deprecated, use `css` instead')),
                            ),
                          }),
                        ]),
                      ]),
                      background: v.partial(
                        v.object({
                          type: v.picklist(['Color', 'Image', 'None']),
                          content: v.string(),
                        }),
                      ),
                      progressBar: v.partial(
                        v.object({
                          isEnabled: v.boolean(),
                          color: v.string(),
                          backgroundColor: v.string(),
                          placement: v.picklist(['Top', 'Bottom']),
                          thickness: v.number(),
                          position: v.picklist(['fixed', 'absolute']),
                        }),
                      ),
                    }),
                  ),
                  chat: v.partial(
                    v.object({
                      container: v.partial(
                        v.object({
                          maxWidth: v.string(),
                          maxHeight: v.string(),
                          backgroundColor: v.string(),
                          color: v.string(),
                          blur: v.number(),
                          opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                          shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          border: v.partial(
                            v.object({
                              thickness: v.number(),
                              color: v.string(),
                              roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                              customRoundeness: v.number(),
                              opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                            }),
                          ),
                        }),
                      ),
                      hostAvatar: v.partial(v.object({ isEnabled: v.boolean(), url: v.string() })),
                      guestAvatar: v.partial(v.object({ isEnabled: v.boolean(), url: v.string() })),
                      hostBubbles: v.partial(
                        v.object({
                          backgroundColor: v.string(),
                          color: v.string(),
                          blur: v.number(),
                          opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                          shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          border: v.partial(
                            v.object({
                              thickness: v.number(),
                              color: v.string(),
                              roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                              customRoundeness: v.number(),
                              opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                            }),
                          ),
                        }),
                      ),
                      guestBubbles: v.partial(
                        v.object({
                          backgroundColor: v.string(),
                          color: v.string(),
                          blur: v.number(),
                          opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                          shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          border: v.partial(
                            v.object({
                              thickness: v.number(),
                              color: v.string(),
                              roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                              customRoundeness: v.number(),
                              opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                            }),
                          ),
                        }),
                      ),
                      buttons: v.partial(
                        v.object({
                          backgroundColor: v.string(),
                          color: v.string(),
                          blur: v.number(),
                          opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                          shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          border: v.partial(
                            v.object({
                              thickness: v.number(),
                              color: v.string(),
                              roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                              customRoundeness: v.number(),
                              opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                            }),
                          ),
                        }),
                      ),
                      inputs: v.partial(
                        v.object({
                          backgroundColor: v.string(),
                          color: v.string(),
                          blur: v.number(),
                          opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                          shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          border: v.partial(
                            v.object({
                              thickness: v.number(),
                              color: v.string(),
                              roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                              customRoundeness: v.number(),
                              opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                            }),
                          ),
                          placeholderColor: v.string(),
                        }),
                      ),
                      roundness: v.pipe(
                        v.picklist(['none', 'medium', 'large']),
                        v.description('Deprecated, use `container.border.roundeness` instead'),
                      ),
                      buttonsInput: v.partial(
                        v.object({ layout: v.picklist(['wrap', 'vertical']) }),
                      ),
                    }),
                  ),
                  customCss: v.string(),
                }),
              ),
              settings: v.partial(
                v.object({
                  general: v.partial(
                    v.object({
                      isBrandingEnabled: v.boolean(),
                      isTypingEmulationEnabled: v.boolean(),
                      isInputPrefillEnabled: v.boolean(),
                      isHideQueryParamsEnabled: v.boolean(),
                      isNewResultOnRefreshEnabled: v.boolean(),
                      rememberUser: v.partial(
                        v.object({
                          isEnabled: v.boolean(),
                          storage: v.picklist(['session', 'local']),
                        }),
                      ),
                      systemMessages: v.partial(
                        v.object({
                          invalidMessage: v.string(),
                          botClosed: v.string(),
                          networkErrorTitle: v.string(),
                          networkErrorMessage: v.string(),
                          popupBlockedTitle: v.string(),
                          popupBlockedDescription: v.string(),
                          popupBlockedButtonLabel: v.string(),
                          fileUploadError: v.string(),
                          fileUploadSizeError: v.string(),
                          whatsAppPictureChoiceSelectLabel: v.string(),
                        }),
                      ),
                    }),
                  ),
                  typingEmulation: v.partial(
                    v.object({
                      enabled: v.boolean(),
                      speed: v.number(),
                      maxDelay: v.number(),
                      delayBetweenBubbles: v.pipe(v.number(), v.minValue(0), v.maxValue(5)),
                      isDisabledOnFirstMessage: v.boolean(),
                    }),
                  ),
                  metadata: v.partial(
                    v.object({
                      title: v.string(),
                      description: v.string(),
                      imageUrl: v.string(),
                      favIconUrl: v.string(),
                      customHeadCode: v.string(),
                      googleTagManagerId: v.string(),
                      allowIndexing: v.boolean(),
                    }),
                  ),
                  whatsApp: v.partial(
                    v.object({
                      isEnabled: v.boolean(),
                      startCondition: v.object({
                        logicalOperator: v.optional(v.picklist(['OR', 'AND'])),
                        comparisons: v.array(
                          v.object({
                            id: v.string(),
                            comparisonOperator: v.optional(
                              v.picklist([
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
                            value: v.optional(v.string()),
                          }),
                        ),
                      }),
                      sessionExpiryTimeout: v.pipe(
                        v.pipe(v.number(), v.minValue(0.01), v.maxValue(48)),
                        v.description('Expiration delay in hours after latest interaction'),
                      ),
                      errorAndMarketingStatusWebhookForwardUrl: v.pipe(v.string(), v.url()),
                      isWebhookForwardingEnabled: v.boolean(),
                      webhookForwardingEventTypes: v.array(
                        v.picklist(['all', 'errorStatuses', 'marketingStatuses']),
                      ),
                    }),
                  ),
                  publicShare: v.partial(v.object({ isEnabled: v.boolean() })),
                  security: v.partial(v.object({ allowedOrigins: v.array(v.string()) })),
                }),
              ),
              folderId: v.union([v.string(), v.null()]),
              variables: v.array(
                v.object({
                  id: v.string(),
                  name: v.string(),
                  isSessionVariable: v.optional(v.boolean()),
                  value: v.optional(
                    v.union([
                      v.union([v.string(), v.array(v.union([v.string(), v.null()]))]),
                      v.null(),
                    ]),
                  ),
                }),
              ),
              edges: v.array(
                v.object({
                  id: v.string(),
                  from: v.union([
                    v.object({
                      blockId: v.string(),
                      itemId: v.optional(v.string()),
                      pathId: v.optional(v.string()),
                    }),
                    v.object({ eventId: v.string() }),
                  ]),
                  to: v.object({ groupId: v.string(), blockId: v.optional(v.string()) }),
                }),
              ),
              resultsTablePreferences: v.union([
                v.object({
                  columnsOrder: v.array(v.string()),
                  columnsVisibility: v.record(v.string(), v.boolean()),
                  columnsWidth: v.record(v.string(), v.number()),
                }),
                v.null(),
              ]),
              publicId: v.union([v.string(), v.null()]),
              customDomain: v.union([v.string(), v.null()]),
              isClosed: v.boolean(),
              whatsAppCredentialsId: v.union([v.string(), v.null()]),
              riskLevel: v.union([v.number(), v.null()]),
              events: v.tuple([
                v.object({
                  id: v.string(),
                  outgoingEdgeId: v.optional(v.string()),
                  graphCoordinates: v.object({ x: v.number(), y: v.number() }),
                  type: v.literal('start'),
                }),
              ]),
              updatedAt: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              spaceId: v.union([v.string(), v.null()]),
            }),
          ),
          v.partial(
            v.object({
              version: v.picklist(['3', '4', '5']),
              name: v.string(),
              icon: v.union([v.string(), v.null()]),
              selectedThemeTemplateId: v.union([v.string(), v.null()]),
              groups: v.array(
                v.object({
                  id: v.string(),
                  title: v.string(),
                  graphCoordinates: v.object({ x: v.number(), y: v.number() }),
                  blocks: v.array(
                    v.union([
                      StartSchema,
                      v.union([TextSchema, ImageSchema, VideoSchema, EmbedSchema, AudioSchema]),
                      v.union([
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
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('choice input'),
                          items: v.array(
                            v.partial(
                              v.object({
                                id: v.any(),
                                blockId: v.any(),
                                outgoingEdgeId: v.any(),
                                content: v.any(),
                                value: v.any(),
                                displayCondition: v.any(),
                              }),
                            ),
                          ),
                          options: v.optional(
                            v.partial(
                              v.object({
                                variableId: v.string(),
                                isMultipleChoice: v.boolean(),
                                buttonLabel: v.string(),
                                dynamicVariableId: v.string(),
                                isSearchable: v.boolean(),
                                searchInputPlaceholder: v.string(),
                                areInitialSearchButtonsVisible: v.boolean(),
                              }),
                            ),
                          ),
                        }),
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('file input'),
                          options: v.optional(
                            v.partial(
                              v.object({
                                variableId: v.string(),
                                isRequired: v.boolean(),
                                isMultipleAllowed: v.boolean(),
                                labels: v.partial(
                                  v.object({
                                    placeholder: v.any(),
                                    button: v.any(),
                                    clear: v.any(),
                                    skip: v.any(),
                                    success: v.any(),
                                  }),
                                ),
                                allowedFileTypes: v.partial(
                                  v.object({ isEnabled: v.any(), types: v.any() }),
                                ),
                                capture: v.picklist(['environment', 'user']),
                                sizeLimit: v.number(),
                                visibility: v.picklist(['Auto', 'Public', 'Private']),
                              }),
                            ),
                          ),
                        }),
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('picture choice input'),
                          items: v.array(
                            v.partial(
                              v.object({
                                id: v.any(),
                                blockId: v.any(),
                                outgoingEdgeId: v.any(),
                                pictureSrc: v.any(),
                                title: v.any(),
                                description: v.any(),
                                value: v.any(),
                                displayCondition: v.any(),
                              }),
                            ),
                          ),
                          options: v.optional(
                            v.partial(
                              v.object({
                                variableId: v.string(),
                                isMultipleChoice: v.boolean(),
                                isSearchable: v.boolean(),
                                buttonLabel: v.string(),
                                searchInputPlaceholder: v.string(),
                                dynamicItems: v.partial(
                                  v.object({
                                    isEnabled: v.any(),
                                    titlesVariableId: v.any(),
                                    descriptionsVariableId: v.any(),
                                    pictureSrcsVariableId: v.any(),
                                  }),
                                ),
                              }),
                            ),
                          ),
                        }),
                      ]),
                      v.union([
                        CodeSchema,
                        RedirectSchema,
                        SetVariableSchema,
                        TypebotLinkSchema,
                        WaitSchema,
                        JumpSchema,
                        ReturnSchema,
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('Condition'),
                          items: v.array(
                            v.partial(
                              v.object({
                                id: v.any(),
                                blockId: v.any(),
                                outgoingEdgeId: v.any(),
                                content: v.any(),
                              }),
                            ),
                          ),
                          options: v.optional(
                            v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
                          ),
                        }),
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('AB test'),
                          items: v.tuple([
                            v.partial(
                              v.object({
                                id: v.any(),
                                blockId: v.any(),
                                outgoingEdgeId: v.any(),
                                path: v.any(),
                              }),
                            ),
                            v.partial(
                              v.object({
                                id: v.any(),
                                blockId: v.any(),
                                outgoingEdgeId: v.any(),
                                path: v.any(),
                              }),
                            ),
                          ]),
                          options: v.optional(
                            v.partial(
                              v.object({
                                aPercent: v.pipe(v.number(), v.minValue(0), v.maxValue(100)),
                              }),
                            ),
                          ),
                        }),
                      ]),
                      v.union([
                        ChatwootSchema,
                        GoogleAnalyticsSchema,
                        OpenaiSchema,
                        EmailSchema,
                        PixelSchema,
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('Google Sheets'),
                          options: v.optional(
                            v.union([
                              v.partial(
                                v.object({
                                  credentialsId: v.any(),
                                  sheetId: v.any(),
                                  spreadsheetId: v.any(),
                                  action: v.any(),
                                  referenceCell: v.any(),
                                  filter: v.any(),
                                  cellsToExtract: v.any(),
                                  totalRowsToExtract: v.any(),
                                }),
                              ),
                              InsertARowSchema,
                              v.partial(
                                v.object({
                                  credentialsId: v.any(),
                                  sheetId: v.any(),
                                  spreadsheetId: v.any(),
                                  action: v.any(),
                                  cellsToUpsert: v.any(),
                                  referenceCell: v.any(),
                                  filter: v.any(),
                                }),
                              ),
                              v.partial(
                                v.object({
                                  credentialsId: v.any(),
                                  sheetId: v.any(),
                                  spreadsheetId: v.any(),
                                  action: v.any(),
                                }),
                              ),
                            ]),
                          ),
                        }),
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('Make.com'),
                          options: v.optional(
                            v.partial(
                              v.object({
                                variablesForTest: v.array(v.any()),
                                responseVariableMapping: v.array(v.any()),
                                isCustomBody: v.boolean(),
                                isExecutedOnClient: v.boolean(),
                                webhook: v.partial(
                                  v.object({
                                    id: v.any(),
                                    queryParams: v.any(),
                                    headers: v.any(),
                                    method: v.any(),
                                    url: v.any(),
                                    body: v.any(),
                                  }),
                                ),
                                timeout: v.pipe(v.number(), v.minValue(1), v.maxValue(120)),
                                proxyCredentialsId: v.string(),
                              }),
                            ),
                          ),
                          webhookId: v.optional(v.string()),
                        }),
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('Pabbly'),
                          options: v.optional(
                            v.partial(
                              v.object({
                                variablesForTest: v.array(v.any()),
                                responseVariableMapping: v.array(v.any()),
                                isCustomBody: v.boolean(),
                                isExecutedOnClient: v.boolean(),
                                webhook: v.partial(
                                  v.object({
                                    id: v.any(),
                                    queryParams: v.any(),
                                    headers: v.any(),
                                    method: v.any(),
                                    url: v.any(),
                                    body: v.any(),
                                  }),
                                ),
                                timeout: v.pipe(v.number(), v.minValue(1), v.maxValue(120)),
                                proxyCredentialsId: v.string(),
                              }),
                            ),
                          ),
                          webhookId: v.optional(v.string()),
                        }),
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.pipe(
                            v.literal('Webhook'),
                            v.description('Legacy name for HTTP Request block'),
                          ),
                          options: v.optional(
                            v.partial(
                              v.object({
                                variablesForTest: v.array(v.any()),
                                responseVariableMapping: v.array(v.any()),
                                isCustomBody: v.boolean(),
                                isExecutedOnClient: v.boolean(),
                                webhook: v.partial(
                                  v.object({
                                    id: v.any(),
                                    queryParams: v.any(),
                                    headers: v.any(),
                                    method: v.any(),
                                    url: v.any(),
                                    body: v.any(),
                                  }),
                                ),
                                timeout: v.pipe(v.number(), v.minValue(1), v.maxValue(120)),
                                proxyCredentialsId: v.string(),
                              }),
                            ),
                          ),
                          webhookId: v.optional(v.string()),
                        }),
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('Zapier'),
                          options: v.optional(
                            v.partial(
                              v.object({
                                variablesForTest: v.array(v.any()),
                                responseVariableMapping: v.array(v.any()),
                                isCustomBody: v.boolean(),
                                isExecutedOnClient: v.boolean(),
                                webhook: v.partial(
                                  v.object({
                                    id: v.any(),
                                    queryParams: v.any(),
                                    headers: v.any(),
                                    method: v.any(),
                                    url: v.any(),
                                    body: v.any(),
                                  }),
                                ),
                                timeout: v.pipe(v.number(), v.minValue(1), v.maxValue(120)),
                                proxyCredentialsId: v.string(),
                              }),
                            ),
                          ),
                          webhookId: v.optional(v.string()),
                        }),
                      ]),
                    ]),
                  ),
                }),
              ),
              theme: v.partial(
                v.object({
                  general: v.partial(
                    v.object({
                      font: v.union([
                        v.string(),
                        v.union([
                          GoogleSchema,
                          v.object({
                            type: v.literal('Custom'),
                            family: v.optional(v.string()),
                            css: v.optional(v.string()),
                            url: v.optional(
                              v.pipe(v.string(), v.description('Deprecated, use `css` instead')),
                            ),
                          }),
                        ]),
                      ]),
                      background: v.partial(
                        v.object({
                          type: v.picklist(['Color', 'Image', 'None']),
                          content: v.string(),
                        }),
                      ),
                      progressBar: v.partial(
                        v.object({
                          isEnabled: v.boolean(),
                          color: v.string(),
                          backgroundColor: v.string(),
                          placement: v.picklist(['Top', 'Bottom']),
                          thickness: v.number(),
                          position: v.picklist(['fixed', 'absolute']),
                        }),
                      ),
                    }),
                  ),
                  chat: v.partial(
                    v.object({
                      container: v.partial(
                        v.object({
                          maxWidth: v.string(),
                          maxHeight: v.string(),
                          backgroundColor: v.string(),
                          color: v.string(),
                          blur: v.number(),
                          opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                          shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          border: v.partial(
                            v.object({
                              thickness: v.number(),
                              color: v.string(),
                              roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                              customRoundeness: v.number(),
                              opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                            }),
                          ),
                        }),
                      ),
                      hostAvatar: v.partial(v.object({ isEnabled: v.boolean(), url: v.string() })),
                      guestAvatar: v.partial(v.object({ isEnabled: v.boolean(), url: v.string() })),
                      hostBubbles: v.partial(
                        v.object({
                          backgroundColor: v.string(),
                          color: v.string(),
                          blur: v.number(),
                          opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                          shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          border: v.partial(
                            v.object({
                              thickness: v.number(),
                              color: v.string(),
                              roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                              customRoundeness: v.number(),
                              opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                            }),
                          ),
                        }),
                      ),
                      guestBubbles: v.partial(
                        v.object({
                          backgroundColor: v.string(),
                          color: v.string(),
                          blur: v.number(),
                          opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                          shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          border: v.partial(
                            v.object({
                              thickness: v.number(),
                              color: v.string(),
                              roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                              customRoundeness: v.number(),
                              opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                            }),
                          ),
                        }),
                      ),
                      buttons: v.partial(
                        v.object({
                          backgroundColor: v.string(),
                          color: v.string(),
                          blur: v.number(),
                          opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                          shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          border: v.partial(
                            v.object({
                              thickness: v.number(),
                              color: v.string(),
                              roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                              customRoundeness: v.number(),
                              opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                            }),
                          ),
                        }),
                      ),
                      inputs: v.partial(
                        v.object({
                          backgroundColor: v.string(),
                          color: v.string(),
                          blur: v.number(),
                          opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                          shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          border: v.partial(
                            v.object({
                              thickness: v.number(),
                              color: v.string(),
                              roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                              customRoundeness: v.number(),
                              opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                            }),
                          ),
                          placeholderColor: v.string(),
                        }),
                      ),
                      roundness: v.pipe(
                        v.picklist(['none', 'medium', 'large']),
                        v.description('Deprecated, use `container.border.roundeness` instead'),
                      ),
                      buttonsInput: v.partial(
                        v.object({ layout: v.picklist(['wrap', 'vertical']) }),
                      ),
                    }),
                  ),
                  customCss: v.string(),
                }),
              ),
              settings: v.partial(
                v.object({
                  general: v.partial(
                    v.object({
                      isBrandingEnabled: v.boolean(),
                      isTypingEmulationEnabled: v.boolean(),
                      isInputPrefillEnabled: v.boolean(),
                      isHideQueryParamsEnabled: v.boolean(),
                      isNewResultOnRefreshEnabled: v.boolean(),
                      rememberUser: v.partial(
                        v.object({
                          isEnabled: v.boolean(),
                          storage: v.picklist(['session', 'local']),
                        }),
                      ),
                      systemMessages: v.partial(
                        v.object({
                          invalidMessage: v.string(),
                          botClosed: v.string(),
                          networkErrorTitle: v.string(),
                          networkErrorMessage: v.string(),
                          popupBlockedTitle: v.string(),
                          popupBlockedDescription: v.string(),
                          popupBlockedButtonLabel: v.string(),
                          fileUploadError: v.string(),
                          fileUploadSizeError: v.string(),
                          whatsAppPictureChoiceSelectLabel: v.string(),
                        }),
                      ),
                    }),
                  ),
                  typingEmulation: v.partial(
                    v.object({
                      enabled: v.boolean(),
                      speed: v.number(),
                      maxDelay: v.number(),
                      delayBetweenBubbles: v.pipe(v.number(), v.minValue(0), v.maxValue(5)),
                      isDisabledOnFirstMessage: v.boolean(),
                    }),
                  ),
                  metadata: v.partial(
                    v.object({
                      title: v.string(),
                      description: v.string(),
                      imageUrl: v.string(),
                      favIconUrl: v.string(),
                      customHeadCode: v.string(),
                      googleTagManagerId: v.string(),
                      allowIndexing: v.boolean(),
                    }),
                  ),
                  whatsApp: v.partial(
                    v.object({
                      isEnabled: v.boolean(),
                      startCondition: v.object({
                        logicalOperator: v.optional(v.picklist(['OR', 'AND'])),
                        comparisons: v.array(
                          v.object({
                            id: v.string(),
                            comparisonOperator: v.optional(
                              v.picklist([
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
                            value: v.optional(v.string()),
                          }),
                        ),
                      }),
                      sessionExpiryTimeout: v.pipe(
                        v.pipe(v.number(), v.minValue(0.01), v.maxValue(48)),
                        v.description('Expiration delay in hours after latest interaction'),
                      ),
                      errorAndMarketingStatusWebhookForwardUrl: v.pipe(v.string(), v.url()),
                      isWebhookForwardingEnabled: v.boolean(),
                      webhookForwardingEventTypes: v.array(
                        v.picklist(['all', 'errorStatuses', 'marketingStatuses']),
                      ),
                    }),
                  ),
                  publicShare: v.partial(v.object({ isEnabled: v.boolean() })),
                  security: v.partial(v.object({ allowedOrigins: v.array(v.string()) })),
                }),
              ),
              folderId: v.union([v.string(), v.null()]),
              variables: v.array(
                v.object({
                  id: v.string(),
                  name: v.string(),
                  isSessionVariable: v.optional(v.boolean()),
                  value: v.optional(
                    v.union([
                      v.union([v.string(), v.array(v.union([v.string(), v.null()]))]),
                      v.null(),
                    ]),
                  ),
                }),
              ),
              edges: v.array(
                v.object({
                  id: v.string(),
                  from: v.union([
                    v.object({
                      blockId: v.string(),
                      itemId: v.optional(v.string()),
                      pathId: v.optional(v.string()),
                    }),
                    v.object({ eventId: v.string() }),
                  ]),
                  to: v.object({ groupId: v.string(), blockId: v.optional(v.string()) }),
                }),
              ),
              resultsTablePreferences: v.union([
                v.object({
                  columnsOrder: v.array(v.string()),
                  columnsVisibility: v.record(v.string(), v.boolean()),
                  columnsWidth: v.record(v.string(), v.number()),
                }),
                v.null(),
              ]),
              publicId: v.union([v.string(), v.null()]),
              customDomain: v.union([v.string(), v.null()]),
              isClosed: v.boolean(),
              whatsAppCredentialsId: v.union([v.string(), v.null()]),
              riskLevel: v.union([v.number(), v.null()]),
              events: v.null(),
              updatedAt: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              spaceId: v.union([v.string(), v.null()]),
            }),
          ),
        ]),
        overwrite: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If true, even if we detect a conflict, we will overwrite push the updates to the typebot',
            ),
          ),
        ),
      }),
    )
    .output(
      v.object({
        typebot: v.object({
          version: v.picklist(['6', '6.1']),
          id: v.string(),
          name: v.string(),
          events: v.tuple([
            v.object({
              id: v.string(),
              outgoingEdgeId: v.optional(v.string()),
              graphCoordinates: v.object({ x: v.number(), y: v.number() }),
              type: v.literal('start'),
            }),
          ]),
          groups: v.array(
            v.object({
              id: v.string(),
              title: v.string(),
              graphCoordinates: v.object({ x: v.number(), y: v.number() }),
              blocks: v.array(
                v.union([
                  StartSchema,
                  v.union([
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('text'),
                      content: v.optional(
                        v.partial(
                          v.object({
                            html: v.string(),
                            richText: v.array(v.union([v.any(), v.null()])),
                            plainText: v.string(),
                          }),
                        ),
                      ),
                    }),
                    ImageSchema,
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('video'),
                      content: v.optional(
                        v.partial(
                          v.object({
                            url: v.string(),
                            id: v.string(),
                            type: v.picklist(['url', 'youtube', 'vimeo', 'tiktok', 'gumlet']),
                            height: v.any(),
                            aspectRatio: v.string(),
                            maxWidth: v.string(),
                            queryParamsStr: v.string(),
                            areControlsDisplayed: v.boolean(),
                            isAutoplayEnabled: v.boolean(),
                          }),
                        ),
                      ),
                    }),
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('embed'),
                      content: v.optional(
                        v.partial(
                          v.object({
                            url: v.string(),
                            height: v.any(),
                            waitForEvent: v.partial(
                              v.object({
                                isEnabled: v.boolean(),
                                name: v.string(),
                                saveDataInVariableId: v.string(),
                              }),
                            ),
                          }),
                        ),
                      ),
                    }),
                    AudioSchema,
                  ]),
                  v.union([
                    TextInputSchema,
                    EmailInputSchema,
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('number input'),
                      options: v.optional(
                        v.partial(
                          v.object({
                            variableId: v.string(),
                            labels: v.partial(
                              v.object({ placeholder: v.string(), button: v.string() }),
                            ),
                            min: v.any(),
                            max: v.any(),
                            step: v.any(),
                            locale: v.pipe(v.string(), v.regex(/^[a-z]{2}(-[A-Z]{2})?$/)),
                            style: v.picklist(['decimal', 'currency', 'percent', 'unit']),
                            currency: v.string(),
                            unit: v.picklist([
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
                          }),
                        ),
                      ),
                    }),
                    UrlInputSchema,
                    PhoneNumberInputSchema,
                    DateInputSchema,
                    TimeInputSchema,
                    PaymentInputSchema,
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('rating input'),
                      options: v.optional(
                        v.partial(
                          v.object({
                            variableId: v.string(),
                            buttonType: v.union([v.literal('Icons'), v.literal('Numbers')]),
                            length: v.number(),
                            startsAt: v.any(),
                            labels: v.partial(
                              v.object({ left: v.string(), right: v.string(), button: v.string() }),
                            ),
                            customIcon: v.partial(
                              v.object({ isEnabled: v.boolean(), svg: v.string() }),
                            ),
                            isOneClickSubmitEnabled: v.boolean(),
                          }),
                        ),
                      ),
                    }),
                    CardsSchema,
                    ChoiceInputSchema,
                    FileInputSchema,
                    PictureChoiceInputSchema,
                  ]),
                  v.union([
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
                  v.union([
                    ChatwootSchema,
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('Google Analytics'),
                      options: v.optional(
                        v.partial(
                          v.object({
                            trackingId: v.string(),
                            category: v.string(),
                            action: v.string(),
                            label: v.string(),
                            value: v.any(),
                            sendTo: v.string(),
                          }),
                        ),
                      ),
                    }),
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('OpenAI'),
                      options: v.optional(
                        v.union([
                          v.partial(
                            v.object({
                              task: v.custom<unknown>(
                                (input) => !v.safeParse(v.any(), input).success,
                              ),
                              credentialsId: v.string(),
                              baseUrl: v.string(),
                              apiVersion: v.string(),
                            }),
                          ),
                          v.object({
                            task: v.literal('Create chat completion'),
                            model: v.optional(v.string()),
                            messages: v.optional(v.array(v.union([v.any(), v.null()]))),
                            advancedSettings: v.optional(
                              v.partial(v.object({ temperature: v.any() })),
                            ),
                            responseMapping: v.optional(v.array(v.union([v.any(), v.null()]))),
                            credentialsId: v.optional(v.string()),
                            baseUrl: v.optional(v.string()),
                            apiVersion: v.optional(v.string()),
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
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.pipe(
                        v.literal('Webhook'),
                        v.description('Legacy name for HTTP Request block'),
                      ),
                      options: v.optional(
                        v.partial(
                          v.object({
                            variablesForTest: v.array(
                              v.partial(
                                v.object({ id: v.any(), variableId: v.any(), value: v.any() }),
                              ),
                            ),
                            responseVariableMapping: v.array(
                              v.partial(
                                v.object({ id: v.any(), variableId: v.any(), bodyPath: v.any() }),
                              ),
                            ),
                            isCustomBody: v.boolean(),
                            isExecutedOnClient: v.boolean(),
                            webhook: v.partial(
                              v.object({
                                queryParams: v.array(v.union([v.any(), v.null()])),
                                headers: v.array(v.union([v.any(), v.null()])),
                                method: v.picklist([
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
                                url: v.string(),
                                body: v.string(),
                              }),
                            ),
                            timeout: v.pipe(v.number(), v.minValue(1), v.maxValue(120)),
                            proxyCredentialsId: v.string(),
                          }),
                        ),
                      ),
                    }),
                    ZapierSchema,
                  ]),
                  v.union([
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('openai'),
                      options: v.optional(
                        v.union([
                          v.partial(
                            v.object({
                              baseUrl: v.string(),
                              apiVersion: v.string(),
                              credentialsId: v.string(),
                              action: v.custom<unknown>(
                                (input) => !v.safeParse(v.any(), input).success,
                              ),
                            }),
                          ),
                          v.object({
                            baseUrl: v.optional(v.string()),
                            apiVersion: v.optional(v.string()),
                            credentialsId: v.optional(v.string()),
                            action: v.literal('Create chat completion'),
                            model: v.optional(v.string()),
                            messages: v.optional(v.array(v.union([v.any(), v.null()]))),
                            tools: v.optional(v.array(v.union([v.any(), v.null()]))),
                            temperature: v.optional(v.any()),
                            responseMapping: v.optional(v.array(v.union([v.any(), v.null()]))),
                          }),
                          AskAssistantSchema,
                          v.object({
                            baseUrl: v.optional(v.string()),
                            apiVersion: v.optional(v.string()),
                            credentialsId: v.optional(v.string()),
                            action: v.literal('Ask Model'),
                            model: v.optional(v.string()),
                            message: v.optional(v.string()),
                            instructions: v.optional(v.string()),
                            responseIdVariableId: v.optional(v.string()),
                            fileSearchVectorStoreIds: v.optional(
                              v.array(v.union([v.any(), v.null()])),
                            ),
                            fileSearchMaxNumResults: v.optional(v.any()),
                            fileSearchScoreThreshold: v.optional(v.any()),
                            webSearchEnabled: v.optional(v.boolean()),
                            codeInterpreterEnabled: v.optional(v.boolean()),
                            functions: v.optional(v.array(v.union([v.any(), v.null()]))),
                            temperature: v.optional(v.any()),
                            responseMapping: v.optional(v.array(v.union([v.any(), v.null()]))),
                          }),
                          v.object({
                            baseUrl: v.optional(v.string()),
                            apiVersion: v.optional(v.string()),
                            credentialsId: v.optional(v.string()),
                            action: v.literal('Generate variables'),
                            model: v.optional(v.string()),
                            prompt: v.optional(v.string()),
                            variablesToExtract: v.optional(v.array(v.union([v.any(), v.null()]))),
                          }),
                          v.object({
                            baseUrl: v.optional(v.string()),
                            apiVersion: v.optional(v.string()),
                            credentialsId: v.optional(v.string()),
                            action: v.literal('Create speech'),
                            model: v.optional(v.string()),
                            input: v.optional(v.string()),
                            instructions: v.optional(v.string()),
                            voice: v.optional(
                              v.picklist(['alloy', 'echo', 'fable', 'onyx', 'nova', 'shimmer']),
                            ),
                            saveUrlInVariableId: v.optional(v.string()),
                          }),
                          CreateTranscriptionSchema,
                        ]),
                      ),
                    }),
                    CalComSchema,
                    ChatNodeSchema,
                    QrCodeSchema,
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('dify-ai'),
                      options: v.optional(
                        v.union([
                          v.partial(
                            v.object({
                              credentialsId: v.string(),
                              action: v.custom<unknown>(
                                (input) => !v.safeParse(v.any(), input).success,
                              ),
                            }),
                          ),
                          v.object({
                            credentialsId: v.optional(v.string()),
                            action: v.literal('Create Chat Message'),
                            query: v.optional(v.string()),
                            conversationVariableId: v.optional(v.string()),
                            user: v.optional(v.string()),
                            inputs: v.optional(v.array(v.union([v.any(), v.null()]))),
                            responseMapping: v.optional(v.any()),
                          }),
                          QueryKnowledgeBaseSchema,
                        ]),
                      ),
                    }),
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('mistral'),
                      options: v.optional(
                        v.union([
                          v.partial(
                            v.object({
                              credentialsId: v.string(),
                              action: v.custom<unknown>(
                                (input) => !v.safeParse(v.any(), input).success,
                              ),
                            }),
                          ),
                          v.object({
                            credentialsId: v.optional(v.string()),
                            action: v.literal('Create chat completion'),
                            model: v.optional(v.string()),
                            messages: v.optional(v.array(v.union([v.any(), v.null()]))),
                            tools: v.optional(v.array(v.union([v.any(), v.null()]))),
                            temperature: v.optional(v.any()),
                            responseMapping: v.optional(v.array(v.union([v.any(), v.null()]))),
                          }),
                          v.object({
                            credentialsId: v.optional(v.string()),
                            action: v.literal('Generate variables'),
                            model: v.optional(v.string()),
                            prompt: v.optional(v.string()),
                            variablesToExtract: v.optional(v.array(v.union([v.any(), v.null()]))),
                          }),
                        ]),
                      ),
                    }),
                    ElevenlabsSchema,
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('anthropic'),
                      options: v.optional(
                        v.union([
                          v.partial(
                            v.object({
                              credentialsId: v.string(),
                              action: v.custom<unknown>(
                                (input) => !v.safeParse(v.any(), input).success,
                              ),
                            }),
                          ),
                          v.object({
                            credentialsId: v.optional(v.string()),
                            action: v.literal('Create Chat Message'),
                            model: v.optional(v.string()),
                            messages: v.optional(v.array(v.union([v.any(), v.null()]))),
                            tools: v.optional(v.array(v.union([v.any(), v.null()]))),
                            systemMessage: v.optional(v.string()),
                            temperature: v.optional(v.any()),
                            maxTokens: v.optional(v.any()),
                            responseMapping: v.optional(v.array(v.union([v.any(), v.null()]))),
                          }),
                          v.object({
                            credentialsId: v.optional(v.string()),
                            action: v.literal('Generate variables'),
                            model: v.optional(v.string()),
                            prompt: v.optional(v.string()),
                            variablesToExtract: v.optional(v.array(v.union([v.any(), v.null()]))),
                          }),
                        ]),
                      ),
                    }),
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('together-ai'),
                      options: v.optional(
                        v.union([
                          v.partial(
                            v.object({
                              credentialsId: v.string(),
                              action: v.custom<unknown>(
                                (input) => !v.safeParse(v.any(), input).success,
                              ),
                            }),
                          ),
                          v.object({
                            credentialsId: v.optional(v.string()),
                            action: v.literal('Create chat completion'),
                            model: v.optional(v.string()),
                            messages: v.optional(v.array(v.union([v.any(), v.null()]))),
                            tools: v.optional(v.array(v.union([v.any(), v.null()]))),
                            temperature: v.optional(v.any()),
                            responseMapping: v.optional(v.array(v.union([v.any(), v.null()]))),
                          }),
                        ]),
                      ),
                    }),
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('open-router'),
                      options: v.optional(
                        v.union([
                          v.partial(
                            v.object({
                              credentialsId: v.string(),
                              action: v.custom<unknown>(
                                (input) => !v.safeParse(v.any(), input).success,
                              ),
                            }),
                          ),
                          v.object({
                            credentialsId: v.optional(v.string()),
                            action: v.literal('Create chat completion'),
                            model: v.optional(v.string()),
                            messages: v.optional(v.array(v.union([v.any(), v.null()]))),
                            tools: v.optional(v.array(v.union([v.any(), v.null()]))),
                            temperature: v.optional(v.any()),
                            responseMapping: v.optional(v.array(v.union([v.any(), v.null()]))),
                          }),
                        ]),
                      ),
                    }),
                    NocodbSchema,
                    SegmentSchema,
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('groq'),
                      options: v.optional(
                        v.union([
                          v.partial(
                            v.object({
                              credentialsId: v.string(),
                              action: v.custom<unknown>(
                                (input) => !v.safeParse(v.any(), input).success,
                              ),
                            }),
                          ),
                          v.object({
                            credentialsId: v.optional(v.string()),
                            action: v.literal('Create chat completion'),
                            model: v.optional(v.string()),
                            messages: v.optional(v.array(v.union([v.any(), v.null()]))),
                            tools: v.optional(v.array(v.union([v.any(), v.null()]))),
                            temperature: v.optional(v.any()),
                            responseMapping: v.optional(v.array(v.union([v.any(), v.null()]))),
                          }),
                        ]),
                      ),
                    }),
                    ZendeskSchema,
                    PosthogSchema,
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('perplexity'),
                      options: v.optional(
                        v.union([
                          v.partial(
                            v.object({
                              credentialsId: v.string(),
                              action: v.custom<unknown>(
                                (input) => !v.safeParse(v.any(), input).success,
                              ),
                            }),
                          ),
                          v.object({
                            credentialsId: v.optional(v.string()),
                            action: v.literal('Create chat completion'),
                            model: v.optional(v.string()),
                            messages: v.optional(v.array(v.union([v.any(), v.null()]))),
                            tools: v.optional(v.array(v.union([v.any(), v.null()]))),
                            temperature: v.optional(v.any()),
                            responseMapping: v.optional(v.array(v.union([v.any(), v.null()]))),
                          }),
                        ]),
                      ),
                    }),
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('deepseek'),
                      options: v.optional(
                        v.union([
                          v.partial(
                            v.object({
                              credentialsId: v.string(),
                              action: v.custom<unknown>(
                                (input) => !v.safeParse(v.any(), input).success,
                              ),
                            }),
                          ),
                          v.object({
                            credentialsId: v.optional(v.string()),
                            action: v.literal('Create chat completion'),
                            model: v.optional(v.string()),
                            messages: v.optional(v.array(v.union([v.any(), v.null()]))),
                            tools: v.optional(v.array(v.union([v.any(), v.null()]))),
                            temperature: v.optional(v.any()),
                            responseMapping: v.optional(v.array(v.union([v.any(), v.null()]))),
                          }),
                        ]),
                      ),
                    }),
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('blink'),
                      options: v.optional(
                        v.union([
                          v.partial(
                            v.object({
                              credentialsId: v.string(),
                              action: v.custom<unknown>(
                                (input) => !v.safeParse(v.any(), input).success,
                              ),
                            }),
                          ),
                          GetUsersSchema,
                          v.object({
                            credentialsId: v.optional(v.string()),
                            action: v.literal('Send Feed Event'),
                            categoryId: v.optional(v.string()),
                            ribbonColor: v.optional(v.string()),
                            sections: v.optional(v.array(v.union([v.any(), v.null()]))),
                            allowComments: v.optional(v.boolean()),
                            allowReactions: v.optional(v.boolean()),
                            userIds: v.optional(v.array(v.union([v.any(), v.null()]))),
                            groupIds: v.optional(v.array(v.union([v.any(), v.null()]))),
                            pushNotification: v.optional(
                              v.partial(v.object({ title: v.any(), text: v.any() })),
                            ),
                            responseMapping: v.optional(v.array(v.union([v.any(), v.null()]))),
                          }),
                          SendChatMessageSchema,
                          v.object({
                            credentialsId: v.optional(v.string()),
                            action: v.literal('Redirect'),
                            url: v.optional(v.string()),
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
          edges: v.array(
            v.object({
              id: v.string(),
              from: v.union([
                v.object({
                  blockId: v.string(),
                  itemId: v.optional(v.string()),
                  pathId: v.optional(v.string()),
                }),
                v.object({ eventId: v.string() }),
              ]),
              to: v.object({ groupId: v.string(), blockId: v.optional(v.string()) }),
            }),
          ),
          variables: v.array(
            v.object({
              id: v.string(),
              name: v.string(),
              isSessionVariable: v.optional(v.boolean()),
              value: v.optional(
                v.union([
                  v.union([v.string(), v.array(v.union([v.string(), v.null()]))]),
                  v.null(),
                ]),
              ),
            }),
          ),
          theme: v.partial(
            v.object({
              general: v.partial(
                v.object({
                  font: v.union([
                    v.string(),
                    v.union([
                      GoogleSchema,
                      v.object({
                        type: v.literal('Custom'),
                        family: v.optional(v.string()),
                        css: v.optional(v.string()),
                        url: v.optional(
                          v.pipe(v.string(), v.description('Deprecated, use `css` instead')),
                        ),
                      }),
                    ]),
                  ]),
                  background: v.partial(
                    v.object({ type: v.picklist(['Color', 'Image', 'None']), content: v.string() }),
                  ),
                  progressBar: v.partial(
                    v.object({
                      isEnabled: v.boolean(),
                      color: v.string(),
                      backgroundColor: v.string(),
                      placement: v.picklist(['Top', 'Bottom']),
                      thickness: v.number(),
                      position: v.picklist(['fixed', 'absolute']),
                    }),
                  ),
                }),
              ),
              chat: v.partial(
                v.object({
                  container: v.partial(
                    v.object({
                      maxWidth: v.string(),
                      maxHeight: v.string(),
                      backgroundColor: v.string(),
                      color: v.string(),
                      blur: v.number(),
                      opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                      shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                      border: v.partial(
                        v.object({
                          thickness: v.number(),
                          color: v.string(),
                          roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                          customRoundeness: v.number(),
                          opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                        }),
                      ),
                    }),
                  ),
                  hostAvatar: v.partial(v.object({ isEnabled: v.boolean(), url: v.string() })),
                  guestAvatar: v.partial(v.object({ isEnabled: v.boolean(), url: v.string() })),
                  hostBubbles: v.partial(
                    v.object({
                      backgroundColor: v.string(),
                      color: v.string(),
                      blur: v.number(),
                      opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                      shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                      border: v.partial(
                        v.object({
                          thickness: v.number(),
                          color: v.string(),
                          roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                          customRoundeness: v.number(),
                          opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                        }),
                      ),
                    }),
                  ),
                  guestBubbles: v.partial(
                    v.object({
                      backgroundColor: v.string(),
                      color: v.string(),
                      blur: v.number(),
                      opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                      shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                      border: v.partial(
                        v.object({
                          thickness: v.number(),
                          color: v.string(),
                          roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                          customRoundeness: v.number(),
                          opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                        }),
                      ),
                    }),
                  ),
                  buttons: v.partial(
                    v.object({
                      backgroundColor: v.string(),
                      color: v.string(),
                      blur: v.number(),
                      opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                      shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                      border: v.partial(
                        v.object({
                          thickness: v.number(),
                          color: v.string(),
                          roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                          customRoundeness: v.number(),
                          opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                        }),
                      ),
                    }),
                  ),
                  inputs: v.partial(
                    v.object({
                      backgroundColor: v.string(),
                      color: v.string(),
                      blur: v.number(),
                      opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                      shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                      border: v.partial(
                        v.object({
                          thickness: v.number(),
                          color: v.string(),
                          roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                          customRoundeness: v.number(),
                          opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                        }),
                      ),
                      placeholderColor: v.string(),
                    }),
                  ),
                  roundness: v.pipe(
                    v.picklist(['none', 'medium', 'large']),
                    v.description('Deprecated, use `container.border.roundeness` instead'),
                  ),
                  buttonsInput: v.partial(v.object({ layout: v.picklist(['wrap', 'vertical']) })),
                }),
              ),
              customCss: v.string(),
            }),
          ),
          selectedThemeTemplateId: v.union([v.string(), v.null()]),
          settings: v.partial(
            v.object({
              general: v.partial(
                v.object({
                  isBrandingEnabled: v.boolean(),
                  isTypingEmulationEnabled: v.boolean(),
                  isInputPrefillEnabled: v.boolean(),
                  isHideQueryParamsEnabled: v.boolean(),
                  isNewResultOnRefreshEnabled: v.boolean(),
                  rememberUser: v.partial(
                    v.object({ isEnabled: v.boolean(), storage: v.picklist(['session', 'local']) }),
                  ),
                  systemMessages: v.partial(
                    v.object({
                      invalidMessage: v.string(),
                      botClosed: v.string(),
                      networkErrorTitle: v.string(),
                      networkErrorMessage: v.string(),
                      popupBlockedTitle: v.string(),
                      popupBlockedDescription: v.string(),
                      popupBlockedButtonLabel: v.string(),
                      fileUploadError: v.string(),
                      fileUploadSizeError: v.string(),
                      whatsAppPictureChoiceSelectLabel: v.string(),
                    }),
                  ),
                }),
              ),
              typingEmulation: v.partial(
                v.object({
                  enabled: v.boolean(),
                  speed: v.number(),
                  maxDelay: v.number(),
                  delayBetweenBubbles: v.pipe(v.number(), v.minValue(0), v.maxValue(5)),
                  isDisabledOnFirstMessage: v.boolean(),
                }),
              ),
              metadata: v.partial(
                v.object({
                  title: v.string(),
                  description: v.string(),
                  imageUrl: v.string(),
                  favIconUrl: v.string(),
                  customHeadCode: v.string(),
                  googleTagManagerId: v.string(),
                  allowIndexing: v.boolean(),
                }),
              ),
              whatsApp: v.any(),
              publicShare: v.partial(v.object({ isEnabled: v.boolean() })),
              security: v.partial(v.object({ allowedOrigins: v.array(v.string()) })),
            }),
          ),
          createdAt: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          updatedAt: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          icon: v.union([v.string(), v.null()]),
          folderId: v.union([v.string(), v.null()]),
          publicId: v.union([v.string(), v.null()]),
          customDomain: v.union([v.string(), v.null()]),
          workspaceId: v.pipe(v.string(), v.minCodePoints(1)),
          resultsTablePreferences: v.union([
            v.object({
              columnsOrder: v.array(v.string()),
              columnsVisibility: v.record(v.string(), v.boolean()),
              columnsWidth: v.record(v.string(), v.number()),
            }),
            v.null(),
          ]),
          isArchived: v.boolean(),
          isClosed: v.boolean(),
          whatsAppCredentialsId: v.union([v.string(), v.null()]),
          riskLevel: v.union([v.number(), v.null()]),
          spaceId: v.union([v.string(), v.null()]),
        }),
      }),
    ),
  postV1TypebotsTypebotIdPublish: oc
    .route({
      method: 'POST',
      path: '/v1/typebots/{typebotId}/publish',
      tags: ['Typebot'],
      summary: 'Publish a typebot',
    })
    .input(
      v.object({
        typebotId: v.pipe(
          v.string(),
          v.description("[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)"),
        ),
      }),
    )
    .output(
      v.object({
        message: v.literal('success'),
        warnings: v.optional(
          v.array(v.object({ type: v.literal('trademarkInfringement'), trademark: v.string() })),
        ),
      }),
    ),
  postV1TypebotsTypebotIdUnpublish: oc
    .route({
      method: 'POST',
      path: '/v1/typebots/{typebotId}/unpublish',
      tags: ['Typebot'],
      summary: 'Unpublish a typebot',
    })
    .input(
      v.object({
        typebotId: v.pipe(
          v.string(),
          v.description("[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)"),
        ),
      }),
    )
    .output(v.object({ message: v.literal('success') })),
  getV1TypebotsTypebotIdPublishedTypebot: oc
    .route({
      method: 'GET',
      path: '/v1/typebots/{typebotId}/publishedTypebot',
      tags: ['Typebot'],
      summary: 'Get published typebot',
    })
    .input(
      v.object({
        typebotId: v.pipe(
          v.string(),
          v.description("[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)"),
        ),
        migrateToLatestVersion: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description('If enabled, the typebot will be converted to the latest schema version'),
          ),
        ),
      }),
    )
    .output(
      v.object({
        publishedTypebot: v.union([
          v.union([
            v.object({
              id: v.string(),
              version: v.picklist(['6', '6.1']),
              createdAt: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              updatedAt: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              lastActivityAt: v.optional(
                v.union([
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.null(),
                ]),
              ),
              typebotId: v.string(),
              groups: v.array(
                v.object({
                  id: v.string(),
                  title: v.string(),
                  graphCoordinates: v.object({ x: v.number(), y: v.number() }),
                  blocks: v.array(
                    v.union([
                      StartSchema,
                      v.union([
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('text'),
                          content: v.optional(
                            v.partial(
                              v.object({
                                html: v.string(),
                                richText: v.array(v.union([v.any(), v.null()])),
                                plainText: v.string(),
                              }),
                            ),
                          ),
                        }),
                        ImageSchema,
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('video'),
                          content: v.optional(
                            v.partial(
                              v.object({
                                url: v.string(),
                                id: v.string(),
                                type: v.picklist(['url', 'youtube', 'vimeo', 'tiktok', 'gumlet']),
                                height: v.any(),
                                aspectRatio: v.string(),
                                maxWidth: v.string(),
                                queryParamsStr: v.string(),
                                areControlsDisplayed: v.boolean(),
                                isAutoplayEnabled: v.boolean(),
                              }),
                            ),
                          ),
                        }),
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('embed'),
                          content: v.optional(
                            v.partial(
                              v.object({
                                url: v.string(),
                                height: v.any(),
                                waitForEvent: v.partial(
                                  v.object({
                                    isEnabled: v.any(),
                                    name: v.any(),
                                    saveDataInVariableId: v.any(),
                                  }),
                                ),
                              }),
                            ),
                          ),
                        }),
                        AudioSchema,
                      ]),
                      v.union([
                        TextInputSchema,
                        EmailInputSchema,
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('number input'),
                          options: v.optional(
                            v.partial(
                              v.object({
                                variableId: v.string(),
                                labels: v.partial(
                                  v.object({ placeholder: v.any(), button: v.any() }),
                                ),
                                min: v.any(),
                                max: v.any(),
                                step: v.any(),
                                locale: v.pipe(v.string(), v.regex(/^[a-z]{2}(-[A-Z]{2})?$/)),
                                style: v.picklist(['decimal', 'currency', 'percent', 'unit']),
                                currency: v.string(),
                                unit: v.picklist([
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
                              }),
                            ),
                          ),
                        }),
                        UrlInputSchema,
                        PhoneNumberInputSchema,
                        DateInputSchema,
                        TimeInputSchema,
                        PaymentInputSchema,
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('rating input'),
                          options: v.optional(
                            v.partial(
                              v.object({
                                variableId: v.string(),
                                buttonType: v.union([v.any(), v.any()]),
                                length: v.number(),
                                startsAt: v.any(),
                                labels: v.partial(
                                  v.object({ left: v.any(), right: v.any(), button: v.any() }),
                                ),
                                customIcon: v.partial(
                                  v.object({ isEnabled: v.any(), svg: v.any() }),
                                ),
                                isOneClickSubmitEnabled: v.boolean(),
                              }),
                            ),
                          ),
                        }),
                        CardsSchema,
                        ChoiceInputSchema,
                        FileInputSchema,
                        PictureChoiceInputSchema,
                      ]),
                      v.union([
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
                      v.union([
                        ChatwootSchema,
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('Google Analytics'),
                          options: v.optional(
                            v.partial(
                              v.object({
                                trackingId: v.string(),
                                category: v.string(),
                                action: v.string(),
                                label: v.string(),
                                value: v.any(),
                                sendTo: v.string(),
                              }),
                            ),
                          ),
                        }),
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('OpenAI'),
                          options: v.optional(
                            v.union([
                              v.partial(
                                v.object({
                                  task: v.any(),
                                  credentialsId: v.any(),
                                  baseUrl: v.any(),
                                  apiVersion: v.any(),
                                }),
                              ),
                              v.partial(
                                v.object({
                                  task: v.any(),
                                  model: v.any(),
                                  messages: v.any(),
                                  advancedSettings: v.any(),
                                  responseMapping: v.any(),
                                  credentialsId: v.any(),
                                  baseUrl: v.any(),
                                  apiVersion: v.any(),
                                }),
                              ),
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
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.pipe(
                            v.literal('Webhook'),
                            v.description('Legacy name for HTTP Request block'),
                          ),
                          options: v.optional(
                            v.partial(
                              v.object({
                                variablesForTest: v.array(v.union([v.any(), v.null()])),
                                responseVariableMapping: v.array(v.union([v.any(), v.null()])),
                                isCustomBody: v.boolean(),
                                isExecutedOnClient: v.boolean(),
                                webhook: v.partial(
                                  v.object({
                                    queryParams: v.any(),
                                    headers: v.any(),
                                    method: v.any(),
                                    url: v.any(),
                                    body: v.any(),
                                  }),
                                ),
                                timeout: v.pipe(v.number(), v.minValue(1), v.maxValue(120)),
                                proxyCredentialsId: v.string(),
                              }),
                            ),
                          ),
                        }),
                        ZapierSchema,
                      ]),
                      v.union([
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('openai'),
                          options: v.optional(
                            v.union([
                              v.partial(
                                v.object({
                                  baseUrl: v.any(),
                                  apiVersion: v.any(),
                                  credentialsId: v.any(),
                                  action: v.any(),
                                }),
                              ),
                              v.partial(
                                v.object({
                                  baseUrl: v.any(),
                                  apiVersion: v.any(),
                                  credentialsId: v.any(),
                                  action: v.any(),
                                  model: v.any(),
                                  messages: v.any(),
                                  tools: v.any(),
                                  temperature: v.any(),
                                  responseMapping: v.any(),
                                }),
                              ),
                              AskAssistantSchema,
                              v.partial(
                                v.object({
                                  baseUrl: v.any(),
                                  apiVersion: v.any(),
                                  credentialsId: v.any(),
                                  action: v.any(),
                                  model: v.any(),
                                  message: v.any(),
                                  instructions: v.any(),
                                  responseIdVariableId: v.any(),
                                  fileSearchVectorStoreIds: v.any(),
                                  fileSearchMaxNumResults: v.any(),
                                  fileSearchScoreThreshold: v.any(),
                                  webSearchEnabled: v.any(),
                                  codeInterpreterEnabled: v.any(),
                                  functions: v.any(),
                                  temperature: v.any(),
                                  responseMapping: v.any(),
                                }),
                              ),
                              v.partial(
                                v.object({
                                  baseUrl: v.any(),
                                  apiVersion: v.any(),
                                  credentialsId: v.any(),
                                  action: v.any(),
                                  model: v.any(),
                                  prompt: v.any(),
                                  variablesToExtract: v.any(),
                                }),
                              ),
                              v.partial(
                                v.object({
                                  baseUrl: v.any(),
                                  apiVersion: v.any(),
                                  credentialsId: v.any(),
                                  action: v.any(),
                                  model: v.any(),
                                  input: v.any(),
                                  instructions: v.any(),
                                  voice: v.any(),
                                  saveUrlInVariableId: v.any(),
                                }),
                              ),
                              CreateTranscriptionSchema,
                            ]),
                          ),
                        }),
                        CalComSchema,
                        ChatNodeSchema,
                        QrCodeSchema,
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('dify-ai'),
                          options: v.optional(
                            v.union([
                              v.partial(v.object({ credentialsId: v.any(), action: v.any() })),
                              v.partial(
                                v.object({
                                  credentialsId: v.any(),
                                  action: v.any(),
                                  query: v.any(),
                                  conversationVariableId: v.any(),
                                  user: v.any(),
                                  inputs: v.any(),
                                  responseMapping: v.any(),
                                }),
                              ),
                              QueryKnowledgeBaseSchema,
                            ]),
                          ),
                        }),
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('mistral'),
                          options: v.optional(
                            v.union([
                              v.partial(v.object({ credentialsId: v.any(), action: v.any() })),
                              v.partial(
                                v.object({
                                  credentialsId: v.any(),
                                  action: v.any(),
                                  model: v.any(),
                                  messages: v.any(),
                                  tools: v.any(),
                                  temperature: v.any(),
                                  responseMapping: v.any(),
                                }),
                              ),
                              v.partial(
                                v.object({
                                  credentialsId: v.any(),
                                  action: v.any(),
                                  model: v.any(),
                                  prompt: v.any(),
                                  variablesToExtract: v.any(),
                                }),
                              ),
                            ]),
                          ),
                        }),
                        ElevenlabsSchema,
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('anthropic'),
                          options: v.optional(
                            v.union([
                              v.partial(v.object({ credentialsId: v.any(), action: v.any() })),
                              v.partial(
                                v.object({
                                  credentialsId: v.any(),
                                  action: v.any(),
                                  model: v.any(),
                                  messages: v.any(),
                                  tools: v.any(),
                                  systemMessage: v.any(),
                                  temperature: v.any(),
                                  maxTokens: v.any(),
                                  responseMapping: v.any(),
                                }),
                              ),
                              v.partial(
                                v.object({
                                  credentialsId: v.any(),
                                  action: v.any(),
                                  model: v.any(),
                                  prompt: v.any(),
                                  variablesToExtract: v.any(),
                                }),
                              ),
                            ]),
                          ),
                        }),
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('together-ai'),
                          options: v.optional(
                            v.union([
                              v.partial(v.object({ credentialsId: v.any(), action: v.any() })),
                              v.partial(
                                v.object({
                                  credentialsId: v.any(),
                                  action: v.any(),
                                  model: v.any(),
                                  messages: v.any(),
                                  tools: v.any(),
                                  temperature: v.any(),
                                  responseMapping: v.any(),
                                }),
                              ),
                            ]),
                          ),
                        }),
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('open-router'),
                          options: v.optional(
                            v.union([
                              v.partial(v.object({ credentialsId: v.any(), action: v.any() })),
                              v.partial(
                                v.object({
                                  credentialsId: v.any(),
                                  action: v.any(),
                                  model: v.any(),
                                  messages: v.any(),
                                  tools: v.any(),
                                  temperature: v.any(),
                                  responseMapping: v.any(),
                                }),
                              ),
                            ]),
                          ),
                        }),
                        NocodbSchema,
                        SegmentSchema,
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('groq'),
                          options: v.optional(
                            v.union([
                              v.partial(v.object({ credentialsId: v.any(), action: v.any() })),
                              v.partial(
                                v.object({
                                  credentialsId: v.any(),
                                  action: v.any(),
                                  model: v.any(),
                                  messages: v.any(),
                                  tools: v.any(),
                                  temperature: v.any(),
                                  responseMapping: v.any(),
                                }),
                              ),
                            ]),
                          ),
                        }),
                        ZendeskSchema,
                        PosthogSchema,
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('perplexity'),
                          options: v.optional(
                            v.union([
                              v.partial(v.object({ credentialsId: v.any(), action: v.any() })),
                              v.partial(
                                v.object({
                                  credentialsId: v.any(),
                                  action: v.any(),
                                  model: v.any(),
                                  messages: v.any(),
                                  tools: v.any(),
                                  temperature: v.any(),
                                  responseMapping: v.any(),
                                }),
                              ),
                            ]),
                          ),
                        }),
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('deepseek'),
                          options: v.optional(
                            v.union([
                              v.partial(v.object({ credentialsId: v.any(), action: v.any() })),
                              v.partial(
                                v.object({
                                  credentialsId: v.any(),
                                  action: v.any(),
                                  model: v.any(),
                                  messages: v.any(),
                                  tools: v.any(),
                                  temperature: v.any(),
                                  responseMapping: v.any(),
                                }),
                              ),
                            ]),
                          ),
                        }),
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('blink'),
                          options: v.optional(
                            v.union([
                              v.partial(v.object({ credentialsId: v.any(), action: v.any() })),
                              GetUsersSchema,
                              v.partial(
                                v.object({
                                  credentialsId: v.any(),
                                  action: v.any(),
                                  categoryId: v.any(),
                                  ribbonColor: v.any(),
                                  sections: v.any(),
                                  allowComments: v.any(),
                                  allowReactions: v.any(),
                                  userIds: v.any(),
                                  groupIds: v.any(),
                                  pushNotification: v.any(),
                                  responseMapping: v.any(),
                                }),
                              ),
                              SendChatMessageSchema,
                              v.partial(
                                v.object({ credentialsId: v.any(), action: v.any(), url: v.any() }),
                              ),
                            ]),
                          ),
                        }),
                        GmailSchema,
                      ]),
                    ]),
                  ),
                }),
              ),
              events: v.tuple([
                v.object({
                  id: v.string(),
                  outgoingEdgeId: v.optional(v.string()),
                  graphCoordinates: v.object({ x: v.number(), y: v.number() }),
                  type: v.literal('start'),
                }),
              ]),
              edges: v.array(
                v.object({
                  id: v.string(),
                  from: v.union([
                    v.object({
                      blockId: v.string(),
                      itemId: v.optional(v.string()),
                      pathId: v.optional(v.string()),
                    }),
                    v.object({ eventId: v.string() }),
                  ]),
                  to: v.object({ groupId: v.string(), blockId: v.optional(v.string()) }),
                }),
              ),
              variables: v.array(
                v.object({
                  id: v.string(),
                  name: v.string(),
                  isSessionVariable: v.optional(v.boolean()),
                  value: v.optional(
                    v.union([
                      v.union([v.string(), v.array(v.union([v.string(), v.null()]))]),
                      v.null(),
                    ]),
                  ),
                }),
              ),
              theme: v.partial(
                v.object({
                  general: v.partial(
                    v.object({
                      font: v.union([
                        v.string(),
                        v.union([
                          GoogleSchema,
                          v.object({
                            type: v.literal('Custom'),
                            family: v.optional(v.string()),
                            css: v.optional(v.string()),
                            url: v.optional(
                              v.pipe(v.string(), v.description('Deprecated, use `css` instead')),
                            ),
                          }),
                        ]),
                      ]),
                      background: v.partial(
                        v.object({
                          type: v.picklist(['Color', 'Image', 'None']),
                          content: v.string(),
                        }),
                      ),
                      progressBar: v.partial(
                        v.object({
                          isEnabled: v.boolean(),
                          color: v.string(),
                          backgroundColor: v.string(),
                          placement: v.picklist(['Top', 'Bottom']),
                          thickness: v.number(),
                          position: v.picklist(['fixed', 'absolute']),
                        }),
                      ),
                    }),
                  ),
                  chat: v.partial(
                    v.object({
                      container: v.partial(
                        v.object({
                          maxWidth: v.string(),
                          maxHeight: v.string(),
                          backgroundColor: v.string(),
                          color: v.string(),
                          blur: v.number(),
                          opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                          shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          border: v.partial(
                            v.object({
                              thickness: v.number(),
                              color: v.string(),
                              roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                              customRoundeness: v.number(),
                              opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                            }),
                          ),
                        }),
                      ),
                      hostAvatar: v.partial(v.object({ isEnabled: v.boolean(), url: v.string() })),
                      guestAvatar: v.partial(v.object({ isEnabled: v.boolean(), url: v.string() })),
                      hostBubbles: v.partial(
                        v.object({
                          backgroundColor: v.string(),
                          color: v.string(),
                          blur: v.number(),
                          opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                          shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          border: v.partial(
                            v.object({
                              thickness: v.number(),
                              color: v.string(),
                              roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                              customRoundeness: v.number(),
                              opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                            }),
                          ),
                        }),
                      ),
                      guestBubbles: v.partial(
                        v.object({
                          backgroundColor: v.string(),
                          color: v.string(),
                          blur: v.number(),
                          opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                          shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          border: v.partial(
                            v.object({
                              thickness: v.number(),
                              color: v.string(),
                              roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                              customRoundeness: v.number(),
                              opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                            }),
                          ),
                        }),
                      ),
                      buttons: v.partial(
                        v.object({
                          backgroundColor: v.string(),
                          color: v.string(),
                          blur: v.number(),
                          opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                          shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          border: v.partial(
                            v.object({
                              thickness: v.number(),
                              color: v.string(),
                              roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                              customRoundeness: v.number(),
                              opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                            }),
                          ),
                        }),
                      ),
                      inputs: v.partial(
                        v.object({
                          backgroundColor: v.string(),
                          color: v.string(),
                          blur: v.number(),
                          opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                          shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          border: v.partial(
                            v.object({
                              thickness: v.number(),
                              color: v.string(),
                              roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                              customRoundeness: v.number(),
                              opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                            }),
                          ),
                          placeholderColor: v.string(),
                        }),
                      ),
                      roundness: v.pipe(
                        v.picklist(['none', 'medium', 'large']),
                        v.description('Deprecated, use `container.border.roundeness` instead'),
                      ),
                      buttonsInput: v.partial(
                        v.object({ layout: v.picklist(['wrap', 'vertical']) }),
                      ),
                    }),
                  ),
                  customCss: v.string(),
                }),
              ),
              settings: v.partial(
                v.object({
                  general: v.partial(
                    v.object({
                      isBrandingEnabled: v.boolean(),
                      isTypingEmulationEnabled: v.boolean(),
                      isInputPrefillEnabled: v.boolean(),
                      isHideQueryParamsEnabled: v.boolean(),
                      isNewResultOnRefreshEnabled: v.boolean(),
                      rememberUser: v.partial(
                        v.object({
                          isEnabled: v.boolean(),
                          storage: v.picklist(['session', 'local']),
                        }),
                      ),
                      systemMessages: v.partial(
                        v.object({
                          invalidMessage: v.string(),
                          botClosed: v.string(),
                          networkErrorTitle: v.string(),
                          networkErrorMessage: v.string(),
                          popupBlockedTitle: v.string(),
                          popupBlockedDescription: v.string(),
                          popupBlockedButtonLabel: v.string(),
                          fileUploadError: v.string(),
                          fileUploadSizeError: v.string(),
                          whatsAppPictureChoiceSelectLabel: v.string(),
                        }),
                      ),
                    }),
                  ),
                  typingEmulation: v.partial(
                    v.object({
                      enabled: v.boolean(),
                      speed: v.number(),
                      maxDelay: v.number(),
                      delayBetweenBubbles: v.pipe(v.number(), v.minValue(0), v.maxValue(5)),
                      isDisabledOnFirstMessage: v.boolean(),
                    }),
                  ),
                  metadata: v.partial(
                    v.object({
                      title: v.string(),
                      description: v.string(),
                      imageUrl: v.string(),
                      favIconUrl: v.string(),
                      customHeadCode: v.string(),
                      googleTagManagerId: v.string(),
                      allowIndexing: v.boolean(),
                    }),
                  ),
                  whatsApp: v.any(),
                  publicShare: v.partial(v.object({ isEnabled: v.boolean() })),
                  security: v.partial(v.object({ allowedOrigins: v.array(v.string()) })),
                }),
              ),
            }),
            v.object({
              id: v.string(),
              version: v.picklist(['3', '4', '5']),
              createdAt: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              updatedAt: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              lastActivityAt: v.optional(
                v.union([
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.null(),
                ]),
              ),
              typebotId: v.string(),
              groups: v.array(
                v.object({
                  id: v.string(),
                  title: v.string(),
                  graphCoordinates: v.object({ x: v.number(), y: v.number() }),
                  blocks: v.array(
                    v.union([
                      StartSchema,
                      v.union([
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('text'),
                          content: v.optional(
                            v.partial(
                              v.object({
                                html: v.string(),
                                richText: v.array(v.union([v.any(), v.null()])),
                                plainText: v.string(),
                              }),
                            ),
                          ),
                        }),
                        ImageSchema,
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('video'),
                          content: v.optional(
                            v.partial(
                              v.object({
                                url: v.string(),
                                id: v.string(),
                                type: v.picklist(['url', 'youtube', 'vimeo', 'tiktok', 'gumlet']),
                                height: v.any(),
                                aspectRatio: v.string(),
                                maxWidth: v.string(),
                                queryParamsStr: v.string(),
                                areControlsDisplayed: v.boolean(),
                                isAutoplayEnabled: v.boolean(),
                              }),
                            ),
                          ),
                        }),
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('embed'),
                          content: v.optional(
                            v.partial(
                              v.object({
                                url: v.string(),
                                height: v.any(),
                                waitForEvent: v.partial(
                                  v.object({
                                    isEnabled: v.any(),
                                    name: v.any(),
                                    saveDataInVariableId: v.any(),
                                  }),
                                ),
                              }),
                            ),
                          ),
                        }),
                        AudioSchema,
                      ]),
                      v.union([
                        TextInputSchema,
                        EmailInputSchema,
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('number input'),
                          options: v.optional(
                            v.partial(
                              v.object({
                                variableId: v.string(),
                                labels: v.partial(
                                  v.object({ placeholder: v.any(), button: v.any() }),
                                ),
                                min: v.any(),
                                max: v.any(),
                                step: v.any(),
                                locale: v.pipe(v.string(), v.regex(/^[a-z]{2}(-[A-Z]{2})?$/)),
                                style: v.picklist(['decimal', 'currency', 'percent', 'unit']),
                                currency: v.string(),
                                unit: v.picklist([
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
                              }),
                            ),
                          ),
                        }),
                        UrlInputSchema,
                        PhoneNumberInputSchema,
                        DateInputSchema,
                        TimeInputSchema,
                        PaymentInputSchema,
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('rating input'),
                          options: v.optional(
                            v.partial(
                              v.object({
                                variableId: v.string(),
                                buttonType: v.union([v.any(), v.any()]),
                                length: v.number(),
                                startsAt: v.any(),
                                labels: v.partial(
                                  v.object({ left: v.any(), right: v.any(), button: v.any() }),
                                ),
                                customIcon: v.partial(
                                  v.object({ isEnabled: v.any(), svg: v.any() }),
                                ),
                                isOneClickSubmitEnabled: v.boolean(),
                              }),
                            ),
                          ),
                        }),
                        CardsSchema,
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('choice input'),
                          items: v.array(
                            v.partial(
                              v.object({
                                id: v.any(),
                                blockId: v.any(),
                                outgoingEdgeId: v.any(),
                                content: v.any(),
                                value: v.any(),
                                displayCondition: v.any(),
                              }),
                            ),
                          ),
                          options: v.optional(
                            v.partial(
                              v.object({
                                variableId: v.string(),
                                isMultipleChoice: v.boolean(),
                                buttonLabel: v.string(),
                                dynamicVariableId: v.string(),
                                isSearchable: v.boolean(),
                                searchInputPlaceholder: v.string(),
                                areInitialSearchButtonsVisible: v.boolean(),
                              }),
                            ),
                          ),
                        }),
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('file input'),
                          options: v.optional(
                            v.partial(
                              v.object({
                                variableId: v.string(),
                                isRequired: v.boolean(),
                                isMultipleAllowed: v.boolean(),
                                labels: v.partial(
                                  v.object({
                                    placeholder: v.any(),
                                    button: v.any(),
                                    clear: v.any(),
                                    skip: v.any(),
                                    success: v.any(),
                                  }),
                                ),
                                allowedFileTypes: v.partial(
                                  v.object({ isEnabled: v.any(), types: v.any() }),
                                ),
                                capture: v.picklist(['environment', 'user']),
                                sizeLimit: v.number(),
                                visibility: v.picklist(['Auto', 'Public', 'Private']),
                              }),
                            ),
                          ),
                        }),
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('picture choice input'),
                          items: v.array(
                            v.partial(
                              v.object({
                                id: v.any(),
                                blockId: v.any(),
                                outgoingEdgeId: v.any(),
                                pictureSrc: v.any(),
                                title: v.any(),
                                description: v.any(),
                                value: v.any(),
                                displayCondition: v.any(),
                              }),
                            ),
                          ),
                          options: v.optional(
                            v.partial(
                              v.object({
                                variableId: v.string(),
                                isMultipleChoice: v.boolean(),
                                isSearchable: v.boolean(),
                                buttonLabel: v.string(),
                                searchInputPlaceholder: v.string(),
                                dynamicItems: v.partial(
                                  v.object({
                                    isEnabled: v.any(),
                                    titlesVariableId: v.any(),
                                    descriptionsVariableId: v.any(),
                                    pictureSrcsVariableId: v.any(),
                                  }),
                                ),
                              }),
                            ),
                          ),
                        }),
                      ]),
                      v.union([
                        CodeSchema,
                        RedirectSchema,
                        SetVariableSchema,
                        TypebotLinkSchema,
                        WaitSchema,
                        JumpSchema,
                        ReturnSchema,
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('Condition'),
                          items: v.array(
                            v.partial(
                              v.object({
                                id: v.any(),
                                blockId: v.any(),
                                outgoingEdgeId: v.any(),
                                content: v.any(),
                              }),
                            ),
                          ),
                          options: v.optional(
                            v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
                          ),
                        }),
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('AB test'),
                          items: v.tuple([
                            v.partial(
                              v.object({
                                id: v.any(),
                                blockId: v.any(),
                                outgoingEdgeId: v.any(),
                                path: v.any(),
                              }),
                            ),
                            v.partial(
                              v.object({
                                id: v.any(),
                                blockId: v.any(),
                                outgoingEdgeId: v.any(),
                                path: v.any(),
                              }),
                            ),
                          ]),
                          options: v.optional(
                            v.partial(
                              v.object({
                                aPercent: v.pipe(v.number(), v.minValue(0), v.maxValue(100)),
                              }),
                            ),
                          ),
                        }),
                      ]),
                      v.union([
                        ChatwootSchema,
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('Google Analytics'),
                          options: v.optional(
                            v.partial(
                              v.object({
                                trackingId: v.string(),
                                category: v.string(),
                                action: v.string(),
                                label: v.string(),
                                value: v.any(),
                                sendTo: v.string(),
                              }),
                            ),
                          ),
                        }),
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('OpenAI'),
                          options: v.optional(
                            v.union([
                              v.partial(
                                v.object({
                                  task: v.any(),
                                  credentialsId: v.any(),
                                  baseUrl: v.any(),
                                  apiVersion: v.any(),
                                }),
                              ),
                              v.partial(
                                v.object({
                                  task: v.any(),
                                  model: v.any(),
                                  messages: v.any(),
                                  advancedSettings: v.any(),
                                  responseMapping: v.any(),
                                  credentialsId: v.any(),
                                  baseUrl: v.any(),
                                  apiVersion: v.any(),
                                }),
                              ),
                              CreateImageSchema,
                              CreateSpeechSchema,
                            ]),
                          ),
                        }),
                        EmailSchema,
                        PixelSchema,
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('Google Sheets'),
                          options: v.optional(
                            v.union([
                              v.partial(
                                v.object({
                                  credentialsId: v.any(),
                                  sheetId: v.any(),
                                  spreadsheetId: v.any(),
                                  action: v.any(),
                                  referenceCell: v.any(),
                                  filter: v.any(),
                                  cellsToExtract: v.any(),
                                  totalRowsToExtract: v.any(),
                                }),
                              ),
                              InsertARowSchema,
                              v.partial(
                                v.object({
                                  credentialsId: v.any(),
                                  sheetId: v.any(),
                                  spreadsheetId: v.any(),
                                  action: v.any(),
                                  cellsToUpsert: v.any(),
                                  referenceCell: v.any(),
                                  filter: v.any(),
                                }),
                              ),
                              v.partial(
                                v.object({
                                  credentialsId: v.any(),
                                  sheetId: v.any(),
                                  spreadsheetId: v.any(),
                                  action: v.any(),
                                }),
                              ),
                            ]),
                          ),
                        }),
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('Make.com'),
                          options: v.optional(
                            v.partial(
                              v.object({
                                variablesForTest: v.array(v.union([v.any(), v.null()])),
                                responseVariableMapping: v.array(v.union([v.any(), v.null()])),
                                isCustomBody: v.boolean(),
                                isExecutedOnClient: v.boolean(),
                                webhook: v.partial(
                                  v.object({
                                    id: v.any(),
                                    queryParams: v.any(),
                                    headers: v.any(),
                                    method: v.any(),
                                    url: v.any(),
                                    body: v.any(),
                                  }),
                                ),
                                timeout: v.pipe(v.number(), v.minValue(1), v.maxValue(120)),
                                proxyCredentialsId: v.string(),
                              }),
                            ),
                          ),
                          webhookId: v.optional(v.string()),
                        }),
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('Pabbly'),
                          options: v.optional(
                            v.partial(
                              v.object({
                                variablesForTest: v.array(v.union([v.any(), v.null()])),
                                responseVariableMapping: v.array(v.union([v.any(), v.null()])),
                                isCustomBody: v.boolean(),
                                isExecutedOnClient: v.boolean(),
                                webhook: v.partial(
                                  v.object({
                                    id: v.any(),
                                    queryParams: v.any(),
                                    headers: v.any(),
                                    method: v.any(),
                                    url: v.any(),
                                    body: v.any(),
                                  }),
                                ),
                                timeout: v.pipe(v.number(), v.minValue(1), v.maxValue(120)),
                                proxyCredentialsId: v.string(),
                              }),
                            ),
                          ),
                          webhookId: v.optional(v.string()),
                        }),
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.pipe(
                            v.literal('Webhook'),
                            v.description('Legacy name for HTTP Request block'),
                          ),
                          options: v.optional(
                            v.partial(
                              v.object({
                                variablesForTest: v.array(v.union([v.any(), v.null()])),
                                responseVariableMapping: v.array(v.union([v.any(), v.null()])),
                                isCustomBody: v.boolean(),
                                isExecutedOnClient: v.boolean(),
                                webhook: v.partial(
                                  v.object({
                                    id: v.any(),
                                    queryParams: v.any(),
                                    headers: v.any(),
                                    method: v.any(),
                                    url: v.any(),
                                    body: v.any(),
                                  }),
                                ),
                                timeout: v.pipe(v.number(), v.minValue(1), v.maxValue(120)),
                                proxyCredentialsId: v.string(),
                              }),
                            ),
                          ),
                          webhookId: v.optional(v.string()),
                        }),
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('Zapier'),
                          options: v.optional(
                            v.partial(
                              v.object({
                                variablesForTest: v.array(v.union([v.any(), v.null()])),
                                responseVariableMapping: v.array(v.union([v.any(), v.null()])),
                                isCustomBody: v.boolean(),
                                isExecutedOnClient: v.boolean(),
                                webhook: v.partial(
                                  v.object({
                                    id: v.any(),
                                    queryParams: v.any(),
                                    headers: v.any(),
                                    method: v.any(),
                                    url: v.any(),
                                    body: v.any(),
                                  }),
                                ),
                                timeout: v.pipe(v.number(), v.minValue(1), v.maxValue(120)),
                                proxyCredentialsId: v.string(),
                              }),
                            ),
                          ),
                          webhookId: v.optional(v.string()),
                        }),
                      ]),
                    ]),
                  ),
                }),
              ),
              events: v.null(),
              edges: v.array(
                v.object({
                  id: v.string(),
                  from: v.union([
                    v.object({
                      blockId: v.string(),
                      itemId: v.optional(v.string()),
                      pathId: v.optional(v.string()),
                    }),
                    v.object({ eventId: v.string() }),
                  ]),
                  to: v.object({ groupId: v.string(), blockId: v.optional(v.string()) }),
                }),
              ),
              variables: v.array(
                v.object({
                  id: v.string(),
                  name: v.string(),
                  isSessionVariable: v.optional(v.boolean()),
                  value: v.optional(
                    v.union([
                      v.union([v.string(), v.array(v.union([v.string(), v.null()]))]),
                      v.null(),
                    ]),
                  ),
                }),
              ),
              theme: v.partial(
                v.object({
                  general: v.partial(
                    v.object({
                      font: v.union([
                        v.string(),
                        v.union([
                          GoogleSchema,
                          v.object({
                            type: v.literal('Custom'),
                            family: v.optional(v.string()),
                            css: v.optional(v.string()),
                            url: v.optional(
                              v.pipe(v.string(), v.description('Deprecated, use `css` instead')),
                            ),
                          }),
                        ]),
                      ]),
                      background: v.partial(
                        v.object({
                          type: v.picklist(['Color', 'Image', 'None']),
                          content: v.string(),
                        }),
                      ),
                      progressBar: v.partial(
                        v.object({
                          isEnabled: v.boolean(),
                          color: v.string(),
                          backgroundColor: v.string(),
                          placement: v.picklist(['Top', 'Bottom']),
                          thickness: v.number(),
                          position: v.picklist(['fixed', 'absolute']),
                        }),
                      ),
                    }),
                  ),
                  chat: v.partial(
                    v.object({
                      container: v.partial(
                        v.object({
                          maxWidth: v.string(),
                          maxHeight: v.string(),
                          backgroundColor: v.string(),
                          color: v.string(),
                          blur: v.number(),
                          opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                          shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          border: v.partial(
                            v.object({
                              thickness: v.number(),
                              color: v.string(),
                              roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                              customRoundeness: v.number(),
                              opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                            }),
                          ),
                        }),
                      ),
                      hostAvatar: v.partial(v.object({ isEnabled: v.boolean(), url: v.string() })),
                      guestAvatar: v.partial(v.object({ isEnabled: v.boolean(), url: v.string() })),
                      hostBubbles: v.partial(
                        v.object({
                          backgroundColor: v.string(),
                          color: v.string(),
                          blur: v.number(),
                          opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                          shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          border: v.partial(
                            v.object({
                              thickness: v.number(),
                              color: v.string(),
                              roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                              customRoundeness: v.number(),
                              opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                            }),
                          ),
                        }),
                      ),
                      guestBubbles: v.partial(
                        v.object({
                          backgroundColor: v.string(),
                          color: v.string(),
                          blur: v.number(),
                          opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                          shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          border: v.partial(
                            v.object({
                              thickness: v.number(),
                              color: v.string(),
                              roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                              customRoundeness: v.number(),
                              opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                            }),
                          ),
                        }),
                      ),
                      buttons: v.partial(
                        v.object({
                          backgroundColor: v.string(),
                          color: v.string(),
                          blur: v.number(),
                          opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                          shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          border: v.partial(
                            v.object({
                              thickness: v.number(),
                              color: v.string(),
                              roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                              customRoundeness: v.number(),
                              opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                            }),
                          ),
                        }),
                      ),
                      inputs: v.partial(
                        v.object({
                          backgroundColor: v.string(),
                          color: v.string(),
                          blur: v.number(),
                          opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                          shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          border: v.partial(
                            v.object({
                              thickness: v.number(),
                              color: v.string(),
                              roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                              customRoundeness: v.number(),
                              opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                            }),
                          ),
                          placeholderColor: v.string(),
                        }),
                      ),
                      roundness: v.pipe(
                        v.picklist(['none', 'medium', 'large']),
                        v.description('Deprecated, use `container.border.roundeness` instead'),
                      ),
                      buttonsInput: v.partial(
                        v.object({ layout: v.picklist(['wrap', 'vertical']) }),
                      ),
                    }),
                  ),
                  customCss: v.string(),
                }),
              ),
              settings: v.partial(
                v.object({
                  general: v.partial(
                    v.object({
                      isBrandingEnabled: v.boolean(),
                      isTypingEmulationEnabled: v.boolean(),
                      isInputPrefillEnabled: v.boolean(),
                      isHideQueryParamsEnabled: v.boolean(),
                      isNewResultOnRefreshEnabled: v.boolean(),
                      rememberUser: v.partial(
                        v.object({
                          isEnabled: v.boolean(),
                          storage: v.picklist(['session', 'local']),
                        }),
                      ),
                      systemMessages: v.partial(
                        v.object({
                          invalidMessage: v.string(),
                          botClosed: v.string(),
                          networkErrorTitle: v.string(),
                          networkErrorMessage: v.string(),
                          popupBlockedTitle: v.string(),
                          popupBlockedDescription: v.string(),
                          popupBlockedButtonLabel: v.string(),
                          fileUploadError: v.string(),
                          fileUploadSizeError: v.string(),
                          whatsAppPictureChoiceSelectLabel: v.string(),
                        }),
                      ),
                    }),
                  ),
                  typingEmulation: v.partial(
                    v.object({
                      enabled: v.boolean(),
                      speed: v.number(),
                      maxDelay: v.number(),
                      delayBetweenBubbles: v.pipe(v.number(), v.minValue(0), v.maxValue(5)),
                      isDisabledOnFirstMessage: v.boolean(),
                    }),
                  ),
                  metadata: v.partial(
                    v.object({
                      title: v.string(),
                      description: v.string(),
                      imageUrl: v.string(),
                      favIconUrl: v.string(),
                      customHeadCode: v.string(),
                      googleTagManagerId: v.string(),
                      allowIndexing: v.boolean(),
                    }),
                  ),
                  whatsApp: v.any(),
                  publicShare: v.partial(v.object({ isEnabled: v.boolean() })),
                  security: v.partial(v.object({ allowedOrigins: v.array(v.string()) })),
                }),
              ),
            }),
          ]),
          v.null(),
        ]),
        version: v.optional(
          v.pipe(
            v.union([v.picklist(['3', '4', '5']), v.picklist(['6', '6.1'])]),
            v.description(
              'Provides the version the published bot was migrated from if `migrateToLatestVersion` is set to `true`.',
            ),
          ),
        ),
      }),
    ),
  postV1TypebotsImport: oc
    .route({
      method: 'POST',
      path: '/v1/typebots/import',
      tags: ['Typebot'],
      summary: 'Import a typebot',
    })
    .input(
      v.object({
        workspaceId: v.pipe(
          v.string(),
          v.description('[Where to find my workspace ID?](../how-to#how-to-find-my-workspaceid)'),
        ),
        typebot: v.optional(
          v.union([
            v.object({
              version: v.picklist(['6', '6.1']),
              name: v.string(),
              events: v.tuple([
                v.object({
                  id: v.string(),
                  outgoingEdgeId: v.optional(v.string()),
                  graphCoordinates: v.object({ x: v.number(), y: v.number() }),
                  type: v.literal('start'),
                }),
              ]),
              groups: v.array(
                v.object({
                  id: v.string(),
                  title: v.string(),
                  graphCoordinates: v.object({ x: v.number(), y: v.number() }),
                  blocks: v.array(
                    v.union([
                      StartSchema,
                      v.union([TextSchema, ImageSchema, VideoSchema, EmbedSchema, AudioSchema]),
                      v.union([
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
                      v.union([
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
                      v.union([
                        ChatwootSchema,
                        GoogleAnalyticsSchema,
                        OpenaiSchema,
                        EmailSchema,
                        PixelSchema,
                        GoogleSheetsSchema,
                        MakeComSchema,
                        PabblySchema,
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.pipe(
                            v.literal('Webhook'),
                            v.description('Legacy name for HTTP Request block'),
                          ),
                          options: v.optional(
                            v.partial(
                              v.object({
                                variablesForTest: v.array(v.any()),
                                responseVariableMapping: v.array(v.any()),
                                isCustomBody: v.boolean(),
                                isExecutedOnClient: v.boolean(),
                                webhook: v.partial(
                                  v.object({
                                    queryParams: v.any(),
                                    headers: v.any(),
                                    method: v.any(),
                                    url: v.any(),
                                    body: v.any(),
                                  }),
                                ),
                                timeout: v.pipe(v.number(), v.minValue(1), v.maxValue(120)),
                                proxyCredentialsId: v.string(),
                              }),
                            ),
                          ),
                        }),
                        ZapierSchema,
                      ]),
                      v.union([
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('openai'),
                          options: v.optional(
                            v.union([
                              v.partial(
                                v.object({
                                  baseUrl: v.any(),
                                  apiVersion: v.any(),
                                  credentialsId: v.any(),
                                  action: v.any(),
                                }),
                              ),
                              v.partial(
                                v.object({
                                  baseUrl: v.any(),
                                  apiVersion: v.any(),
                                  credentialsId: v.any(),
                                  action: v.any(),
                                  model: v.any(),
                                  messages: v.any(),
                                  tools: v.any(),
                                  temperature: v.any(),
                                  responseMapping: v.any(),
                                }),
                              ),
                              AskAssistantSchema,
                              AskModelSchema,
                              GenerateVariablesSchema,
                              v.partial(
                                v.object({
                                  baseUrl: v.any(),
                                  apiVersion: v.any(),
                                  credentialsId: v.any(),
                                  action: v.any(),
                                  model: v.any(),
                                  input: v.any(),
                                  instructions: v.any(),
                                  voice: v.any(),
                                  saveUrlInVariableId: v.any(),
                                }),
                              ),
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
              edges: v.array(
                v.object({
                  id: v.string(),
                  from: v.union([
                    v.object({
                      blockId: v.string(),
                      itemId: v.optional(v.string()),
                      pathId: v.optional(v.string()),
                    }),
                    v.object({ eventId: v.string() }),
                  ]),
                  to: v.object({ groupId: v.string(), blockId: v.optional(v.string()) }),
                }),
              ),
              variables: v.array(
                v.object({
                  id: v.string(),
                  name: v.string(),
                  isSessionVariable: v.optional(v.boolean()),
                  value: v.optional(
                    v.union([
                      v.union([v.string(), v.array(v.union([v.string(), v.null()]))]),
                      v.null(),
                    ]),
                  ),
                }),
              ),
              theme: v.partial(
                v.object({
                  general: v.partial(
                    v.object({
                      font: v.union([
                        v.string(),
                        v.union([
                          GoogleSchema,
                          v.object({
                            type: v.literal('Custom'),
                            family: v.optional(v.string()),
                            css: v.optional(v.string()),
                            url: v.optional(
                              v.pipe(v.string(), v.description('Deprecated, use `css` instead')),
                            ),
                          }),
                        ]),
                      ]),
                      background: v.partial(
                        v.object({
                          type: v.picklist(['Color', 'Image', 'None']),
                          content: v.string(),
                        }),
                      ),
                      progressBar: v.partial(
                        v.object({
                          isEnabled: v.boolean(),
                          color: v.string(),
                          backgroundColor: v.string(),
                          placement: v.picklist(['Top', 'Bottom']),
                          thickness: v.number(),
                          position: v.picklist(['fixed', 'absolute']),
                        }),
                      ),
                    }),
                  ),
                  chat: v.partial(
                    v.object({
                      container: v.partial(
                        v.object({
                          maxWidth: v.string(),
                          maxHeight: v.string(),
                          backgroundColor: v.string(),
                          color: v.string(),
                          blur: v.number(),
                          opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                          shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          border: v.partial(
                            v.object({
                              thickness: v.number(),
                              color: v.string(),
                              roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                              customRoundeness: v.number(),
                              opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                            }),
                          ),
                        }),
                      ),
                      hostAvatar: v.partial(v.object({ isEnabled: v.boolean(), url: v.string() })),
                      guestAvatar: v.partial(v.object({ isEnabled: v.boolean(), url: v.string() })),
                      hostBubbles: v.partial(
                        v.object({
                          backgroundColor: v.string(),
                          color: v.string(),
                          blur: v.number(),
                          opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                          shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          border: v.partial(
                            v.object({
                              thickness: v.number(),
                              color: v.string(),
                              roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                              customRoundeness: v.number(),
                              opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                            }),
                          ),
                        }),
                      ),
                      guestBubbles: v.partial(
                        v.object({
                          backgroundColor: v.string(),
                          color: v.string(),
                          blur: v.number(),
                          opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                          shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          border: v.partial(
                            v.object({
                              thickness: v.number(),
                              color: v.string(),
                              roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                              customRoundeness: v.number(),
                              opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                            }),
                          ),
                        }),
                      ),
                      buttons: v.partial(
                        v.object({
                          backgroundColor: v.string(),
                          color: v.string(),
                          blur: v.number(),
                          opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                          shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          border: v.partial(
                            v.object({
                              thickness: v.number(),
                              color: v.string(),
                              roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                              customRoundeness: v.number(),
                              opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                            }),
                          ),
                        }),
                      ),
                      inputs: v.partial(
                        v.object({
                          backgroundColor: v.string(),
                          color: v.string(),
                          blur: v.number(),
                          opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                          shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          border: v.partial(
                            v.object({
                              thickness: v.number(),
                              color: v.string(),
                              roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                              customRoundeness: v.number(),
                              opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                            }),
                          ),
                          placeholderColor: v.string(),
                        }),
                      ),
                      roundness: v.pipe(
                        v.picklist(['none', 'medium', 'large']),
                        v.description('Deprecated, use `container.border.roundeness` instead'),
                      ),
                      buttonsInput: v.partial(
                        v.object({ layout: v.picklist(['wrap', 'vertical']) }),
                      ),
                    }),
                  ),
                  customCss: v.string(),
                }),
              ),
              settings: v.partial(
                v.object({
                  general: v.partial(
                    v.object({
                      isBrandingEnabled: v.boolean(),
                      isTypingEmulationEnabled: v.boolean(),
                      isInputPrefillEnabled: v.boolean(),
                      isHideQueryParamsEnabled: v.boolean(),
                      isNewResultOnRefreshEnabled: v.boolean(),
                      rememberUser: v.partial(
                        v.object({
                          isEnabled: v.boolean(),
                          storage: v.picklist(['session', 'local']),
                        }),
                      ),
                      systemMessages: v.partial(
                        v.object({
                          invalidMessage: v.string(),
                          botClosed: v.string(),
                          networkErrorTitle: v.string(),
                          networkErrorMessage: v.string(),
                          popupBlockedTitle: v.string(),
                          popupBlockedDescription: v.string(),
                          popupBlockedButtonLabel: v.string(),
                          fileUploadError: v.string(),
                          fileUploadSizeError: v.string(),
                          whatsAppPictureChoiceSelectLabel: v.string(),
                        }),
                      ),
                    }),
                  ),
                  typingEmulation: v.partial(
                    v.object({
                      enabled: v.boolean(),
                      speed: v.number(),
                      maxDelay: v.number(),
                      delayBetweenBubbles: v.pipe(v.number(), v.minValue(0), v.maxValue(5)),
                      isDisabledOnFirstMessage: v.boolean(),
                    }),
                  ),
                  metadata: v.partial(
                    v.object({
                      title: v.string(),
                      description: v.string(),
                      imageUrl: v.string(),
                      favIconUrl: v.string(),
                      customHeadCode: v.string(),
                      googleTagManagerId: v.string(),
                      allowIndexing: v.boolean(),
                    }),
                  ),
                  whatsApp: v.partial(
                    v.object({
                      isEnabled: v.boolean(),
                      startCondition: v.object({
                        logicalOperator: v.optional(v.picklist(['OR', 'AND'])),
                        comparisons: v.array(
                          v.object({
                            id: v.string(),
                            comparisonOperator: v.optional(
                              v.picklist([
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
                            value: v.optional(v.string()),
                          }),
                        ),
                      }),
                      sessionExpiryTimeout: v.pipe(
                        v.pipe(v.number(), v.minValue(0.01), v.maxValue(48)),
                        v.description('Expiration delay in hours after latest interaction'),
                      ),
                      errorAndMarketingStatusWebhookForwardUrl: v.pipe(v.string(), v.url()),
                      isWebhookForwardingEnabled: v.boolean(),
                      webhookForwardingEventTypes: v.array(
                        v.picklist(['all', 'errorStatuses', 'marketingStatuses']),
                      ),
                    }),
                  ),
                  publicShare: v.partial(v.object({ isEnabled: v.boolean() })),
                  security: v.partial(v.object({ allowedOrigins: v.array(v.string()) })),
                }),
              ),
              icon: v.union([v.string(), v.null()]),
              folderId: v.union([v.string(), v.null()]),
              resultsTablePreferences: v.optional(
                v.union([
                  v.object({
                    columnsOrder: v.array(v.string()),
                    columnsVisibility: v.record(v.string(), v.boolean()),
                    columnsWidth: v.record(v.string(), v.number()),
                  }),
                  v.null(),
                ]),
              ),
              selectedThemeTemplateId: v.optional(v.union([v.string(), v.null()])),
              workspaceId: v.optional(v.string()),
              id: v.optional(v.string()),
            }),
            v.object({
              version: v.picklist(['3', '4', '5']),
              name: v.string(),
              events: v.null(),
              groups: v.array(
                v.object({
                  id: v.string(),
                  title: v.string(),
                  graphCoordinates: v.object({ x: v.number(), y: v.number() }),
                  blocks: v.array(
                    v.union([
                      StartSchema,
                      v.union([TextSchema, ImageSchema, VideoSchema, EmbedSchema, AudioSchema]),
                      v.union([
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
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('choice input'),
                          items: v.array(
                            v.partial(
                              v.object({
                                id: v.any(),
                                blockId: v.any(),
                                outgoingEdgeId: v.any(),
                                content: v.any(),
                                value: v.any(),
                                displayCondition: v.any(),
                              }),
                            ),
                          ),
                          options: v.optional(
                            v.partial(
                              v.object({
                                variableId: v.string(),
                                isMultipleChoice: v.boolean(),
                                buttonLabel: v.string(),
                                dynamicVariableId: v.string(),
                                isSearchable: v.boolean(),
                                searchInputPlaceholder: v.string(),
                                areInitialSearchButtonsVisible: v.boolean(),
                              }),
                            ),
                          ),
                        }),
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('file input'),
                          options: v.optional(
                            v.partial(
                              v.object({
                                variableId: v.string(),
                                isRequired: v.boolean(),
                                isMultipleAllowed: v.boolean(),
                                labels: v.partial(
                                  v.object({
                                    placeholder: v.any(),
                                    button: v.any(),
                                    clear: v.any(),
                                    skip: v.any(),
                                    success: v.any(),
                                  }),
                                ),
                                allowedFileTypes: v.partial(
                                  v.object({ isEnabled: v.any(), types: v.any() }),
                                ),
                                capture: v.picklist(['environment', 'user']),
                                sizeLimit: v.number(),
                                visibility: v.picklist(['Auto', 'Public', 'Private']),
                              }),
                            ),
                          ),
                        }),
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('picture choice input'),
                          items: v.array(
                            v.partial(
                              v.object({
                                id: v.any(),
                                blockId: v.any(),
                                outgoingEdgeId: v.any(),
                                pictureSrc: v.any(),
                                title: v.any(),
                                description: v.any(),
                                value: v.any(),
                                displayCondition: v.any(),
                              }),
                            ),
                          ),
                          options: v.optional(
                            v.partial(
                              v.object({
                                variableId: v.string(),
                                isMultipleChoice: v.boolean(),
                                isSearchable: v.boolean(),
                                buttonLabel: v.string(),
                                searchInputPlaceholder: v.string(),
                                dynamicItems: v.partial(
                                  v.object({
                                    isEnabled: v.any(),
                                    titlesVariableId: v.any(),
                                    descriptionsVariableId: v.any(),
                                    pictureSrcsVariableId: v.any(),
                                  }),
                                ),
                              }),
                            ),
                          ),
                        }),
                      ]),
                      v.union([
                        CodeSchema,
                        RedirectSchema,
                        SetVariableSchema,
                        TypebotLinkSchema,
                        WaitSchema,
                        JumpSchema,
                        ReturnSchema,
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('Condition'),
                          items: v.array(
                            v.partial(
                              v.object({
                                id: v.any(),
                                blockId: v.any(),
                                outgoingEdgeId: v.any(),
                                content: v.any(),
                              }),
                            ),
                          ),
                          options: v.optional(
                            v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
                          ),
                        }),
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('AB test'),
                          items: v.tuple([
                            v.partial(
                              v.object({
                                id: v.any(),
                                blockId: v.any(),
                                outgoingEdgeId: v.any(),
                                path: v.any(),
                              }),
                            ),
                            v.partial(
                              v.object({
                                id: v.any(),
                                blockId: v.any(),
                                outgoingEdgeId: v.any(),
                                path: v.any(),
                              }),
                            ),
                          ]),
                          options: v.optional(
                            v.partial(
                              v.object({
                                aPercent: v.pipe(v.number(), v.minValue(0), v.maxValue(100)),
                              }),
                            ),
                          ),
                        }),
                      ]),
                      v.union([
                        ChatwootSchema,
                        GoogleAnalyticsSchema,
                        OpenaiSchema,
                        EmailSchema,
                        PixelSchema,
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('Google Sheets'),
                          options: v.optional(
                            v.union([
                              v.partial(
                                v.object({
                                  credentialsId: v.any(),
                                  sheetId: v.any(),
                                  spreadsheetId: v.any(),
                                  action: v.any(),
                                  referenceCell: v.any(),
                                  filter: v.any(),
                                  cellsToExtract: v.any(),
                                  totalRowsToExtract: v.any(),
                                }),
                              ),
                              InsertARowSchema,
                              v.partial(
                                v.object({
                                  credentialsId: v.any(),
                                  sheetId: v.any(),
                                  spreadsheetId: v.any(),
                                  action: v.any(),
                                  cellsToUpsert: v.any(),
                                  referenceCell: v.any(),
                                  filter: v.any(),
                                }),
                              ),
                              v.partial(
                                v.object({
                                  credentialsId: v.any(),
                                  sheetId: v.any(),
                                  spreadsheetId: v.any(),
                                  action: v.any(),
                                }),
                              ),
                            ]),
                          ),
                        }),
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('Make.com'),
                          options: v.optional(
                            v.partial(
                              v.object({
                                variablesForTest: v.array(v.any()),
                                responseVariableMapping: v.array(v.any()),
                                isCustomBody: v.boolean(),
                                isExecutedOnClient: v.boolean(),
                                webhook: v.partial(
                                  v.object({
                                    id: v.any(),
                                    queryParams: v.any(),
                                    headers: v.any(),
                                    method: v.any(),
                                    url: v.any(),
                                    body: v.any(),
                                  }),
                                ),
                                timeout: v.pipe(v.number(), v.minValue(1), v.maxValue(120)),
                                proxyCredentialsId: v.string(),
                              }),
                            ),
                          ),
                          webhookId: v.optional(v.string()),
                        }),
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('Pabbly'),
                          options: v.optional(
                            v.partial(
                              v.object({
                                variablesForTest: v.array(v.any()),
                                responseVariableMapping: v.array(v.any()),
                                isCustomBody: v.boolean(),
                                isExecutedOnClient: v.boolean(),
                                webhook: v.partial(
                                  v.object({
                                    id: v.any(),
                                    queryParams: v.any(),
                                    headers: v.any(),
                                    method: v.any(),
                                    url: v.any(),
                                    body: v.any(),
                                  }),
                                ),
                                timeout: v.pipe(v.number(), v.minValue(1), v.maxValue(120)),
                                proxyCredentialsId: v.string(),
                              }),
                            ),
                          ),
                          webhookId: v.optional(v.string()),
                        }),
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.pipe(
                            v.literal('Webhook'),
                            v.description('Legacy name for HTTP Request block'),
                          ),
                          options: v.optional(
                            v.partial(
                              v.object({
                                variablesForTest: v.array(v.any()),
                                responseVariableMapping: v.array(v.any()),
                                isCustomBody: v.boolean(),
                                isExecutedOnClient: v.boolean(),
                                webhook: v.partial(
                                  v.object({
                                    id: v.any(),
                                    queryParams: v.any(),
                                    headers: v.any(),
                                    method: v.any(),
                                    url: v.any(),
                                    body: v.any(),
                                  }),
                                ),
                                timeout: v.pipe(v.number(), v.minValue(1), v.maxValue(120)),
                                proxyCredentialsId: v.string(),
                              }),
                            ),
                          ),
                          webhookId: v.optional(v.string()),
                        }),
                        v.object({
                          id: v.string(),
                          outgoingEdgeId: v.optional(v.string()),
                          type: v.literal('Zapier'),
                          options: v.optional(
                            v.partial(
                              v.object({
                                variablesForTest: v.array(v.any()),
                                responseVariableMapping: v.array(v.any()),
                                isCustomBody: v.boolean(),
                                isExecutedOnClient: v.boolean(),
                                webhook: v.partial(
                                  v.object({
                                    id: v.any(),
                                    queryParams: v.any(),
                                    headers: v.any(),
                                    method: v.any(),
                                    url: v.any(),
                                    body: v.any(),
                                  }),
                                ),
                                timeout: v.pipe(v.number(), v.minValue(1), v.maxValue(120)),
                                proxyCredentialsId: v.string(),
                              }),
                            ),
                          ),
                          webhookId: v.optional(v.string()),
                        }),
                      ]),
                    ]),
                  ),
                }),
              ),
              edges: v.array(
                v.object({
                  id: v.string(),
                  from: v.union([
                    v.object({
                      blockId: v.string(),
                      itemId: v.optional(v.string()),
                      pathId: v.optional(v.string()),
                    }),
                    v.object({ eventId: v.string() }),
                  ]),
                  to: v.object({ groupId: v.string(), blockId: v.optional(v.string()) }),
                }),
              ),
              variables: v.array(
                v.object({
                  id: v.string(),
                  name: v.string(),
                  isSessionVariable: v.optional(v.boolean()),
                  value: v.optional(
                    v.union([
                      v.union([v.string(), v.array(v.union([v.string(), v.null()]))]),
                      v.null(),
                    ]),
                  ),
                }),
              ),
              theme: v.partial(
                v.object({
                  general: v.partial(
                    v.object({
                      font: v.union([
                        v.string(),
                        v.union([
                          GoogleSchema,
                          v.object({
                            type: v.literal('Custom'),
                            family: v.optional(v.string()),
                            css: v.optional(v.string()),
                            url: v.optional(
                              v.pipe(v.string(), v.description('Deprecated, use `css` instead')),
                            ),
                          }),
                        ]),
                      ]),
                      background: v.partial(
                        v.object({
                          type: v.picklist(['Color', 'Image', 'None']),
                          content: v.string(),
                        }),
                      ),
                      progressBar: v.partial(
                        v.object({
                          isEnabled: v.boolean(),
                          color: v.string(),
                          backgroundColor: v.string(),
                          placement: v.picklist(['Top', 'Bottom']),
                          thickness: v.number(),
                          position: v.picklist(['fixed', 'absolute']),
                        }),
                      ),
                    }),
                  ),
                  chat: v.partial(
                    v.object({
                      container: v.partial(
                        v.object({
                          maxWidth: v.string(),
                          maxHeight: v.string(),
                          backgroundColor: v.string(),
                          color: v.string(),
                          blur: v.number(),
                          opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                          shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          border: v.partial(
                            v.object({
                              thickness: v.number(),
                              color: v.string(),
                              roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                              customRoundeness: v.number(),
                              opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                            }),
                          ),
                        }),
                      ),
                      hostAvatar: v.partial(v.object({ isEnabled: v.boolean(), url: v.string() })),
                      guestAvatar: v.partial(v.object({ isEnabled: v.boolean(), url: v.string() })),
                      hostBubbles: v.partial(
                        v.object({
                          backgroundColor: v.string(),
                          color: v.string(),
                          blur: v.number(),
                          opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                          shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          border: v.partial(
                            v.object({
                              thickness: v.number(),
                              color: v.string(),
                              roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                              customRoundeness: v.number(),
                              opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                            }),
                          ),
                        }),
                      ),
                      guestBubbles: v.partial(
                        v.object({
                          backgroundColor: v.string(),
                          color: v.string(),
                          blur: v.number(),
                          opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                          shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          border: v.partial(
                            v.object({
                              thickness: v.number(),
                              color: v.string(),
                              roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                              customRoundeness: v.number(),
                              opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                            }),
                          ),
                        }),
                      ),
                      buttons: v.partial(
                        v.object({
                          backgroundColor: v.string(),
                          color: v.string(),
                          blur: v.number(),
                          opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                          shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          border: v.partial(
                            v.object({
                              thickness: v.number(),
                              color: v.string(),
                              roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                              customRoundeness: v.number(),
                              opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                            }),
                          ),
                        }),
                      ),
                      inputs: v.partial(
                        v.object({
                          backgroundColor: v.string(),
                          color: v.string(),
                          blur: v.number(),
                          opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                          shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                          border: v.partial(
                            v.object({
                              thickness: v.number(),
                              color: v.string(),
                              roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                              customRoundeness: v.number(),
                              opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                            }),
                          ),
                          placeholderColor: v.string(),
                        }),
                      ),
                      roundness: v.pipe(
                        v.picklist(['none', 'medium', 'large']),
                        v.description('Deprecated, use `container.border.roundeness` instead'),
                      ),
                      buttonsInput: v.partial(
                        v.object({ layout: v.picklist(['wrap', 'vertical']) }),
                      ),
                    }),
                  ),
                  customCss: v.string(),
                }),
              ),
              settings: v.partial(
                v.object({
                  general: v.partial(
                    v.object({
                      isBrandingEnabled: v.boolean(),
                      isTypingEmulationEnabled: v.boolean(),
                      isInputPrefillEnabled: v.boolean(),
                      isHideQueryParamsEnabled: v.boolean(),
                      isNewResultOnRefreshEnabled: v.boolean(),
                      rememberUser: v.partial(
                        v.object({
                          isEnabled: v.boolean(),
                          storage: v.picklist(['session', 'local']),
                        }),
                      ),
                      systemMessages: v.partial(
                        v.object({
                          invalidMessage: v.string(),
                          botClosed: v.string(),
                          networkErrorTitle: v.string(),
                          networkErrorMessage: v.string(),
                          popupBlockedTitle: v.string(),
                          popupBlockedDescription: v.string(),
                          popupBlockedButtonLabel: v.string(),
                          fileUploadError: v.string(),
                          fileUploadSizeError: v.string(),
                          whatsAppPictureChoiceSelectLabel: v.string(),
                        }),
                      ),
                    }),
                  ),
                  typingEmulation: v.partial(
                    v.object({
                      enabled: v.boolean(),
                      speed: v.number(),
                      maxDelay: v.number(),
                      delayBetweenBubbles: v.pipe(v.number(), v.minValue(0), v.maxValue(5)),
                      isDisabledOnFirstMessage: v.boolean(),
                    }),
                  ),
                  metadata: v.partial(
                    v.object({
                      title: v.string(),
                      description: v.string(),
                      imageUrl: v.string(),
                      favIconUrl: v.string(),
                      customHeadCode: v.string(),
                      googleTagManagerId: v.string(),
                      allowIndexing: v.boolean(),
                    }),
                  ),
                  whatsApp: v.partial(
                    v.object({
                      isEnabled: v.boolean(),
                      startCondition: v.object({
                        logicalOperator: v.optional(v.picklist(['OR', 'AND'])),
                        comparisons: v.array(
                          v.object({
                            id: v.string(),
                            comparisonOperator: v.optional(
                              v.picklist([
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
                            value: v.optional(v.string()),
                          }),
                        ),
                      }),
                      sessionExpiryTimeout: v.pipe(
                        v.pipe(v.number(), v.minValue(0.01), v.maxValue(48)),
                        v.description('Expiration delay in hours after latest interaction'),
                      ),
                      errorAndMarketingStatusWebhookForwardUrl: v.pipe(v.string(), v.url()),
                      isWebhookForwardingEnabled: v.boolean(),
                      webhookForwardingEventTypes: v.array(
                        v.picklist(['all', 'errorStatuses', 'marketingStatuses']),
                      ),
                    }),
                  ),
                  publicShare: v.partial(v.object({ isEnabled: v.boolean() })),
                  security: v.partial(v.object({ allowedOrigins: v.array(v.string()) })),
                }),
              ),
              icon: v.union([v.string(), v.null()]),
              folderId: v.union([v.string(), v.null()]),
              resultsTablePreferences: v.optional(
                v.union([
                  v.object({
                    columnsOrder: v.array(v.string()),
                    columnsVisibility: v.record(v.string(), v.boolean()),
                    columnsWidth: v.record(v.string(), v.number()),
                  }),
                  v.null(),
                ]),
              ),
              selectedThemeTemplateId: v.optional(v.union([v.string(), v.null()])),
              workspaceId: v.optional(v.string()),
              id: v.optional(v.string()),
            }),
          ]),
        ),
        templateSlug: v.optional(v.string()),
        folderId: v.optional(v.union([v.string(), v.null()])),
        fromTemplate: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        typebot: v.object({
          version: v.picklist(['6', '6.1']),
          id: v.string(),
          name: v.string(),
          events: v.tuple([
            v.object({
              id: v.string(),
              outgoingEdgeId: v.optional(v.string()),
              graphCoordinates: v.object({ x: v.number(), y: v.number() }),
              type: v.literal('start'),
            }),
          ]),
          groups: v.array(
            v.object({
              id: v.string(),
              title: v.string(),
              graphCoordinates: v.object({ x: v.number(), y: v.number() }),
              blocks: v.array(
                v.union([
                  StartSchema,
                  v.union([
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('text'),
                      content: v.optional(
                        v.partial(
                          v.object({
                            html: v.string(),
                            richText: v.array(v.union([v.any(), v.null()])),
                            plainText: v.string(),
                          }),
                        ),
                      ),
                    }),
                    ImageSchema,
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('video'),
                      content: v.optional(
                        v.partial(
                          v.object({
                            url: v.string(),
                            id: v.string(),
                            type: v.picklist(['url', 'youtube', 'vimeo', 'tiktok', 'gumlet']),
                            height: v.any(),
                            aspectRatio: v.string(),
                            maxWidth: v.string(),
                            queryParamsStr: v.string(),
                            areControlsDisplayed: v.boolean(),
                            isAutoplayEnabled: v.boolean(),
                          }),
                        ),
                      ),
                    }),
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('embed'),
                      content: v.optional(
                        v.partial(
                          v.object({
                            url: v.string(),
                            height: v.any(),
                            waitForEvent: v.partial(
                              v.object({
                                isEnabled: v.boolean(),
                                name: v.string(),
                                saveDataInVariableId: v.string(),
                              }),
                            ),
                          }),
                        ),
                      ),
                    }),
                    AudioSchema,
                  ]),
                  v.union([
                    TextInputSchema,
                    EmailInputSchema,
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('number input'),
                      options: v.optional(
                        v.partial(
                          v.object({
                            variableId: v.string(),
                            labels: v.partial(
                              v.object({ placeholder: v.string(), button: v.string() }),
                            ),
                            min: v.any(),
                            max: v.any(),
                            step: v.any(),
                            locale: v.pipe(v.string(), v.regex(/^[a-z]{2}(-[A-Z]{2})?$/)),
                            style: v.picklist(['decimal', 'currency', 'percent', 'unit']),
                            currency: v.string(),
                            unit: v.picklist([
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
                          }),
                        ),
                      ),
                    }),
                    UrlInputSchema,
                    PhoneNumberInputSchema,
                    DateInputSchema,
                    TimeInputSchema,
                    PaymentInputSchema,
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('rating input'),
                      options: v.optional(
                        v.partial(
                          v.object({
                            variableId: v.string(),
                            buttonType: v.union([v.literal('Icons'), v.literal('Numbers')]),
                            length: v.number(),
                            startsAt: v.any(),
                            labels: v.partial(
                              v.object({ left: v.string(), right: v.string(), button: v.string() }),
                            ),
                            customIcon: v.partial(
                              v.object({ isEnabled: v.boolean(), svg: v.string() }),
                            ),
                            isOneClickSubmitEnabled: v.boolean(),
                          }),
                        ),
                      ),
                    }),
                    CardsSchema,
                    ChoiceInputSchema,
                    FileInputSchema,
                    PictureChoiceInputSchema,
                  ]),
                  v.union([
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
                  v.union([
                    ChatwootSchema,
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('Google Analytics'),
                      options: v.optional(
                        v.partial(
                          v.object({
                            trackingId: v.string(),
                            category: v.string(),
                            action: v.string(),
                            label: v.string(),
                            value: v.any(),
                            sendTo: v.string(),
                          }),
                        ),
                      ),
                    }),
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('OpenAI'),
                      options: v.optional(
                        v.union([
                          v.partial(
                            v.object({
                              task: v.custom<unknown>(
                                (input) => !v.safeParse(v.any(), input).success,
                              ),
                              credentialsId: v.string(),
                              baseUrl: v.string(),
                              apiVersion: v.string(),
                            }),
                          ),
                          v.object({
                            task: v.literal('Create chat completion'),
                            model: v.optional(v.string()),
                            messages: v.optional(v.array(v.union([v.any(), v.null()]))),
                            advancedSettings: v.optional(
                              v.partial(v.object({ temperature: v.any() })),
                            ),
                            responseMapping: v.optional(v.array(v.union([v.any(), v.null()]))),
                            credentialsId: v.optional(v.string()),
                            baseUrl: v.optional(v.string()),
                            apiVersion: v.optional(v.string()),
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
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.pipe(
                        v.literal('Webhook'),
                        v.description('Legacy name for HTTP Request block'),
                      ),
                      options: v.optional(
                        v.partial(
                          v.object({
                            variablesForTest: v.array(
                              v.partial(
                                v.object({ id: v.any(), variableId: v.any(), value: v.any() }),
                              ),
                            ),
                            responseVariableMapping: v.array(
                              v.partial(
                                v.object({ id: v.any(), variableId: v.any(), bodyPath: v.any() }),
                              ),
                            ),
                            isCustomBody: v.boolean(),
                            isExecutedOnClient: v.boolean(),
                            webhook: v.partial(
                              v.object({
                                queryParams: v.array(v.union([v.any(), v.null()])),
                                headers: v.array(v.union([v.any(), v.null()])),
                                method: v.picklist([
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
                                url: v.string(),
                                body: v.string(),
                              }),
                            ),
                            timeout: v.pipe(v.number(), v.minValue(1), v.maxValue(120)),
                            proxyCredentialsId: v.string(),
                          }),
                        ),
                      ),
                    }),
                    ZapierSchema,
                  ]),
                  v.union([
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('openai'),
                      options: v.optional(
                        v.union([
                          v.partial(
                            v.object({
                              baseUrl: v.string(),
                              apiVersion: v.string(),
                              credentialsId: v.string(),
                              action: v.custom<unknown>(
                                (input) => !v.safeParse(v.any(), input).success,
                              ),
                            }),
                          ),
                          v.object({
                            baseUrl: v.optional(v.string()),
                            apiVersion: v.optional(v.string()),
                            credentialsId: v.optional(v.string()),
                            action: v.literal('Create chat completion'),
                            model: v.optional(v.string()),
                            messages: v.optional(v.array(v.union([v.any(), v.null()]))),
                            tools: v.optional(v.array(v.union([v.any(), v.null()]))),
                            temperature: v.optional(v.any()),
                            responseMapping: v.optional(v.array(v.union([v.any(), v.null()]))),
                          }),
                          AskAssistantSchema,
                          v.object({
                            baseUrl: v.optional(v.string()),
                            apiVersion: v.optional(v.string()),
                            credentialsId: v.optional(v.string()),
                            action: v.literal('Ask Model'),
                            model: v.optional(v.string()),
                            message: v.optional(v.string()),
                            instructions: v.optional(v.string()),
                            responseIdVariableId: v.optional(v.string()),
                            fileSearchVectorStoreIds: v.optional(
                              v.array(v.union([v.any(), v.null()])),
                            ),
                            fileSearchMaxNumResults: v.optional(v.any()),
                            fileSearchScoreThreshold: v.optional(v.any()),
                            webSearchEnabled: v.optional(v.boolean()),
                            codeInterpreterEnabled: v.optional(v.boolean()),
                            functions: v.optional(v.array(v.union([v.any(), v.null()]))),
                            temperature: v.optional(v.any()),
                            responseMapping: v.optional(v.array(v.union([v.any(), v.null()]))),
                          }),
                          v.object({
                            baseUrl: v.optional(v.string()),
                            apiVersion: v.optional(v.string()),
                            credentialsId: v.optional(v.string()),
                            action: v.literal('Generate variables'),
                            model: v.optional(v.string()),
                            prompt: v.optional(v.string()),
                            variablesToExtract: v.optional(v.array(v.union([v.any(), v.null()]))),
                          }),
                          v.object({
                            baseUrl: v.optional(v.string()),
                            apiVersion: v.optional(v.string()),
                            credentialsId: v.optional(v.string()),
                            action: v.literal('Create speech'),
                            model: v.optional(v.string()),
                            input: v.optional(v.string()),
                            instructions: v.optional(v.string()),
                            voice: v.optional(
                              v.picklist(['alloy', 'echo', 'fable', 'onyx', 'nova', 'shimmer']),
                            ),
                            saveUrlInVariableId: v.optional(v.string()),
                          }),
                          CreateTranscriptionSchema,
                        ]),
                      ),
                    }),
                    CalComSchema,
                    ChatNodeSchema,
                    QrCodeSchema,
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('dify-ai'),
                      options: v.optional(
                        v.union([
                          v.partial(
                            v.object({
                              credentialsId: v.string(),
                              action: v.custom<unknown>(
                                (input) => !v.safeParse(v.any(), input).success,
                              ),
                            }),
                          ),
                          v.object({
                            credentialsId: v.optional(v.string()),
                            action: v.literal('Create Chat Message'),
                            query: v.optional(v.string()),
                            conversationVariableId: v.optional(v.string()),
                            user: v.optional(v.string()),
                            inputs: v.optional(v.array(v.union([v.any(), v.null()]))),
                            responseMapping: v.optional(v.any()),
                          }),
                          QueryKnowledgeBaseSchema,
                        ]),
                      ),
                    }),
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('mistral'),
                      options: v.optional(
                        v.union([
                          v.partial(
                            v.object({
                              credentialsId: v.string(),
                              action: v.custom<unknown>(
                                (input) => !v.safeParse(v.any(), input).success,
                              ),
                            }),
                          ),
                          v.object({
                            credentialsId: v.optional(v.string()),
                            action: v.literal('Create chat completion'),
                            model: v.optional(v.string()),
                            messages: v.optional(v.array(v.union([v.any(), v.null()]))),
                            tools: v.optional(v.array(v.union([v.any(), v.null()]))),
                            temperature: v.optional(v.any()),
                            responseMapping: v.optional(v.array(v.union([v.any(), v.null()]))),
                          }),
                          v.object({
                            credentialsId: v.optional(v.string()),
                            action: v.literal('Generate variables'),
                            model: v.optional(v.string()),
                            prompt: v.optional(v.string()),
                            variablesToExtract: v.optional(v.array(v.union([v.any(), v.null()]))),
                          }),
                        ]),
                      ),
                    }),
                    ElevenlabsSchema,
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('anthropic'),
                      options: v.optional(
                        v.union([
                          v.partial(
                            v.object({
                              credentialsId: v.string(),
                              action: v.custom<unknown>(
                                (input) => !v.safeParse(v.any(), input).success,
                              ),
                            }),
                          ),
                          v.object({
                            credentialsId: v.optional(v.string()),
                            action: v.literal('Create Chat Message'),
                            model: v.optional(v.string()),
                            messages: v.optional(v.array(v.union([v.any(), v.null()]))),
                            tools: v.optional(v.array(v.union([v.any(), v.null()]))),
                            systemMessage: v.optional(v.string()),
                            temperature: v.optional(v.any()),
                            maxTokens: v.optional(v.any()),
                            responseMapping: v.optional(v.array(v.union([v.any(), v.null()]))),
                          }),
                          v.object({
                            credentialsId: v.optional(v.string()),
                            action: v.literal('Generate variables'),
                            model: v.optional(v.string()),
                            prompt: v.optional(v.string()),
                            variablesToExtract: v.optional(v.array(v.union([v.any(), v.null()]))),
                          }),
                        ]),
                      ),
                    }),
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('together-ai'),
                      options: v.optional(
                        v.union([
                          v.partial(
                            v.object({
                              credentialsId: v.string(),
                              action: v.custom<unknown>(
                                (input) => !v.safeParse(v.any(), input).success,
                              ),
                            }),
                          ),
                          v.object({
                            credentialsId: v.optional(v.string()),
                            action: v.literal('Create chat completion'),
                            model: v.optional(v.string()),
                            messages: v.optional(v.array(v.union([v.any(), v.null()]))),
                            tools: v.optional(v.array(v.union([v.any(), v.null()]))),
                            temperature: v.optional(v.any()),
                            responseMapping: v.optional(v.array(v.union([v.any(), v.null()]))),
                          }),
                        ]),
                      ),
                    }),
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('open-router'),
                      options: v.optional(
                        v.union([
                          v.partial(
                            v.object({
                              credentialsId: v.string(),
                              action: v.custom<unknown>(
                                (input) => !v.safeParse(v.any(), input).success,
                              ),
                            }),
                          ),
                          v.object({
                            credentialsId: v.optional(v.string()),
                            action: v.literal('Create chat completion'),
                            model: v.optional(v.string()),
                            messages: v.optional(v.array(v.union([v.any(), v.null()]))),
                            tools: v.optional(v.array(v.union([v.any(), v.null()]))),
                            temperature: v.optional(v.any()),
                            responseMapping: v.optional(v.array(v.union([v.any(), v.null()]))),
                          }),
                        ]),
                      ),
                    }),
                    NocodbSchema,
                    SegmentSchema,
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('groq'),
                      options: v.optional(
                        v.union([
                          v.partial(
                            v.object({
                              credentialsId: v.string(),
                              action: v.custom<unknown>(
                                (input) => !v.safeParse(v.any(), input).success,
                              ),
                            }),
                          ),
                          v.object({
                            credentialsId: v.optional(v.string()),
                            action: v.literal('Create chat completion'),
                            model: v.optional(v.string()),
                            messages: v.optional(v.array(v.union([v.any(), v.null()]))),
                            tools: v.optional(v.array(v.union([v.any(), v.null()]))),
                            temperature: v.optional(v.any()),
                            responseMapping: v.optional(v.array(v.union([v.any(), v.null()]))),
                          }),
                        ]),
                      ),
                    }),
                    ZendeskSchema,
                    PosthogSchema,
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('perplexity'),
                      options: v.optional(
                        v.union([
                          v.partial(
                            v.object({
                              credentialsId: v.string(),
                              action: v.custom<unknown>(
                                (input) => !v.safeParse(v.any(), input).success,
                              ),
                            }),
                          ),
                          v.object({
                            credentialsId: v.optional(v.string()),
                            action: v.literal('Create chat completion'),
                            model: v.optional(v.string()),
                            messages: v.optional(v.array(v.union([v.any(), v.null()]))),
                            tools: v.optional(v.array(v.union([v.any(), v.null()]))),
                            temperature: v.optional(v.any()),
                            responseMapping: v.optional(v.array(v.union([v.any(), v.null()]))),
                          }),
                        ]),
                      ),
                    }),
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('deepseek'),
                      options: v.optional(
                        v.union([
                          v.partial(
                            v.object({
                              credentialsId: v.string(),
                              action: v.custom<unknown>(
                                (input) => !v.safeParse(v.any(), input).success,
                              ),
                            }),
                          ),
                          v.object({
                            credentialsId: v.optional(v.string()),
                            action: v.literal('Create chat completion'),
                            model: v.optional(v.string()),
                            messages: v.optional(v.array(v.union([v.any(), v.null()]))),
                            tools: v.optional(v.array(v.union([v.any(), v.null()]))),
                            temperature: v.optional(v.any()),
                            responseMapping: v.optional(v.array(v.union([v.any(), v.null()]))),
                          }),
                        ]),
                      ),
                    }),
                    v.object({
                      id: v.string(),
                      outgoingEdgeId: v.optional(v.string()),
                      type: v.literal('blink'),
                      options: v.optional(
                        v.union([
                          v.partial(
                            v.object({
                              credentialsId: v.string(),
                              action: v.custom<unknown>(
                                (input) => !v.safeParse(v.any(), input).success,
                              ),
                            }),
                          ),
                          GetUsersSchema,
                          v.object({
                            credentialsId: v.optional(v.string()),
                            action: v.literal('Send Feed Event'),
                            categoryId: v.optional(v.string()),
                            ribbonColor: v.optional(v.string()),
                            sections: v.optional(v.array(v.union([v.any(), v.null()]))),
                            allowComments: v.optional(v.boolean()),
                            allowReactions: v.optional(v.boolean()),
                            userIds: v.optional(v.array(v.union([v.any(), v.null()]))),
                            groupIds: v.optional(v.array(v.union([v.any(), v.null()]))),
                            pushNotification: v.optional(
                              v.partial(v.object({ title: v.any(), text: v.any() })),
                            ),
                            responseMapping: v.optional(v.array(v.union([v.any(), v.null()]))),
                          }),
                          SendChatMessageSchema,
                          v.object({
                            credentialsId: v.optional(v.string()),
                            action: v.literal('Redirect'),
                            url: v.optional(v.string()),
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
          edges: v.array(
            v.object({
              id: v.string(),
              from: v.union([
                v.object({
                  blockId: v.string(),
                  itemId: v.optional(v.string()),
                  pathId: v.optional(v.string()),
                }),
                v.object({ eventId: v.string() }),
              ]),
              to: v.object({ groupId: v.string(), blockId: v.optional(v.string()) }),
            }),
          ),
          variables: v.array(
            v.object({
              id: v.string(),
              name: v.string(),
              isSessionVariable: v.optional(v.boolean()),
              value: v.optional(
                v.union([
                  v.union([v.string(), v.array(v.union([v.string(), v.null()]))]),
                  v.null(),
                ]),
              ),
            }),
          ),
          theme: v.partial(
            v.object({
              general: v.partial(
                v.object({
                  font: v.union([
                    v.string(),
                    v.union([
                      GoogleSchema,
                      v.object({
                        type: v.literal('Custom'),
                        family: v.optional(v.string()),
                        css: v.optional(v.string()),
                        url: v.optional(
                          v.pipe(v.string(), v.description('Deprecated, use `css` instead')),
                        ),
                      }),
                    ]),
                  ]),
                  background: v.partial(
                    v.object({ type: v.picklist(['Color', 'Image', 'None']), content: v.string() }),
                  ),
                  progressBar: v.partial(
                    v.object({
                      isEnabled: v.boolean(),
                      color: v.string(),
                      backgroundColor: v.string(),
                      placement: v.picklist(['Top', 'Bottom']),
                      thickness: v.number(),
                      position: v.picklist(['fixed', 'absolute']),
                    }),
                  ),
                }),
              ),
              chat: v.partial(
                v.object({
                  container: v.partial(
                    v.object({
                      maxWidth: v.string(),
                      maxHeight: v.string(),
                      backgroundColor: v.string(),
                      color: v.string(),
                      blur: v.number(),
                      opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                      shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                      border: v.partial(
                        v.object({
                          thickness: v.number(),
                          color: v.string(),
                          roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                          customRoundeness: v.number(),
                          opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                        }),
                      ),
                    }),
                  ),
                  hostAvatar: v.partial(v.object({ isEnabled: v.boolean(), url: v.string() })),
                  guestAvatar: v.partial(v.object({ isEnabled: v.boolean(), url: v.string() })),
                  hostBubbles: v.partial(
                    v.object({
                      backgroundColor: v.string(),
                      color: v.string(),
                      blur: v.number(),
                      opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                      shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                      border: v.partial(
                        v.object({
                          thickness: v.number(),
                          color: v.string(),
                          roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                          customRoundeness: v.number(),
                          opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                        }),
                      ),
                    }),
                  ),
                  guestBubbles: v.partial(
                    v.object({
                      backgroundColor: v.string(),
                      color: v.string(),
                      blur: v.number(),
                      opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                      shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                      border: v.partial(
                        v.object({
                          thickness: v.number(),
                          color: v.string(),
                          roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                          customRoundeness: v.number(),
                          opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                        }),
                      ),
                    }),
                  ),
                  buttons: v.partial(
                    v.object({
                      backgroundColor: v.string(),
                      color: v.string(),
                      blur: v.number(),
                      opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                      shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                      border: v.partial(
                        v.object({
                          thickness: v.number(),
                          color: v.string(),
                          roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                          customRoundeness: v.number(),
                          opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                        }),
                      ),
                    }),
                  ),
                  inputs: v.partial(
                    v.object({
                      backgroundColor: v.string(),
                      color: v.string(),
                      blur: v.number(),
                      opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                      shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                      border: v.partial(
                        v.object({
                          thickness: v.number(),
                          color: v.string(),
                          roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                          customRoundeness: v.number(),
                          opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                        }),
                      ),
                      placeholderColor: v.string(),
                    }),
                  ),
                  roundness: v.pipe(
                    v.picklist(['none', 'medium', 'large']),
                    v.description('Deprecated, use `container.border.roundeness` instead'),
                  ),
                  buttonsInput: v.partial(v.object({ layout: v.picklist(['wrap', 'vertical']) })),
                }),
              ),
              customCss: v.string(),
            }),
          ),
          selectedThemeTemplateId: v.union([v.string(), v.null()]),
          settings: v.partial(
            v.object({
              general: v.partial(
                v.object({
                  isBrandingEnabled: v.boolean(),
                  isTypingEmulationEnabled: v.boolean(),
                  isInputPrefillEnabled: v.boolean(),
                  isHideQueryParamsEnabled: v.boolean(),
                  isNewResultOnRefreshEnabled: v.boolean(),
                  rememberUser: v.partial(
                    v.object({ isEnabled: v.boolean(), storage: v.picklist(['session', 'local']) }),
                  ),
                  systemMessages: v.partial(
                    v.object({
                      invalidMessage: v.string(),
                      botClosed: v.string(),
                      networkErrorTitle: v.string(),
                      networkErrorMessage: v.string(),
                      popupBlockedTitle: v.string(),
                      popupBlockedDescription: v.string(),
                      popupBlockedButtonLabel: v.string(),
                      fileUploadError: v.string(),
                      fileUploadSizeError: v.string(),
                      whatsAppPictureChoiceSelectLabel: v.string(),
                    }),
                  ),
                }),
              ),
              typingEmulation: v.partial(
                v.object({
                  enabled: v.boolean(),
                  speed: v.number(),
                  maxDelay: v.number(),
                  delayBetweenBubbles: v.pipe(v.number(), v.minValue(0), v.maxValue(5)),
                  isDisabledOnFirstMessage: v.boolean(),
                }),
              ),
              metadata: v.partial(
                v.object({
                  title: v.string(),
                  description: v.string(),
                  imageUrl: v.string(),
                  favIconUrl: v.string(),
                  customHeadCode: v.string(),
                  googleTagManagerId: v.string(),
                  allowIndexing: v.boolean(),
                }),
              ),
              whatsApp: v.any(),
              publicShare: v.partial(v.object({ isEnabled: v.boolean() })),
              security: v.partial(v.object({ allowedOrigins: v.array(v.string()) })),
            }),
          ),
          createdAt: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          updatedAt: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          icon: v.union([v.string(), v.null()]),
          folderId: v.union([v.string(), v.null()]),
          publicId: v.union([v.string(), v.null()]),
          customDomain: v.union([v.string(), v.null()]),
          workspaceId: v.pipe(v.string(), v.minCodePoints(1)),
          resultsTablePreferences: v.union([
            v.object({
              columnsOrder: v.array(v.string()),
              columnsVisibility: v.record(v.string(), v.boolean()),
              columnsWidth: v.record(v.string(), v.number()),
            }),
            v.null(),
          ]),
          isArchived: v.boolean(),
          isClosed: v.boolean(),
          whatsAppCredentialsId: v.union([v.string(), v.null()]),
          riskLevel: v.union([v.number(), v.null()]),
          spaceId: v.union([v.string(), v.null()]),
        }),
      }),
    ),
  getV1TypebotsTypebotIdWebhookBlocks: oc
    .route({
      method: 'GET',
      path: '/v1/typebots/{typebotId}/webhookBlocks',
      tags: ['HTTP request'],
      summary: 'List HTTP request blocks',
      description: 'Returns a list of all the HTTP request blocks that you can subscribe to.',
    })
    .input(v.object({ typebotId: v.string() }))
    .output(
      v.object({
        webhookBlocks: v.array(
          v.object({
            id: v.string(),
            type: v.picklist(['Webhook', 'Zapier', 'Make.com', 'Pabbly']),
            label: v.string(),
            url: v.optional(v.string()),
          }),
        ),
      }),
    ),
  getV1TypebotsTypebotIdWebhookBlocksBlockIdGetResultExample: oc
    .route({
      method: 'GET',
      path: '/v1/typebots/{typebotId}/webhookBlocks/{blockId}/getResultExample',
      tags: ['HTTP request'],
      summary: 'Get result example',
      description:
        'Returns "fake" result for http request block to help you anticipate how the webhook will behave.',
    })
    .input(v.object({ typebotId: v.string(), blockId: v.string() }))
    .output(
      v.object({
        resultExample: v.pipe(
          v.record(v.string(), v.any()),
          v.description('Can contain any fields.'),
        ),
      }),
    ),
  postV1TypebotsTypebotIdWebhookBlocksBlockIdSubscribe: oc
    .route({
      method: 'POST',
      path: '/v1/typebots/{typebotId}/webhookBlocks/{blockId}/subscribe',
      tags: ['HTTP request'],
      summary: 'Subscribe to HTTP request block',
    })
    .input(v.object({ typebotId: v.string(), blockId: v.string(), url: v.string() }))
    .output(v.object({ id: v.string(), url: v.union([v.string(), v.null()]) })),
  postV1TypebotsTypebotIdWebhookBlocksBlockIdUnsubscribe: oc
    .route({
      method: 'POST',
      path: '/v1/typebots/{typebotId}/webhookBlocks/{blockId}/unsubscribe',
      tags: ['HTTP request'],
      summary: 'Unsubscribe from HTTP request block',
    })
    .input(v.object({ typebotId: v.string(), blockId: v.string() }))
    .output(v.object({ id: v.string(), url: v.union([v.string(), v.null()]) })),
  getV1TypebotsTypebotIdResults: oc
    .route({
      method: 'GET',
      path: '/v1/typebots/{typebotId}/results',
      tags: ['Results'],
      summary: 'List results ordered by descending creation date',
    })
    .input(
      v.object({
        typebotId: v.pipe(
          v.string(),
          v.description("[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)"),
        ),
        limit: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number', minimum: 1, maximum: 500 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
                v.minValue(1),
                v.maxValue(500),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
        cursor: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        timeFilter: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.optional(
              v.picklist([
                'today',
                'last7Days',
                'last30Days',
                'monthToDate',
                'lastMonth',
                'yearToDate',
                'allTime',
              ]),
              'last7Days',
            ),
          ),
        ),
        timeZone: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.string(),
          ),
        ),
      }),
    )
    .output(
      v.object({
        results: v.array(
          v.object({
            id: v.string(),
            createdAt: v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            typebotId: v.string(),
            variables: v.array(
              v.object({
                id: v.string(),
                name: v.string(),
                isSessionVariable: v.optional(v.boolean()),
                value: v.union([v.string(), v.array(v.union([v.string(), v.null()]))]),
              }),
            ),
            isCompleted: v.boolean(),
            hasStarted: v.union([v.boolean(), v.null()]),
            isArchived: v.union([v.boolean(), v.null()]),
            lastChatSessionId: v.union([v.string(), v.null()]),
            answers: v.array(
              v.object({
                blockId: v.string(),
                content: v.string(),
                attachedFileUrls: v.optional(v.array(v.string())),
              }),
            ),
          }),
        ),
        nextCursor: v.optional(v.union([v.number(), v.null()])),
      }),
    ),
  deleteV1TypebotsTypebotIdResults: oc
    .route({
      method: 'DELETE',
      path: '/v1/typebots/{typebotId}/results',
      tags: ['Results'],
      summary: 'Delete results',
    })
    .input(
      v.object({
        typebotId: v.pipe(
          v.string(),
          v.description("[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)"),
        ),
        resultIds: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Comma separated list of ids. If not provided, all results will be deleted. ⚠️',
            ),
          ),
        ),
      }),
    )
    .output(
      v.union([
        v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
        v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
      ]),
    ),
  getV1TypebotsTypebotIdResultsResultId: oc
    .route({
      method: 'GET',
      path: '/v1/typebots/{typebotId}/results/{resultId}',
      tags: ['Results'],
      summary: 'Get result by id',
    })
    .input(
      v.object({
        typebotId: v.pipe(
          v.string(),
          v.description("[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)"),
        ),
        resultId: v.pipe(
          v.string(),
          v.description(
            'The `resultId` is returned by the /startChat endpoint or you can find it by listing results with `/results` endpoint',
          ),
        ),
      }),
    )
    .output(
      v.object({
        result: v.object({
          id: v.string(),
          createdAt: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          typebotId: v.string(),
          variables: v.array(
            v.object({
              id: v.string(),
              name: v.string(),
              isSessionVariable: v.optional(v.boolean()),
              value: v.union([v.string(), v.array(v.union([v.string(), v.null()]))]),
            }),
          ),
          isCompleted: v.boolean(),
          hasStarted: v.union([v.boolean(), v.null()]),
          isArchived: v.union([v.boolean(), v.null()]),
          lastChatSessionId: v.union([v.string(), v.null()]),
          answers: v.array(
            v.object({
              blockId: v.string(),
              content: v.string(),
              attachedFileUrls: v.optional(v.array(v.string())),
            }),
          ),
        }),
      }),
    ),
  getV1TypebotsTypebotIdResultsResultIdTranscript: oc
    .route({
      method: 'GET',
      path: '/v1/typebots/{typebotId}/results/{resultId}/transcript',
      tags: ['Results'],
      summary: 'Get result transcript',
    })
    .input(
      v.object({
        typebotId: v.pipe(
          v.string(),
          v.description("[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)"),
        ),
        resultId: v.pipe(
          v.string(),
          v.description(
            'The `resultId` is returned by the /startChat endpoint or you can find it by listing results with `/results` endpoint',
          ),
        ),
      }),
    )
    .output(
      v.object({
        transcript: v.array(
          v.object({
            role: v.picklist(['bot', 'user']),
            type: v.picklist(['text', 'image', 'video', 'audio']),
            text: v.optional(v.string()),
            image: v.optional(v.string()),
            video: v.optional(v.string()),
            audio: v.optional(v.string()),
          }),
        ),
      }),
    ),
  getV1TypebotsTypebotIdResultsResultIdLogs: oc
    .route({
      method: 'GET',
      path: '/v1/typebots/{typebotId}/results/{resultId}/logs',
      tags: ['Results'],
      summary: 'List result logs',
    })
    .input(
      v.object({
        typebotId: v.pipe(
          v.string(),
          v.description("[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)"),
        ),
        resultId: v.string(),
      }),
    )
    .output(
      v.object({
        logs: v.array(
          v.object({
            id: v.string(),
            createdAt: v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            resultId: v.string(),
            status: v.string(),
            description: v.string(),
            details: v.union([v.string(), v.null()]),
            context: v.union([v.string(), v.null()]),
          }),
        ),
      }),
    ),
  getTypebotsTypebotIdResultsResultIdBlocksBlockIdFileName: oc
    .route({
      method: 'GET',
      path: '/typebots/{typebotId}/results/{resultId}/blocks/{blockId}/{fileName}',
    })
    .input(
      v.object({
        typebotId: v.string(),
        resultId: v.string(),
        blockId: v.string(),
        fileName: v.string(),
      }),
    ),
  getV1ThemeTemplates: oc
    .route({
      method: 'GET',
      path: '/v1/themeTemplates',
      tags: ['Theme template'],
      summary: 'List theme templates',
    })
    .input(
      v.object({
        workspaceId: v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      }),
    )
    .output(
      v.object({
        themeTemplates: v.array(
          v.object({
            id: v.string(),
            name: v.string(),
            theme: v.partial(
              v.object({
                general: v.partial(
                  v.object({
                    font: v.union([
                      v.string(),
                      v.union([
                        GoogleSchema,
                        v.object({
                          type: v.literal('Custom'),
                          family: v.optional(v.string()),
                          css: v.optional(v.string()),
                          url: v.optional(
                            v.pipe(v.string(), v.description('Deprecated, use `css` instead')),
                          ),
                        }),
                      ]),
                    ]),
                    background: v.partial(
                      v.object({
                        type: v.picklist(['Color', 'Image', 'None']),
                        content: v.string(),
                      }),
                    ),
                    progressBar: v.partial(
                      v.object({
                        isEnabled: v.boolean(),
                        color: v.string(),
                        backgroundColor: v.string(),
                        placement: v.picklist(['Top', 'Bottom']),
                        thickness: v.number(),
                        position: v.picklist(['fixed', 'absolute']),
                      }),
                    ),
                  }),
                ),
                chat: v.partial(
                  v.object({
                    container: v.partial(
                      v.object({
                        maxWidth: v.string(),
                        maxHeight: v.string(),
                        backgroundColor: v.string(),
                        color: v.string(),
                        blur: v.number(),
                        opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                        shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                        border: v.partial(
                          v.object({
                            thickness: v.number(),
                            color: v.string(),
                            roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                            customRoundeness: v.number(),
                            opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                          }),
                        ),
                      }),
                    ),
                    hostAvatar: v.partial(v.object({ isEnabled: v.boolean(), url: v.string() })),
                    guestAvatar: v.partial(v.object({ isEnabled: v.boolean(), url: v.string() })),
                    hostBubbles: v.partial(
                      v.object({
                        backgroundColor: v.string(),
                        color: v.string(),
                        blur: v.number(),
                        opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                        shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                        border: v.partial(
                          v.object({
                            thickness: v.number(),
                            color: v.string(),
                            roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                            customRoundeness: v.number(),
                            opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                          }),
                        ),
                      }),
                    ),
                    guestBubbles: v.partial(
                      v.object({
                        backgroundColor: v.string(),
                        color: v.string(),
                        blur: v.number(),
                        opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                        shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                        border: v.partial(
                          v.object({
                            thickness: v.number(),
                            color: v.string(),
                            roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                            customRoundeness: v.number(),
                            opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                          }),
                        ),
                      }),
                    ),
                    buttons: v.partial(
                      v.object({
                        backgroundColor: v.string(),
                        color: v.string(),
                        blur: v.number(),
                        opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                        shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                        border: v.partial(
                          v.object({
                            thickness: v.number(),
                            color: v.string(),
                            roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                            customRoundeness: v.number(),
                            opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                          }),
                        ),
                      }),
                    ),
                    inputs: v.partial(
                      v.object({
                        backgroundColor: v.string(),
                        color: v.string(),
                        blur: v.number(),
                        opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                        shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                        border: v.partial(
                          v.object({
                            thickness: v.number(),
                            color: v.string(),
                            roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                            customRoundeness: v.number(),
                            opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                          }),
                        ),
                        placeholderColor: v.string(),
                      }),
                    ),
                    roundness: v.pipe(
                      v.picklist(['none', 'medium', 'large']),
                      v.description('Deprecated, use `container.border.roundeness` instead'),
                    ),
                    buttonsInput: v.partial(v.object({ layout: v.picklist(['wrap', 'vertical']) })),
                  }),
                ),
                customCss: v.string(),
              }),
            ),
          }),
        ),
      }),
    ),
  putV1ThemeTemplatesThemeTemplateId: oc
    .route({
      method: 'PUT',
      path: '/v1/themeTemplates/{themeTemplateId}',
      tags: ['Theme template'],
      summary: 'Save theme template',
    })
    .input(
      v.object({
        themeTemplateId: v.string(),
        workspaceId: v.string(),
        name: v.string(),
        theme: v.partial(
          v.object({
            general: v.partial(
              v.object({
                font: v.union([
                  v.string(),
                  v.union([
                    GoogleSchema,
                    v.object({
                      type: v.literal('Custom'),
                      family: v.optional(v.string()),
                      css: v.optional(v.string()),
                      url: v.optional(
                        v.pipe(v.string(), v.description('Deprecated, use `css` instead')),
                      ),
                    }),
                  ]),
                ]),
                background: v.partial(
                  v.object({ type: v.picklist(['Color', 'Image', 'None']), content: v.string() }),
                ),
                progressBar: v.partial(
                  v.object({
                    isEnabled: v.boolean(),
                    color: v.string(),
                    backgroundColor: v.string(),
                    placement: v.picklist(['Top', 'Bottom']),
                    thickness: v.number(),
                    position: v.picklist(['fixed', 'absolute']),
                  }),
                ),
              }),
            ),
            chat: v.partial(
              v.object({
                container: v.partial(
                  v.object({
                    maxWidth: v.string(),
                    maxHeight: v.string(),
                    backgroundColor: v.string(),
                    color: v.string(),
                    blur: v.number(),
                    opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                    shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                    border: v.partial(
                      v.object({
                        thickness: v.number(),
                        color: v.string(),
                        roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                        customRoundeness: v.number(),
                        opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                      }),
                    ),
                  }),
                ),
                hostAvatar: v.partial(v.object({ isEnabled: v.boolean(), url: v.string() })),
                guestAvatar: v.partial(v.object({ isEnabled: v.boolean(), url: v.string() })),
                hostBubbles: v.partial(
                  v.object({
                    backgroundColor: v.string(),
                    color: v.string(),
                    blur: v.number(),
                    opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                    shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                    border: v.partial(
                      v.object({
                        thickness: v.number(),
                        color: v.string(),
                        roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                        customRoundeness: v.number(),
                        opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                      }),
                    ),
                  }),
                ),
                guestBubbles: v.partial(
                  v.object({
                    backgroundColor: v.string(),
                    color: v.string(),
                    blur: v.number(),
                    opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                    shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                    border: v.partial(
                      v.object({
                        thickness: v.number(),
                        color: v.string(),
                        roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                        customRoundeness: v.number(),
                        opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                      }),
                    ),
                  }),
                ),
                buttons: v.partial(
                  v.object({
                    backgroundColor: v.string(),
                    color: v.string(),
                    blur: v.number(),
                    opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                    shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                    border: v.partial(
                      v.object({
                        thickness: v.number(),
                        color: v.string(),
                        roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                        customRoundeness: v.number(),
                        opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                      }),
                    ),
                  }),
                ),
                inputs: v.partial(
                  v.object({
                    backgroundColor: v.string(),
                    color: v.string(),
                    blur: v.number(),
                    opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                    shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                    border: v.partial(
                      v.object({
                        thickness: v.number(),
                        color: v.string(),
                        roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                        customRoundeness: v.number(),
                        opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                      }),
                    ),
                    placeholderColor: v.string(),
                  }),
                ),
                roundness: v.pipe(
                  v.picklist(['none', 'medium', 'large']),
                  v.description('Deprecated, use `container.border.roundeness` instead'),
                ),
                buttonsInput: v.partial(v.object({ layout: v.picklist(['wrap', 'vertical']) })),
              }),
            ),
            customCss: v.string(),
          }),
        ),
      }),
    )
    .output(
      v.object({
        themeTemplate: v.object({
          id: v.string(),
          name: v.string(),
          theme: v.partial(
            v.object({
              general: v.partial(
                v.object({
                  font: v.union([
                    v.string(),
                    v.union([
                      GoogleSchema,
                      v.object({
                        type: v.literal('Custom'),
                        family: v.optional(v.string()),
                        css: v.optional(v.string()),
                        url: v.optional(
                          v.pipe(v.string(), v.description('Deprecated, use `css` instead')),
                        ),
                      }),
                    ]),
                  ]),
                  background: v.partial(
                    v.object({ type: v.picklist(['Color', 'Image', 'None']), content: v.string() }),
                  ),
                  progressBar: v.partial(
                    v.object({
                      isEnabled: v.boolean(),
                      color: v.string(),
                      backgroundColor: v.string(),
                      placement: v.picklist(['Top', 'Bottom']),
                      thickness: v.number(),
                      position: v.picklist(['fixed', 'absolute']),
                    }),
                  ),
                }),
              ),
              chat: v.partial(
                v.object({
                  container: v.partial(
                    v.object({
                      maxWidth: v.string(),
                      maxHeight: v.string(),
                      backgroundColor: v.string(),
                      color: v.string(),
                      blur: v.number(),
                      opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                      shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                      border: v.partial(
                        v.object({
                          thickness: v.number(),
                          color: v.string(),
                          roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                          customRoundeness: v.number(),
                          opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                        }),
                      ),
                    }),
                  ),
                  hostAvatar: v.partial(v.object({ isEnabled: v.boolean(), url: v.string() })),
                  guestAvatar: v.partial(v.object({ isEnabled: v.boolean(), url: v.string() })),
                  hostBubbles: v.partial(
                    v.object({
                      backgroundColor: v.string(),
                      color: v.string(),
                      blur: v.number(),
                      opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                      shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                      border: v.partial(
                        v.object({
                          thickness: v.number(),
                          color: v.string(),
                          roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                          customRoundeness: v.number(),
                          opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                        }),
                      ),
                    }),
                  ),
                  guestBubbles: v.partial(
                    v.object({
                      backgroundColor: v.string(),
                      color: v.string(),
                      blur: v.number(),
                      opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                      shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                      border: v.partial(
                        v.object({
                          thickness: v.number(),
                          color: v.string(),
                          roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                          customRoundeness: v.number(),
                          opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                        }),
                      ),
                    }),
                  ),
                  buttons: v.partial(
                    v.object({
                      backgroundColor: v.string(),
                      color: v.string(),
                      blur: v.number(),
                      opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                      shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                      border: v.partial(
                        v.object({
                          thickness: v.number(),
                          color: v.string(),
                          roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                          customRoundeness: v.number(),
                          opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                        }),
                      ),
                    }),
                  ),
                  inputs: v.partial(
                    v.object({
                      backgroundColor: v.string(),
                      color: v.string(),
                      blur: v.number(),
                      opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                      shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                      border: v.partial(
                        v.object({
                          thickness: v.number(),
                          color: v.string(),
                          roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                          customRoundeness: v.number(),
                          opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                        }),
                      ),
                      placeholderColor: v.string(),
                    }),
                  ),
                  roundness: v.pipe(
                    v.picklist(['none', 'medium', 'large']),
                    v.description('Deprecated, use `container.border.roundeness` instead'),
                  ),
                  buttonsInput: v.partial(v.object({ layout: v.picklist(['wrap', 'vertical']) })),
                }),
              ),
              customCss: v.string(),
            }),
          ),
          workspaceId: v.string(),
          createdAt: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          updatedAt: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      }),
    ),
  deleteV1ThemeTemplatesThemeTemplateId: oc
    .route({
      method: 'DELETE',
      path: '/v1/themeTemplates/{themeTemplateId}',
      tags: ['Theme template'],
      summary: 'Delete a theme template',
    })
    .input(v.object({ themeTemplateId: v.string(), workspaceId: v.string() }))
    .output(
      v.object({
        themeTemplate: v.object({
          id: v.string(),
          name: v.string(),
          theme: v.partial(
            v.object({
              general: v.partial(
                v.object({
                  font: v.union([
                    v.string(),
                    v.union([
                      GoogleSchema,
                      v.object({
                        type: v.literal('Custom'),
                        family: v.optional(v.string()),
                        css: v.optional(v.string()),
                        url: v.optional(
                          v.pipe(v.string(), v.description('Deprecated, use `css` instead')),
                        ),
                      }),
                    ]),
                  ]),
                  background: v.partial(
                    v.object({ type: v.picklist(['Color', 'Image', 'None']), content: v.string() }),
                  ),
                  progressBar: v.partial(
                    v.object({
                      isEnabled: v.boolean(),
                      color: v.string(),
                      backgroundColor: v.string(),
                      placement: v.picklist(['Top', 'Bottom']),
                      thickness: v.number(),
                      position: v.picklist(['fixed', 'absolute']),
                    }),
                  ),
                }),
              ),
              chat: v.partial(
                v.object({
                  container: v.partial(
                    v.object({
                      maxWidth: v.string(),
                      maxHeight: v.string(),
                      backgroundColor: v.string(),
                      color: v.string(),
                      blur: v.number(),
                      opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                      shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                      border: v.partial(
                        v.object({
                          thickness: v.number(),
                          color: v.string(),
                          roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                          customRoundeness: v.number(),
                          opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                        }),
                      ),
                    }),
                  ),
                  hostAvatar: v.partial(v.object({ isEnabled: v.boolean(), url: v.string() })),
                  guestAvatar: v.partial(v.object({ isEnabled: v.boolean(), url: v.string() })),
                  hostBubbles: v.partial(
                    v.object({
                      backgroundColor: v.string(),
                      color: v.string(),
                      blur: v.number(),
                      opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                      shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                      border: v.partial(
                        v.object({
                          thickness: v.number(),
                          color: v.string(),
                          roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                          customRoundeness: v.number(),
                          opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                        }),
                      ),
                    }),
                  ),
                  guestBubbles: v.partial(
                    v.object({
                      backgroundColor: v.string(),
                      color: v.string(),
                      blur: v.number(),
                      opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                      shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                      border: v.partial(
                        v.object({
                          thickness: v.number(),
                          color: v.string(),
                          roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                          customRoundeness: v.number(),
                          opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                        }),
                      ),
                    }),
                  ),
                  buttons: v.partial(
                    v.object({
                      backgroundColor: v.string(),
                      color: v.string(),
                      blur: v.number(),
                      opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                      shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                      border: v.partial(
                        v.object({
                          thickness: v.number(),
                          color: v.string(),
                          roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                          customRoundeness: v.number(),
                          opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                        }),
                      ),
                    }),
                  ),
                  inputs: v.partial(
                    v.object({
                      backgroundColor: v.string(),
                      color: v.string(),
                      blur: v.number(),
                      opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                      shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                      border: v.partial(
                        v.object({
                          thickness: v.number(),
                          color: v.string(),
                          roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                          customRoundeness: v.number(),
                          opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                        }),
                      ),
                      placeholderColor: v.string(),
                    }),
                  ),
                  roundness: v.pipe(
                    v.picklist(['none', 'medium', 'large']),
                    v.description('Deprecated, use `container.border.roundeness` instead'),
                  ),
                  buttonsInput: v.partial(v.object({ layout: v.picklist(['wrap', 'vertical']) })),
                }),
              ),
              customCss: v.string(),
            }),
          ),
          workspaceId: v.string(),
          createdAt: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          updatedAt: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      }),
    ),
  getV1TypebotsTypebotIdCollaborators: oc
    .route({
      method: 'GET',
      path: '/v1/typebots/{typebotId}/collaborators',
      tags: ['Collaborators'],
      summary: 'Get collaborators',
    })
    .input(v.object({ typebotId: v.string() }))
    .output(
      v.object({
        collaborators: v.array(
          v.object({
            type: v.picklist(['READ', 'WRITE', 'FULL_ACCESS']),
            userId: v.string(),
            typebotId: v.string(),
            createdAt: v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            updatedAt: v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            user: v.object({
              name: v.union([v.string(), v.null()]),
              image: v.union([v.string(), v.null()]),
              email: v.union([v.string(), v.null()]),
            }),
          }),
        ),
      }),
    ),
  getV1CustomDomains: oc
    .route({
      method: 'GET',
      path: '/v1/custom-domains',
      tags: ['Custom domains'],
      summary: 'List custom domains',
    })
    .input(
      v.object({
        workspaceId: v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      }),
    )
    .output(
      v.object({
        customDomains: v.array(
          v.object({
            name: v.optional(v.any()),
            createdAt: v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          }),
        ),
      }),
    ),
  postV1CustomDomains: oc
    .route({
      method: 'POST',
      path: '/v1/custom-domains',
      tags: ['Custom domains'],
      summary: 'Create custom domain',
    })
    .input(v.object({ workspaceId: v.string(), name: v.string() }))
    .output(
      v.object({
        customDomain: v.object({
          name: v.optional(v.any()),
          createdAt: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      }),
    ),
  deleteV1CustomDomainsName: oc
    .route({
      method: 'DELETE',
      path: '/v1/custom-domains/{name}',
      tags: ['Custom domains'],
      summary: 'Delete custom domain',
    })
    .input(v.object({ name: v.string(), workspaceId: v.string() }))
    .output(v.object({ message: v.literal('success') })),
  getV1CustomDomainsNameVerify: oc
    .route({
      method: 'GET',
      path: '/v1/custom-domains/{name}/verify',
      tags: ['Custom domains'],
      summary: 'Verify domain config',
    })
    .input(
      v.object({
        name: v.string(),
        workspaceId: v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      }),
    )
    .output(
      v.object({
        status: v.picklist([
          'Valid Configuration',
          'Invalid Configuration',
          'Domain Not Found',
          'Pending Verification',
          'Unknown Error',
        ]),
        domainJson: v.object({
          name: v.string(),
          apexName: v.string(),
          projectId: v.string(),
          redirect: v.union([v.string(), v.null()]),
          redirectStatusCode: v.union([v.number(), v.null()]),
          gitBranch: v.union([v.string(), v.null()]),
          updatedAt: v.union([v.number(), v.null()]),
          createdAt: v.union([v.number(), v.null()]),
          verified: v.boolean(),
          verification: v.optional(
            v.array(
              v.object({
                type: v.string(),
                domain: v.string(),
                value: v.string(),
                reason: v.string(),
              }),
            ),
          ),
        }),
      }),
    ),
  getV1WhatsappPreviewWebhook: oc
    .route({
      method: 'GET',
      path: '/v1/whatsapp/preview/webhook',
      tags: ['WhatsApp'],
      summary: 'Subscribe webhook',
    })
    .input(
      v.object({
        'hub.challenge': v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
        'hub.verify_token': v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      }),
    )
    .output(v.number()),
  postV1WhatsappPreviewWebhook: oc
    .route({ method: 'POST', path: '/v1/whatsapp/preview/webhook', tags: ['WhatsApp'] })
    .input(v.string())
    .output(v.literal('Message received')),
  postV1TypebotsTypebotIdWhatsappStartPreview: oc
    .route({
      method: 'POST',
      path: '/v1/typebots/{typebotId}/whatsapp/start-preview',
      tags: ['WhatsApp'],
      summary: 'Start preview',
    })
    .input(
      v.object({
        typebotId: v.string(),
        to: v.pipe(v.string(), v.minCodePoints(1)),
        startFrom: v.optional(
          v.union([
            v.object({ type: v.literal('group'), groupId: v.string() }),
            v.object({ type: v.literal('event'), eventId: v.string() }),
          ]),
        ),
      }),
    )
    .output(v.object({ message: v.string() })),
  getTypebotsTypebotIdWhatsappMediaMediaId: oc
    .route({ method: 'GET', path: '/typebots/{typebotId}/whatsapp/media/{mediaId}' })
    .input(v.object({ typebotId: v.string(), mediaId: v.string() })),
  getTypebotsTypebotIdWhatsappMediaPreviewMediaId: oc
    .route({ method: 'GET', path: '/typebots/{typebotId}/whatsapp/media/preview/{mediaId}' })
    .input(v.object({ typebotId: v.string(), mediaId: v.string() })),
  getV1FoldersFolderId: oc
    .route({
      method: 'GET',
      path: '/v1/folders/{folderId}',
      tags: ['Folder'],
      summary: 'Get folder',
    })
    .input(
      v.object({
        folderId: v.string(),
        workspaceId: v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      }),
    )
    .output(
      v.object({
        folder: v.object({
          id: v.string(),
          createdAt: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          updatedAt: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          name: v.string(),
          parentFolderId: v.union([v.string(), v.null()]),
          workspaceId: v.string(),
        }),
      }),
    ),
  deleteV1FoldersFolderId: oc
    .route({
      method: 'DELETE',
      path: '/v1/folders/{folderId}',
      tags: ['Folder'],
      summary: 'Delete a folder',
    })
    .input(v.object({ folderId: v.string(), workspaceId: v.string() }))
    .output(
      v.object({
        folder: v.object({
          id: v.string(),
          createdAt: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          updatedAt: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          name: v.string(),
          parentFolderId: v.union([v.string(), v.null()]),
          workspaceId: v.string(),
        }),
      }),
    ),
  patchV1FoldersFolderId: oc
    .route({
      method: 'PATCH',
      path: '/v1/folders/{folderId}',
      tags: ['Folder'],
      summary: 'Update a folder',
    })
    .input(
      v.object({
        folderId: v.string(),
        workspaceId: v.string(),
        folder: v.partial(
          v.object({ name: v.string(), parentFolderId: v.union([v.string(), v.null()]) }),
        ),
      }),
    )
    .output(
      v.object({
        folder: v.object({
          id: v.string(),
          createdAt: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          updatedAt: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          name: v.string(),
          parentFolderId: v.union([v.string(), v.null()]),
          workspaceId: v.string(),
        }),
      }),
    ),
  getV1Folders: oc
    .route({ method: 'GET', path: '/v1/folders', tags: ['Folder'], summary: 'List folders' })
    .input(
      v.object({
        workspaceId: v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
        parentFolderId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.string(),
          ),
        ),
      }),
    )
    .output(
      v.object({
        folders: v.array(
          v.object({
            id: v.string(),
            name: v.string(),
            createdAt: v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          }),
        ),
      }),
    ),
  postV1Folders: oc
    .route({ method: 'POST', path: '/v1/folders', tags: ['Folder'], summary: 'Create a folder' })
    .input(
      v.object({
        id: v.optional(v.pipe(v.string(), v.regex(/^[0-9a-z]+$/))),
        folderName: v.optional(v.string()),
        workspaceId: v.string(),
        parentFolderId: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        folder: v.object({
          id: v.string(),
          createdAt: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          updatedAt: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          name: v.string(),
          parentFolderId: v.union([v.string(), v.null()]),
          workspaceId: v.string(),
        }),
      }),
    ),
  postEmailsUnsubscribe: oc
    .route({
      method: 'POST',
      path: '/emails/unsubscribe',
      tags: ['Email'],
      summary: 'Unsubscribe email',
      successStatus: 202,
    })
    .input(
      v.object({
        email: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.string(),
          ),
        ),
        token: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.string(),
          ),
        ),
      }),
    )
    .output(v.object({ message: v.string() })),
  postEmailsUnsubscribeResubscribe: oc
    .route({
      method: 'POST',
      path: '/emails/unsubscribe/resubscribe',
      tags: ['Email'],
      summary: 'Resubscribe email',
    })
    .input(
      v.object({
        email: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.string(),
          ),
        ),
        token: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.string(),
          ),
        ),
      }),
    )
    .output(
      v.object({
        status: v.picklist(['resubscribed', 'already-subscribed', 'blocked', 'unknown', 'invalid']),
      }),
    ),
  patchV1UsersMe: oc
    .route({ method: 'PATCH', path: '/v1/users/me', tags: ['User'] })
    .input(
      v.object({
        updates: v.partial(
          v.object({
            onboardingCategories: v.array(v.string()),
            displayedInAppNotifications: v.union([v.record(v.string(), v.boolean()), v.null()]),
            groupTitlesAutoGeneration: v.union([
              v.partial(
                v.object({
                  isEnabled: v.boolean(),
                  provider: v.string(),
                  credentialsId: v.string(),
                  model: v.string(),
                  prompt: v.string(),
                }),
              ),
              v.null(),
            ]),
            name: v.union([v.string(), v.null()]),
            image: v.union([v.string(), v.null()]),
            company: v.union([v.string(), v.null()]),
            graphNavigation: v.union([v.picklist(['MOUSE', 'TRACKPAD']), v.null()]),
            preferredAppAppearance: v.union([v.string(), v.null()]),
            preferredLanguage: v.union([v.string(), v.null()]),
            referral: v.union([v.string(), v.null()]),
          }),
        ),
      }),
    )
    .output(
      v.object({
        id: v.string(),
        name: v.union([v.string(), v.null()]),
        email: v.string(),
        image: v.union([v.string(), v.null()]),
        company: v.union([v.string(), v.null()]),
        createdAt: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        lastActivityAt: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        graphNavigation: v.union([v.picklist(['MOUSE', 'TRACKPAD']), v.null()]),
        preferredAppAppearance: v.union([v.string(), v.null()]),
        displayedInAppNotifications: v.union([v.record(v.string(), v.boolean()), v.null()]),
        groupTitlesAutoGeneration: v.union([
          v.partial(
            v.object({
              isEnabled: v.boolean(),
              provider: v.string(),
              credentialsId: v.string(),
              model: v.string(),
              prompt: v.string(),
            }),
          ),
          v.null(),
        ]),
        preferredLanguage: v.union([v.string(), v.null()]),
        termsAcceptedAt: v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.null(),
        ]),
      }),
    ),
  getV1UsersMeApiTokens: oc
    .route({ method: 'GET', path: '/v1/users/me/api-tokens', tags: ['User'] })
    .output(
      v.object({
        apiTokens: v.array(
          v.object({
            id: v.string(),
            name: v.string(),
            createdAt: v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          }),
        ),
      }),
    ),
  postV1UsersMeApiTokens: oc
    .route({ method: 'POST', path: '/v1/users/me/api-tokens', tags: ['User'] })
    .input(v.object({ name: v.string() }))
    .output(
      v.object({
        apiToken: v.object({
          id: v.string(),
          name: v.string(),
          createdAt: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          token: v.string(),
        }),
      }),
    ),
  deleteV1UsersMeApiTokensTokenId: oc
    .route({ method: 'DELETE', path: '/v1/users/me/api-tokens/{tokenId}', tags: ['User'] })
    .input(v.object({ tokenId: v.string() }))
    .output(
      v.object({
        apiToken: v.object({
          id: v.string(),
          name: v.string(),
          createdAt: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          token: v.string(),
          ownerId: v.string(),
        }),
      }),
    ),
  postMockFail: oc
    .route({ method: 'POST', path: '/mock/fail' })
    .output(v.union([v.any(), v.custom<unknown>((input) => !v.safeParse(v.any(), input).success)])),
  postMockMirrorBody: oc
    .route({ method: 'POST', path: '/mock/mirror-body' })
    .output(v.union([v.any(), v.custom<unknown>((input) => !v.safeParse(v.any(), input).success)])),
  getS3PrivateRest: oc
    .route({ method: 'GET', path: '/s3/private/{rest}' })
    .input(v.object({ rest: v.string() })),
  postV3GenerateUploadUrl: oc
    .route({
      method: 'POST',
      path: '/v3/generate-upload-url',
      tags: ['File upload'],
      summary: 'Generate upload URL',
      description: 'Used to upload anything from the client to S3 bucket',
    })
    .input(
      v.object({
        sessionId: v.string(),
        blockId: v.string(),
        fileName: v.string(),
        fileType: v.optional(v.string()),
        fileSize: v.optional(v.number()),
      }),
    )
    .output(
      v.object({
        presignedUrl: v.string(),
        formData: v.record(v.string(), v.string()),
        fileType: v.optional(v.string()),
        maxFileSize: v.optional(v.number()),
        fileUrl: v.string(),
      }),
    ),
  getCredentialsGoogleSheetsConsentUrl: oc
    .route({ method: 'GET', path: '/credentials/google-sheets/consent-url' })
    .input(
      v.object({
        redirectUrl: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.string(),
          ),
        ),
        workspaceId: v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
        typebotId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.string(),
          ),
        ),
        blockId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.string(),
          ),
        ),
      }),
    ),
  getCredentialsGoogleSheetsCallback: oc
    .route({ method: 'GET', path: '/credentials/google-sheets/callback' })
    .input(
      v.object({
        code: v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
        state: v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      }),
    ),
  postResendWebhook: oc
    .route({
      method: 'POST',
      path: '/resend/webhook',
      tags: ['Email'],
      summary: 'Handle Resend webhook',
    })
    .input(v.string())
    .output(v.object({ message: v.string() })),
  postV1SessionsSessionIdContinueChat: oc
    .route({ method: 'POST', path: '/v1/sessions/{sessionId}/continueChat' })
    .input(
      v.object({
        sessionId: v.pipe(
          v.string(),
          v.description('The session ID you got from the [startChat](./start-chat) response.'),
        ),
        message: v.optional(
          v.union([
            v.union([
              v.object({
                type: v.literal('text'),
                text: v.string(),
                metadata: v.optional(v.partial(v.object({ replyId: v.string() }))),
                attachedFileUrls: v.optional(
                  v.pipe(
                    v.array(v.string()),
                    v.description(
                      'Can only be provided if current input block is a text input block that allows attachments',
                    ),
                  ),
                ),
              }),
              v.pipe(
                v.object({ type: v.literal('audio'), url: v.string() }),
                v.description(
                  'Can only be provided if current input block is a text input block that allows audio clips',
                ),
              ),
              v.object({ type: v.literal('command'), command: v.string() }),
            ]),
            v.null(),
          ]),
        ),
        textBubbleContentFormat: v.optional(
          v.optional(v.picklist(['richText', 'markdown']), 'richText'),
        ),
      }),
    )
    .output(
      v.object({
        lastMessageNewFormat: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The sent message is validated and formatted on the backend. For example, if for a date input you replied something like `tomorrow`, the backend will convert it to a date string. This field returns the formatted message.',
            ),
          ),
        ),
        messages: v.array(
          v.intersect([
            v.object({ id: v.string() }),
            v.union([
              v.object({
                type: v.literal('text'),
                content: v.union([
                  v.object({ type: v.literal('richText'), richText: v.optional(v.any()) }),
                  v.object({ type: v.literal('markdown'), markdown: v.string() }),
                ]),
              }),
              v.object({
                type: v.literal('image'),
                content: v.partial(
                  v.object({
                    url: v.string(),
                    clickLink: v.partial(v.object({ url: v.string(), alt: v.string() })),
                  }),
                ),
              }),
              v.object({
                type: v.literal('video'),
                content: v.partial(
                  v.object({
                    url: v.string(),
                    id: v.string(),
                    type: v.picklist(['url', 'youtube', 'vimeo', 'tiktok', 'gumlet']),
                    height: v.any(),
                    aspectRatio: v.string(),
                    maxWidth: v.string(),
                    queryParamsStr: v.string(),
                    areControlsDisplayed: v.boolean(),
                    isAutoplayEnabled: v.boolean(),
                  }),
                ),
              }),
              v.object({
                type: v.literal('audio'),
                content: v.partial(v.object({ url: v.string(), isAutoplayEnabled: v.boolean() })),
              }),
              v.object({
                type: v.literal('embed'),
                content: v.partial(
                  v.object({
                    url: v.string(),
                    height: v.any(),
                    waitForEvent: v.partial(
                      v.object({
                        isEnabled: v.boolean(),
                        name: v.string(),
                        saveDataInVariableId: v.string(),
                      }),
                    ),
                  }),
                ),
              }),
              v.object({
                type: v.literal('custom-embed'),
                content: v.object({
                  url: v.optional(v.string()),
                  waitForEventFunction: v.optional(
                    v.object({ args: v.record(v.string(), v.any()), content: v.string() }),
                  ),
                  initFunction: v.object({
                    args: v.record(v.string(), v.any()),
                    content: v.string(),
                  }),
                }),
              }),
            ]),
          ]),
        ),
        input: v.optional(
          v.intersect([
            v.union([
              v.union([
                TextInputSchema,
                ChoiceInputSchema,
                EmailInputSchema,
                v.object({
                  id: v.string(),
                  outgoingEdgeId: v.optional(v.string()),
                  type: v.literal('number input'),
                  options: v.optional(
                    v.partial(
                      v.object({
                        variableId: v.string(),
                        labels: v.partial(
                          v.object({ placeholder: v.string(), button: v.string() }),
                        ),
                        min: v.any(),
                        max: v.any(),
                        step: v.any(),
                        locale: v.pipe(v.string(), v.regex(/^[a-z]{2}(-[A-Z]{2})?$/)),
                        style: v.picklist(['decimal', 'currency', 'percent', 'unit']),
                        currency: v.string(),
                        unit: v.picklist([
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
                      }),
                    ),
                  ),
                }),
                UrlInputSchema,
                PhoneNumberInputSchema,
                DateInputSchema,
                TimeInputSchema,
                PaymentInputSchema,
                v.object({
                  id: v.string(),
                  outgoingEdgeId: v.optional(v.string()),
                  type: v.literal('rating input'),
                  options: v.optional(
                    v.partial(
                      v.object({
                        variableId: v.string(),
                        buttonType: v.union([v.literal('Icons'), v.literal('Numbers')]),
                        length: v.number(),
                        startsAt: v.any(),
                        labels: v.partial(
                          v.object({ left: v.string(), right: v.string(), button: v.string() }),
                        ),
                        customIcon: v.partial(
                          v.object({ isEnabled: v.boolean(), svg: v.string() }),
                        ),
                        isOneClickSubmitEnabled: v.boolean(),
                      }),
                    ),
                  ),
                }),
                FileInputSchema,
                PictureChoiceInputSchema,
                CardsSchema,
              ]),
              v.union([
                v.object({
                  id: v.string(),
                  outgoingEdgeId: v.optional(v.string()),
                  type: v.literal('choice input'),
                  items: v.array(
                    v.object({
                      id: v.string(),
                      blockId: v.optional(v.string()),
                      outgoingEdgeId: v.optional(v.string()),
                      content: v.optional(v.string()),
                      value: v.optional(v.string()),
                      displayCondition: v.optional(
                        v.partial(
                          v.object({
                            isEnabled: v.boolean(),
                            condition: v.partial(
                              v.object({
                                logicalOperator: v.picklist(['OR', 'AND']),
                                comparisons: v.array(
                                  v.partial(
                                    v.object({
                                      id: v.any(),
                                      variableId: v.any(),
                                      comparisonOperator: v.any(),
                                      value: v.any(),
                                    }),
                                  ),
                                ),
                              }),
                            ),
                          }),
                        ),
                      ),
                    }),
                  ),
                  options: v.optional(
                    v.partial(
                      v.object({
                        variableId: v.string(),
                        isMultipleChoice: v.boolean(),
                        buttonLabel: v.string(),
                        dynamicVariableId: v.string(),
                        isSearchable: v.boolean(),
                        searchInputPlaceholder: v.string(),
                        areInitialSearchButtonsVisible: v.boolean(),
                      }),
                    ),
                  ),
                }),
                v.object({
                  id: v.string(),
                  outgoingEdgeId: v.optional(v.string()),
                  type: v.literal('file input'),
                  options: v.optional(
                    v.partial(
                      v.object({
                        variableId: v.string(),
                        isRequired: v.boolean(),
                        isMultipleAllowed: v.boolean(),
                        labels: v.partial(
                          v.object({
                            placeholder: v.string(),
                            button: v.string(),
                            clear: v.string(),
                            skip: v.string(),
                            success: v.partial(
                              v.object({ single: v.string(), multiple: v.string() }),
                            ),
                          }),
                        ),
                        allowedFileTypes: v.partial(
                          v.object({ isEnabled: v.boolean(), types: v.array(v.string()) }),
                        ),
                        capture: v.picklist(['environment', 'user']),
                        sizeLimit: v.number(),
                        visibility: v.picklist(['Auto', 'Public', 'Private']),
                      }),
                    ),
                  ),
                }),
                v.object({
                  id: v.string(),
                  outgoingEdgeId: v.optional(v.string()),
                  type: v.literal('picture choice input'),
                  items: v.array(
                    v.object({
                      id: v.string(),
                      blockId: v.optional(v.string()),
                      outgoingEdgeId: v.optional(v.string()),
                      pictureSrc: v.optional(v.string()),
                      title: v.optional(v.string()),
                      description: v.optional(v.string()),
                      value: v.optional(v.string()),
                      displayCondition: v.optional(
                        v.partial(
                          v.object({
                            isEnabled: v.boolean(),
                            condition: v.partial(
                              v.object({
                                logicalOperator: v.picklist(['OR', 'AND']),
                                comparisons: v.array(
                                  v.partial(
                                    v.object({
                                      id: v.any(),
                                      variableId: v.any(),
                                      comparisonOperator: v.any(),
                                      value: v.any(),
                                    }),
                                  ),
                                ),
                              }),
                            ),
                          }),
                        ),
                      ),
                    }),
                  ),
                  options: v.optional(
                    v.partial(
                      v.object({
                        variableId: v.string(),
                        isMultipleChoice: v.boolean(),
                        isSearchable: v.boolean(),
                        buttonLabel: v.string(),
                        searchInputPlaceholder: v.string(),
                        dynamicItems: v.partial(
                          v.object({
                            isEnabled: v.boolean(),
                            titlesVariableId: v.string(),
                            descriptionsVariableId: v.string(),
                            pictureSrcsVariableId: v.string(),
                          }),
                        ),
                      }),
                    ),
                  ),
                }),
              ]),
            ]),
            v.partial(
              v.object({
                prefilledValue: v.string(),
                runtimeOptions: v.object({
                  paymentIntentSecret: v.string(),
                  amountLabel: v.string(),
                  publicKey: v.string(),
                }),
              }),
            ),
          ]),
        ),
        clientSideActions: v.optional(
          v.pipe(
            v.array(
              v.union([
                v.object({
                  type: v.literal('scriptToExecute'),
                  scriptToExecute: v.object({
                    content: v.string(),
                    isUnsafe: v.optional(
                      v.pipe(
                        v.boolean(),
                        v.description(
                          'Deprecated compatibility field. Servers emit true so older preview clients keep using their sandbox. Current clients ignore this field.',
                        ),
                      ),
                    ),
                    isCode: v.optional(v.boolean()),
                    args: v.array(
                      v.object({
                        id: v.string(),
                        value: v.optional(
                          v.union([
                            v.union([
                              v.union([v.union([v.string(), v.number()]), v.boolean()]),
                              v.array(v.union([v.string(), v.null()])),
                            ]),
                            v.null(),
                          ]),
                        ),
                      }),
                    ),
                  }),
                  lastBubbleBlockId: v.optional(v.string()),
                  expectsDedicatedReply: v.optional(v.boolean()),
                }),
                v.object({
                  type: v.literal('redirect'),
                  redirect: v.partial(v.object({ url: v.string(), isNewTab: v.boolean() })),
                  lastBubbleBlockId: v.optional(v.string()),
                  expectsDedicatedReply: v.optional(v.boolean()),
                }),
                v.object({
                  type: v.literal('chatwoot'),
                  chatwoot: v.object({
                    scriptToExecute: v.object({
                      content: v.string(),
                      isUnsafe: v.optional(
                        v.pipe(
                          v.boolean(),
                          v.description(
                            'Deprecated compatibility field. Servers emit true so older preview clients keep using their sandbox. Current clients ignore this field.',
                          ),
                        ),
                      ),
                      isCode: v.optional(v.boolean()),
                      args: v.array(
                        v.object({
                          id: v.string(),
                          value: v.optional(
                            v.union([
                              v.union([
                                v.union([v.union([v.any(), v.any()]), v.boolean()]),
                                v.array(v.union([v.string(), v.null()])),
                              ]),
                              v.null(),
                            ]),
                          ),
                        }),
                      ),
                    }),
                  }),
                  lastBubbleBlockId: v.optional(v.string()),
                  expectsDedicatedReply: v.optional(v.boolean()),
                }),
                v.object({
                  type: v.literal('googleAnalytics'),
                  googleAnalytics: v.partial(
                    v.object({
                      trackingId: v.string(),
                      category: v.string(),
                      action: v.string(),
                      label: v.string(),
                      value: v.any(),
                      sendTo: v.string(),
                    }),
                  ),
                  lastBubbleBlockId: v.optional(v.string()),
                  expectsDedicatedReply: v.optional(v.boolean()),
                }),
                v.object({
                  type: v.literal('wait'),
                  wait: v.object({ secondsToWaitFor: v.number() }),
                  lastBubbleBlockId: v.optional(v.string()),
                  expectsDedicatedReply: v.optional(v.boolean()),
                }),
                v.object({
                  type: v.literal('setVariable'),
                  setVariable: v.object({
                    scriptToExecute: v.object({
                      content: v.string(),
                      isUnsafe: v.optional(
                        v.pipe(
                          v.boolean(),
                          v.description(
                            'Deprecated compatibility field. Servers emit true so older preview clients keep using their sandbox. Current clients ignore this field.',
                          ),
                        ),
                      ),
                      isCode: v.optional(v.boolean()),
                      args: v.array(
                        v.object({
                          id: v.string(),
                          value: v.optional(
                            v.union([
                              v.union([
                                v.union([v.union([v.any(), v.any()]), v.boolean()]),
                                v.array(v.union([v.string(), v.null()])),
                              ]),
                              v.null(),
                            ]),
                          ),
                        }),
                      ),
                    }),
                  }),
                  lastBubbleBlockId: v.optional(v.string()),
                  expectsDedicatedReply: v.optional(v.boolean()),
                }),
                v.object({
                  type: v.literal('streamOpenAiChatCompletion'),
                  streamOpenAiChatCompletion: v.object({
                    messages: v.array(
                      v.partial(
                        v.object({
                          content: v.string(),
                          role: v.picklist(['system', 'user', 'assistant']),
                        }),
                      ),
                    ),
                  }),
                  lastBubbleBlockId: v.optional(v.string()),
                  expectsDedicatedReply: v.optional(v.boolean()),
                }),
                v.object({
                  type: v.literal('httpRequestToExecute'),
                  httpRequestToExecute: v.object({
                    url: v.string(),
                    headers: v.optional(v.record(v.string(), v.string())),
                    body: v.optional(v.any()),
                    method: v.optional(
                      v.picklist([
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
                  lastBubbleBlockId: v.optional(v.string()),
                  expectsDedicatedReply: v.optional(v.boolean()),
                }),
                v.object({
                  type: v.literal('startPropsToInject'),
                  startPropsToInject: v.partial(
                    v.object({
                      googleAnalyticsId: v.string(),
                      pixelIds: v.array(v.string()),
                      gtmId: v.string(),
                      customHeadCode: v.string(),
                    }),
                  ),
                  lastBubbleBlockId: v.optional(v.string()),
                  expectsDedicatedReply: v.optional(v.boolean()),
                }),
                v.object({
                  type: v.literal('pixel'),
                  pixel: v.union([
                    v.partial(
                      v.object({
                        pixelId: v.string(),
                        isInitSkip: v.boolean(),
                        params: v.array(
                          v.object({
                            id: v.string(),
                            key: v.optional(v.string()),
                            value: v.optional(v.any()),
                          }),
                        ),
                        eventType: v.custom<unknown>(
                          (input) => !v.safeParse(v.any(), input).success,
                        ),
                      }),
                    ),
                    LeadSchema,
                    v.object({
                      pixelId: v.optional(v.string()),
                      isInitSkip: v.optional(v.boolean()),
                      params: v.optional(
                        v.array(
                          v.object({
                            id: v.string(),
                            key: v.optional(v.string()),
                            value: v.optional(v.any()),
                          }),
                        ),
                      ),
                      eventType: v.literal('Custom'),
                      name: v.optional(v.string()),
                    }),
                  ]),
                  lastBubbleBlockId: v.optional(v.string()),
                  expectsDedicatedReply: v.optional(v.boolean()),
                }),
                v.object({
                  type: v.literal('stream'),
                  stream: v.literal(true),
                  lastBubbleBlockId: v.optional(v.string()),
                  expectsDedicatedReply: v.optional(v.boolean()),
                }),
                v.object({
                  type: v.literal('codeToExecute'),
                  codeToExecute: v.object({
                    args: v.record(v.string(), v.any()),
                    content: v.string(),
                  }),
                  lastBubbleBlockId: v.optional(v.string()),
                  expectsDedicatedReply: v.optional(v.boolean()),
                }),
                v.object({
                  type: v.literal('listenForWebhook'),
                  room: v.string(),
                  token: v.string(),
                  lastBubbleBlockId: v.optional(v.string()),
                  expectsDedicatedReply: v.optional(v.boolean()),
                }),
              ]),
            ),
            v.description('Actions to execute on the client side'),
          ),
        ),
        logs: v.optional(
          v.pipe(
            v.array(
              v.object({
                status: v.optional(v.string()),
                description: v.string(),
                details: v.optional(v.string()),
                context: v.optional(v.string()),
              }),
            ),
            v.description('Logs that were saved during the last execution'),
          ),
        ),
        dynamicTheme: v.optional(
          v.pipe(
            v.partial(
              v.object({
                hostAvatarUrl: v.string(),
                guestAvatarUrl: v.string(),
                backgroundUrl: v.string(),
              }),
            ),
            v.description(
              'If the typebot contains dynamic avatars, dynamicTheme returns the new avatar URLs whenever their variables are updated.',
            ),
          ),
        ),
        progress: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'If progress bar is enabled, this field will return a number between 0 and 100 indicating the current progress based on the longest remaining path of the flow.',
            ),
          ),
        ),
      }),
    ),
  postV1TypebotsTypebotIdPreviewStartChat: oc
    .route({ method: 'POST', path: '/v1/typebots/{typebotId}/preview/startChat' })
    .input(
      v.object({
        typebotId: v.pipe(
          v.string(),
          v.description("[Where to find my bot's ID?](../how-to#how-to-find-my-typebotid)"),
        ),
        sessionId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Deprecated and ignored. Preview creation always returns a new session ID. Use the returned sessionId to continue the conversation; existing sessions are never replaced.',
            ),
          ),
        ),
        startFrom: v.optional(
          v.union([
            v.object({ type: v.literal('group'), groupId: v.string() }),
            v.object({ type: v.literal('event'), eventId: v.string() }),
          ]),
        ),
        message: v.optional(
          v.pipe(
            v.union([
              v.object({
                type: v.literal('text'),
                text: v.string(),
                metadata: v.optional(v.partial(v.object({ replyId: v.string() }))),
                attachedFileUrls: v.optional(
                  v.pipe(
                    v.array(v.string()),
                    v.description(
                      'Can only be provided if current input block is a text input block that allows attachments',
                    ),
                  ),
                ),
              }),
              v.pipe(
                v.object({ type: v.literal('audio'), url: v.string() }),
                v.description(
                  'Can only be provided if current input block is a text input block that allows audio clips',
                ),
              ),
              v.object({ type: v.literal('command'), command: v.string() }),
            ]),
            v.description(
              "Only provide it if your flow starts with an input block and you'd like to directly provide an answer to it.",
            ),
          ),
        ),
        isStreamEnabled: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'If enabled, you will be required to stream OpenAI completions on a client and send the generated response back to the API.',
            ),
          ),
        ),
        isOnlyRegistering: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'If set to `true`, it will only register the session and not start the bot. This is used for 3rd party chat platforms as it can require a session to be registered before sending the first message.',
            ),
          ),
        ),
        prefilledVariables: v.optional(
          v.pipe(
            v.record(v.string(), v.any()),
            v.description(
              '[More info about prefilled variables.](../../editor/variables#prefilled-variables)',
            ),
          ),
        ),
        isProgressBarEnabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Override whether progress tracking is enabled for this preview session.',
            ),
          ),
        ),
        textBubbleContentFormat: v.optional(
          v.optional(v.picklist(['richText', 'markdown']), 'richText'),
        ),
      }),
    )
    .output(
      v.object({
        previewWebhookRoom: v.optional(
          v.pipe(
            v.string(),
            v.description('Webhook channel for a preview, independent of its session ID.'),
          ),
        ),
        sessionId: v.pipe(v.string(), v.description('To save and use for /continueChat requests.')),
        typebot: v.object({
          id: v.string(),
          version: v.union([v.picklist(['3', '4', '5']), v.picklist(['6', '6.1'])]),
          theme: v.partial(
            v.object({
              general: v.partial(
                v.object({
                  font: v.union([
                    v.string(),
                    v.union([
                      GoogleSchema,
                      v.object({
                        type: v.literal('Custom'),
                        family: v.optional(v.string()),
                        css: v.optional(v.string()),
                        url: v.optional(
                          v.pipe(v.string(), v.description('Deprecated, use `css` instead')),
                        ),
                      }),
                    ]),
                  ]),
                  background: v.partial(
                    v.object({ type: v.picklist(['Color', 'Image', 'None']), content: v.string() }),
                  ),
                  progressBar: v.partial(
                    v.object({
                      isEnabled: v.boolean(),
                      color: v.string(),
                      backgroundColor: v.string(),
                      placement: v.picklist(['Top', 'Bottom']),
                      thickness: v.number(),
                      position: v.picklist(['fixed', 'absolute']),
                    }),
                  ),
                }),
              ),
              chat: v.partial(
                v.object({
                  container: v.partial(
                    v.object({
                      maxWidth: v.string(),
                      maxHeight: v.string(),
                      backgroundColor: v.string(),
                      color: v.string(),
                      blur: v.number(),
                      opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                      shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                      border: v.partial(
                        v.object({
                          thickness: v.number(),
                          color: v.string(),
                          roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                          customRoundeness: v.number(),
                          opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                        }),
                      ),
                    }),
                  ),
                  hostAvatar: v.partial(v.object({ isEnabled: v.boolean(), url: v.string() })),
                  guestAvatar: v.partial(v.object({ isEnabled: v.boolean(), url: v.string() })),
                  hostBubbles: v.partial(
                    v.object({
                      backgroundColor: v.string(),
                      color: v.string(),
                      blur: v.number(),
                      opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                      shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                      border: v.partial(
                        v.object({
                          thickness: v.number(),
                          color: v.string(),
                          roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                          customRoundeness: v.number(),
                          opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                        }),
                      ),
                    }),
                  ),
                  guestBubbles: v.partial(
                    v.object({
                      backgroundColor: v.string(),
                      color: v.string(),
                      blur: v.number(),
                      opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                      shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                      border: v.partial(
                        v.object({
                          thickness: v.number(),
                          color: v.string(),
                          roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                          customRoundeness: v.number(),
                          opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                        }),
                      ),
                    }),
                  ),
                  buttons: v.partial(
                    v.object({
                      backgroundColor: v.string(),
                      color: v.string(),
                      blur: v.number(),
                      opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                      shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                      border: v.partial(
                        v.object({
                          thickness: v.number(),
                          color: v.string(),
                          roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                          customRoundeness: v.number(),
                          opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                        }),
                      ),
                    }),
                  ),
                  inputs: v.partial(
                    v.object({
                      backgroundColor: v.string(),
                      color: v.string(),
                      blur: v.number(),
                      opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                      shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                      border: v.partial(
                        v.object({
                          thickness: v.number(),
                          color: v.string(),
                          roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                          customRoundeness: v.number(),
                          opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                        }),
                      ),
                      placeholderColor: v.string(),
                    }),
                  ),
                  roundness: v.pipe(
                    v.picklist(['none', 'medium', 'large']),
                    v.description('Deprecated, use `container.border.roundeness` instead'),
                  ),
                  buttonsInput: v.partial(v.object({ layout: v.picklist(['wrap', 'vertical']) })),
                }),
              ),
              customCss: v.string(),
            }),
          ),
          settings: v.partial(
            v.object({
              general: v.partial(
                v.object({
                  isBrandingEnabled: v.boolean(),
                  isTypingEmulationEnabled: v.boolean(),
                  isInputPrefillEnabled: v.boolean(),
                  isHideQueryParamsEnabled: v.boolean(),
                  isNewResultOnRefreshEnabled: v.boolean(),
                  rememberUser: v.partial(
                    v.object({ isEnabled: v.boolean(), storage: v.picklist(['session', 'local']) }),
                  ),
                  systemMessages: v.partial(
                    v.object({
                      invalidMessage: v.string(),
                      botClosed: v.string(),
                      networkErrorTitle: v.string(),
                      networkErrorMessage: v.string(),
                      popupBlockedTitle: v.string(),
                      popupBlockedDescription: v.string(),
                      popupBlockedButtonLabel: v.string(),
                      fileUploadError: v.string(),
                      fileUploadSizeError: v.string(),
                      whatsAppPictureChoiceSelectLabel: v.string(),
                    }),
                  ),
                }),
              ),
              typingEmulation: v.partial(
                v.object({
                  enabled: v.boolean(),
                  speed: v.number(),
                  maxDelay: v.number(),
                  delayBetweenBubbles: v.pipe(v.number(), v.minValue(0), v.maxValue(5)),
                  isDisabledOnFirstMessage: v.boolean(),
                }),
              ),
            }),
          ),
          publishedAt: v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
        lastMessageNewFormat: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The sent message is validated and formatted on the backend. For example, if for a date input you replied something like `tomorrow`, the backend will convert it to a date string. This field returns the formatted message.',
            ),
          ),
        ),
        messages: v.array(
          v.intersect([
            v.object({ id: v.string() }),
            v.union([
              v.object({
                type: v.literal('text'),
                content: v.union([
                  v.object({ type: v.literal('richText'), richText: v.optional(v.any()) }),
                  v.object({ type: v.literal('markdown'), markdown: v.string() }),
                ]),
              }),
              v.object({
                type: v.literal('image'),
                content: v.partial(
                  v.object({
                    url: v.string(),
                    clickLink: v.partial(v.object({ url: v.string(), alt: v.string() })),
                  }),
                ),
              }),
              v.object({
                type: v.literal('video'),
                content: v.partial(
                  v.object({
                    url: v.string(),
                    id: v.string(),
                    type: v.picklist(['url', 'youtube', 'vimeo', 'tiktok', 'gumlet']),
                    height: v.any(),
                    aspectRatio: v.string(),
                    maxWidth: v.string(),
                    queryParamsStr: v.string(),
                    areControlsDisplayed: v.boolean(),
                    isAutoplayEnabled: v.boolean(),
                  }),
                ),
              }),
              v.object({
                type: v.literal('audio'),
                content: v.partial(v.object({ url: v.string(), isAutoplayEnabled: v.boolean() })),
              }),
              v.object({
                type: v.literal('embed'),
                content: v.partial(
                  v.object({
                    url: v.string(),
                    height: v.any(),
                    waitForEvent: v.partial(
                      v.object({
                        isEnabled: v.boolean(),
                        name: v.string(),
                        saveDataInVariableId: v.string(),
                      }),
                    ),
                  }),
                ),
              }),
              v.object({
                type: v.literal('custom-embed'),
                content: v.object({
                  url: v.optional(v.string()),
                  waitForEventFunction: v.optional(
                    v.object({ args: v.record(v.string(), v.any()), content: v.string() }),
                  ),
                  initFunction: v.object({
                    args: v.record(v.string(), v.any()),
                    content: v.string(),
                  }),
                }),
              }),
            ]),
          ]),
        ),
        input: v.optional(
          v.intersect([
            v.union([
              v.union([
                TextInputSchema,
                ChoiceInputSchema,
                EmailInputSchema,
                v.object({
                  id: v.string(),
                  outgoingEdgeId: v.optional(v.string()),
                  type: v.literal('number input'),
                  options: v.optional(
                    v.partial(
                      v.object({
                        variableId: v.string(),
                        labels: v.partial(
                          v.object({ placeholder: v.string(), button: v.string() }),
                        ),
                        min: v.any(),
                        max: v.any(),
                        step: v.any(),
                        locale: v.pipe(v.string(), v.regex(/^[a-z]{2}(-[A-Z]{2})?$/)),
                        style: v.picklist(['decimal', 'currency', 'percent', 'unit']),
                        currency: v.string(),
                        unit: v.picklist([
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
                      }),
                    ),
                  ),
                }),
                UrlInputSchema,
                PhoneNumberInputSchema,
                DateInputSchema,
                TimeInputSchema,
                PaymentInputSchema,
                v.object({
                  id: v.string(),
                  outgoingEdgeId: v.optional(v.string()),
                  type: v.literal('rating input'),
                  options: v.optional(
                    v.partial(
                      v.object({
                        variableId: v.string(),
                        buttonType: v.union([v.literal('Icons'), v.literal('Numbers')]),
                        length: v.number(),
                        startsAt: v.any(),
                        labels: v.partial(
                          v.object({ left: v.string(), right: v.string(), button: v.string() }),
                        ),
                        customIcon: v.partial(
                          v.object({ isEnabled: v.boolean(), svg: v.string() }),
                        ),
                        isOneClickSubmitEnabled: v.boolean(),
                      }),
                    ),
                  ),
                }),
                FileInputSchema,
                PictureChoiceInputSchema,
                CardsSchema,
              ]),
              v.union([
                v.object({
                  id: v.string(),
                  outgoingEdgeId: v.optional(v.string()),
                  type: v.literal('choice input'),
                  items: v.array(
                    v.object({
                      id: v.string(),
                      blockId: v.optional(v.string()),
                      outgoingEdgeId: v.optional(v.string()),
                      content: v.optional(v.string()),
                      value: v.optional(v.string()),
                      displayCondition: v.optional(
                        v.partial(
                          v.object({
                            isEnabled: v.boolean(),
                            condition: v.partial(
                              v.object({
                                logicalOperator: v.picklist(['OR', 'AND']),
                                comparisons: v.array(
                                  v.partial(
                                    v.object({
                                      id: v.any(),
                                      variableId: v.any(),
                                      comparisonOperator: v.any(),
                                      value: v.any(),
                                    }),
                                  ),
                                ),
                              }),
                            ),
                          }),
                        ),
                      ),
                    }),
                  ),
                  options: v.optional(
                    v.partial(
                      v.object({
                        variableId: v.string(),
                        isMultipleChoice: v.boolean(),
                        buttonLabel: v.string(),
                        dynamicVariableId: v.string(),
                        isSearchable: v.boolean(),
                        searchInputPlaceholder: v.string(),
                        areInitialSearchButtonsVisible: v.boolean(),
                      }),
                    ),
                  ),
                }),
                v.object({
                  id: v.string(),
                  outgoingEdgeId: v.optional(v.string()),
                  type: v.literal('file input'),
                  options: v.optional(
                    v.partial(
                      v.object({
                        variableId: v.string(),
                        isRequired: v.boolean(),
                        isMultipleAllowed: v.boolean(),
                        labels: v.partial(
                          v.object({
                            placeholder: v.string(),
                            button: v.string(),
                            clear: v.string(),
                            skip: v.string(),
                            success: v.partial(
                              v.object({ single: v.string(), multiple: v.string() }),
                            ),
                          }),
                        ),
                        allowedFileTypes: v.partial(
                          v.object({ isEnabled: v.boolean(), types: v.array(v.string()) }),
                        ),
                        capture: v.picklist(['environment', 'user']),
                        sizeLimit: v.number(),
                        visibility: v.picklist(['Auto', 'Public', 'Private']),
                      }),
                    ),
                  ),
                }),
                v.object({
                  id: v.string(),
                  outgoingEdgeId: v.optional(v.string()),
                  type: v.literal('picture choice input'),
                  items: v.array(
                    v.object({
                      id: v.string(),
                      blockId: v.optional(v.string()),
                      outgoingEdgeId: v.optional(v.string()),
                      pictureSrc: v.optional(v.string()),
                      title: v.optional(v.string()),
                      description: v.optional(v.string()),
                      value: v.optional(v.string()),
                      displayCondition: v.optional(
                        v.partial(
                          v.object({
                            isEnabled: v.boolean(),
                            condition: v.partial(
                              v.object({
                                logicalOperator: v.picklist(['OR', 'AND']),
                                comparisons: v.array(
                                  v.partial(
                                    v.object({
                                      id: v.any(),
                                      variableId: v.any(),
                                      comparisonOperator: v.any(),
                                      value: v.any(),
                                    }),
                                  ),
                                ),
                              }),
                            ),
                          }),
                        ),
                      ),
                    }),
                  ),
                  options: v.optional(
                    v.partial(
                      v.object({
                        variableId: v.string(),
                        isMultipleChoice: v.boolean(),
                        isSearchable: v.boolean(),
                        buttonLabel: v.string(),
                        searchInputPlaceholder: v.string(),
                        dynamicItems: v.partial(
                          v.object({
                            isEnabled: v.boolean(),
                            titlesVariableId: v.string(),
                            descriptionsVariableId: v.string(),
                            pictureSrcsVariableId: v.string(),
                          }),
                        ),
                      }),
                    ),
                  ),
                }),
              ]),
            ]),
            v.partial(
              v.object({
                prefilledValue: v.string(),
                runtimeOptions: v.object({
                  paymentIntentSecret: v.string(),
                  amountLabel: v.string(),
                  publicKey: v.string(),
                }),
              }),
            ),
          ]),
        ),
        clientSideActions: v.optional(
          v.pipe(
            v.array(
              v.union([
                v.object({
                  type: v.literal('scriptToExecute'),
                  scriptToExecute: v.object({
                    content: v.string(),
                    isUnsafe: v.optional(
                      v.pipe(
                        v.boolean(),
                        v.description(
                          'Deprecated compatibility field. Servers emit true so older preview clients keep using their sandbox. Current clients ignore this field.',
                        ),
                      ),
                    ),
                    isCode: v.optional(v.boolean()),
                    args: v.array(
                      v.object({
                        id: v.string(),
                        value: v.optional(
                          v.union([
                            v.union([
                              v.union([v.union([v.string(), v.number()]), v.boolean()]),
                              v.array(v.union([v.string(), v.null()])),
                            ]),
                            v.null(),
                          ]),
                        ),
                      }),
                    ),
                  }),
                  lastBubbleBlockId: v.optional(v.string()),
                  expectsDedicatedReply: v.optional(v.boolean()),
                }),
                v.object({
                  type: v.literal('redirect'),
                  redirect: v.partial(v.object({ url: v.string(), isNewTab: v.boolean() })),
                  lastBubbleBlockId: v.optional(v.string()),
                  expectsDedicatedReply: v.optional(v.boolean()),
                }),
                v.object({
                  type: v.literal('chatwoot'),
                  chatwoot: v.object({
                    scriptToExecute: v.object({
                      content: v.string(),
                      isUnsafe: v.optional(
                        v.pipe(
                          v.boolean(),
                          v.description(
                            'Deprecated compatibility field. Servers emit true so older preview clients keep using their sandbox. Current clients ignore this field.',
                          ),
                        ),
                      ),
                      isCode: v.optional(v.boolean()),
                      args: v.array(
                        v.object({
                          id: v.string(),
                          value: v.optional(
                            v.union([
                              v.union([
                                v.union([v.union([v.any(), v.any()]), v.boolean()]),
                                v.array(v.union([v.string(), v.null()])),
                              ]),
                              v.null(),
                            ]),
                          ),
                        }),
                      ),
                    }),
                  }),
                  lastBubbleBlockId: v.optional(v.string()),
                  expectsDedicatedReply: v.optional(v.boolean()),
                }),
                v.object({
                  type: v.literal('googleAnalytics'),
                  googleAnalytics: v.partial(
                    v.object({
                      trackingId: v.string(),
                      category: v.string(),
                      action: v.string(),
                      label: v.string(),
                      value: v.any(),
                      sendTo: v.string(),
                    }),
                  ),
                  lastBubbleBlockId: v.optional(v.string()),
                  expectsDedicatedReply: v.optional(v.boolean()),
                }),
                v.object({
                  type: v.literal('wait'),
                  wait: v.object({ secondsToWaitFor: v.number() }),
                  lastBubbleBlockId: v.optional(v.string()),
                  expectsDedicatedReply: v.optional(v.boolean()),
                }),
                v.object({
                  type: v.literal('setVariable'),
                  setVariable: v.object({
                    scriptToExecute: v.object({
                      content: v.string(),
                      isUnsafe: v.optional(
                        v.pipe(
                          v.boolean(),
                          v.description(
                            'Deprecated compatibility field. Servers emit true so older preview clients keep using their sandbox. Current clients ignore this field.',
                          ),
                        ),
                      ),
                      isCode: v.optional(v.boolean()),
                      args: v.array(
                        v.object({
                          id: v.string(),
                          value: v.optional(
                            v.union([
                              v.union([
                                v.union([v.union([v.any(), v.any()]), v.boolean()]),
                                v.array(v.union([v.string(), v.null()])),
                              ]),
                              v.null(),
                            ]),
                          ),
                        }),
                      ),
                    }),
                  }),
                  lastBubbleBlockId: v.optional(v.string()),
                  expectsDedicatedReply: v.optional(v.boolean()),
                }),
                v.object({
                  type: v.literal('streamOpenAiChatCompletion'),
                  streamOpenAiChatCompletion: v.object({
                    messages: v.array(
                      v.partial(
                        v.object({
                          content: v.string(),
                          role: v.picklist(['system', 'user', 'assistant']),
                        }),
                      ),
                    ),
                  }),
                  lastBubbleBlockId: v.optional(v.string()),
                  expectsDedicatedReply: v.optional(v.boolean()),
                }),
                v.object({
                  type: v.literal('httpRequestToExecute'),
                  httpRequestToExecute: v.object({
                    url: v.string(),
                    headers: v.optional(v.record(v.string(), v.string())),
                    body: v.optional(v.any()),
                    method: v.optional(
                      v.picklist([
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
                  lastBubbleBlockId: v.optional(v.string()),
                  expectsDedicatedReply: v.optional(v.boolean()),
                }),
                v.object({
                  type: v.literal('startPropsToInject'),
                  startPropsToInject: v.partial(
                    v.object({
                      googleAnalyticsId: v.string(),
                      pixelIds: v.array(v.string()),
                      gtmId: v.string(),
                      customHeadCode: v.string(),
                    }),
                  ),
                  lastBubbleBlockId: v.optional(v.string()),
                  expectsDedicatedReply: v.optional(v.boolean()),
                }),
                v.object({
                  type: v.literal('pixel'),
                  pixel: v.union([
                    v.partial(
                      v.object({
                        pixelId: v.string(),
                        isInitSkip: v.boolean(),
                        params: v.array(
                          v.object({
                            id: v.string(),
                            key: v.optional(v.string()),
                            value: v.optional(v.any()),
                          }),
                        ),
                        eventType: v.custom<unknown>(
                          (input) => !v.safeParse(v.any(), input).success,
                        ),
                      }),
                    ),
                    LeadSchema,
                    v.object({
                      pixelId: v.optional(v.string()),
                      isInitSkip: v.optional(v.boolean()),
                      params: v.optional(
                        v.array(
                          v.object({
                            id: v.string(),
                            key: v.optional(v.string()),
                            value: v.optional(v.any()),
                          }),
                        ),
                      ),
                      eventType: v.literal('Custom'),
                      name: v.optional(v.string()),
                    }),
                  ]),
                  lastBubbleBlockId: v.optional(v.string()),
                  expectsDedicatedReply: v.optional(v.boolean()),
                }),
                v.object({
                  type: v.literal('stream'),
                  stream: v.literal(true),
                  lastBubbleBlockId: v.optional(v.string()),
                  expectsDedicatedReply: v.optional(v.boolean()),
                }),
                v.object({
                  type: v.literal('codeToExecute'),
                  codeToExecute: v.object({
                    args: v.record(v.string(), v.any()),
                    content: v.string(),
                  }),
                  lastBubbleBlockId: v.optional(v.string()),
                  expectsDedicatedReply: v.optional(v.boolean()),
                }),
                v.object({
                  type: v.literal('listenForWebhook'),
                  room: v.string(),
                  token: v.string(),
                  lastBubbleBlockId: v.optional(v.string()),
                  expectsDedicatedReply: v.optional(v.boolean()),
                }),
              ]),
            ),
            v.description('Actions to execute on the client side'),
          ),
        ),
        logs: v.optional(
          v.pipe(
            v.array(
              v.object({
                status: v.optional(v.string()),
                description: v.string(),
                details: v.optional(v.string()),
                context: v.optional(v.string()),
              }),
            ),
            v.description('Logs that were saved during the last execution'),
          ),
        ),
        dynamicTheme: v.optional(
          v.pipe(
            v.partial(
              v.object({
                hostAvatarUrl: v.string(),
                guestAvatarUrl: v.string(),
                backgroundUrl: v.string(),
              }),
            ),
            v.description(
              'If the typebot contains dynamic avatars, dynamicTheme returns the new avatar URLs whenever their variables are updated.',
            ),
          ),
        ),
        progress: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'If progress bar is enabled, this field will return a number between 0 and 100 indicating the current progress based on the longest remaining path of the flow.',
            ),
          ),
        ),
      }),
    ),
  postV1TemplatesTemplateSlugPreviewStartChat: oc
    .route({ method: 'POST', path: '/v1/templates/{templateSlug}/preview/startChat' })
    .input(
      v.object({
        templateSlug: v.string(),
        sessionId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Deprecated and ignored. Preview creation always returns a new session ID. Use the returned sessionId to continue the conversation; existing sessions are never replaced.',
            ),
          ),
        ),
        startFrom: v.optional(
          v.union([
            v.object({ type: v.literal('group'), groupId: v.string() }),
            v.object({ type: v.literal('event'), eventId: v.string() }),
          ]),
        ),
        message: v.optional(
          v.pipe(
            v.union([
              v.object({
                type: v.literal('text'),
                text: v.string(),
                metadata: v.optional(v.partial(v.object({ replyId: v.string() }))),
                attachedFileUrls: v.optional(
                  v.pipe(
                    v.array(v.string()),
                    v.description(
                      'Can only be provided if current input block is a text input block that allows attachments',
                    ),
                  ),
                ),
              }),
              v.pipe(
                v.object({ type: v.literal('audio'), url: v.string() }),
                v.description(
                  'Can only be provided if current input block is a text input block that allows audio clips',
                ),
              ),
              v.object({ type: v.literal('command'), command: v.string() }),
            ]),
            v.description(
              "Only provide it if your flow starts with an input block and you'd like to directly provide an answer to it.",
            ),
          ),
        ),
        isStreamEnabled: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'If enabled, you will be required to stream OpenAI completions on a client and send the generated response back to the API.',
            ),
          ),
        ),
        isOnlyRegistering: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'If set to `true`, it will only register the session and not start the bot. This is used for 3rd party chat platforms as it can require a session to be registered before sending the first message.',
            ),
          ),
        ),
        prefilledVariables: v.optional(
          v.pipe(
            v.record(v.string(), v.any()),
            v.description(
              '[More info about prefilled variables.](../../editor/variables#prefilled-variables)',
            ),
          ),
        ),
        textBubbleContentFormat: v.optional(
          v.optional(v.picklist(['richText', 'markdown']), 'richText'),
        ),
      }),
    )
    .output(
      v.object({
        previewWebhookRoom: v.optional(
          v.pipe(
            v.string(),
            v.description('Webhook channel for a preview, independent of its session ID.'),
          ),
        ),
        sessionId: v.pipe(v.string(), v.description('To save and use for /continueChat requests.')),
        typebot: v.object({
          id: v.string(),
          version: v.union([v.picklist(['3', '4', '5']), v.picklist(['6', '6.1'])]),
          theme: v.partial(
            v.object({
              general: v.partial(
                v.object({
                  font: v.union([
                    v.string(),
                    v.union([
                      GoogleSchema,
                      v.object({
                        type: v.literal('Custom'),
                        family: v.optional(v.string()),
                        css: v.optional(v.string()),
                        url: v.optional(
                          v.pipe(v.string(), v.description('Deprecated, use `css` instead')),
                        ),
                      }),
                    ]),
                  ]),
                  background: v.partial(
                    v.object({ type: v.picklist(['Color', 'Image', 'None']), content: v.string() }),
                  ),
                  progressBar: v.partial(
                    v.object({
                      isEnabled: v.boolean(),
                      color: v.string(),
                      backgroundColor: v.string(),
                      placement: v.picklist(['Top', 'Bottom']),
                      thickness: v.number(),
                      position: v.picklist(['fixed', 'absolute']),
                    }),
                  ),
                }),
              ),
              chat: v.partial(
                v.object({
                  container: v.partial(
                    v.object({
                      maxWidth: v.string(),
                      maxHeight: v.string(),
                      backgroundColor: v.string(),
                      color: v.string(),
                      blur: v.number(),
                      opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                      shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                      border: v.partial(
                        v.object({
                          thickness: v.number(),
                          color: v.string(),
                          roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                          customRoundeness: v.number(),
                          opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                        }),
                      ),
                    }),
                  ),
                  hostAvatar: v.partial(v.object({ isEnabled: v.boolean(), url: v.string() })),
                  guestAvatar: v.partial(v.object({ isEnabled: v.boolean(), url: v.string() })),
                  hostBubbles: v.partial(
                    v.object({
                      backgroundColor: v.string(),
                      color: v.string(),
                      blur: v.number(),
                      opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                      shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                      border: v.partial(
                        v.object({
                          thickness: v.number(),
                          color: v.string(),
                          roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                          customRoundeness: v.number(),
                          opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                        }),
                      ),
                    }),
                  ),
                  guestBubbles: v.partial(
                    v.object({
                      backgroundColor: v.string(),
                      color: v.string(),
                      blur: v.number(),
                      opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                      shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                      border: v.partial(
                        v.object({
                          thickness: v.number(),
                          color: v.string(),
                          roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                          customRoundeness: v.number(),
                          opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                        }),
                      ),
                    }),
                  ),
                  buttons: v.partial(
                    v.object({
                      backgroundColor: v.string(),
                      color: v.string(),
                      blur: v.number(),
                      opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                      shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                      border: v.partial(
                        v.object({
                          thickness: v.number(),
                          color: v.string(),
                          roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                          customRoundeness: v.number(),
                          opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                        }),
                      ),
                    }),
                  ),
                  inputs: v.partial(
                    v.object({
                      backgroundColor: v.string(),
                      color: v.string(),
                      blur: v.number(),
                      opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                      shadow: v.picklist(['none', 'sm', 'md', 'lg', 'xl', '2xl']),
                      border: v.partial(
                        v.object({
                          thickness: v.number(),
                          color: v.string(),
                          roundeness: v.picklist(['none', 'medium', 'large', 'custom']),
                          customRoundeness: v.number(),
                          opacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                        }),
                      ),
                      placeholderColor: v.string(),
                    }),
                  ),
                  roundness: v.pipe(
                    v.picklist(['none', 'medium', 'large']),
                    v.description('Deprecated, use `container.border.roundeness` instead'),
                  ),
                  buttonsInput: v.partial(v.object({ layout: v.picklist(['wrap', 'vertical']) })),
                }),
              ),
              customCss: v.string(),
            }),
          ),
          settings: v.partial(
            v.object({
              general: v.partial(
                v.object({
                  isBrandingEnabled: v.boolean(),
                  isTypingEmulationEnabled: v.boolean(),
                  isInputPrefillEnabled: v.boolean(),
                  isHideQueryParamsEnabled: v.boolean(),
                  isNewResultOnRefreshEnabled: v.boolean(),
                  rememberUser: v.partial(
                    v.object({ isEnabled: v.boolean(), storage: v.picklist(['session', 'local']) }),
                  ),
                  systemMessages: v.partial(
                    v.object({
                      invalidMessage: v.string(),
                      botClosed: v.string(),
                      networkErrorTitle: v.string(),
                      networkErrorMessage: v.string(),
                      popupBlockedTitle: v.string(),
                      popupBlockedDescription: v.string(),
                      popupBlockedButtonLabel: v.string(),
                      fileUploadError: v.string(),
                      fileUploadSizeError: v.string(),
                      whatsAppPictureChoiceSelectLabel: v.string(),
                    }),
                  ),
                }),
              ),
              typingEmulation: v.partial(
                v.object({
                  enabled: v.boolean(),
                  speed: v.number(),
                  maxDelay: v.number(),
                  delayBetweenBubbles: v.pipe(v.number(), v.minValue(0), v.maxValue(5)),
                  isDisabledOnFirstMessage: v.boolean(),
                }),
              ),
            }),
          ),
          publishedAt: v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
        lastMessageNewFormat: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The sent message is validated and formatted on the backend. For example, if for a date input you replied something like `tomorrow`, the backend will convert it to a date string. This field returns the formatted message.',
            ),
          ),
        ),
        messages: v.array(
          v.intersect([
            v.object({ id: v.string() }),
            v.union([
              v.object({
                type: v.literal('text'),
                content: v.union([
                  v.object({ type: v.literal('richText'), richText: v.optional(v.any()) }),
                  v.object({ type: v.literal('markdown'), markdown: v.string() }),
                ]),
              }),
              v.object({
                type: v.literal('image'),
                content: v.partial(
                  v.object({
                    url: v.string(),
                    clickLink: v.partial(v.object({ url: v.string(), alt: v.string() })),
                  }),
                ),
              }),
              v.object({
                type: v.literal('video'),
                content: v.partial(
                  v.object({
                    url: v.string(),
                    id: v.string(),
                    type: v.picklist(['url', 'youtube', 'vimeo', 'tiktok', 'gumlet']),
                    height: v.any(),
                    aspectRatio: v.string(),
                    maxWidth: v.string(),
                    queryParamsStr: v.string(),
                    areControlsDisplayed: v.boolean(),
                    isAutoplayEnabled: v.boolean(),
                  }),
                ),
              }),
              v.object({
                type: v.literal('audio'),
                content: v.partial(v.object({ url: v.string(), isAutoplayEnabled: v.boolean() })),
              }),
              v.object({
                type: v.literal('embed'),
                content: v.partial(
                  v.object({
                    url: v.string(),
                    height: v.any(),
                    waitForEvent: v.partial(
                      v.object({
                        isEnabled: v.boolean(),
                        name: v.string(),
                        saveDataInVariableId: v.string(),
                      }),
                    ),
                  }),
                ),
              }),
              v.object({
                type: v.literal('custom-embed'),
                content: v.object({
                  url: v.optional(v.string()),
                  waitForEventFunction: v.optional(
                    v.object({ args: v.record(v.string(), v.any()), content: v.string() }),
                  ),
                  initFunction: v.object({
                    args: v.record(v.string(), v.any()),
                    content: v.string(),
                  }),
                }),
              }),
            ]),
          ]),
        ),
        input: v.optional(
          v.intersect([
            v.union([
              v.union([
                TextInputSchema,
                ChoiceInputSchema,
                EmailInputSchema,
                v.object({
                  id: v.string(),
                  outgoingEdgeId: v.optional(v.string()),
                  type: v.literal('number input'),
                  options: v.optional(
                    v.partial(
                      v.object({
                        variableId: v.string(),
                        labels: v.partial(
                          v.object({ placeholder: v.string(), button: v.string() }),
                        ),
                        min: v.any(),
                        max: v.any(),
                        step: v.any(),
                        locale: v.pipe(v.string(), v.regex(/^[a-z]{2}(-[A-Z]{2})?$/)),
                        style: v.picklist(['decimal', 'currency', 'percent', 'unit']),
                        currency: v.string(),
                        unit: v.picklist([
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
                      }),
                    ),
                  ),
                }),
                UrlInputSchema,
                PhoneNumberInputSchema,
                DateInputSchema,
                TimeInputSchema,
                PaymentInputSchema,
                v.object({
                  id: v.string(),
                  outgoingEdgeId: v.optional(v.string()),
                  type: v.literal('rating input'),
                  options: v.optional(
                    v.partial(
                      v.object({
                        variableId: v.string(),
                        buttonType: v.union([v.literal('Icons'), v.literal('Numbers')]),
                        length: v.number(),
                        startsAt: v.any(),
                        labels: v.partial(
                          v.object({ left: v.string(), right: v.string(), button: v.string() }),
                        ),
                        customIcon: v.partial(
                          v.object({ isEnabled: v.boolean(), svg: v.string() }),
                        ),
                        isOneClickSubmitEnabled: v.boolean(),
                      }),
                    ),
                  ),
                }),
                FileInputSchema,
                PictureChoiceInputSchema,
                CardsSchema,
              ]),
              v.union([
                v.object({
                  id: v.string(),
                  outgoingEdgeId: v.optional(v.string()),
                  type: v.literal('choice input'),
                  items: v.array(
                    v.object({
                      id: v.string(),
                      blockId: v.optional(v.string()),
                      outgoingEdgeId: v.optional(v.string()),
                      content: v.optional(v.string()),
                      value: v.optional(v.string()),
                      displayCondition: v.optional(
                        v.partial(
                          v.object({
                            isEnabled: v.boolean(),
                            condition: v.partial(
                              v.object({
                                logicalOperator: v.picklist(['OR', 'AND']),
                                comparisons: v.array(
                                  v.partial(
                                    v.object({
                                      id: v.any(),
                                      variableId: v.any(),
                                      comparisonOperator: v.any(),
                                      value: v.any(),
                                    }),
                                  ),
                                ),
                              }),
                            ),
                          }),
                        ),
                      ),
                    }),
                  ),
                  options: v.optional(
                    v.partial(
                      v.object({
                        variableId: v.string(),
                        isMultipleChoice: v.boolean(),
                        buttonLabel: v.string(),
                        dynamicVariableId: v.string(),
                        isSearchable: v.boolean(),
                        searchInputPlaceholder: v.string(),
                        areInitialSearchButtonsVisible: v.boolean(),
                      }),
                    ),
                  ),
                }),
                v.object({
                  id: v.string(),
                  outgoingEdgeId: v.optional(v.string()),
                  type: v.literal('file input'),
                  options: v.optional(
                    v.partial(
                      v.object({
                        variableId: v.string(),
                        isRequired: v.boolean(),
                        isMultipleAllowed: v.boolean(),
                        labels: v.partial(
                          v.object({
                            placeholder: v.string(),
                            button: v.string(),
                            clear: v.string(),
                            skip: v.string(),
                            success: v.partial(
                              v.object({ single: v.string(), multiple: v.string() }),
                            ),
                          }),
                        ),
                        allowedFileTypes: v.partial(
                          v.object({ isEnabled: v.boolean(), types: v.array(v.string()) }),
                        ),
                        capture: v.picklist(['environment', 'user']),
                        sizeLimit: v.number(),
                        visibility: v.picklist(['Auto', 'Public', 'Private']),
                      }),
                    ),
                  ),
                }),
                v.object({
                  id: v.string(),
                  outgoingEdgeId: v.optional(v.string()),
                  type: v.literal('picture choice input'),
                  items: v.array(
                    v.object({
                      id: v.string(),
                      blockId: v.optional(v.string()),
                      outgoingEdgeId: v.optional(v.string()),
                      pictureSrc: v.optional(v.string()),
                      title: v.optional(v.string()),
                      description: v.optional(v.string()),
                      value: v.optional(v.string()),
                      displayCondition: v.optional(
                        v.partial(
                          v.object({
                            isEnabled: v.boolean(),
                            condition: v.partial(
                              v.object({
                                logicalOperator: v.picklist(['OR', 'AND']),
                                comparisons: v.array(
                                  v.partial(
                                    v.object({
                                      id: v.any(),
                                      variableId: v.any(),
                                      comparisonOperator: v.any(),
                                      value: v.any(),
                                    }),
                                  ),
                                ),
                              }),
                            ),
                          }),
                        ),
                      ),
                    }),
                  ),
                  options: v.optional(
                    v.partial(
                      v.object({
                        variableId: v.string(),
                        isMultipleChoice: v.boolean(),
                        isSearchable: v.boolean(),
                        buttonLabel: v.string(),
                        searchInputPlaceholder: v.string(),
                        dynamicItems: v.partial(
                          v.object({
                            isEnabled: v.boolean(),
                            titlesVariableId: v.string(),
                            descriptionsVariableId: v.string(),
                            pictureSrcsVariableId: v.string(),
                          }),
                        ),
                      }),
                    ),
                  ),
                }),
              ]),
            ]),
            v.partial(
              v.object({
                prefilledValue: v.string(),
                runtimeOptions: v.object({
                  paymentIntentSecret: v.string(),
                  amountLabel: v.string(),
                  publicKey: v.string(),
                }),
              }),
            ),
          ]),
        ),
        clientSideActions: v.optional(
          v.pipe(
            v.array(
              v.union([
                v.object({
                  type: v.literal('scriptToExecute'),
                  scriptToExecute: v.object({
                    content: v.string(),
                    isUnsafe: v.optional(
                      v.pipe(
                        v.boolean(),
                        v.description(
                          'Deprecated compatibility field. Servers emit true so older preview clients keep using their sandbox. Current clients ignore this field.',
                        ),
                      ),
                    ),
                    isCode: v.optional(v.boolean()),
                    args: v.array(
                      v.object({
                        id: v.string(),
                        value: v.optional(
                          v.union([
                            v.union([
                              v.union([v.union([v.string(), v.number()]), v.boolean()]),
                              v.array(v.union([v.string(), v.null()])),
                            ]),
                            v.null(),
                          ]),
                        ),
                      }),
                    ),
                  }),
                  lastBubbleBlockId: v.optional(v.string()),
                  expectsDedicatedReply: v.optional(v.boolean()),
                }),
                v.object({
                  type: v.literal('redirect'),
                  redirect: v.partial(v.object({ url: v.string(), isNewTab: v.boolean() })),
                  lastBubbleBlockId: v.optional(v.string()),
                  expectsDedicatedReply: v.optional(v.boolean()),
                }),
                v.object({
                  type: v.literal('chatwoot'),
                  chatwoot: v.object({
                    scriptToExecute: v.object({
                      content: v.string(),
                      isUnsafe: v.optional(
                        v.pipe(
                          v.boolean(),
                          v.description(
                            'Deprecated compatibility field. Servers emit true so older preview clients keep using their sandbox. Current clients ignore this field.',
                          ),
                        ),
                      ),
                      isCode: v.optional(v.boolean()),
                      args: v.array(
                        v.object({
                          id: v.string(),
                          value: v.optional(
                            v.union([
                              v.union([
                                v.union([v.union([v.any(), v.any()]), v.boolean()]),
                                v.array(v.union([v.string(), v.null()])),
                              ]),
                              v.null(),
                            ]),
                          ),
                        }),
                      ),
                    }),
                  }),
                  lastBubbleBlockId: v.optional(v.string()),
                  expectsDedicatedReply: v.optional(v.boolean()),
                }),
                v.object({
                  type: v.literal('googleAnalytics'),
                  googleAnalytics: v.partial(
                    v.object({
                      trackingId: v.string(),
                      category: v.string(),
                      action: v.string(),
                      label: v.string(),
                      value: v.any(),
                      sendTo: v.string(),
                    }),
                  ),
                  lastBubbleBlockId: v.optional(v.string()),
                  expectsDedicatedReply: v.optional(v.boolean()),
                }),
                v.object({
                  type: v.literal('wait'),
                  wait: v.object({ secondsToWaitFor: v.number() }),
                  lastBubbleBlockId: v.optional(v.string()),
                  expectsDedicatedReply: v.optional(v.boolean()),
                }),
                v.object({
                  type: v.literal('setVariable'),
                  setVariable: v.object({
                    scriptToExecute: v.object({
                      content: v.string(),
                      isUnsafe: v.optional(
                        v.pipe(
                          v.boolean(),
                          v.description(
                            'Deprecated compatibility field. Servers emit true so older preview clients keep using their sandbox. Current clients ignore this field.',
                          ),
                        ),
                      ),
                      isCode: v.optional(v.boolean()),
                      args: v.array(
                        v.object({
                          id: v.string(),
                          value: v.optional(
                            v.union([
                              v.union([
                                v.union([v.union([v.any(), v.any()]), v.boolean()]),
                                v.array(v.union([v.string(), v.null()])),
                              ]),
                              v.null(),
                            ]),
                          ),
                        }),
                      ),
                    }),
                  }),
                  lastBubbleBlockId: v.optional(v.string()),
                  expectsDedicatedReply: v.optional(v.boolean()),
                }),
                v.object({
                  type: v.literal('streamOpenAiChatCompletion'),
                  streamOpenAiChatCompletion: v.object({
                    messages: v.array(
                      v.partial(
                        v.object({
                          content: v.string(),
                          role: v.picklist(['system', 'user', 'assistant']),
                        }),
                      ),
                    ),
                  }),
                  lastBubbleBlockId: v.optional(v.string()),
                  expectsDedicatedReply: v.optional(v.boolean()),
                }),
                v.object({
                  type: v.literal('httpRequestToExecute'),
                  httpRequestToExecute: v.object({
                    url: v.string(),
                    headers: v.optional(v.record(v.string(), v.string())),
                    body: v.optional(v.any()),
                    method: v.optional(
                      v.picklist([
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
                  lastBubbleBlockId: v.optional(v.string()),
                  expectsDedicatedReply: v.optional(v.boolean()),
                }),
                v.object({
                  type: v.literal('startPropsToInject'),
                  startPropsToInject: v.partial(
                    v.object({
                      googleAnalyticsId: v.string(),
                      pixelIds: v.array(v.string()),
                      gtmId: v.string(),
                      customHeadCode: v.string(),
                    }),
                  ),
                  lastBubbleBlockId: v.optional(v.string()),
                  expectsDedicatedReply: v.optional(v.boolean()),
                }),
                v.object({
                  type: v.literal('pixel'),
                  pixel: v.union([
                    v.partial(
                      v.object({
                        pixelId: v.string(),
                        isInitSkip: v.boolean(),
                        params: v.array(
                          v.object({
                            id: v.string(),
                            key: v.optional(v.string()),
                            value: v.optional(v.any()),
                          }),
                        ),
                        eventType: v.custom<unknown>(
                          (input) => !v.safeParse(v.any(), input).success,
                        ),
                      }),
                    ),
                    LeadSchema,
                    v.object({
                      pixelId: v.optional(v.string()),
                      isInitSkip: v.optional(v.boolean()),
                      params: v.optional(
                        v.array(
                          v.object({
                            id: v.string(),
                            key: v.optional(v.string()),
                            value: v.optional(v.any()),
                          }),
                        ),
                      ),
                      eventType: v.literal('Custom'),
                      name: v.optional(v.string()),
                    }),
                  ]),
                  lastBubbleBlockId: v.optional(v.string()),
                  expectsDedicatedReply: v.optional(v.boolean()),
                }),
                v.object({
                  type: v.literal('stream'),
                  stream: v.literal(true),
                  lastBubbleBlockId: v.optional(v.string()),
                  expectsDedicatedReply: v.optional(v.boolean()),
                }),
                v.object({
                  type: v.literal('codeToExecute'),
                  codeToExecute: v.object({
                    args: v.record(v.string(), v.any()),
                    content: v.string(),
                  }),
                  lastBubbleBlockId: v.optional(v.string()),
                  expectsDedicatedReply: v.optional(v.boolean()),
                }),
                v.object({
                  type: v.literal('listenForWebhook'),
                  room: v.string(),
                  token: v.string(),
                  lastBubbleBlockId: v.optional(v.string()),
                  expectsDedicatedReply: v.optional(v.boolean()),
                }),
              ]),
            ),
            v.description('Actions to execute on the client side'),
          ),
        ),
        logs: v.optional(
          v.pipe(
            v.array(
              v.object({
                status: v.optional(v.string()),
                description: v.string(),
                details: v.optional(v.string()),
                context: v.optional(v.string()),
              }),
            ),
            v.description('Logs that were saved during the last execution'),
          ),
        ),
        dynamicTheme: v.optional(
          v.pipe(
            v.partial(
              v.object({
                hostAvatarUrl: v.string(),
                guestAvatarUrl: v.string(),
                backgroundUrl: v.string(),
              }),
            ),
            v.description(
              'If the typebot contains dynamic avatars, dynamicTheme returns the new avatar URLs whenever their variables are updated.',
            ),
          ),
        ),
        progress: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'If progress bar is enabled, this field will return a number between 0 and 100 indicating the current progress based on the longest remaining path of the flow.',
            ),
          ),
        ),
      }),
    ),
  getBlockTypeOauthAuthorize: oc
    .route({ method: 'GET', path: '/{blockType}/oauth/authorize' })
    .input(
      v.object({
        blockType: v.string(),
        clientId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.string(),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.string(),
          ),
        ),
      }),
    ),
  postStripeWebhook: oc
    .route({
      method: 'POST',
      path: '/stripe/webhook',
      tags: ['Billing'],
      summary: 'Handle webhook',
    })
    .input(v.string())
    .output(v.object({ message: v.string() })),
  getV1BillingUsage: oc
    .route({
      method: 'GET',
      path: '/v1/billing/usage',
      tags: ['Billing'],
      summary: 'Get current plan usage',
    })
    .input(
      v.object({
        workspaceId: v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.description('[Where to find my workspace ID?](../how-to#how-to-find-my-workspaceid)'),
        ),
      }),
    )
    .output(
      v.object({
        totalChatsUsed: v.number(),
        resetsAt: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      }),
    ),
  getV1BillingInvoices: oc
    .route({
      method: 'GET',
      path: '/v1/billing/invoices',
      tags: ['Billing'],
      summary: 'List invoices',
    })
    .input(
      v.object({
        workspaceId: v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.description('[Where to find my workspace ID?](../how-to#how-to-find-my-workspaceid)'),
        ),
      }),
    )
    .output(
      v.object({
        invoices: v.array(
          v.object({
            id: v.string(),
            url: v.string(),
            amount: v.number(),
            currency: v.string(),
            date: v.union([v.number(), v.null()]),
          }),
        ),
      }),
    ),
}
