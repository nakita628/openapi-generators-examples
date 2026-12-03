import * as v from 'valibot'

export const StartSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('start'),
  label: v.string(),
})

export type StartSchema = v.InferOutput<typeof StartSchema>

export const TextSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('text'),
  content: v.optional(
    v.partial(v.object({ html: v.string(), richText: v.array(v.any()), plainText: v.string() })),
  ),
})

export type TextSchema = v.InferOutput<typeof TextSchema>

export const ImageSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('image'),
  content: v.optional(
    v.partial(
      v.object({
        url: v.string(),
        clickLink: v.partial(v.object({ url: v.string(), alt: v.string() })),
      }),
    ),
  ),
})

export type ImageSchema = v.InferOutput<typeof ImageSchema>

export const VideoSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('video'),
  content: v.optional(
    v.partial(
      v.object({
        url: v.string(),
        id: v.string(),
        type: v.picklist(['url', 'youtube', 'vimeo', 'tiktok', 'gumlet']),
        height: v.union([v.string(), v.number()]),
        aspectRatio: v.string(),
        maxWidth: v.string(),
        queryParamsStr: v.string(),
        areControlsDisplayed: v.boolean(),
        isAutoplayEnabled: v.boolean(),
      }),
    ),
  ),
})

export type VideoSchema = v.InferOutput<typeof VideoSchema>

export const EmbedSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('embed'),
  content: v.optional(
    v.partial(
      v.object({
        url: v.string(),
        height: v.union([v.string(), v.number()]),
        waitForEvent: v.partial(
          v.object({ isEnabled: v.boolean(), name: v.string(), saveDataInVariableId: v.string() }),
        ),
      }),
    ),
  ),
})

export type EmbedSchema = v.InferOutput<typeof EmbedSchema>

export const AudioSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('audio'),
  content: v.optional(v.partial(v.object({ url: v.string(), isAutoplayEnabled: v.boolean() }))),
})

export type AudioSchema = v.InferOutput<typeof AudioSchema>

export const TextInputSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('text input'),
  options: v.optional(
    v.partial(
      v.object({
        labels: v.partial(v.object({ placeholder: v.string(), button: v.string() })),
        variableId: v.string(),
        isLong: v.boolean(),
        inputMode: v.picklist(['text', 'decimal', 'numeric', 'tel', 'search', 'email', 'url']),
        audioClip: v.partial(
          v.object({
            isEnabled: v.boolean(),
            saveVariableId: v.string(),
            visibility: v.picklist(['Auto', 'Public', 'Private']),
          }),
        ),
        attachments: v.partial(
          v.object({
            isEnabled: v.boolean(),
            saveVariableId: v.string(),
            visibility: v.picklist(['Auto', 'Public', 'Private']),
          }),
        ),
      }),
    ),
  ),
})

export type TextInputSchema = v.InferOutput<typeof TextInputSchema>

export const EmailInputSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('email input'),
  options: v.optional(
    v.partial(
      v.object({
        variableId: v.string(),
        labels: v.partial(v.object({ placeholder: v.string(), button: v.string() })),
        retryMessageContent: v.string(),
      }),
    ),
  ),
})

export type EmailInputSchema = v.InferOutput<typeof EmailInputSchema>

export const NumberInputSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('number input'),
  options: v.optional(
    v.partial(
      v.object({
        variableId: v.string(),
        labels: v.partial(v.object({ placeholder: v.string(), button: v.string() })),
        min: v.union([v.string(), v.number()]),
        max: v.union([v.string(), v.number()]),
        step: v.union([v.string(), v.number()]),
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
})

export type NumberInputSchema = v.InferOutput<typeof NumberInputSchema>

export const UrlInputSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('url input'),
  options: v.optional(
    v.partial(
      v.object({
        variableId: v.string(),
        labels: v.partial(v.object({ placeholder: v.string(), button: v.string() })),
        retryMessageContent: v.string(),
      }),
    ),
  ),
})

export type UrlInputSchema = v.InferOutput<typeof UrlInputSchema>

export const PhoneNumberInputSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('phone number input'),
  options: v.optional(
    v.partial(
      v.object({
        variableId: v.string(),
        labels: v.partial(v.object({ placeholder: v.string(), button: v.string() })),
        retryMessageContent: v.string(),
        defaultCountryCode: v.string(),
      }),
    ),
  ),
})

export type PhoneNumberInputSchema = v.InferOutput<typeof PhoneNumberInputSchema>

export const DateInputSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('date input'),
  options: v.optional(
    v.partial(
      v.object({
        variableId: v.string(),
        labels: v.partial(
          v.object({
            button: v.string(),
            from: v.string(),
            to: v.string(),
            separator: v.pipe(
              v.string(),
              v.description(
                "Word joining the start and end date in the submitted range value, e.g. the 'to' in '01/01/2024 to 05/01/2024'",
              ),
            ),
          }),
        ),
        hasTime: v.boolean(),
        isRange: v.boolean(),
        format: v.pipe(
          v.string(),
          v.description('Format of the string is based on Unicode Technical Standard #35'),
        ),
        min: v.string(),
        max: v.string(),
      }),
    ),
  ),
})

export type DateInputSchema = v.InferOutput<typeof DateInputSchema>

export const TimeInputSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('time input'),
  options: v.optional(
    v.partial(
      v.object({
        variableId: v.string(),
        labels: v.partial(v.object({ button: v.string() })),
        format: v.pipe(
          v.string(),
          v.description('Format of the string is based on Unicode Technical Standard #35'),
        ),
      }),
    ),
  ),
})

export type TimeInputSchema = v.InferOutput<typeof TimeInputSchema>

export const PaymentInputSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('payment input'),
  options: v.optional(
    v.partial(
      v.object({
        variableId: v.string(),
        provider: v.literal('Stripe'),
        labels: v.partial(v.object({ button: v.string(), success: v.string() })),
        additionalInformation: v.partial(
          v.object({
            description: v.string(),
            name: v.string(),
            email: v.string(),
            phoneNumber: v.string(),
            address: v.partial(
              v.object({
                country: v.string(),
                line1: v.string(),
                line2: v.string(),
                state: v.string(),
                city: v.string(),
                postalCode: v.string(),
              }),
            ),
          }),
        ),
        credentialsId: v.string(),
        currency: v.string(),
        amount: v.string(),
        retryMessageContent: v.string(),
      }),
    ),
  ),
})

export type PaymentInputSchema = v.InferOutput<typeof PaymentInputSchema>

export const RatingInputSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('rating input'),
  options: v.optional(
    v.partial(
      v.object({
        variableId: v.string(),
        buttonType: v.union([v.literal('Icons'), v.literal('Numbers')]),
        length: v.number(),
        startsAt: v.union([v.string(), v.number()]),
        labels: v.partial(v.object({ left: v.string(), right: v.string(), button: v.string() })),
        customIcon: v.partial(v.object({ isEnabled: v.boolean(), svg: v.string() })),
        isOneClickSubmitEnabled: v.boolean(),
      }),
    ),
  ),
})

export type RatingInputSchema = v.InferOutput<typeof RatingInputSchema>

export const CardsSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('cards'),
  items: v.array(
    v.object({
      id: v.string(),
      outgoingEdgeId: v.optional(v.string()),
      options: v.optional(
        v.partial(
          v.object({
            displayCondition: v.partial(
              v.object({
                isEnabled: v.boolean(),
                condition: v.partial(
                  v.object({
                    logicalOperator: v.picklist(['OR', 'AND']),
                    comparisons: v.array(
                      v.object({
                        id: v.string(),
                        variableId: v.optional(v.string()),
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
                ),
              }),
            ),
            internalValue: v.union([v.string(), v.null()]),
          }),
        ),
      ),
      imageUrl: v.optional(v.union([v.string(), v.null()])),
      title: v.optional(v.union([v.string(), v.null()])),
      description: v.optional(v.union([v.string(), v.null()])),
      paths: v.optional(
        v.array(
          v.object({
            id: v.string(),
            text: v.optional(v.string()),
            outgoingEdgeId: v.optional(v.string()),
          }),
        ),
      ),
    }),
  ),
  options: v.optional(
    v.partial(
      v.object({
        variableId: v.string(),
        saveResponseMapping: v.array(
          v.partial(
            v.object({
              field: v.picklist(['Image URL', 'Title', 'Description', 'Button', 'Internal Value']),
              variableId: v.string(),
            }),
          ),
        ),
      }),
    ),
  ),
})

export type CardsSchema = v.InferOutput<typeof CardsSchema>

export const ChoiceInputSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('choice input'),
  items: v.array(
    v.object({
      id: v.string(),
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
                  v.object({
                    id: v.string(),
                    variableId: v.optional(v.string()),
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
})

export type ChoiceInputSchema = v.InferOutput<typeof ChoiceInputSchema>

export const FileInputSchema = v.object({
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
            success: v.partial(v.object({ single: v.string(), multiple: v.string() })),
          }),
        ),
        allowedFileTypes: v.partial(
          v.object({ isEnabled: v.boolean(), types: v.array(v.string()) }),
        ),
        capture: v.picklist(['environment', 'user']),
        visibility: v.picklist(['Auto', 'Public', 'Private']),
      }),
    ),
  ),
})

export type FileInputSchema = v.InferOutput<typeof FileInputSchema>

export const PictureChoiceInputSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('picture choice input'),
  items: v.array(
    v.object({
      id: v.string(),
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
                  v.object({
                    id: v.string(),
                    variableId: v.optional(v.string()),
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
})

export type PictureChoiceInputSchema = v.InferOutput<typeof PictureChoiceInputSchema>

export const CodeSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('Code'),
  options: v.optional(
    v.partial(
      v.object({
        name: v.string(),
        content: v.string(),
        isExecutedOnClient: v.boolean(),
        shouldExecuteInParentContext: v.boolean(),
      }),
    ),
  ),
})

export type CodeSchema = v.InferOutput<typeof CodeSchema>

export const RedirectSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('Redirect'),
  options: v.optional(v.partial(v.object({ url: v.string(), isNewTab: v.boolean() }))),
})

export type RedirectSchema = v.InferOutput<typeof RedirectSchema>

export const CustomSchema = v.object({
  variableId: v.optional(v.string()),
  isExecutedOnClient: v.optional(v.boolean()),
  expressionToEvaluate: v.optional(v.string()),
  isCode: v.optional(v.boolean()),
  expressionDescription: v.optional(v.string()),
  saveErrorInVariableId: v.optional(v.string()),
  type: v.literal('Custom'),
})

export type CustomSchema = v.InferOutput<typeof CustomSchema>

export const NowSchema = v.object({
  variableId: v.optional(v.string()),
  isExecutedOnClient: v.optional(v.boolean()),
  type: v.picklist(['Now', 'Yesterday', 'Tomorrow']),
  timeZone: v.optional(v.string()),
})

export type NowSchema = v.InferOutput<typeof NowSchema>

export const TodaySchema = v.object({
  variableId: v.optional(v.string()),
  isExecutedOnClient: v.optional(v.boolean()),
  type: v.picklist([
    'Today',
    'Moment of the day',
    'Empty',
    'Environment name',
    'User ID',
    'Result ID',
    'Random ID',
    'Phone number',
    'Contact name',
    'Transcript',
    'Referral Click ID',
    'Referral Source ID',
    'Device type',
  ]),
})

export type TodaySchema = v.InferOutput<typeof TodaySchema>

export const MapItemWithSameIndexSchema = v.object({
  variableId: v.optional(v.string()),
  isExecutedOnClient: v.optional(v.boolean()),
  type: v.literal('Map item with same index'),
  mapListItemParams: v.optional(
    v.partial(
      v.object({
        baseItemVariableId: v.string(),
        baseListVariableId: v.string(),
        targetListVariableId: v.string(),
      }),
    ),
  ),
})

export type MapItemWithSameIndexSchema = v.InferOutput<typeof MapItemWithSameIndexSchema>

export const AppendValuesSchema = v.object({
  variableId: v.optional(v.string()),
  isExecutedOnClient: v.optional(v.boolean()),
  type: v.literal('Append value(s)'),
  item: v.optional(v.string()),
})

export type AppendValuesSchema = v.InferOutput<typeof AppendValuesSchema>

export const PopSchema = v.object({
  variableId: v.optional(v.string()),
  isExecutedOnClient: v.optional(v.boolean()),
  type: v.picklist(['Pop', 'Shift']),
  saveItemInVariableId: v.optional(v.string()),
})

export type PopSchema = v.InferOutput<typeof PopSchema>

export const SetVariableSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('Set variable'),
  options: v.optional(
    v.union([
      v.partial(
        v.object({
          variableId: v.string(),
          isExecutedOnClient: v.boolean(),
          expressionToEvaluate: v.string(),
          isCode: v.boolean(),
          expressionDescription: v.string(),
          saveErrorInVariableId: v.string(),
          type: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
        }),
      ),
      CustomSchema,
      NowSchema,
      TodaySchema,
      MapItemWithSameIndexSchema,
      AppendValuesSchema,
      PopSchema,
    ]),
  ),
})

export type SetVariableSchema = v.InferOutput<typeof SetVariableSchema>

export const TypebotLinkSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('Typebot link'),
  options: v.optional(
    v.partial(v.object({ typebotId: v.string(), groupId: v.string(), mergeResults: v.boolean() })),
  ),
})

export type TypebotLinkSchema = v.InferOutput<typeof TypebotLinkSchema>

export const WaitSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('Wait'),
  options: v.optional(
    v.partial(v.object({ secondsToWaitFor: v.string(), shouldPause: v.boolean() })),
  ),
})

export type WaitSchema = v.InferOutput<typeof WaitSchema>

export const JumpSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('Jump'),
  options: v.optional(v.partial(v.object({ groupId: v.string(), blockId: v.string() }))),
})

export type JumpSchema = v.InferOutput<typeof JumpSchema>

export const ReturnSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('Return'),
})

export type ReturnSchema = v.InferOutput<typeof ReturnSchema>

export const ConditionSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('Condition'),
  items: v.array(
    v.object({
      id: v.string(),
      outgoingEdgeId: v.optional(v.string()),
      content: v.optional(
        v.partial(
          v.object({
            logicalOperator: v.picklist(['OR', 'AND']),
            comparisons: v.array(
              v.object({
                id: v.string(),
                variableId: v.optional(v.string()),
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
        ),
      ),
    }),
  ),
  options: v.optional(v.custom<unknown>((input) => !v.safeParse(v.any(), input).success)),
})

export type ConditionSchema = v.InferOutput<typeof ConditionSchema>

export const AbTestSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('AB test'),
  items: v.tuple([
    v.object({ id: v.string(), outgoingEdgeId: v.optional(v.string()), path: v.literal('a') }),
    v.object({ id: v.string(), outgoingEdgeId: v.optional(v.string()), path: v.literal('b') }),
  ]),
  options: v.optional(
    v.partial(v.object({ aPercent: v.pipe(v.number(), v.minValue(0), v.maxValue(100)) })),
  ),
})

export type AbTestSchema = v.InferOutput<typeof AbTestSchema>

export const WebhookSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('webhook'),
  options: v.optional(
    v.partial(
      v.object({
        responseVariableMapping: v.array(
          v.object({
            id: v.string(),
            variableId: v.optional(v.string()),
            bodyPath: v.optional(v.string()),
          }),
        ),
      }),
    ),
  ),
})

export type WebhookSchema = v.InferOutput<typeof WebhookSchema>

export const ChatwootSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('Chatwoot'),
  options: v.optional(
    v.partial(
      v.object({
        task: v.picklist(['Show widget', 'Close widget']),
        baseUrl: v.string(),
        websiteToken: v.string(),
        user: v.partial(
          v.object({
            id: v.string(),
            email: v.string(),
            name: v.string(),
            avatarUrl: v.string(),
            phoneNumber: v.string(),
          }),
        ),
      }),
    ),
  ),
})

export type ChatwootSchema = v.InferOutput<typeof ChatwootSchema>

export const GoogleAnalyticsSchema = v.object({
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
        value: v.union([v.string(), v.number()]),
        sendTo: v.string(),
      }),
    ),
  ),
})

export type GoogleAnalyticsSchema = v.InferOutput<typeof GoogleAnalyticsSchema>

export const CreateChatCompletionSchema = v.object({
  task: v.literal('Create chat completion'),
  model: v.optional(v.string()),
  messages: v.optional(
    v.array(
      v.union([
        v.object({
          id: v.string(),
          role: v.optional(v.picklist(['system', 'user', 'assistant'])),
          content: v.optional(v.string()),
          name: v.optional(v.string()),
        }),
        v.object({
          id: v.string(),
          role: v.literal('Messages sequence ✨'),
          content: v.optional(
            v.partial(
              v.object({
                assistantMessagesVariableId: v.string(),
                userMessagesVariableId: v.string(),
              }),
            ),
          ),
        }),
        v.object({
          id: v.string(),
          role: v.literal('Dialogue'),
          dialogueVariableId: v.optional(v.string()),
          startsBy: v.optional(v.picklist(['user', 'assistant'])),
        }),
      ]),
    ),
  ),
  advancedSettings: v.optional(
    v.partial(v.object({ temperature: v.union([v.string(), v.number()]) })),
  ),
  responseMapping: v.optional(
    v.array(
      v.object({
        id: v.string(),
        valueToExtract: v.picklist([
          'Message content',
          'Total tokens',
          'Prompt tokens',
          'Completion tokens',
        ]),
        variableId: v.optional(v.string()),
      }),
    ),
  ),
  credentialsId: v.optional(v.string()),
  baseUrl: v.optional(v.string()),
  apiVersion: v.optional(v.string()),
})

export type CreateChatCompletionSchema = v.InferOutput<typeof CreateChatCompletionSchema>

export const CreateImageSchema = v.object({
  task: v.literal('Create image'),
  prompt: v.optional(v.string()),
  advancedOptions: v.partial(v.object({ size: v.picklist(['256x256', '512x512', '1024x1024']) })),
  responseMapping: v.array(
    v.object({
      id: v.string(),
      valueToExtract: v.literal('Image URL'),
      variableId: v.optional(v.string()),
    }),
  ),
  credentialsId: v.optional(v.string()),
  baseUrl: v.optional(v.string()),
  apiVersion: v.optional(v.string()),
})

export type CreateImageSchema = v.InferOutput<typeof CreateImageSchema>

export const CreateSpeechSchema = v.object({
  credentialsId: v.optional(v.string()),
  baseUrl: v.optional(v.string()),
  apiVersion: v.optional(v.string()),
  task: v.literal('Create speech'),
  model: v.optional(v.string()),
  input: v.optional(v.string()),
  voice: v.optional(v.picklist(['alloy', 'echo', 'fable', 'onyx', 'nova', 'shimmer'])),
  saveUrlInVariableId: v.optional(v.string()),
})

export type CreateSpeechSchema = v.InferOutput<typeof CreateSpeechSchema>

export const OpenaiSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('OpenAI'),
  options: v.optional(
    v.union([
      v.partial(
        v.object({
          task: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
          credentialsId: v.string(),
          baseUrl: v.string(),
          apiVersion: v.string(),
        }),
      ),
      CreateChatCompletionSchema,
      CreateImageSchema,
      CreateSpeechSchema,
    ]),
  ),
})

export type OpenaiSchema = v.InferOutput<typeof OpenaiSchema>

export const EmailSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('Email'),
  options: v.optional(
    v.partial(
      v.object({
        credentialsId: v.string(),
        isCustomBody: v.boolean(),
        isBodyCode: v.boolean(),
        recipients: v.array(v.string()),
        subject: v.string(),
        body: v.string(),
        replyTo: v.string(),
        cc: v.array(v.string()),
        bcc: v.array(v.string()),
        attachmentsVariableId: v.string(),
      }),
    ),
  ),
})

export type EmailSchema = v.InferOutput<typeof EmailSchema>

export const LeadSchema = v.object({
  pixelId: v.optional(v.string()),
  isInitSkip: v.optional(v.boolean()),
  params: v.optional(
    v.array(v.object({ id: v.string(), key: v.optional(v.string()), value: v.optional(v.any()) })),
  ),
  eventType: v.picklist([
    'Lead',
    'Contact',
    'CompleteRegistration',
    'Schedule',
    'SubmitApplication',
    'ViewContent',
    'AddPaymentInfo',
    'AddToCart',
    'AddToWishlist',
    'CustomizeProduct',
    'Donate',
    'FindLocation',
    'InitiateCheckout',
    'Purchase',
    'Search',
    'StartTrial',
    'Subscribe',
  ]),
})

export type LeadSchema = v.InferOutput<typeof LeadSchema>

export const PixelSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('Pixel'),
  options: v.optional(
    v.union([
      v.partial(
        v.object({
          pixelId: v.string(),
          isInitSkip: v.boolean(),
          params: v.array(
            v.object({ id: v.string(), key: v.optional(v.string()), value: v.optional(v.any()) }),
          ),
          eventType: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
        }),
      ),
      LeadSchema,
      v.object({
        pixelId: v.optional(v.string()),
        isInitSkip: v.optional(v.boolean()),
        params: v.optional(
          v.array(
            v.object({ id: v.string(), key: v.optional(v.string()), value: v.optional(v.any()) }),
          ),
        ),
        eventType: v.literal('Custom'),
        name: v.optional(v.string()),
      }),
    ]),
  ),
})

export type PixelSchema = v.InferOutput<typeof PixelSchema>

export const GetDataFromSheetSchema = v.object({
  credentialsId: v.optional(v.string()),
  sheetId: v.optional(v.string()),
  spreadsheetId: v.optional(v.string()),
  action: v.literal('Get data from sheet'),
  filter: v.optional(
    v.partial(
      v.object({
        comparisons: v.array(
          v.object({
            id: v.string(),
            column: v.optional(v.string()),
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
        logicalOperator: v.picklist(['OR', 'AND']),
      }),
    ),
  ),
  cellsToExtract: v.optional(
    v.array(
      v.object({
        column: v.optional(v.string()),
        id: v.string(),
        variableId: v.optional(v.string()),
      }),
    ),
  ),
  totalRowsToExtract: v.optional(v.picklist(['All', 'First', 'Last', 'Random'])),
})

export type GetDataFromSheetSchema = v.InferOutput<typeof GetDataFromSheetSchema>

export const InsertARowSchema = v.object({
  credentialsId: v.optional(v.string()),
  sheetId: v.optional(v.string()),
  spreadsheetId: v.optional(v.string()),
  action: v.literal('Insert a row'),
  cellsToInsert: v.optional(
    v.array(
      v.object({ column: v.optional(v.string()), value: v.optional(v.string()), id: v.string() }),
    ),
  ),
})

export type InsertARowSchema = v.InferOutput<typeof InsertARowSchema>

export const UpdateARowSchema = v.object({
  credentialsId: v.optional(v.string()),
  sheetId: v.optional(v.string()),
  spreadsheetId: v.optional(v.string()),
  action: v.literal('Update a row'),
  cellsToUpsert: v.optional(
    v.array(
      v.object({ column: v.optional(v.string()), value: v.optional(v.string()), id: v.string() }),
    ),
  ),
  filter: v.optional(
    v.partial(
      v.object({
        comparisons: v.array(
          v.object({
            id: v.string(),
            column: v.optional(v.string()),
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
        logicalOperator: v.picklist(['OR', 'AND']),
      }),
    ),
  ),
})

export type UpdateARowSchema = v.InferOutput<typeof UpdateARowSchema>

export const GoogleSheetsSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('Google Sheets'),
  options: v.optional(
    v.union([
      GetDataFromSheetSchema,
      InsertARowSchema,
      UpdateARowSchema,
      v.partial(
        v.object({
          credentialsId: v.string(),
          sheetId: v.string(),
          spreadsheetId: v.string(),
          action: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
        }),
      ),
    ]),
  ),
})

export type GoogleSheetsSchema = v.InferOutput<typeof GoogleSheetsSchema>

export const MakeComSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('Make.com'),
  options: v.optional(
    v.partial(
      v.object({
        variablesForTest: v.array(
          v.object({
            id: v.string(),
            variableId: v.optional(v.string()),
            value: v.optional(v.string()),
          }),
        ),
        responseVariableMapping: v.array(
          v.object({
            id: v.string(),
            variableId: v.optional(v.string()),
            bodyPath: v.optional(v.string()),
          }),
        ),
        isCustomBody: v.boolean(),
        isExecutedOnClient: v.boolean(),
        webhook: v.partial(
          v.object({
            queryParams: v.array(
              v.object({
                id: v.string(),
                key: v.optional(v.string()),
                value: v.optional(v.string()),
              }),
            ),
            headers: v.array(
              v.object({
                id: v.string(),
                key: v.optional(v.string()),
                value: v.optional(v.string()),
              }),
            ),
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
})

export type MakeComSchema = v.InferOutput<typeof MakeComSchema>

export const PabblySchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('Pabbly'),
  options: v.optional(
    v.partial(
      v.object({
        variablesForTest: v.array(
          v.object({
            id: v.string(),
            variableId: v.optional(v.string()),
            value: v.optional(v.string()),
          }),
        ),
        responseVariableMapping: v.array(
          v.object({
            id: v.string(),
            variableId: v.optional(v.string()),
            bodyPath: v.optional(v.string()),
          }),
        ),
        isCustomBody: v.boolean(),
        isExecutedOnClient: v.boolean(),
        webhook: v.partial(
          v.object({
            queryParams: v.array(
              v.object({
                id: v.string(),
                key: v.optional(v.string()),
                value: v.optional(v.string()),
              }),
            ),
            headers: v.array(
              v.object({
                id: v.string(),
                key: v.optional(v.string()),
                value: v.optional(v.string()),
              }),
            ),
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
})

export type PabblySchema = v.InferOutput<typeof PabblySchema>

export const ZapierSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('Zapier'),
  options: v.optional(
    v.partial(
      v.object({
        variablesForTest: v.array(
          v.object({
            id: v.string(),
            variableId: v.optional(v.string()),
            value: v.optional(v.string()),
          }),
        ),
        responseVariableMapping: v.array(
          v.object({
            id: v.string(),
            variableId: v.optional(v.string()),
            bodyPath: v.optional(v.string()),
          }),
        ),
        isCustomBody: v.boolean(),
        isExecutedOnClient: v.boolean(),
        webhook: v.partial(
          v.object({
            queryParams: v.array(
              v.object({
                id: v.string(),
                key: v.optional(v.string()),
                value: v.optional(v.string()),
              }),
            ),
            headers: v.array(
              v.object({
                id: v.string(),
                key: v.optional(v.string()),
                value: v.optional(v.string()),
              }),
            ),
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
})

export type ZapierSchema = v.InferOutput<typeof ZapierSchema>

export const AskAssistantSchema = v.object({
  baseUrl: v.optional(v.string()),
  apiVersion: v.optional(v.string()),
  credentialsId: v.optional(v.string()),
  action: v.literal('Ask Assistant'),
  assistantId: v.optional(v.string()),
  threadVariableId: v.optional(v.string()),
  message: v.optional(v.string()),
  functions: v.optional(v.array(v.partial(v.object({ name: v.string(), code: v.string() })))),
  additionalInstructions: v.optional(v.string()),
  responseMapping: v.optional(
    v.array(
      v.partial(v.object({ item: v.picklist(['Message', 'Thread ID']), variableId: v.string() })),
    ),
  ),
  threadId: v.optional(v.string()),
})

export type AskAssistantSchema = v.InferOutput<typeof AskAssistantSchema>

export const AskModelSchema = v.object({
  baseUrl: v.optional(v.string()),
  apiVersion: v.optional(v.string()),
  credentialsId: v.optional(v.string()),
  action: v.literal('Ask Model'),
  model: v.optional(v.string()),
  message: v.optional(v.string()),
  instructions: v.optional(v.string()),
  responseIdVariableId: v.optional(v.string()),
  fileSearchVectorStoreIds: v.optional(v.array(v.string())),
  fileSearchMaxNumResults: v.optional(v.union([v.string(), v.number()])),
  fileSearchScoreThreshold: v.optional(v.union([v.string(), v.number()])),
  webSearchEnabled: v.optional(v.boolean()),
  codeInterpreterEnabled: v.optional(v.boolean()),
  functions: v.optional(
    v.array(
      v.partial(
        v.object({
          name: v.string(),
          description: v.string(),
          parameters: v.array(
            v.union([
              v.partial(
                v.object({
                  type: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
                }),
              ),
              v.object({
                type: v.literal('string'),
                name: v.optional(v.string()),
                description: v.optional(v.string()),
                required: v.optional(v.boolean()),
              }),
              v.object({
                type: v.literal('number'),
                name: v.optional(v.string()),
                description: v.optional(v.string()),
                required: v.optional(v.boolean()),
              }),
              v.object({
                type: v.literal('boolean'),
                name: v.optional(v.string()),
                description: v.optional(v.string()),
                required: v.optional(v.boolean()),
              }),
              v.object({
                type: v.literal('enum'),
                values: v.optional(v.array(v.string())),
                name: v.optional(v.string()),
                description: v.optional(v.string()),
                required: v.optional(v.boolean()),
              }),
            ]),
          ),
          code: v.string(),
        }),
      ),
    ),
  ),
  temperature: v.optional(v.union([v.string(), v.number()])),
  responseMapping: v.optional(
    v.array(
      v.partial(v.object({ item: v.picklist(['Message', 'Response ID']), variableId: v.string() })),
    ),
  ),
})

export type AskModelSchema = v.InferOutput<typeof AskModelSchema>

export const GenerateVariablesSchema = v.object({
  baseUrl: v.optional(v.string()),
  apiVersion: v.optional(v.string()),
  credentialsId: v.optional(v.string()),
  action: v.literal('Generate variables'),
  model: v.optional(v.string()),
  prompt: v.optional(v.string()),
  variablesToExtract: v.optional(
    v.array(
      v.union([
        v.partial(
          v.object({ type: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success) }),
        ),
        v.object({
          type: v.literal('string'),
          variableId: v.optional(v.string()),
          description: v.optional(v.string()),
          isRequired: v.optional(v.boolean()),
        }),
        v.object({
          type: v.literal('number'),
          variableId: v.optional(v.string()),
          description: v.optional(v.string()),
          isRequired: v.optional(v.boolean()),
        }),
        v.object({
          type: v.literal('boolean'),
          variableId: v.optional(v.string()),
          description: v.optional(v.string()),
          isRequired: v.optional(v.boolean()),
        }),
        v.object({
          type: v.literal('array'),
          variableId: v.optional(v.string()),
          description: v.optional(v.string()),
          isRequired: v.optional(v.boolean()),
        }),
        v.object({
          type: v.literal('enum'),
          values: v.optional(v.array(v.string())),
          variableId: v.optional(v.string()),
          description: v.optional(v.string()),
          isRequired: v.optional(v.boolean()),
        }),
      ]),
    ),
  ),
})

export type GenerateVariablesSchema = v.InferOutput<typeof GenerateVariablesSchema>

export const CreateTranscriptionSchema = v.object({
  baseUrl: v.optional(v.string()),
  apiVersion: v.optional(v.string()),
  credentialsId: v.optional(v.string()),
  action: v.literal('Create transcription'),
  url: v.optional(v.string()),
  model: v.optional(v.string()),
  prompt: v.optional(v.string()),
  transcriptionVariableId: v.optional(v.string()),
})

export type CreateTranscriptionSchema = v.InferOutput<typeof CreateTranscriptionSchema>

export const BookEventSchema = v.object({
  baseUrl: v.optional(v.string()),
  credentialsId: v.optional(v.string()),
  action: v.literal('Book event'),
  link: v.optional(v.string()),
  layout: v.optional(v.picklist(['Month', 'Weekly', 'Columns'])),
  name: v.optional(v.string()),
  email: v.optional(v.string()),
  additionalNotes: v.optional(v.string()),
  phone: v.optional(v.string()),
  anyPrefilledInformations: v.optional(
    v.array(v.partial(v.object({ questionId: v.string(), value: v.string() }))),
  ),
  saveBookedDateInVariableId: v.optional(v.string()),
})

export type BookEventSchema = v.InferOutput<typeof BookEventSchema>

export const CalComSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('cal-com'),
  options: v.optional(
    v.union([
      v.partial(
        v.object({
          baseUrl: v.string(),
          credentialsId: v.string(),
          action: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
        }),
      ),
      BookEventSchema,
    ]),
  ),
})

export type CalComSchema = v.InferOutput<typeof CalComSchema>

export const SendMessageSchema = v.object({
  credentialsId: v.optional(v.string()),
  action: v.literal('Send Message'),
  botId: v.optional(v.string()),
  threadId: v.optional(v.string()),
  message: v.optional(v.string()),
  responseMapping: v.optional(
    v.array(
      v.partial(v.object({ item: v.picklist(['Message', 'Thread ID']), variableId: v.string() })),
    ),
  ),
})

export type SendMessageSchema = v.InferOutput<typeof SendMessageSchema>

export const ChatNodeSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('chat-node'),
  options: v.optional(
    v.union([
      v.partial(
        v.object({
          credentialsId: v.string(),
          action: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
        }),
      ),
      SendMessageSchema,
    ]),
  ),
})

export type ChatNodeSchema = v.InferOutput<typeof ChatNodeSchema>

export const GenerateAQrCodeSchema = v.object({
  credentialsId: v.optional(v.string()),
  action: v.literal('Generate a QR Code'),
  data: v.optional(v.string()),
  saveUrlInVariableId: v.optional(v.string()),
})

export type GenerateAQrCodeSchema = v.InferOutput<typeof GenerateAQrCodeSchema>

export const QrCodeSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('qr-code'),
  options: v.optional(
    v.union([
      v.partial(
        v.object({
          credentialsId: v.string(),
          action: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
        }),
      ),
      GenerateAQrCodeSchema,
    ]),
  ),
})

export type QrCodeSchema = v.InferOutput<typeof QrCodeSchema>

export const CreateChatMessageSchema = v.object({
  credentialsId: v.optional(v.string()),
  action: v.literal('Create Chat Message'),
  query: v.optional(v.string()),
  conversationVariableId: v.optional(v.string()),
  user: v.optional(v.string()),
  inputs: v.optional(v.array(v.partial(v.object({ key: v.string(), value: v.string() })))),
  responseMapping: v.optional(
    v.array(
      v.partial(
        v.object({
          item: v.picklist([
            'Answer',
            'Total Tokens',
            'Message content',
            'Total tokens',
            'Prompt tokens',
            'Completion tokens',
          ]),
          variableId: v.string(),
        }),
      ),
    ),
  ),
})

export type CreateChatMessageSchema = v.InferOutput<typeof CreateChatMessageSchema>

export const QueryKnowledgeBaseSchema = v.object({
  credentialsId: v.optional(v.string()),
  action: v.literal('Query Knowledge Base'),
  datasetId: v.optional(v.string()),
  query: v.optional(v.string()),
  responseMapping: v.optional(
    v.array(v.partial(v.object({ item: v.literal('Retrieved chunks'), variableId: v.string() }))),
  ),
})

export type QueryKnowledgeBaseSchema = v.InferOutput<typeof QueryKnowledgeBaseSchema>

export const DifyAiSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('dify-ai'),
  options: v.optional(
    v.union([
      v.partial(
        v.object({
          credentialsId: v.string(),
          action: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
        }),
      ),
      CreateChatMessageSchema,
      QueryKnowledgeBaseSchema,
    ]),
  ),
})

export type DifyAiSchema = v.InferOutput<typeof DifyAiSchema>

export const MistralSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('mistral'),
  options: v.optional(
    v.union([
      v.partial(
        v.object({
          credentialsId: v.string(),
          action: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
        }),
      ),
      v.object({
        credentialsId: v.optional(v.string()),
        action: v.literal('Create chat completion'),
        model: v.optional(v.string()),
        messages: v.optional(
          v.array(
            v.union([
              v.partial(
                v.object({
                  role: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
                }),
              ),
              v.object({ role: v.literal('system'), content: v.optional(v.string()) }),
              v.object({ role: v.literal('user'), content: v.optional(v.string()) }),
              v.object({ role: v.literal('assistant'), content: v.optional(v.string()) }),
              v.object({
                role: v.literal('Dialogue'),
                dialogueVariableId: v.optional(v.string()),
                startsBy: v.optional(v.picklist(['user', 'assistant'])),
              }),
            ]),
          ),
        ),
        tools: v.optional(
          v.array(
            v.union([
              v.partial(
                v.object({
                  type: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
                }),
              ),
              v.object({
                type: v.literal('function'),
                name: v.optional(v.string()),
                description: v.optional(v.string()),
                parameters: v.optional(
                  v.array(
                    v.union([
                      v.partial(
                        v.object({
                          type: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
                        }),
                      ),
                      v.object({
                        type: v.literal('string'),
                        name: v.optional(v.string()),
                        description: v.optional(v.string()),
                        required: v.optional(v.boolean()),
                      }),
                      v.object({
                        type: v.literal('number'),
                        name: v.optional(v.string()),
                        description: v.optional(v.string()),
                        required: v.optional(v.boolean()),
                      }),
                      v.object({
                        type: v.literal('boolean'),
                        name: v.optional(v.string()),
                        description: v.optional(v.string()),
                        required: v.optional(v.boolean()),
                      }),
                      v.object({
                        type: v.literal('enum'),
                        values: v.optional(v.array(v.string())),
                        name: v.optional(v.string()),
                        description: v.optional(v.string()),
                        required: v.optional(v.boolean()),
                      }),
                    ]),
                  ),
                ),
                code: v.optional(v.string()),
              }),
            ]),
          ),
        ),
        temperature: v.optional(v.union([v.string(), v.number()])),
        responseMapping: v.optional(
          v.array(
            v.partial(
              v.object({
                item: v.picklist([
                  'Message content',
                  'Total tokens',
                  'Prompt tokens',
                  'Completion tokens',
                ]),
                variableId: v.string(),
              }),
            ),
          ),
        ),
      }),
      v.object({
        credentialsId: v.optional(v.string()),
        action: v.literal('Generate variables'),
        model: v.optional(v.string()),
        prompt: v.optional(v.string()),
        variablesToExtract: v.optional(
          v.array(
            v.union([
              v.partial(
                v.object({
                  type: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
                }),
              ),
              v.object({
                type: v.literal('string'),
                variableId: v.optional(v.string()),
                description: v.optional(v.string()),
                isRequired: v.optional(v.boolean()),
              }),
              v.object({
                type: v.literal('number'),
                variableId: v.optional(v.string()),
                description: v.optional(v.string()),
                isRequired: v.optional(v.boolean()),
              }),
              v.object({
                type: v.literal('boolean'),
                variableId: v.optional(v.string()),
                description: v.optional(v.string()),
                isRequired: v.optional(v.boolean()),
              }),
              v.object({
                type: v.literal('array'),
                variableId: v.optional(v.string()),
                description: v.optional(v.string()),
                isRequired: v.optional(v.boolean()),
              }),
              v.object({
                type: v.literal('enum'),
                values: v.optional(v.array(v.string())),
                variableId: v.optional(v.string()),
                description: v.optional(v.string()),
                isRequired: v.optional(v.boolean()),
              }),
            ]),
          ),
        ),
      }),
    ]),
  ),
})

export type MistralSchema = v.InferOutput<typeof MistralSchema>

export const ConvertTextToSpeechSchema = v.object({
  credentialsId: v.optional(v.string()),
  action: v.literal('Convert text to speech'),
  text: v.optional(v.string()),
  voiceId: v.optional(v.string()),
  modelId: v.optional(v.string()),
  saveUrlInVariableId: v.optional(v.string()),
})

export type ConvertTextToSpeechSchema = v.InferOutput<typeof ConvertTextToSpeechSchema>

export const ElevenlabsSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('elevenlabs'),
  options: v.optional(
    v.union([
      v.partial(
        v.object({
          credentialsId: v.string(),
          action: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
        }),
      ),
      ConvertTextToSpeechSchema,
    ]),
  ),
})

export type ElevenlabsSchema = v.InferOutput<typeof ElevenlabsSchema>

export const AnthropicSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('anthropic'),
  options: v.optional(
    v.union([
      v.partial(
        v.object({
          credentialsId: v.string(),
          action: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
        }),
      ),
      v.object({
        credentialsId: v.optional(v.string()),
        action: v.literal('Create Chat Message'),
        model: v.optional(v.string()),
        messages: v.optional(
          v.array(
            v.union([
              v.partial(
                v.object({
                  role: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
                }),
              ),
              v.object({ role: v.literal('user'), content: v.optional(v.string()) }),
              v.object({ role: v.literal('assistant'), content: v.optional(v.string()) }),
              v.object({
                role: v.literal('Dialogue'),
                dialogueVariableId: v.optional(v.string()),
                startsBy: v.optional(v.picklist(['user', 'assistant'])),
              }),
            ]),
          ),
        ),
        tools: v.optional(
          v.array(
            v.union([
              v.partial(
                v.object({
                  type: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
                }),
              ),
              v.object({
                type: v.literal('function'),
                name: v.optional(v.string()),
                description: v.optional(v.string()),
                parameters: v.optional(
                  v.array(
                    v.union([
                      v.partial(
                        v.object({
                          type: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
                        }),
                      ),
                      v.object({
                        type: v.literal('string'),
                        name: v.optional(v.string()),
                        description: v.optional(v.string()),
                        required: v.optional(v.boolean()),
                      }),
                      v.object({
                        type: v.literal('number'),
                        name: v.optional(v.string()),
                        description: v.optional(v.string()),
                        required: v.optional(v.boolean()),
                      }),
                      v.object({
                        type: v.literal('boolean'),
                        name: v.optional(v.string()),
                        description: v.optional(v.string()),
                        required: v.optional(v.boolean()),
                      }),
                      v.object({
                        type: v.literal('enum'),
                        values: v.optional(v.array(v.string())),
                        name: v.optional(v.string()),
                        description: v.optional(v.string()),
                        required: v.optional(v.boolean()),
                      }),
                    ]),
                  ),
                ),
                code: v.optional(v.string()),
              }),
            ]),
          ),
        ),
        systemMessage: v.optional(v.string()),
        temperature: v.optional(v.union([v.string(), v.number()])),
        maxTokens: v.optional(v.union([v.string(), v.number()])),
        responseMapping: v.optional(
          v.array(
            v.partial(v.object({ item: v.literal('Message content'), variableId: v.string() })),
          ),
        ),
      }),
      v.object({
        credentialsId: v.optional(v.string()),
        action: v.literal('Generate variables'),
        model: v.optional(v.string()),
        prompt: v.optional(v.string()),
        variablesToExtract: v.optional(
          v.array(
            v.union([
              v.partial(
                v.object({
                  type: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
                }),
              ),
              v.object({
                type: v.literal('string'),
                variableId: v.optional(v.string()),
                description: v.optional(v.string()),
                isRequired: v.optional(v.boolean()),
              }),
              v.object({
                type: v.literal('number'),
                variableId: v.optional(v.string()),
                description: v.optional(v.string()),
                isRequired: v.optional(v.boolean()),
              }),
              v.object({
                type: v.literal('boolean'),
                variableId: v.optional(v.string()),
                description: v.optional(v.string()),
                isRequired: v.optional(v.boolean()),
              }),
              v.object({
                type: v.literal('array'),
                variableId: v.optional(v.string()),
                description: v.optional(v.string()),
                isRequired: v.optional(v.boolean()),
              }),
              v.object({
                type: v.literal('enum'),
                values: v.optional(v.array(v.string())),
                variableId: v.optional(v.string()),
                description: v.optional(v.string()),
                isRequired: v.optional(v.boolean()),
              }),
            ]),
          ),
        ),
      }),
    ]),
  ),
})

export type AnthropicSchema = v.InferOutput<typeof AnthropicSchema>

export const TogetherAiSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('together-ai'),
  options: v.optional(
    v.union([
      v.partial(
        v.object({
          credentialsId: v.string(),
          action: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
        }),
      ),
      v.object({
        credentialsId: v.optional(v.string()),
        action: v.literal('Create chat completion'),
        model: v.optional(v.string()),
        messages: v.optional(
          v.array(
            v.union([
              v.partial(
                v.object({
                  role: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
                }),
              ),
              v.object({ role: v.literal('system'), content: v.optional(v.string()) }),
              v.object({ role: v.literal('user'), content: v.optional(v.string()) }),
              v.object({ role: v.literal('assistant'), content: v.optional(v.string()) }),
              v.object({
                role: v.literal('Dialogue'),
                dialogueVariableId: v.optional(v.string()),
                startsBy: v.optional(v.picklist(['user', 'assistant'])),
              }),
            ]),
          ),
        ),
        tools: v.optional(
          v.array(
            v.union([
              v.partial(
                v.object({
                  type: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
                }),
              ),
              v.object({
                type: v.literal('function'),
                name: v.optional(v.string()),
                description: v.optional(v.string()),
                parameters: v.optional(
                  v.array(
                    v.union([
                      v.partial(
                        v.object({
                          type: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
                        }),
                      ),
                      v.object({
                        type: v.literal('string'),
                        name: v.optional(v.string()),
                        description: v.optional(v.string()),
                        required: v.optional(v.boolean()),
                      }),
                      v.object({
                        type: v.literal('number'),
                        name: v.optional(v.string()),
                        description: v.optional(v.string()),
                        required: v.optional(v.boolean()),
                      }),
                      v.object({
                        type: v.literal('boolean'),
                        name: v.optional(v.string()),
                        description: v.optional(v.string()),
                        required: v.optional(v.boolean()),
                      }),
                      v.object({
                        type: v.literal('enum'),
                        values: v.optional(v.array(v.string())),
                        name: v.optional(v.string()),
                        description: v.optional(v.string()),
                        required: v.optional(v.boolean()),
                      }),
                    ]),
                  ),
                ),
                code: v.optional(v.string()),
              }),
            ]),
          ),
        ),
        temperature: v.optional(v.union([v.string(), v.number()])),
        responseMapping: v.optional(
          v.array(
            v.partial(
              v.object({
                item: v.picklist([
                  'Message content',
                  'Total tokens',
                  'Prompt tokens',
                  'Completion tokens',
                ]),
                variableId: v.string(),
              }),
            ),
          ),
        ),
      }),
    ]),
  ),
})

export type TogetherAiSchema = v.InferOutput<typeof TogetherAiSchema>

export const OpenRouterSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('open-router'),
  options: v.optional(
    v.union([
      v.partial(
        v.object({
          credentialsId: v.string(),
          action: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
        }),
      ),
      v.object({
        credentialsId: v.optional(v.string()),
        action: v.literal('Create chat completion'),
        model: v.optional(v.string()),
        messages: v.optional(
          v.array(
            v.union([
              v.partial(
                v.object({
                  role: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
                }),
              ),
              v.object({ role: v.literal('system'), content: v.optional(v.string()) }),
              v.object({ role: v.literal('user'), content: v.optional(v.string()) }),
              v.object({ role: v.literal('assistant'), content: v.optional(v.string()) }),
              v.object({
                role: v.literal('Dialogue'),
                dialogueVariableId: v.optional(v.string()),
                startsBy: v.optional(v.picklist(['user', 'assistant'])),
              }),
            ]),
          ),
        ),
        tools: v.optional(
          v.array(
            v.union([
              v.partial(
                v.object({
                  type: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
                }),
              ),
              v.object({
                type: v.literal('function'),
                name: v.optional(v.string()),
                description: v.optional(v.string()),
                parameters: v.optional(
                  v.array(
                    v.union([
                      v.partial(
                        v.object({
                          type: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
                        }),
                      ),
                      v.object({
                        type: v.literal('string'),
                        name: v.optional(v.string()),
                        description: v.optional(v.string()),
                        required: v.optional(v.boolean()),
                      }),
                      v.object({
                        type: v.literal('number'),
                        name: v.optional(v.string()),
                        description: v.optional(v.string()),
                        required: v.optional(v.boolean()),
                      }),
                      v.object({
                        type: v.literal('boolean'),
                        name: v.optional(v.string()),
                        description: v.optional(v.string()),
                        required: v.optional(v.boolean()),
                      }),
                      v.object({
                        type: v.literal('enum'),
                        values: v.optional(v.array(v.string())),
                        name: v.optional(v.string()),
                        description: v.optional(v.string()),
                        required: v.optional(v.boolean()),
                      }),
                    ]),
                  ),
                ),
                code: v.optional(v.string()),
              }),
            ]),
          ),
        ),
        temperature: v.optional(v.union([v.string(), v.number()])),
        responseMapping: v.optional(
          v.array(
            v.partial(
              v.object({
                item: v.picklist([
                  'Message content',
                  'Total tokens',
                  'Prompt tokens',
                  'Completion tokens',
                ]),
                variableId: v.string(),
              }),
            ),
          ),
        ),
      }),
    ]),
  ),
})

export type OpenRouterSchema = v.InferOutput<typeof OpenRouterSchema>

export const SearchRecordsSchema = v.object({
  credentialsId: v.optional(v.string()),
  action: v.literal('Search Records'),
  tableId: v.optional(v.string()),
  viewId: v.optional(v.string()),
  returnType: v.optional(v.picklist(['All', 'First', 'Last', 'Random'])),
  filter: v.optional(
    v.object({
      comparisons: v.array(
        v.partial(
          v.object({
            input: v.string(),
            operator: v.picklist([
              'Equal to',
              'Not equal',
              'Contains',
              'Greater than',
              'Less than',
              'Is set',
              'Is empty',
              'Starts with',
              'Ends with',
            ]),
            value: v.string(),
          }),
        ),
      ),
      joiner: v.optional(v.picklist(['AND', 'OR'])),
    }),
  ),
  responseMapping: v.optional(
    v.array(v.partial(v.object({ fieldName: v.string(), variableId: v.string() }))),
  ),
})

export type SearchRecordsSchema = v.InferOutput<typeof SearchRecordsSchema>

export const CreateRecordSchema = v.object({
  credentialsId: v.optional(v.string()),
  action: v.literal('Create Record'),
  tableId: v.optional(v.string()),
  fields: v.optional(v.array(v.partial(v.object({ key: v.string(), value: v.string() })))),
})

export type CreateRecordSchema = v.InferOutput<typeof CreateRecordSchema>

export const UpdateExistingRecordSchema = v.object({
  credentialsId: v.optional(v.string()),
  action: v.literal('Update Existing Record'),
  tableId: v.optional(v.string()),
  viewId: v.optional(v.string()),
  filter: v.optional(
    v.object({
      comparisons: v.array(
        v.partial(
          v.object({
            input: v.string(),
            operator: v.picklist([
              'Equal to',
              'Not equal',
              'Contains',
              'Greater than',
              'Less than',
              'Is set',
              'Is empty',
              'Starts with',
              'Ends with',
            ]),
            value: v.string(),
          }),
        ),
      ),
      joiner: v.optional(v.picklist(['AND', 'OR'])),
    }),
  ),
  updates: v.optional(v.array(v.partial(v.object({ fieldName: v.string(), value: v.string() })))),
})

export type UpdateExistingRecordSchema = v.InferOutput<typeof UpdateExistingRecordSchema>

export const NocodbSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('nocodb'),
  options: v.optional(
    v.union([
      v.partial(
        v.object({
          credentialsId: v.string(),
          action: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
        }),
      ),
      SearchRecordsSchema,
      CreateRecordSchema,
      UpdateExistingRecordSchema,
    ]),
  ),
})

export type NocodbSchema = v.InferOutput<typeof NocodbSchema>

export const AliasSchema = v.object({
  credentialsId: v.optional(v.string()),
  action: v.literal('Alias'),
  userId: v.optional(v.string()),
  previousId: v.optional(v.string()),
})

export type AliasSchema = v.InferOutput<typeof AliasSchema>

export const IdentifyUserSchema = v.object({
  credentialsId: v.optional(v.string()),
  action: v.literal('Identify User'),
  userId: v.optional(v.string()),
  email: v.optional(v.string()),
  traits: v.optional(v.array(v.partial(v.object({ key: v.string(), value: v.string() })))),
})

export type IdentifyUserSchema = v.InferOutput<typeof IdentifyUserSchema>

export const PageSchema = v.object({
  credentialsId: v.optional(v.string()),
  action: v.literal('Page'),
  userId: v.optional(v.string()),
  name: v.optional(v.string()),
  category: v.optional(v.string()),
  properties: v.optional(v.array(v.partial(v.object({ key: v.string(), value: v.string() })))),
})

export type PageSchema = v.InferOutput<typeof PageSchema>

export const TrackSchema = v.object({
  credentialsId: v.optional(v.string()),
  action: v.literal('Track'),
  eventName: v.optional(v.string()),
  userId: v.optional(v.string()),
  properties: v.optional(v.array(v.partial(v.object({ key: v.string(), value: v.string() })))),
})

export type TrackSchema = v.InferOutput<typeof TrackSchema>

export const SegmentSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('segment'),
  options: v.optional(
    v.union([
      v.partial(
        v.object({
          credentialsId: v.string(),
          action: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
        }),
      ),
      AliasSchema,
      IdentifyUserSchema,
      PageSchema,
      TrackSchema,
    ]),
  ),
})

export type SegmentSchema = v.InferOutput<typeof SegmentSchema>

export const GroqSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('groq'),
  options: v.optional(
    v.union([
      v.partial(
        v.object({
          credentialsId: v.string(),
          action: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
        }),
      ),
      v.object({
        credentialsId: v.optional(v.string()),
        action: v.literal('Create chat completion'),
        model: v.optional(v.string()),
        messages: v.optional(
          v.array(
            v.union([
              v.partial(
                v.object({
                  role: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
                }),
              ),
              v.object({ role: v.literal('system'), content: v.optional(v.string()) }),
              v.object({ role: v.literal('user'), content: v.optional(v.string()) }),
              v.object({ role: v.literal('assistant'), content: v.optional(v.string()) }),
              v.object({
                role: v.literal('Dialogue'),
                dialogueVariableId: v.optional(v.string()),
                startsBy: v.optional(v.picklist(['user', 'assistant'])),
              }),
            ]),
          ),
        ),
        tools: v.optional(
          v.array(
            v.union([
              v.partial(
                v.object({
                  type: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
                }),
              ),
              v.object({
                type: v.literal('function'),
                name: v.optional(v.string()),
                description: v.optional(v.string()),
                parameters: v.optional(
                  v.array(
                    v.union([
                      v.partial(
                        v.object({
                          type: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
                        }),
                      ),
                      v.object({
                        type: v.literal('string'),
                        name: v.optional(v.string()),
                        description: v.optional(v.string()),
                        required: v.optional(v.boolean()),
                      }),
                      v.object({
                        type: v.literal('number'),
                        name: v.optional(v.string()),
                        description: v.optional(v.string()),
                        required: v.optional(v.boolean()),
                      }),
                      v.object({
                        type: v.literal('boolean'),
                        name: v.optional(v.string()),
                        description: v.optional(v.string()),
                        required: v.optional(v.boolean()),
                      }),
                      v.object({
                        type: v.literal('enum'),
                        values: v.optional(v.array(v.string())),
                        name: v.optional(v.string()),
                        description: v.optional(v.string()),
                        required: v.optional(v.boolean()),
                      }),
                    ]),
                  ),
                ),
                code: v.optional(v.string()),
              }),
            ]),
          ),
        ),
        temperature: v.optional(v.union([v.string(), v.number()])),
        responseMapping: v.optional(
          v.array(
            v.partial(
              v.object({
                item: v.picklist([
                  'Message content',
                  'Total tokens',
                  'Prompt tokens',
                  'Completion tokens',
                ]),
                variableId: v.string(),
              }),
            ),
          ),
        ),
      }),
    ]),
  ),
})

export type GroqSchema = v.InferOutput<typeof GroqSchema>

export const OpenWebWidgetSchema = v.object({
  credentialsId: v.optional(v.string()),
  action: v.literal('Open Web Widget'),
  userId: v.optional(v.string()),
  name: v.optional(v.string()),
  email: v.optional(v.string()),
  webWidgetKey: v.optional(v.string()),
})

export type OpenWebWidgetSchema = v.InferOutput<typeof OpenWebWidgetSchema>

export const ZendeskSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('zendesk'),
  options: v.optional(
    v.union([
      v.partial(
        v.object({
          credentialsId: v.string(),
          action: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
        }),
      ),
      OpenWebWidgetSchema,
    ]),
  ),
})

export type ZendeskSchema = v.InferOutput<typeof ZendeskSchema>

export const CaptureSchema = v.object({
  credentialsId: v.optional(v.string()),
  action: v.literal('Capture'),
  isAnonymous: v.optional(v.boolean()),
  distinctId: v.optional(v.string()),
  event: v.optional(v.string()),
  properties: v.optional(v.array(v.partial(v.object({ key: v.string(), value: v.string() })))),
  personProperties: v.optional(
    v.array(v.partial(v.object({ key: v.string(), value: v.string() }))),
  ),
  groups: v.optional(v.array(v.partial(v.object({ type: v.string(), key: v.string() })))),
})

export type CaptureSchema = v.InferOutput<typeof CaptureSchema>

export const IdentifyGroupSchema = v.object({
  credentialsId: v.optional(v.string()),
  action: v.literal('Identify Group'),
  distinctId: v.optional(v.string()),
  groupType: v.optional(v.string()),
  groupKey: v.optional(v.string()),
  properties: v.optional(v.array(v.partial(v.object({ key: v.string(), value: v.string() })))),
})

export type IdentifyGroupSchema = v.InferOutput<typeof IdentifyGroupSchema>

export const PosthogSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('posthog'),
  options: v.optional(
    v.union([
      v.partial(
        v.object({
          credentialsId: v.string(),
          action: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
        }),
      ),
      CaptureSchema,
      IdentifyGroupSchema,
    ]),
  ),
})

export type PosthogSchema = v.InferOutput<typeof PosthogSchema>

export const PerplexitySchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('perplexity'),
  options: v.optional(
    v.union([
      v.partial(
        v.object({
          credentialsId: v.string(),
          action: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
        }),
      ),
      v.object({
        credentialsId: v.optional(v.string()),
        action: v.literal('Create chat completion'),
        model: v.optional(v.string()),
        messages: v.optional(
          v.array(
            v.union([
              v.partial(
                v.object({
                  role: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
                }),
              ),
              v.object({ role: v.literal('system'), content: v.optional(v.string()) }),
              v.object({ role: v.literal('user'), content: v.optional(v.string()) }),
              v.object({ role: v.literal('assistant'), content: v.optional(v.string()) }),
              v.object({
                role: v.literal('Dialogue'),
                dialogueVariableId: v.optional(v.string()),
                startsBy: v.optional(v.picklist(['user', 'assistant'])),
              }),
            ]),
          ),
        ),
        tools: v.optional(
          v.array(
            v.union([
              v.partial(
                v.object({
                  type: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
                }),
              ),
              v.object({
                type: v.literal('function'),
                name: v.optional(v.string()),
                description: v.optional(v.string()),
                parameters: v.optional(
                  v.array(
                    v.union([
                      v.partial(
                        v.object({
                          type: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
                        }),
                      ),
                      v.object({
                        type: v.literal('string'),
                        name: v.optional(v.string()),
                        description: v.optional(v.string()),
                        required: v.optional(v.boolean()),
                      }),
                      v.object({
                        type: v.literal('number'),
                        name: v.optional(v.string()),
                        description: v.optional(v.string()),
                        required: v.optional(v.boolean()),
                      }),
                      v.object({
                        type: v.literal('boolean'),
                        name: v.optional(v.string()),
                        description: v.optional(v.string()),
                        required: v.optional(v.boolean()),
                      }),
                      v.object({
                        type: v.literal('enum'),
                        values: v.optional(v.array(v.string())),
                        name: v.optional(v.string()),
                        description: v.optional(v.string()),
                        required: v.optional(v.boolean()),
                      }),
                    ]),
                  ),
                ),
                code: v.optional(v.string()),
              }),
            ]),
          ),
        ),
        temperature: v.optional(v.union([v.string(), v.number()])),
        responseMapping: v.optional(
          v.array(
            v.partial(
              v.object({
                item: v.picklist([
                  'Message content',
                  'Total tokens',
                  'Prompt tokens',
                  'Completion tokens',
                ]),
                variableId: v.string(),
              }),
            ),
          ),
        ),
      }),
    ]),
  ),
})

export type PerplexitySchema = v.InferOutput<typeof PerplexitySchema>

export const DeepseekSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('deepseek'),
  options: v.optional(
    v.union([
      v.partial(
        v.object({
          credentialsId: v.string(),
          action: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
        }),
      ),
      v.object({
        credentialsId: v.optional(v.string()),
        action: v.literal('Create chat completion'),
        model: v.optional(v.string()),
        messages: v.optional(
          v.array(
            v.union([
              v.partial(
                v.object({
                  role: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
                }),
              ),
              v.object({ role: v.literal('system'), content: v.optional(v.string()) }),
              v.object({ role: v.literal('user'), content: v.optional(v.string()) }),
              v.object({ role: v.literal('assistant'), content: v.optional(v.string()) }),
              v.object({
                role: v.literal('Dialogue'),
                dialogueVariableId: v.optional(v.string()),
                startsBy: v.optional(v.picklist(['user', 'assistant'])),
              }),
            ]),
          ),
        ),
        tools: v.optional(
          v.array(
            v.union([
              v.partial(
                v.object({
                  type: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
                }),
              ),
              v.object({
                type: v.literal('function'),
                name: v.optional(v.string()),
                description: v.optional(v.string()),
                parameters: v.optional(
                  v.array(
                    v.union([
                      v.partial(
                        v.object({
                          type: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
                        }),
                      ),
                      v.object({
                        type: v.literal('string'),
                        name: v.optional(v.string()),
                        description: v.optional(v.string()),
                        required: v.optional(v.boolean()),
                      }),
                      v.object({
                        type: v.literal('number'),
                        name: v.optional(v.string()),
                        description: v.optional(v.string()),
                        required: v.optional(v.boolean()),
                      }),
                      v.object({
                        type: v.literal('boolean'),
                        name: v.optional(v.string()),
                        description: v.optional(v.string()),
                        required: v.optional(v.boolean()),
                      }),
                      v.object({
                        type: v.literal('enum'),
                        values: v.optional(v.array(v.string())),
                        name: v.optional(v.string()),
                        description: v.optional(v.string()),
                        required: v.optional(v.boolean()),
                      }),
                    ]),
                  ),
                ),
                code: v.optional(v.string()),
              }),
            ]),
          ),
        ),
        temperature: v.optional(v.union([v.string(), v.number()])),
        responseMapping: v.optional(
          v.array(
            v.partial(
              v.object({
                item: v.picklist([
                  'Message content',
                  'Total tokens',
                  'Prompt tokens',
                  'Completion tokens',
                ]),
                variableId: v.string(),
              }),
            ),
          ),
        ),
      }),
    ]),
  ),
})

export type DeepseekSchema = v.InferOutput<typeof DeepseekSchema>

export const EmployeeIdSchema = v.object({
  type: v.literal('Employee ID'),
  employeeId: v.optional(v.string()),
})

export type EmployeeIdSchema = v.InferOutput<typeof EmployeeIdSchema>

export const GetUsersSchema = v.object({
  credentialsId: v.optional(v.string()),
  action: v.literal('Get Users'),
  filter: v.optional(
    v.union([
      v.partial(
        v.object({ type: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success) }),
      ),
      v.object({ type: v.literal('User ID'), userId: v.optional(v.string()) }),
      EmployeeIdSchema,
    ]),
  ),
  responseMapping: v.optional(
    v.array(
      v.partial(
        v.object({
          item: v.picklist([
            'Emails',
            'Company Names',
            'First Names',
            'Second Names',
            'Display Names',
            'Initials',
            'Job Titles',
            'Profile Photo IDs',
            'Timezones',
            'Manager IDs',
            'Department Names',
            'Account Statuses',
            'User IDs',
            'Employee IDs',
          ]),
          variableId: v.string(),
        }),
      ),
    ),
  ),
})

export type GetUsersSchema = v.InferOutput<typeof GetUsersSchema>

export const SendFeedEventSchema = v.object({
  credentialsId: v.optional(v.string()),
  action: v.literal('Send Feed Event'),
  categoryId: v.optional(v.string()),
  ribbonColor: v.optional(v.string()),
  sections: v.optional(
    v.array(
      v.union([
        v.partial(
          v.object({ type: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success) }),
        ),
        v.object({
          type: v.literal('Header'),
          title: v.optional(v.string()),
          iconUrl: v.optional(v.string()),
        }),
        v.object({ type: v.literal('Text'), value: v.optional(v.string()) }),
        v.object({
          type: v.literal('Labelled Text'),
          label: v.optional(v.string()),
          value: v.optional(v.string()),
          iconUrl: v.optional(v.string()),
        }),
        v.object({
          type: v.literal('Image'),
          imageUrl: v.optional(v.string()),
          fitImage: v.optional(v.boolean()),
          width: v.optional(v.union([v.string(), v.number()])),
          height: v.optional(v.union([v.string(), v.number()])),
        }),
        v.object({ type: v.literal('Image gallery'), imageUrls: v.optional(v.array(v.string())) }),
        v.object({ type: v.literal('YouTube'), link: v.optional(v.string()) }),
        v.object({
          type: v.literal('Link'),
          url: v.optional(v.string()),
          title: v.optional(v.string()),
          description: v.optional(v.string()),
          imageUrl: v.optional(v.string()),
          imagePlacement: v.optional(v.picklist(['left', 'right', 'top'])),
        }),
        v.object({
          type: v.literal('Buttons'),
          buttons: v.optional(
            v.array(
              v.object({
                clientAction: v.union([
                  v.partial(
                    v.object({
                      type: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
                    }),
                  ),
                  v.object({ type: v.literal('Open Link'), url: v.optional(v.string()) }),
                  v.object({ type: v.literal('Open Webview'), url: v.optional(v.string()) }),
                ]),
                label: v.optional(v.string()),
                iconUrl: v.optional(v.string()),
              }),
            ),
          ),
        }),
        v.object({ type: v.literal('Attachment'), url: v.optional(v.string()) }),
        v.object({
          type: v.literal('Event'),
          title: v.optional(v.string()),
          description: v.optional(v.string()),
          start: v.optional(v.string()),
          end: v.optional(v.string()),
          allDay: v.optional(v.boolean()),
        }),
        v.object({
          type: v.literal('Horizontal Bar Chart'),
          total: v.optional(v.union([v.string(), v.number()])),
          data: v.optional(
            v.array(
              v.partial(
                v.object({
                  name: v.string(),
                  value: v.union([v.string(), v.number()]),
                  label: v.string(),
                }),
              ),
            ),
          ),
        }),
      ]),
    ),
  ),
  allowComments: v.optional(v.boolean()),
  allowReactions: v.optional(v.boolean()),
  userIds: v.optional(v.array(v.string())),
  groupIds: v.optional(v.array(v.string())),
  pushNotification: v.optional(v.partial(v.object({ title: v.string(), text: v.string() }))),
  responseMapping: v.optional(
    v.array(v.partial(v.object({ item: v.literal('Event ID'), variableId: v.string() }))),
  ),
})

export type SendFeedEventSchema = v.InferOutput<typeof SendFeedEventSchema>

export const SendChatMessageSchema = v.object({
  credentialsId: v.optional(v.string()),
  action: v.literal('Send Chat Message'),
  userIds: v.optional(v.string()),
  message: v.optional(v.string()),
  unfurlLinks: v.optional(v.boolean()),
  responseMapping: v.optional(
    v.array(
      v.partial(
        v.object({ item: v.picklist(['Sent count', 'Failed user IDs']), variableId: v.string() }),
      ),
    ),
  ),
})

export type SendChatMessageSchema = v.InferOutput<typeof SendChatMessageSchema>

export const BlinkSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('blink'),
  options: v.optional(
    v.union([
      v.partial(
        v.object({
          credentialsId: v.string(),
          action: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
        }),
      ),
      GetUsersSchema,
      SendFeedEventSchema,
      SendChatMessageSchema,
      v.object({
        credentialsId: v.optional(v.string()),
        action: v.literal('Redirect'),
        url: v.optional(v.string()),
      }),
    ]),
  ),
})

export type BlinkSchema = v.InferOutput<typeof BlinkSchema>

export const SendEmailSchema = v.object({
  credentialsId: v.optional(v.string()),
  action: v.literal('Send email'),
  to: v.optional(v.string()),
  subject: v.optional(v.string()),
  body: v.optional(v.string()),
  attachments: v.optional(v.string()),
  label: v.optional(v.string()),
  from: v.optional(v.string()),
  threadId: v.optional(v.string()),
  replyTo: v.optional(v.string()),
  responseMapping: v.optional(
    v.array(v.partial(v.object({ item: v.literal('Thread ID'), variableId: v.string() }))),
  ),
})

export type SendEmailSchema = v.InferOutput<typeof SendEmailSchema>

export const GmailSchema = v.object({
  id: v.string(),
  outgoingEdgeId: v.optional(v.string()),
  type: v.literal('gmail'),
  options: v.optional(
    v.union([
      v.partial(
        v.object({
          credentialsId: v.string(),
          action: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
        }),
      ),
      SendEmailSchema,
    ]),
  ),
})

export type GmailSchema = v.InferOutput<typeof GmailSchema>

export const GoogleSchema = v.object({ type: v.literal('Google'), family: v.optional(v.string()) })

export type GoogleSchema = v.InferOutput<typeof GoogleSchema>

export const V6Schema = v.object({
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
                      v.object({
                        id: v.string(),
                        variableId: v.optional(v.string()),
                        value: v.optional(v.string()),
                      }),
                    ),
                    responseVariableMapping: v.array(
                      v.object({
                        id: v.string(),
                        variableId: v.optional(v.string()),
                        bodyPath: v.optional(v.string()),
                      }),
                    ),
                    isCustomBody: v.boolean(),
                    isExecutedOnClient: v.boolean(),
                    webhook: v.partial(
                      v.object({
                        queryParams: v.array(
                          v.partial(v.object({ id: v.any(), key: v.any(), value: v.any() })),
                        ),
                        headers: v.array(
                          v.partial(v.object({ id: v.any(), key: v.any(), value: v.any() })),
                        ),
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
                      action: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
                    }),
                  ),
                  v.object({
                    baseUrl: v.optional(v.string()),
                    apiVersion: v.optional(v.string()),
                    credentialsId: v.optional(v.string()),
                    action: v.literal('Create chat completion'),
                    model: v.optional(v.string()),
                    messages: v.optional(
                      v.array(v.union([v.any(), v.any(), v.any(), v.any(), v.any()])),
                    ),
                    tools: v.optional(v.array(v.union([v.any(), v.any()]))),
                    temperature: v.optional(v.union([v.string(), v.number()])),
                    responseMapping: v.optional(
                      v.array(v.partial(v.object({ item: v.any(), variableId: v.any() }))),
                    ),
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
        v.union([v.union([v.string(), v.array(v.union([v.string(), v.null()]))]), v.null()]),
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
                url: v.optional(v.pipe(v.string(), v.description('Deprecated, use `css` instead'))),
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
})

export type V6Schema = v.InferOutput<typeof V6Schema>

export const V61Schema = v.object({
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
                      v.object({
                        id: v.string(),
                        variableId: v.optional(v.string()),
                        value: v.optional(v.string()),
                      }),
                    ),
                    responseVariableMapping: v.array(
                      v.object({
                        id: v.string(),
                        variableId: v.optional(v.string()),
                        bodyPath: v.optional(v.string()),
                      }),
                    ),
                    isCustomBody: v.boolean(),
                    isExecutedOnClient: v.boolean(),
                    webhook: v.partial(
                      v.object({
                        queryParams: v.array(
                          v.partial(v.object({ id: v.any(), key: v.any(), value: v.any() })),
                        ),
                        headers: v.array(
                          v.partial(v.object({ id: v.any(), key: v.any(), value: v.any() })),
                        ),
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
                      action: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
                    }),
                  ),
                  v.object({
                    baseUrl: v.optional(v.string()),
                    apiVersion: v.optional(v.string()),
                    credentialsId: v.optional(v.string()),
                    action: v.literal('Create chat completion'),
                    model: v.optional(v.string()),
                    messages: v.optional(
                      v.array(v.union([v.any(), v.any(), v.any(), v.any(), v.any()])),
                    ),
                    tools: v.optional(v.array(v.union([v.any(), v.any()]))),
                    temperature: v.optional(v.union([v.string(), v.number()])),
                    responseMapping: v.optional(
                      v.array(v.partial(v.object({ item: v.any(), variableId: v.any() }))),
                    ),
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
        v.union([v.union([v.string(), v.array(v.union([v.string(), v.null()]))]), v.null()]),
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
                url: v.optional(v.pipe(v.string(), v.description('Deprecated, use `css` instead'))),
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
})

export type V61Schema = v.InferOutput<typeof V61Schema>

export const YesterdaySchema = v.object({
  variableId: v.optional(v.string()),
  isExecutedOnClient: v.optional(v.boolean()),
  type: v.picklist(['Now', 'Yesterday', 'Tomorrow']),
  timeZone: v.optional(v.string()),
})

export type YesterdaySchema = v.InferOutput<typeof YesterdaySchema>

export const TomorrowSchema = v.object({
  variableId: v.optional(v.string()),
  isExecutedOnClient: v.optional(v.boolean()),
  type: v.picklist(['Now', 'Yesterday', 'Tomorrow']),
  timeZone: v.optional(v.string()),
})

export type TomorrowSchema = v.InferOutput<typeof TomorrowSchema>

export const MomentOfTheDaySchema = v.object({
  variableId: v.optional(v.string()),
  isExecutedOnClient: v.optional(v.boolean()),
  type: v.picklist([
    'Today',
    'Moment of the day',
    'Empty',
    'Environment name',
    'User ID',
    'Result ID',
    'Random ID',
    'Phone number',
    'Contact name',
    'Transcript',
    'Referral Click ID',
    'Referral Source ID',
    'Device type',
  ]),
})

export type MomentOfTheDaySchema = v.InferOutput<typeof MomentOfTheDaySchema>

export const EmptySchema = v.object({
  variableId: v.optional(v.string()),
  isExecutedOnClient: v.optional(v.boolean()),
  type: v.picklist([
    'Today',
    'Moment of the day',
    'Empty',
    'Environment name',
    'User ID',
    'Result ID',
    'Random ID',
    'Phone number',
    'Contact name',
    'Transcript',
    'Referral Click ID',
    'Referral Source ID',
    'Device type',
  ]),
})

export type EmptySchema = v.InferOutput<typeof EmptySchema>

export const EnvironmentNameSchema = v.object({
  variableId: v.optional(v.string()),
  isExecutedOnClient: v.optional(v.boolean()),
  type: v.picklist([
    'Today',
    'Moment of the day',
    'Empty',
    'Environment name',
    'User ID',
    'Result ID',
    'Random ID',
    'Phone number',
    'Contact name',
    'Transcript',
    'Referral Click ID',
    'Referral Source ID',
    'Device type',
  ]),
})

export type EnvironmentNameSchema = v.InferOutput<typeof EnvironmentNameSchema>

export const UserIdSchema = v.object({
  variableId: v.optional(v.string()),
  isExecutedOnClient: v.optional(v.boolean()),
  type: v.picklist([
    'Today',
    'Moment of the day',
    'Empty',
    'Environment name',
    'User ID',
    'Result ID',
    'Random ID',
    'Phone number',
    'Contact name',
    'Transcript',
    'Referral Click ID',
    'Referral Source ID',
    'Device type',
  ]),
})

export type UserIdSchema = v.InferOutput<typeof UserIdSchema>

export const ResultIdSchema = v.object({
  variableId: v.optional(v.string()),
  isExecutedOnClient: v.optional(v.boolean()),
  type: v.picklist([
    'Today',
    'Moment of the day',
    'Empty',
    'Environment name',
    'User ID',
    'Result ID',
    'Random ID',
    'Phone number',
    'Contact name',
    'Transcript',
    'Referral Click ID',
    'Referral Source ID',
    'Device type',
  ]),
})

export type ResultIdSchema = v.InferOutput<typeof ResultIdSchema>

export const RandomIdSchema = v.object({
  variableId: v.optional(v.string()),
  isExecutedOnClient: v.optional(v.boolean()),
  type: v.picklist([
    'Today',
    'Moment of the day',
    'Empty',
    'Environment name',
    'User ID',
    'Result ID',
    'Random ID',
    'Phone number',
    'Contact name',
    'Transcript',
    'Referral Click ID',
    'Referral Source ID',
    'Device type',
  ]),
})

export type RandomIdSchema = v.InferOutput<typeof RandomIdSchema>

export const PhoneNumberSchema = v.object({
  variableId: v.optional(v.string()),
  isExecutedOnClient: v.optional(v.boolean()),
  type: v.picklist([
    'Today',
    'Moment of the day',
    'Empty',
    'Environment name',
    'User ID',
    'Result ID',
    'Random ID',
    'Phone number',
    'Contact name',
    'Transcript',
    'Referral Click ID',
    'Referral Source ID',
    'Device type',
  ]),
})

export type PhoneNumberSchema = v.InferOutput<typeof PhoneNumberSchema>

export const ContactNameSchema = v.object({
  variableId: v.optional(v.string()),
  isExecutedOnClient: v.optional(v.boolean()),
  type: v.picklist([
    'Today',
    'Moment of the day',
    'Empty',
    'Environment name',
    'User ID',
    'Result ID',
    'Random ID',
    'Phone number',
    'Contact name',
    'Transcript',
    'Referral Click ID',
    'Referral Source ID',
    'Device type',
  ]),
})

export type ContactNameSchema = v.InferOutput<typeof ContactNameSchema>

export const TranscriptSchema = v.object({
  variableId: v.optional(v.string()),
  isExecutedOnClient: v.optional(v.boolean()),
  type: v.picklist([
    'Today',
    'Moment of the day',
    'Empty',
    'Environment name',
    'User ID',
    'Result ID',
    'Random ID',
    'Phone number',
    'Contact name',
    'Transcript',
    'Referral Click ID',
    'Referral Source ID',
    'Device type',
  ]),
})

export type TranscriptSchema = v.InferOutput<typeof TranscriptSchema>

export const ReferralClickIdSchema = v.object({
  variableId: v.optional(v.string()),
  isExecutedOnClient: v.optional(v.boolean()),
  type: v.picklist([
    'Today',
    'Moment of the day',
    'Empty',
    'Environment name',
    'User ID',
    'Result ID',
    'Random ID',
    'Phone number',
    'Contact name',
    'Transcript',
    'Referral Click ID',
    'Referral Source ID',
    'Device type',
  ]),
})

export type ReferralClickIdSchema = v.InferOutput<typeof ReferralClickIdSchema>

export const ReferralSourceIdSchema = v.object({
  variableId: v.optional(v.string()),
  isExecutedOnClient: v.optional(v.boolean()),
  type: v.picklist([
    'Today',
    'Moment of the day',
    'Empty',
    'Environment name',
    'User ID',
    'Result ID',
    'Random ID',
    'Phone number',
    'Contact name',
    'Transcript',
    'Referral Click ID',
    'Referral Source ID',
    'Device type',
  ]),
})

export type ReferralSourceIdSchema = v.InferOutput<typeof ReferralSourceIdSchema>

export const DeviceTypeSchema = v.object({
  variableId: v.optional(v.string()),
  isExecutedOnClient: v.optional(v.boolean()),
  type: v.picklist([
    'Today',
    'Moment of the day',
    'Empty',
    'Environment name',
    'User ID',
    'Result ID',
    'Random ID',
    'Phone number',
    'Contact name',
    'Transcript',
    'Referral Click ID',
    'Referral Source ID',
    'Device type',
  ]),
})

export type DeviceTypeSchema = v.InferOutput<typeof DeviceTypeSchema>

export const ShiftSchema = v.object({
  variableId: v.optional(v.string()),
  isExecutedOnClient: v.optional(v.boolean()),
  type: v.picklist(['Pop', 'Shift']),
  saveItemInVariableId: v.optional(v.string()),
})

export type ShiftSchema = v.InferOutput<typeof ShiftSchema>

export const ContactSchema = v.object({
  pixelId: v.optional(v.string()),
  isInitSkip: v.optional(v.boolean()),
  params: v.optional(
    v.array(v.object({ id: v.string(), key: v.optional(v.string()), value: v.optional(v.any()) })),
  ),
  eventType: v.picklist([
    'Lead',
    'Contact',
    'CompleteRegistration',
    'Schedule',
    'SubmitApplication',
    'ViewContent',
    'AddPaymentInfo',
    'AddToCart',
    'AddToWishlist',
    'CustomizeProduct',
    'Donate',
    'FindLocation',
    'InitiateCheckout',
    'Purchase',
    'Search',
    'StartTrial',
    'Subscribe',
  ]),
})

export type ContactSchema = v.InferOutput<typeof ContactSchema>

export const CompleteregistrationSchema = v.object({
  pixelId: v.optional(v.string()),
  isInitSkip: v.optional(v.boolean()),
  params: v.optional(
    v.array(v.object({ id: v.string(), key: v.optional(v.string()), value: v.optional(v.any()) })),
  ),
  eventType: v.picklist([
    'Lead',
    'Contact',
    'CompleteRegistration',
    'Schedule',
    'SubmitApplication',
    'ViewContent',
    'AddPaymentInfo',
    'AddToCart',
    'AddToWishlist',
    'CustomizeProduct',
    'Donate',
    'FindLocation',
    'InitiateCheckout',
    'Purchase',
    'Search',
    'StartTrial',
    'Subscribe',
  ]),
})

export type CompleteregistrationSchema = v.InferOutput<typeof CompleteregistrationSchema>

export const ScheduleSchema = v.object({
  pixelId: v.optional(v.string()),
  isInitSkip: v.optional(v.boolean()),
  params: v.optional(
    v.array(v.object({ id: v.string(), key: v.optional(v.string()), value: v.optional(v.any()) })),
  ),
  eventType: v.picklist([
    'Lead',
    'Contact',
    'CompleteRegistration',
    'Schedule',
    'SubmitApplication',
    'ViewContent',
    'AddPaymentInfo',
    'AddToCart',
    'AddToWishlist',
    'CustomizeProduct',
    'Donate',
    'FindLocation',
    'InitiateCheckout',
    'Purchase',
    'Search',
    'StartTrial',
    'Subscribe',
  ]),
})

export type ScheduleSchema = v.InferOutput<typeof ScheduleSchema>

export const SubmitapplicationSchema = v.object({
  pixelId: v.optional(v.string()),
  isInitSkip: v.optional(v.boolean()),
  params: v.optional(
    v.array(v.object({ id: v.string(), key: v.optional(v.string()), value: v.optional(v.any()) })),
  ),
  eventType: v.picklist([
    'Lead',
    'Contact',
    'CompleteRegistration',
    'Schedule',
    'SubmitApplication',
    'ViewContent',
    'AddPaymentInfo',
    'AddToCart',
    'AddToWishlist',
    'CustomizeProduct',
    'Donate',
    'FindLocation',
    'InitiateCheckout',
    'Purchase',
    'Search',
    'StartTrial',
    'Subscribe',
  ]),
})

export type SubmitapplicationSchema = v.InferOutput<typeof SubmitapplicationSchema>

export const ViewcontentSchema = v.object({
  pixelId: v.optional(v.string()),
  isInitSkip: v.optional(v.boolean()),
  params: v.optional(
    v.array(v.object({ id: v.string(), key: v.optional(v.string()), value: v.optional(v.any()) })),
  ),
  eventType: v.picklist([
    'Lead',
    'Contact',
    'CompleteRegistration',
    'Schedule',
    'SubmitApplication',
    'ViewContent',
    'AddPaymentInfo',
    'AddToCart',
    'AddToWishlist',
    'CustomizeProduct',
    'Donate',
    'FindLocation',
    'InitiateCheckout',
    'Purchase',
    'Search',
    'StartTrial',
    'Subscribe',
  ]),
})

export type ViewcontentSchema = v.InferOutput<typeof ViewcontentSchema>

export const AddpaymentinfoSchema = v.object({
  pixelId: v.optional(v.string()),
  isInitSkip: v.optional(v.boolean()),
  params: v.optional(
    v.array(v.object({ id: v.string(), key: v.optional(v.string()), value: v.optional(v.any()) })),
  ),
  eventType: v.picklist([
    'Lead',
    'Contact',
    'CompleteRegistration',
    'Schedule',
    'SubmitApplication',
    'ViewContent',
    'AddPaymentInfo',
    'AddToCart',
    'AddToWishlist',
    'CustomizeProduct',
    'Donate',
    'FindLocation',
    'InitiateCheckout',
    'Purchase',
    'Search',
    'StartTrial',
    'Subscribe',
  ]),
})

export type AddpaymentinfoSchema = v.InferOutput<typeof AddpaymentinfoSchema>

export const AddtocartSchema = v.object({
  pixelId: v.optional(v.string()),
  isInitSkip: v.optional(v.boolean()),
  params: v.optional(
    v.array(v.object({ id: v.string(), key: v.optional(v.string()), value: v.optional(v.any()) })),
  ),
  eventType: v.picklist([
    'Lead',
    'Contact',
    'CompleteRegistration',
    'Schedule',
    'SubmitApplication',
    'ViewContent',
    'AddPaymentInfo',
    'AddToCart',
    'AddToWishlist',
    'CustomizeProduct',
    'Donate',
    'FindLocation',
    'InitiateCheckout',
    'Purchase',
    'Search',
    'StartTrial',
    'Subscribe',
  ]),
})

export type AddtocartSchema = v.InferOutput<typeof AddtocartSchema>

export const AddtowishlistSchema = v.object({
  pixelId: v.optional(v.string()),
  isInitSkip: v.optional(v.boolean()),
  params: v.optional(
    v.array(v.object({ id: v.string(), key: v.optional(v.string()), value: v.optional(v.any()) })),
  ),
  eventType: v.picklist([
    'Lead',
    'Contact',
    'CompleteRegistration',
    'Schedule',
    'SubmitApplication',
    'ViewContent',
    'AddPaymentInfo',
    'AddToCart',
    'AddToWishlist',
    'CustomizeProduct',
    'Donate',
    'FindLocation',
    'InitiateCheckout',
    'Purchase',
    'Search',
    'StartTrial',
    'Subscribe',
  ]),
})

export type AddtowishlistSchema = v.InferOutput<typeof AddtowishlistSchema>

export const CustomizeproductSchema = v.object({
  pixelId: v.optional(v.string()),
  isInitSkip: v.optional(v.boolean()),
  params: v.optional(
    v.array(v.object({ id: v.string(), key: v.optional(v.string()), value: v.optional(v.any()) })),
  ),
  eventType: v.picklist([
    'Lead',
    'Contact',
    'CompleteRegistration',
    'Schedule',
    'SubmitApplication',
    'ViewContent',
    'AddPaymentInfo',
    'AddToCart',
    'AddToWishlist',
    'CustomizeProduct',
    'Donate',
    'FindLocation',
    'InitiateCheckout',
    'Purchase',
    'Search',
    'StartTrial',
    'Subscribe',
  ]),
})

export type CustomizeproductSchema = v.InferOutput<typeof CustomizeproductSchema>

export const DonateSchema = v.object({
  pixelId: v.optional(v.string()),
  isInitSkip: v.optional(v.boolean()),
  params: v.optional(
    v.array(v.object({ id: v.string(), key: v.optional(v.string()), value: v.optional(v.any()) })),
  ),
  eventType: v.picklist([
    'Lead',
    'Contact',
    'CompleteRegistration',
    'Schedule',
    'SubmitApplication',
    'ViewContent',
    'AddPaymentInfo',
    'AddToCart',
    'AddToWishlist',
    'CustomizeProduct',
    'Donate',
    'FindLocation',
    'InitiateCheckout',
    'Purchase',
    'Search',
    'StartTrial',
    'Subscribe',
  ]),
})

export type DonateSchema = v.InferOutput<typeof DonateSchema>

export const FindlocationSchema = v.object({
  pixelId: v.optional(v.string()),
  isInitSkip: v.optional(v.boolean()),
  params: v.optional(
    v.array(v.object({ id: v.string(), key: v.optional(v.string()), value: v.optional(v.any()) })),
  ),
  eventType: v.picklist([
    'Lead',
    'Contact',
    'CompleteRegistration',
    'Schedule',
    'SubmitApplication',
    'ViewContent',
    'AddPaymentInfo',
    'AddToCart',
    'AddToWishlist',
    'CustomizeProduct',
    'Donate',
    'FindLocation',
    'InitiateCheckout',
    'Purchase',
    'Search',
    'StartTrial',
    'Subscribe',
  ]),
})

export type FindlocationSchema = v.InferOutput<typeof FindlocationSchema>

export const InitiatecheckoutSchema = v.object({
  pixelId: v.optional(v.string()),
  isInitSkip: v.optional(v.boolean()),
  params: v.optional(
    v.array(v.object({ id: v.string(), key: v.optional(v.string()), value: v.optional(v.any()) })),
  ),
  eventType: v.picklist([
    'Lead',
    'Contact',
    'CompleteRegistration',
    'Schedule',
    'SubmitApplication',
    'ViewContent',
    'AddPaymentInfo',
    'AddToCart',
    'AddToWishlist',
    'CustomizeProduct',
    'Donate',
    'FindLocation',
    'InitiateCheckout',
    'Purchase',
    'Search',
    'StartTrial',
    'Subscribe',
  ]),
})

export type InitiatecheckoutSchema = v.InferOutput<typeof InitiatecheckoutSchema>

export const PurchaseSchema = v.object({
  pixelId: v.optional(v.string()),
  isInitSkip: v.optional(v.boolean()),
  params: v.optional(
    v.array(v.object({ id: v.string(), key: v.optional(v.string()), value: v.optional(v.any()) })),
  ),
  eventType: v.picklist([
    'Lead',
    'Contact',
    'CompleteRegistration',
    'Schedule',
    'SubmitApplication',
    'ViewContent',
    'AddPaymentInfo',
    'AddToCart',
    'AddToWishlist',
    'CustomizeProduct',
    'Donate',
    'FindLocation',
    'InitiateCheckout',
    'Purchase',
    'Search',
    'StartTrial',
    'Subscribe',
  ]),
})

export type PurchaseSchema = v.InferOutput<typeof PurchaseSchema>

export const SearchSchema = v.object({
  pixelId: v.optional(v.string()),
  isInitSkip: v.optional(v.boolean()),
  params: v.optional(
    v.array(v.object({ id: v.string(), key: v.optional(v.string()), value: v.optional(v.any()) })),
  ),
  eventType: v.picklist([
    'Lead',
    'Contact',
    'CompleteRegistration',
    'Schedule',
    'SubmitApplication',
    'ViewContent',
    'AddPaymentInfo',
    'AddToCart',
    'AddToWishlist',
    'CustomizeProduct',
    'Donate',
    'FindLocation',
    'InitiateCheckout',
    'Purchase',
    'Search',
    'StartTrial',
    'Subscribe',
  ]),
})

export type SearchSchema = v.InferOutput<typeof SearchSchema>

export const StarttrialSchema = v.object({
  pixelId: v.optional(v.string()),
  isInitSkip: v.optional(v.boolean()),
  params: v.optional(
    v.array(v.object({ id: v.string(), key: v.optional(v.string()), value: v.optional(v.any()) })),
  ),
  eventType: v.picklist([
    'Lead',
    'Contact',
    'CompleteRegistration',
    'Schedule',
    'SubmitApplication',
    'ViewContent',
    'AddPaymentInfo',
    'AddToCart',
    'AddToWishlist',
    'CustomizeProduct',
    'Donate',
    'FindLocation',
    'InitiateCheckout',
    'Purchase',
    'Search',
    'StartTrial',
    'Subscribe',
  ]),
})

export type StarttrialSchema = v.InferOutput<typeof StarttrialSchema>

export const SubscribeSchema = v.object({
  pixelId: v.optional(v.string()),
  isInitSkip: v.optional(v.boolean()),
  params: v.optional(
    v.array(v.object({ id: v.string(), key: v.optional(v.string()), value: v.optional(v.any()) })),
  ),
  eventType: v.picklist([
    'Lead',
    'Contact',
    'CompleteRegistration',
    'Schedule',
    'SubmitApplication',
    'ViewContent',
    'AddPaymentInfo',
    'AddToCart',
    'AddToWishlist',
    'CustomizeProduct',
    'Donate',
    'FindLocation',
    'InitiateCheckout',
    'Purchase',
    'Search',
    'StartTrial',
    'Subscribe',
  ]),
})

export type SubscribeSchema = v.InferOutput<typeof SubscribeSchema>

export const V3Schema = v.object({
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
                          v.object({ logicalOperator: v.any(), comparisons: v.any() }),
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
                        success: v.partial(v.object({ single: v.string(), multiple: v.string() })),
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
                          v.object({ logicalOperator: v.any(), comparisons: v.any() }),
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
                v.object({
                  id: v.string(),
                  blockId: v.optional(v.string()),
                  outgoingEdgeId: v.optional(v.string()),
                  content: v.optional(
                    v.partial(
                      v.object({
                        logicalOperator: v.picklist(['OR', 'AND']),
                        comparisons: v.array(v.any()),
                      }),
                    ),
                  ),
                }),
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
                v.object({
                  id: v.string(),
                  blockId: v.optional(v.string()),
                  outgoingEdgeId: v.optional(v.string()),
                  path: v.literal('a'),
                }),
                v.object({
                  id: v.string(),
                  blockId: v.optional(v.string()),
                  outgoingEdgeId: v.optional(v.string()),
                  path: v.literal('b'),
                }),
              ]),
              options: v.optional(
                v.partial(
                  v.object({ aPercent: v.pipe(v.number(), v.minValue(0), v.maxValue(100)) }),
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
                  v.object({
                    credentialsId: v.optional(v.string()),
                    sheetId: v.optional(v.string()),
                    spreadsheetId: v.optional(v.string()),
                    action: v.literal('Get data from sheet'),
                    referenceCell: v.optional(
                      v.object({
                        column: v.optional(v.string()),
                        value: v.optional(v.string()),
                        id: v.string(),
                      }),
                    ),
                    filter: v.optional(
                      v.partial(
                        v.object({
                          comparisons: v.array(v.any()),
                          logicalOperator: v.picklist(['OR', 'AND']),
                        }),
                      ),
                    ),
                    cellsToExtract: v.optional(
                      v.array(
                        v.partial(v.object({ column: v.any(), id: v.any(), variableId: v.any() })),
                      ),
                    ),
                    totalRowsToExtract: v.optional(v.picklist(['All', 'First', 'Last', 'Random'])),
                  }),
                  InsertARowSchema,
                  v.object({
                    credentialsId: v.optional(v.string()),
                    sheetId: v.optional(v.string()),
                    spreadsheetId: v.optional(v.string()),
                    action: v.literal('Update a row'),
                    cellsToUpsert: v.optional(
                      v.array(
                        v.partial(v.object({ column: v.any(), value: v.any(), id: v.any() })),
                      ),
                    ),
                    referenceCell: v.optional(
                      v.object({
                        column: v.optional(v.string()),
                        value: v.optional(v.string()),
                        id: v.string(),
                      }),
                    ),
                    filter: v.optional(
                      v.partial(
                        v.object({
                          comparisons: v.array(v.any()),
                          logicalOperator: v.picklist(['OR', 'AND']),
                        }),
                      ),
                    ),
                  }),
                  v.partial(
                    v.object({
                      credentialsId: v.string(),
                      sheetId: v.string(),
                      spreadsheetId: v.string(),
                      action: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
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
                    variablesForTest: v.array(
                      v.object({
                        id: v.string(),
                        variableId: v.optional(v.string()),
                        value: v.optional(v.string()),
                      }),
                    ),
                    responseVariableMapping: v.array(
                      v.object({
                        id: v.string(),
                        variableId: v.optional(v.string()),
                        bodyPath: v.optional(v.string()),
                      }),
                    ),
                    isCustomBody: v.boolean(),
                    isExecutedOnClient: v.boolean(),
                    webhook: v.object({
                      id: v.string(),
                      queryParams: v.optional(
                        v.array(v.partial(v.object({ id: v.any(), key: v.any(), value: v.any() }))),
                      ),
                      headers: v.optional(
                        v.array(v.partial(v.object({ id: v.any(), key: v.any(), value: v.any() }))),
                      ),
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
                      url: v.optional(v.string()),
                      body: v.optional(v.string()),
                    }),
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
                    variablesForTest: v.array(
                      v.object({
                        id: v.string(),
                        variableId: v.optional(v.string()),
                        value: v.optional(v.string()),
                      }),
                    ),
                    responseVariableMapping: v.array(
                      v.object({
                        id: v.string(),
                        variableId: v.optional(v.string()),
                        bodyPath: v.optional(v.string()),
                      }),
                    ),
                    isCustomBody: v.boolean(),
                    isExecutedOnClient: v.boolean(),
                    webhook: v.object({
                      id: v.string(),
                      queryParams: v.optional(
                        v.array(v.partial(v.object({ id: v.any(), key: v.any(), value: v.any() }))),
                      ),
                      headers: v.optional(
                        v.array(v.partial(v.object({ id: v.any(), key: v.any(), value: v.any() }))),
                      ),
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
                      url: v.optional(v.string()),
                      body: v.optional(v.string()),
                    }),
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
                    variablesForTest: v.array(
                      v.object({
                        id: v.string(),
                        variableId: v.optional(v.string()),
                        value: v.optional(v.string()),
                      }),
                    ),
                    responseVariableMapping: v.array(
                      v.object({
                        id: v.string(),
                        variableId: v.optional(v.string()),
                        bodyPath: v.optional(v.string()),
                      }),
                    ),
                    isCustomBody: v.boolean(),
                    isExecutedOnClient: v.boolean(),
                    webhook: v.object({
                      id: v.string(),
                      queryParams: v.optional(
                        v.array(v.partial(v.object({ id: v.any(), key: v.any(), value: v.any() }))),
                      ),
                      headers: v.optional(
                        v.array(v.partial(v.object({ id: v.any(), key: v.any(), value: v.any() }))),
                      ),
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
                      url: v.optional(v.string()),
                      body: v.optional(v.string()),
                    }),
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
                    variablesForTest: v.array(
                      v.object({
                        id: v.string(),
                        variableId: v.optional(v.string()),
                        value: v.optional(v.string()),
                      }),
                    ),
                    responseVariableMapping: v.array(
                      v.object({
                        id: v.string(),
                        variableId: v.optional(v.string()),
                        bodyPath: v.optional(v.string()),
                      }),
                    ),
                    isCustomBody: v.boolean(),
                    isExecutedOnClient: v.boolean(),
                    webhook: v.object({
                      id: v.string(),
                      queryParams: v.optional(
                        v.array(v.partial(v.object({ id: v.any(), key: v.any(), value: v.any() }))),
                      ),
                      headers: v.optional(
                        v.array(v.partial(v.object({ id: v.any(), key: v.any(), value: v.any() }))),
                      ),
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
                      url: v.optional(v.string()),
                      body: v.optional(v.string()),
                    }),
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
        v.union([v.union([v.string(), v.array(v.union([v.string(), v.null()]))]), v.null()]),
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
                url: v.optional(v.pipe(v.string(), v.description('Deprecated, use `css` instead'))),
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
})

export type V3Schema = v.InferOutput<typeof V3Schema>

export const V4Schema = v.object({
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
                          v.object({ logicalOperator: v.any(), comparisons: v.any() }),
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
                        success: v.partial(v.object({ single: v.string(), multiple: v.string() })),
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
                          v.object({ logicalOperator: v.any(), comparisons: v.any() }),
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
                v.object({
                  id: v.string(),
                  blockId: v.optional(v.string()),
                  outgoingEdgeId: v.optional(v.string()),
                  content: v.optional(
                    v.partial(
                      v.object({
                        logicalOperator: v.picklist(['OR', 'AND']),
                        comparisons: v.array(v.any()),
                      }),
                    ),
                  ),
                }),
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
                v.object({
                  id: v.string(),
                  blockId: v.optional(v.string()),
                  outgoingEdgeId: v.optional(v.string()),
                  path: v.literal('a'),
                }),
                v.object({
                  id: v.string(),
                  blockId: v.optional(v.string()),
                  outgoingEdgeId: v.optional(v.string()),
                  path: v.literal('b'),
                }),
              ]),
              options: v.optional(
                v.partial(
                  v.object({ aPercent: v.pipe(v.number(), v.minValue(0), v.maxValue(100)) }),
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
                  v.object({
                    credentialsId: v.optional(v.string()),
                    sheetId: v.optional(v.string()),
                    spreadsheetId: v.optional(v.string()),
                    action: v.literal('Get data from sheet'),
                    referenceCell: v.optional(
                      v.object({
                        column: v.optional(v.string()),
                        value: v.optional(v.string()),
                        id: v.string(),
                      }),
                    ),
                    filter: v.optional(
                      v.partial(
                        v.object({
                          comparisons: v.array(v.any()),
                          logicalOperator: v.picklist(['OR', 'AND']),
                        }),
                      ),
                    ),
                    cellsToExtract: v.optional(
                      v.array(
                        v.partial(v.object({ column: v.any(), id: v.any(), variableId: v.any() })),
                      ),
                    ),
                    totalRowsToExtract: v.optional(v.picklist(['All', 'First', 'Last', 'Random'])),
                  }),
                  InsertARowSchema,
                  v.object({
                    credentialsId: v.optional(v.string()),
                    sheetId: v.optional(v.string()),
                    spreadsheetId: v.optional(v.string()),
                    action: v.literal('Update a row'),
                    cellsToUpsert: v.optional(
                      v.array(
                        v.partial(v.object({ column: v.any(), value: v.any(), id: v.any() })),
                      ),
                    ),
                    referenceCell: v.optional(
                      v.object({
                        column: v.optional(v.string()),
                        value: v.optional(v.string()),
                        id: v.string(),
                      }),
                    ),
                    filter: v.optional(
                      v.partial(
                        v.object({
                          comparisons: v.array(v.any()),
                          logicalOperator: v.picklist(['OR', 'AND']),
                        }),
                      ),
                    ),
                  }),
                  v.partial(
                    v.object({
                      credentialsId: v.string(),
                      sheetId: v.string(),
                      spreadsheetId: v.string(),
                      action: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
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
                    variablesForTest: v.array(
                      v.object({
                        id: v.string(),
                        variableId: v.optional(v.string()),
                        value: v.optional(v.string()),
                      }),
                    ),
                    responseVariableMapping: v.array(
                      v.object({
                        id: v.string(),
                        variableId: v.optional(v.string()),
                        bodyPath: v.optional(v.string()),
                      }),
                    ),
                    isCustomBody: v.boolean(),
                    isExecutedOnClient: v.boolean(),
                    webhook: v.object({
                      id: v.string(),
                      queryParams: v.optional(
                        v.array(v.partial(v.object({ id: v.any(), key: v.any(), value: v.any() }))),
                      ),
                      headers: v.optional(
                        v.array(v.partial(v.object({ id: v.any(), key: v.any(), value: v.any() }))),
                      ),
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
                      url: v.optional(v.string()),
                      body: v.optional(v.string()),
                    }),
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
                    variablesForTest: v.array(
                      v.object({
                        id: v.string(),
                        variableId: v.optional(v.string()),
                        value: v.optional(v.string()),
                      }),
                    ),
                    responseVariableMapping: v.array(
                      v.object({
                        id: v.string(),
                        variableId: v.optional(v.string()),
                        bodyPath: v.optional(v.string()),
                      }),
                    ),
                    isCustomBody: v.boolean(),
                    isExecutedOnClient: v.boolean(),
                    webhook: v.object({
                      id: v.string(),
                      queryParams: v.optional(
                        v.array(v.partial(v.object({ id: v.any(), key: v.any(), value: v.any() }))),
                      ),
                      headers: v.optional(
                        v.array(v.partial(v.object({ id: v.any(), key: v.any(), value: v.any() }))),
                      ),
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
                      url: v.optional(v.string()),
                      body: v.optional(v.string()),
                    }),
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
                    variablesForTest: v.array(
                      v.object({
                        id: v.string(),
                        variableId: v.optional(v.string()),
                        value: v.optional(v.string()),
                      }),
                    ),
                    responseVariableMapping: v.array(
                      v.object({
                        id: v.string(),
                        variableId: v.optional(v.string()),
                        bodyPath: v.optional(v.string()),
                      }),
                    ),
                    isCustomBody: v.boolean(),
                    isExecutedOnClient: v.boolean(),
                    webhook: v.object({
                      id: v.string(),
                      queryParams: v.optional(
                        v.array(v.partial(v.object({ id: v.any(), key: v.any(), value: v.any() }))),
                      ),
                      headers: v.optional(
                        v.array(v.partial(v.object({ id: v.any(), key: v.any(), value: v.any() }))),
                      ),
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
                      url: v.optional(v.string()),
                      body: v.optional(v.string()),
                    }),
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
                    variablesForTest: v.array(
                      v.object({
                        id: v.string(),
                        variableId: v.optional(v.string()),
                        value: v.optional(v.string()),
                      }),
                    ),
                    responseVariableMapping: v.array(
                      v.object({
                        id: v.string(),
                        variableId: v.optional(v.string()),
                        bodyPath: v.optional(v.string()),
                      }),
                    ),
                    isCustomBody: v.boolean(),
                    isExecutedOnClient: v.boolean(),
                    webhook: v.object({
                      id: v.string(),
                      queryParams: v.optional(
                        v.array(v.partial(v.object({ id: v.any(), key: v.any(), value: v.any() }))),
                      ),
                      headers: v.optional(
                        v.array(v.partial(v.object({ id: v.any(), key: v.any(), value: v.any() }))),
                      ),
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
                      url: v.optional(v.string()),
                      body: v.optional(v.string()),
                    }),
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
        v.union([v.union([v.string(), v.array(v.union([v.string(), v.null()]))]), v.null()]),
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
                url: v.optional(v.pipe(v.string(), v.description('Deprecated, use `css` instead'))),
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
})

export type V4Schema = v.InferOutput<typeof V4Schema>

export const V5Schema = v.object({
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
                          v.object({ logicalOperator: v.any(), comparisons: v.any() }),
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
                        success: v.partial(v.object({ single: v.string(), multiple: v.string() })),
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
                          v.object({ logicalOperator: v.any(), comparisons: v.any() }),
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
                v.object({
                  id: v.string(),
                  blockId: v.optional(v.string()),
                  outgoingEdgeId: v.optional(v.string()),
                  content: v.optional(
                    v.partial(
                      v.object({
                        logicalOperator: v.picklist(['OR', 'AND']),
                        comparisons: v.array(v.any()),
                      }),
                    ),
                  ),
                }),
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
                v.object({
                  id: v.string(),
                  blockId: v.optional(v.string()),
                  outgoingEdgeId: v.optional(v.string()),
                  path: v.literal('a'),
                }),
                v.object({
                  id: v.string(),
                  blockId: v.optional(v.string()),
                  outgoingEdgeId: v.optional(v.string()),
                  path: v.literal('b'),
                }),
              ]),
              options: v.optional(
                v.partial(
                  v.object({ aPercent: v.pipe(v.number(), v.minValue(0), v.maxValue(100)) }),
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
                  v.object({
                    credentialsId: v.optional(v.string()),
                    sheetId: v.optional(v.string()),
                    spreadsheetId: v.optional(v.string()),
                    action: v.literal('Get data from sheet'),
                    referenceCell: v.optional(
                      v.object({
                        column: v.optional(v.string()),
                        value: v.optional(v.string()),
                        id: v.string(),
                      }),
                    ),
                    filter: v.optional(
                      v.partial(
                        v.object({
                          comparisons: v.array(v.any()),
                          logicalOperator: v.picklist(['OR', 'AND']),
                        }),
                      ),
                    ),
                    cellsToExtract: v.optional(
                      v.array(
                        v.partial(v.object({ column: v.any(), id: v.any(), variableId: v.any() })),
                      ),
                    ),
                    totalRowsToExtract: v.optional(v.picklist(['All', 'First', 'Last', 'Random'])),
                  }),
                  InsertARowSchema,
                  v.object({
                    credentialsId: v.optional(v.string()),
                    sheetId: v.optional(v.string()),
                    spreadsheetId: v.optional(v.string()),
                    action: v.literal('Update a row'),
                    cellsToUpsert: v.optional(
                      v.array(
                        v.partial(v.object({ column: v.any(), value: v.any(), id: v.any() })),
                      ),
                    ),
                    referenceCell: v.optional(
                      v.object({
                        column: v.optional(v.string()),
                        value: v.optional(v.string()),
                        id: v.string(),
                      }),
                    ),
                    filter: v.optional(
                      v.partial(
                        v.object({
                          comparisons: v.array(v.any()),
                          logicalOperator: v.picklist(['OR', 'AND']),
                        }),
                      ),
                    ),
                  }),
                  v.partial(
                    v.object({
                      credentialsId: v.string(),
                      sheetId: v.string(),
                      spreadsheetId: v.string(),
                      action: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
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
                    variablesForTest: v.array(
                      v.object({
                        id: v.string(),
                        variableId: v.optional(v.string()),
                        value: v.optional(v.string()),
                      }),
                    ),
                    responseVariableMapping: v.array(
                      v.object({
                        id: v.string(),
                        variableId: v.optional(v.string()),
                        bodyPath: v.optional(v.string()),
                      }),
                    ),
                    isCustomBody: v.boolean(),
                    isExecutedOnClient: v.boolean(),
                    webhook: v.object({
                      id: v.string(),
                      queryParams: v.optional(
                        v.array(v.partial(v.object({ id: v.any(), key: v.any(), value: v.any() }))),
                      ),
                      headers: v.optional(
                        v.array(v.partial(v.object({ id: v.any(), key: v.any(), value: v.any() }))),
                      ),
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
                      url: v.optional(v.string()),
                      body: v.optional(v.string()),
                    }),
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
                    variablesForTest: v.array(
                      v.object({
                        id: v.string(),
                        variableId: v.optional(v.string()),
                        value: v.optional(v.string()),
                      }),
                    ),
                    responseVariableMapping: v.array(
                      v.object({
                        id: v.string(),
                        variableId: v.optional(v.string()),
                        bodyPath: v.optional(v.string()),
                      }),
                    ),
                    isCustomBody: v.boolean(),
                    isExecutedOnClient: v.boolean(),
                    webhook: v.object({
                      id: v.string(),
                      queryParams: v.optional(
                        v.array(v.partial(v.object({ id: v.any(), key: v.any(), value: v.any() }))),
                      ),
                      headers: v.optional(
                        v.array(v.partial(v.object({ id: v.any(), key: v.any(), value: v.any() }))),
                      ),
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
                      url: v.optional(v.string()),
                      body: v.optional(v.string()),
                    }),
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
                    variablesForTest: v.array(
                      v.object({
                        id: v.string(),
                        variableId: v.optional(v.string()),
                        value: v.optional(v.string()),
                      }),
                    ),
                    responseVariableMapping: v.array(
                      v.object({
                        id: v.string(),
                        variableId: v.optional(v.string()),
                        bodyPath: v.optional(v.string()),
                      }),
                    ),
                    isCustomBody: v.boolean(),
                    isExecutedOnClient: v.boolean(),
                    webhook: v.object({
                      id: v.string(),
                      queryParams: v.optional(
                        v.array(v.partial(v.object({ id: v.any(), key: v.any(), value: v.any() }))),
                      ),
                      headers: v.optional(
                        v.array(v.partial(v.object({ id: v.any(), key: v.any(), value: v.any() }))),
                      ),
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
                      url: v.optional(v.string()),
                      body: v.optional(v.string()),
                    }),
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
                    variablesForTest: v.array(
                      v.object({
                        id: v.string(),
                        variableId: v.optional(v.string()),
                        value: v.optional(v.string()),
                      }),
                    ),
                    responseVariableMapping: v.array(
                      v.object({
                        id: v.string(),
                        variableId: v.optional(v.string()),
                        bodyPath: v.optional(v.string()),
                      }),
                    ),
                    isCustomBody: v.boolean(),
                    isExecutedOnClient: v.boolean(),
                    webhook: v.object({
                      id: v.string(),
                      queryParams: v.optional(
                        v.array(v.partial(v.object({ id: v.any(), key: v.any(), value: v.any() }))),
                      ),
                      headers: v.optional(
                        v.array(v.partial(v.object({ id: v.any(), key: v.any(), value: v.any() }))),
                      ),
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
                      url: v.optional(v.string()),
                      body: v.optional(v.string()),
                    }),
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
        v.union([v.union([v.string(), v.array(v.union([v.string(), v.null()]))]), v.null()]),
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
                url: v.optional(v.pipe(v.string(), v.description('Deprecated, use `css` instead'))),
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
})

export type V5Schema = v.InferOutput<typeof V5Schema>

export const PublicTypebotV5Schema = v.object({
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
                          v.object({ logicalOperator: v.any(), comparisons: v.any() }),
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
                        success: v.partial(v.object({ single: v.string(), multiple: v.string() })),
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
                          v.object({ logicalOperator: v.any(), comparisons: v.any() }),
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
                v.object({
                  id: v.string(),
                  blockId: v.optional(v.string()),
                  outgoingEdgeId: v.optional(v.string()),
                  content: v.optional(
                    v.partial(
                      v.object({
                        logicalOperator: v.picklist(['OR', 'AND']),
                        comparisons: v.array(v.any()),
                      }),
                    ),
                  ),
                }),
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
                v.object({
                  id: v.string(),
                  blockId: v.optional(v.string()),
                  outgoingEdgeId: v.optional(v.string()),
                  path: v.literal('a'),
                }),
                v.object({
                  id: v.string(),
                  blockId: v.optional(v.string()),
                  outgoingEdgeId: v.optional(v.string()),
                  path: v.literal('b'),
                }),
              ]),
              options: v.optional(
                v.partial(
                  v.object({ aPercent: v.pipe(v.number(), v.minValue(0), v.maxValue(100)) }),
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
                  v.object({
                    credentialsId: v.optional(v.string()),
                    sheetId: v.optional(v.string()),
                    spreadsheetId: v.optional(v.string()),
                    action: v.literal('Get data from sheet'),
                    referenceCell: v.optional(
                      v.object({
                        column: v.optional(v.string()),
                        value: v.optional(v.string()),
                        id: v.string(),
                      }),
                    ),
                    filter: v.optional(
                      v.partial(
                        v.object({
                          comparisons: v.array(v.any()),
                          logicalOperator: v.picklist(['OR', 'AND']),
                        }),
                      ),
                    ),
                    cellsToExtract: v.optional(
                      v.array(
                        v.partial(v.object({ column: v.any(), id: v.any(), variableId: v.any() })),
                      ),
                    ),
                    totalRowsToExtract: v.optional(v.picklist(['All', 'First', 'Last', 'Random'])),
                  }),
                  InsertARowSchema,
                  v.object({
                    credentialsId: v.optional(v.string()),
                    sheetId: v.optional(v.string()),
                    spreadsheetId: v.optional(v.string()),
                    action: v.literal('Update a row'),
                    cellsToUpsert: v.optional(
                      v.array(
                        v.partial(v.object({ column: v.any(), value: v.any(), id: v.any() })),
                      ),
                    ),
                    referenceCell: v.optional(
                      v.object({
                        column: v.optional(v.string()),
                        value: v.optional(v.string()),
                        id: v.string(),
                      }),
                    ),
                    filter: v.optional(
                      v.partial(
                        v.object({
                          comparisons: v.array(v.any()),
                          logicalOperator: v.picklist(['OR', 'AND']),
                        }),
                      ),
                    ),
                  }),
                  v.partial(
                    v.object({
                      credentialsId: v.string(),
                      sheetId: v.string(),
                      spreadsheetId: v.string(),
                      action: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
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
                    variablesForTest: v.array(
                      v.object({
                        id: v.string(),
                        variableId: v.optional(v.string()),
                        value: v.optional(v.string()),
                      }),
                    ),
                    responseVariableMapping: v.array(
                      v.object({
                        id: v.string(),
                        variableId: v.optional(v.string()),
                        bodyPath: v.optional(v.string()),
                      }),
                    ),
                    isCustomBody: v.boolean(),
                    isExecutedOnClient: v.boolean(),
                    webhook: v.object({
                      id: v.string(),
                      queryParams: v.optional(
                        v.array(v.partial(v.object({ id: v.any(), key: v.any(), value: v.any() }))),
                      ),
                      headers: v.optional(
                        v.array(v.partial(v.object({ id: v.any(), key: v.any(), value: v.any() }))),
                      ),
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
                      url: v.optional(v.string()),
                      body: v.optional(v.string()),
                    }),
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
                    variablesForTest: v.array(
                      v.object({
                        id: v.string(),
                        variableId: v.optional(v.string()),
                        value: v.optional(v.string()),
                      }),
                    ),
                    responseVariableMapping: v.array(
                      v.object({
                        id: v.string(),
                        variableId: v.optional(v.string()),
                        bodyPath: v.optional(v.string()),
                      }),
                    ),
                    isCustomBody: v.boolean(),
                    isExecutedOnClient: v.boolean(),
                    webhook: v.object({
                      id: v.string(),
                      queryParams: v.optional(
                        v.array(v.partial(v.object({ id: v.any(), key: v.any(), value: v.any() }))),
                      ),
                      headers: v.optional(
                        v.array(v.partial(v.object({ id: v.any(), key: v.any(), value: v.any() }))),
                      ),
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
                      url: v.optional(v.string()),
                      body: v.optional(v.string()),
                    }),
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
                    variablesForTest: v.array(
                      v.object({
                        id: v.string(),
                        variableId: v.optional(v.string()),
                        value: v.optional(v.string()),
                      }),
                    ),
                    responseVariableMapping: v.array(
                      v.object({
                        id: v.string(),
                        variableId: v.optional(v.string()),
                        bodyPath: v.optional(v.string()),
                      }),
                    ),
                    isCustomBody: v.boolean(),
                    isExecutedOnClient: v.boolean(),
                    webhook: v.object({
                      id: v.string(),
                      queryParams: v.optional(
                        v.array(v.partial(v.object({ id: v.any(), key: v.any(), value: v.any() }))),
                      ),
                      headers: v.optional(
                        v.array(v.partial(v.object({ id: v.any(), key: v.any(), value: v.any() }))),
                      ),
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
                      url: v.optional(v.string()),
                      body: v.optional(v.string()),
                    }),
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
                    variablesForTest: v.array(
                      v.object({
                        id: v.string(),
                        variableId: v.optional(v.string()),
                        value: v.optional(v.string()),
                      }),
                    ),
                    responseVariableMapping: v.array(
                      v.object({
                        id: v.string(),
                        variableId: v.optional(v.string()),
                        bodyPath: v.optional(v.string()),
                      }),
                    ),
                    isCustomBody: v.boolean(),
                    isExecutedOnClient: v.boolean(),
                    webhook: v.object({
                      id: v.string(),
                      queryParams: v.optional(
                        v.array(v.partial(v.object({ id: v.any(), key: v.any(), value: v.any() }))),
                      ),
                      headers: v.optional(
                        v.array(v.partial(v.object({ id: v.any(), key: v.any(), value: v.any() }))),
                      ),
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
                      url: v.optional(v.string()),
                      body: v.optional(v.string()),
                    }),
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
        v.union([v.union([v.string(), v.array(v.union([v.string(), v.null()]))]), v.null()]),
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
                url: v.optional(v.pipe(v.string(), v.description('Deprecated, use `css` instead'))),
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
})

export type PublicTypebotV5Schema = v.InferOutput<typeof PublicTypebotV5Schema>

export const PublicTypebotV6Schema = v.object({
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
                      v.object({
                        id: v.string(),
                        variableId: v.optional(v.string()),
                        value: v.optional(v.string()),
                      }),
                    ),
                    responseVariableMapping: v.array(
                      v.object({
                        id: v.string(),
                        variableId: v.optional(v.string()),
                        bodyPath: v.optional(v.string()),
                      }),
                    ),
                    isCustomBody: v.boolean(),
                    isExecutedOnClient: v.boolean(),
                    webhook: v.partial(
                      v.object({
                        queryParams: v.array(
                          v.partial(v.object({ id: v.any(), key: v.any(), value: v.any() })),
                        ),
                        headers: v.array(
                          v.partial(v.object({ id: v.any(), key: v.any(), value: v.any() })),
                        ),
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
                      action: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
                    }),
                  ),
                  v.object({
                    baseUrl: v.optional(v.string()),
                    apiVersion: v.optional(v.string()),
                    credentialsId: v.optional(v.string()),
                    action: v.literal('Create chat completion'),
                    model: v.optional(v.string()),
                    messages: v.optional(
                      v.array(v.union([v.any(), v.any(), v.any(), v.any(), v.any()])),
                    ),
                    tools: v.optional(v.array(v.union([v.any(), v.any()]))),
                    temperature: v.optional(v.union([v.string(), v.number()])),
                    responseMapping: v.optional(
                      v.array(v.partial(v.object({ item: v.any(), variableId: v.any() }))),
                    ),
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
        v.union([v.union([v.string(), v.array(v.union([v.string(), v.null()]))]), v.null()]),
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
                url: v.optional(v.pipe(v.string(), v.description('Deprecated, use `css` instead'))),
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
})

export type PublicTypebotV6Schema = v.InferOutput<typeof PublicTypebotV6Schema>
