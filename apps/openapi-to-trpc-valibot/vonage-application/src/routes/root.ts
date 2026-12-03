import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        api_key: v.string(),
        api_secret: v.string(),
        page_size: v.optional(v.pipe(v.number(), v.integer()), 10),
        page_index: v.optional(v.pipe(v.number(), v.integer()), 0),
      }),
    )
    .output(ApplicationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post: t.procedure
    .input(
      v.object({
        answer_method: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The HTTP method used to make the request to `answer_url`. The default value is `GET`.',
            ),
            v.metadata({ examples: ['GET'] }),
          ),
        ),
        answer_url: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The URL where your webhook delivers the Nexmo Call Control Object that governs this call. As soon as your user answers a call Nexmo makes a request to `answer_url`. Required for inbound calls only.',
            ),
            v.metadata({ examples: ['https://example.com/webhooks/answer'] }),
          ),
        ),
        api_key: ApiKeySchema,
        api_secret: ApiSecretSchema,
        event_method: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The HTTP method used to send event information to `event_url`. The default value is `POST`. For `voice` type applications only.',
            ),
            v.metadata({ examples: ['POST'] }),
          ),
        ),
        event_url: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Nexmo sends event information asynchronously to this URL when status changes for `voice` applications. Always required for `voice` applications.',
            ),
            v.metadata({ examples: ['https://example.com/webhooks/event'] }),
          ),
        ),
        inbound_method: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The HTTP method used to send event information to `inbound_url`. The default value is `POST`. For `messages` type applications only.',
            ),
            v.metadata({ examples: ['POST'] }),
          ),
        ),
        inbound_url: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Nexmo sends a request to this URL when an inbound message is received. Required for `messages` type applications only.',
            ),
            v.metadata({ examples: ['https://example.com/webhooks/inbound'] }),
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of your application.'),
          v.metadata({ examples: ['My Application'] }),
        ),
        status_method: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The HTTP method used to send event information to `status_url`. The default value is `POST`. For `messages` type applications only.',
            ),
            v.metadata({ examples: ['POST'] }),
          ),
        ),
        status_url: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Nexmo sends event information asynchronously to this URL when status changes. Required for `messages` type applications only.',
            ),
            v.metadata({ examples: ['https://example.com/webhooks/status'] }),
          ),
        ),
        type: v.pipe(
          v.picklist(['voice', 'messages']),
          v.description(
            'The Nexmo product or products that you access with this application. Currently `voice` and `messages` application types are supported.',
          ),
          v.metadata({ examples: ['voice'] }),
        ),
      }),
    )
    .output(ApplicationCreatedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppId: t.procedure
    .input(v.object({ api_key: v.string(), api_secret: v.string(), app_id: v.string() }))
    .output(ApplicationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppId: t.procedure
    .input(
      v.object({
        app_id: v.string(),
        answer_method: v.pipe(
          v.optional(v.string(), 'GET'),
          v.description(
            'The HTTP method used to make the request to `answer_url`. The default value is `GET`.',
          ),
          v.metadata({ examples: ['GET'] }),
        ),
        answer_url: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description(
              'The URL where your webhook delivers the Nexmo Call Control Object that governs this call. As soon as your user answers a call Nexmo makes a request to `answer_url`.',
            ),
            v.metadata({ examples: ['https://example.com/webhooks/answer'] }),
          ),
        ),
        api_key: ApiKeySchema,
        api_secret: ApiSecretSchema,
        event_method: v.pipe(
          v.optional(v.string(), 'POST'),
          v.description(
            'The HTTP method used to send event information to `event_url`. The default value is POST.',
          ),
          v.metadata({ examples: ['POST'] }),
        ),
        event_url: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description(
              'Nexmo sends event information asynchronously to this URL when status changes.',
            ),
            v.metadata({ examples: ['https://example.com/webhooks/event'] }),
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of your application.'),
          v.metadata({ examples: ['UpdatedApplication'] }),
        ),
        type: v.pipe(
          v.picklist(['voice', 'messages']),
          v.description(
            "The Nexmo product or products that you access with this application. Currently `voice` and `messages` application types are supported. You  can't change the type of application.",
          ),
          v.metadata({ examples: ['voice'] }),
        ),
      }),
    )
    .output(ApplicationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppId: t.procedure.input(v.object({ app_id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
