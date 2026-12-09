import { Schema } from 'effect'

export const SubscriptionSchema = Schema.Struct({
  id: Schema.String.annotate({ jsonSchemaExamples: ['/.well-known/mercure/subscriptions'] }),
  type: Schema.String.annotate({ jsonSchemaExamples: ['subscription'] }),
  match: Schema.String.annotate({ jsonSchemaExamples: ['https://example.com/:selector'] }),
  match_type: Schema.String.annotate({ jsonSchemaExamples: ['urlpattern'] }),
  subscriber: Schema.String.annotate({
    jsonSchemaExamples: ['urn:uuid:bb3de268-05b0-4c65-b44e-8f9acefc29d6'],
  }),
  active: Schema.Boolean,
  payload: Schema.optionalKey(Schema.Struct({})),
  last_event_id: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: ['urn:uuid:5e94c686-2c0b-4f9b-958c-92ccc3bbb4eb'],
    }),
  ),
})

export type SubscriptionSchema = Schema.Schema.Type<typeof SubscriptionSchema>

export const SubscriptionsSchema = Schema.Struct({
  id: Schema.String.annotate({ jsonSchemaExamples: ['/.well-known/mercure/subscriptions'] }),
  type: Schema.String.annotate({ jsonSchemaExamples: ['subscriptions'] }),
  last_event_id: Schema.String.annotate({
    jsonSchemaExamples: ['urn:uuid:5e94c686-2c0b-4f9b-958c-92ccc3bbb4eb'],
  }),
  subscriptions: Schema.Array(SubscriptionSchema),
})

export type SubscriptionsSchema = Schema.Schema.Type<typeof SubscriptionsSchema>

export const ProtectedResourceMetadataSchema = Schema.Struct({
  resource: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    jsonSchemaExamples: ['https://example.com/.well-known/mercure'],
  }),
  bearer_methods_supported: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['header']] }),
  ),
  authorization_servers: Schema.optionalKey(Schema.Array(Schema.String)),
  authorization_details_types_supported: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      jsonSchemaExamples: [['https://mercure.rocks/authorization-detail']],
    }),
  ),
  mercure_cookie: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['__Secure-mercure_access_token'] }),
  ),
  mercure_subscriptions: Schema.optionalKey(Schema.Boolean),
})

export type ProtectedResourceMetadataSchema = Schema.Schema.Type<
  typeof ProtectedResourceMetadataSchema
>
