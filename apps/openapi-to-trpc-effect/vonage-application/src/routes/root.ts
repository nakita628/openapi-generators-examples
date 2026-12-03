import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  ApiKeySchema,
  ApiSecretSchema,
  ApplicationCreatedSchema,
  ApplicationSchema,
  ApplicationsSchema,
} from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  get: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.String,
          api_secret: Schema.String,
          page_size: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          page_index: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApplicationsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          answer_method: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The HTTP method used to make the request to `answer_url`. The default value is `GET`.',
              jsonSchemaExamples: ['GET'],
            }),
          ),
          answer_url: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The URL where your webhook delivers the Nexmo Call Control Object that governs this call. As soon as your user answers a call Nexmo makes a request to `answer_url`. Required for inbound calls only.',
              jsonSchemaExamples: ['https://example.com/webhooks/answer'],
            }),
          ),
          api_key: ApiKeySchema,
          api_secret: ApiSecretSchema,
          event_method: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The HTTP method used to send event information to `event_url`. The default value is `POST`. For `voice` type applications only.',
              jsonSchemaExamples: ['POST'],
            }),
          ),
          event_url: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Nexmo sends event information asynchronously to this URL when status changes for `voice` applications. Always required for `voice` applications.',
              jsonSchemaExamples: ['https://example.com/webhooks/event'],
            }),
          ),
          inbound_method: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The HTTP method used to send event information to `inbound_url`. The default value is `POST`. For `messages` type applications only.',
              jsonSchemaExamples: ['POST'],
            }),
          ),
          inbound_url: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Nexmo sends a request to this URL when an inbound message is received. Required for `messages` type applications only.',
              jsonSchemaExamples: ['https://example.com/webhooks/inbound'],
            }),
          ),
          name: Schema.String.annotate({
            description: 'The name of your application.',
            jsonSchemaExamples: ['My Application'],
          }),
          status_method: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The HTTP method used to send event information to `status_url`. The default value is `POST`. For `messages` type applications only.',
              jsonSchemaExamples: ['POST'],
            }),
          ),
          status_url: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Nexmo sends event information asynchronously to this URL when status changes. Required for `messages` type applications only.',
              jsonSchemaExamples: ['https://example.com/webhooks/status'],
            }),
          ),
          type: Schema.Literals(['voice', 'messages']).annotate({
            description:
              'The Nexmo product or products that you access with this application. Currently `voice` and `messages` application types are supported.',
            jsonSchemaExamples: ['voice'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApplicationCreatedSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ api_key: Schema.String, api_secret: Schema.String, app_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApplicationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app_id: Schema.String,
          answer_method: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('GET')),
          ).annotate({
            description:
              'The HTTP method used to make the request to `answer_url`. The default value is `GET`.',
            jsonSchemaExamples: ['GET'],
          }),
          answer_url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description:
                'The URL where your webhook delivers the Nexmo Call Control Object that governs this call. As soon as your user answers a call Nexmo makes a request to `answer_url`.',
              jsonSchemaExamples: ['https://example.com/webhooks/answer'],
            }),
          ),
          api_key: ApiKeySchema,
          api_secret: ApiSecretSchema,
          event_method: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('POST')),
          ).annotate({
            description:
              'The HTTP method used to send event information to `event_url`. The default value is POST.',
            jsonSchemaExamples: ['POST'],
          }),
          event_url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description:
                'Nexmo sends event information asynchronously to this URL when status changes.',
              jsonSchemaExamples: ['https://example.com/webhooks/event'],
            }),
          ),
          name: Schema.String.annotate({
            description: 'The name of your application.',
            jsonSchemaExamples: ['UpdatedApplication'],
          }),
          type: Schema.Literals(['voice', 'messages']).annotate({
            description:
              "The Nexmo product or products that you access with this application. Currently `voice` and `messages` application types are supported. You  can't change the type of application.",
            jsonSchemaExamples: ['voice'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApplicationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ app_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
