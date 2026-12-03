import { Effect, Schema } from 'effect'

export const CreateContactInMailingListSchema = Schema.Struct({
  email: Schema.optionalKey(Schema.String),
  firstName: Schema.optionalKey(Schema.String),
  lastName: Schema.optionalKey(Schema.String),
  unsubscribed: Schema.optionalKey(Schema.Boolean),
})

export type CreateContactInMailingListSchema = Schema.Schema.Type<
  typeof CreateContactInMailingListSchema
>

export const CreateDistributionLinksSchema = Schema.Struct({
  action: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('CreateDistribution'))),
  description: Schema.optionalKey(Schema.String),
  expirationDate: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['2021-01-21 00:00:00'] }),
  ),
  linkType: Schema.optionalKey(Schema.String),
  mailingListId: Schema.optionalKey(Schema.String),
  surveyId: Schema.optionalKey(Schema.String),
})

export type CreateDistributionLinksSchema = Schema.Schema.Type<typeof CreateDistributionLinksSchema>

export const DistributionsResponseSchema = Schema.Struct({
  meta: Schema.optionalKey(
    Schema.Struct({
      httpStatus: Schema.optionalKey(Schema.String),
      requestId: Schema.optionalKey(Schema.String),
    }),
  ),
  result: Schema.optionalKey(
    Schema.Struct({
      elements: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            createdDate: Schema.String,
            customHeaders: Schema.Struct({}),
            embeddedData: Schema.Unknown,
            headers: Schema.Struct({
              fromEmail: Schema.optionalKey(Schema.Unknown),
              fromName: Schema.optionalKey(Schema.Unknown),
              replyToEmail: Schema.optionalKey(Schema.Unknown),
            }),
            id: Schema.String,
            message: Schema.Struct({
              libraryId: Schema.optionalKey(Schema.Unknown),
              messageId: Schema.optionalKey(Schema.Unknown),
              messageText: Schema.optionalKey(Schema.Unknown),
            }),
            modifiedDate: Schema.String,
            organizationId: Schema.String,
            ownerId: Schema.String,
            parentDistributionId: Schema.Unknown,
            recipients: Schema.Struct({
              contactId: Schema.optionalKey(Schema.Unknown),
              libraryId: Schema.optionalKey(Schema.String),
              mailingListId: Schema.optionalKey(Schema.String),
              sampleId: Schema.optionalKey(Schema.Unknown),
            }),
            requestStatus: Schema.String,
            requestType: Schema.String,
            sendDate: Schema.String,
            stats: Schema.Struct({
              blocked: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              bounced: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              complaints: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              failed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              finished: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              opened: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              sent: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              skipped: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              started: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            }),
            surveyLink: Schema.Struct({
              expirationDate: Schema.optionalKey(Schema.String),
              linkType: Schema.optionalKey(Schema.String),
              surveyId: Schema.optionalKey(Schema.String),
            }),
          }),
        ),
      ),
      nextPage: Schema.optionalKey(Schema.Unknown),
    }),
  ),
})

export type DistributionsResponseSchema = Schema.Schema.Type<typeof DistributionsResponseSchema>

export const EventSubscriptionHookSchemaSchema = Schema.Struct({
  $content: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('x'))),
  '$content-type': Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('application/x-www-form-urlencoded')),
  ),
  $formdata: Schema.optionalKey(
    Schema.Array(Schema.Struct({ key: Schema.String, value: Schema.String })),
  ),
})

export type EventSubscriptionHookSchemaSchema = Schema.Schema.Type<
  typeof EventSubscriptionHookSchemaSchema
>

export const EventSubscriptionsResponseSchema = Schema.Struct({
  meta: Schema.optionalKey(
    Schema.Struct({
      httpStatus: Schema.optionalKey(Schema.String),
      requestId: Schema.optionalKey(Schema.String),
    }),
  ),
  result: Schema.optionalKey(
    Schema.Struct({
      meta: Schema.optionalKey(Schema.Struct({ httpStatus: Schema.optionalKey(Schema.String) })),
      result: Schema.optionalKey(Schema.Struct({ id: Schema.optionalKey(Schema.String) })),
    }),
  ),
})

export type EventSubscriptionsResponseSchema = Schema.Schema.Type<
  typeof EventSubscriptionsResponseSchema
>

export const RetrieveDistributionLinksResponseSchema = Schema.Struct({
  meta: Schema.optionalKey(
    Schema.Struct({
      httpStatus: Schema.optionalKey(Schema.String),
      requestId: Schema.optionalKey(Schema.String),
    }),
  ),
  result: Schema.optionalKey(
    Schema.Struct({
      elements: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            contactId: Schema.String,
            email: Schema.String,
            exceededContactFrequency: Schema.Boolean,
            externalDataReference: Schema.Unknown,
            firstName: Schema.String,
            lastName: Schema.String,
            link: Schema.String,
            linkExpiration: Schema.String,
            status: Schema.String,
            transactionId: Schema.Unknown,
            unsubscribed: Schema.Boolean,
          }),
        ),
      ),
      nextPage: Schema.optionalKey(Schema.Unknown),
    }),
  ),
})

export type RetrieveDistributionLinksResponseSchema = Schema.Schema.Type<
  typeof RetrieveDistributionLinksResponseSchema
>

export const SubscribeToEventBodySchema = Schema.Struct({
  encrypt: Schema.optionalKey(Schema.Boolean),
  publicationUrl: Schema.String.annotate({
    description: 'The internal publication URL - will be generated by PowerAutomate',
  }),
  topics: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('surveyengine.completedResponse.<Insert SurveyID>')),
  ).annotate({
    description:
      'The topics to subscribe to. Must follow the format surveyengine.completedResponse.[SurveyID]',
  }),
})

export type SubscribeToEventBodySchema = Schema.Schema.Type<typeof SubscribeToEventBodySchema>

export const SurveyResponseSchema = Schema.Struct({})

export type SurveyResponseSchema = Schema.Schema.Type<typeof SurveyResponseSchema>
