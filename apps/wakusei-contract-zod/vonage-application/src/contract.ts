import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  ApiKeySchema,
  ApiSecretSchema,
  ApplicationCreatedSchema,
  ApplicationSchema,
  ApplicationsSchema,
} from './components'

export const contract = {
  get: oc
    .route({
      method: 'GET',
      path: '/',
      summary: 'Retrieve all Applications',
      description:
        'You use a `GET` request to retrieve details of all applications associated with your account.',
    })
    .input(
      z.object({
        api_key: z.string(),
        api_secret: z.string(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .exactOptional(),
        page_index: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
      }),
    )
    .output(ApplicationsSchema),
  post: oc
    .route({
      method: 'POST',
      path: '/',
      summary: 'Create Application',
      description: 'You use a `POST` request to create a new application.',
      successStatus: 201,
    })
    .input(
      z.object({
        answer_method: z
          .string()
          .meta({
            description:
              'The HTTP method used to make the request to `answer_url`. The default value is `GET`.',
            examples: ['GET'],
          })
          .exactOptional(),
        answer_url: z
          .string()
          .meta({
            description:
              'The URL where your webhook delivers the Nexmo Call Control Object that governs this call. As soon as your user answers a call Nexmo makes a request to `answer_url`. Required for inbound calls only.',
            examples: ['https://example.com/webhooks/answer'],
          })
          .exactOptional(),
        api_key: ApiKeySchema,
        api_secret: ApiSecretSchema,
        event_method: z
          .string()
          .meta({
            description:
              'The HTTP method used to send event information to `event_url`. The default value is `POST`. For `voice` type applications only.',
            examples: ['POST'],
          })
          .exactOptional(),
        event_url: z
          .string()
          .meta({
            description:
              'Nexmo sends event information asynchronously to this URL when status changes for `voice` applications. Always required for `voice` applications.',
            examples: ['https://example.com/webhooks/event'],
          })
          .exactOptional(),
        inbound_method: z
          .string()
          .meta({
            description:
              'The HTTP method used to send event information to `inbound_url`. The default value is `POST`. For `messages` type applications only.',
            examples: ['POST'],
          })
          .exactOptional(),
        inbound_url: z
          .string()
          .meta({
            description:
              'Nexmo sends a request to this URL when an inbound message is received. Required for `messages` type applications only.',
            examples: ['https://example.com/webhooks/inbound'],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'The name of your application.', examples: ['My Application'] }),
        status_method: z
          .string()
          .meta({
            description:
              'The HTTP method used to send event information to `status_url`. The default value is `POST`. For `messages` type applications only.',
            examples: ['POST'],
          })
          .exactOptional(),
        status_url: z
          .string()
          .meta({
            description:
              'Nexmo sends event information asynchronously to this URL when status changes. Required for `messages` type applications only.',
            examples: ['https://example.com/webhooks/status'],
          })
          .exactOptional(),
        type: z
          .enum(['voice', 'messages'])
          .meta({
            description:
              'The Nexmo product or products that you access with this application. Currently `voice` and `messages` application types are supported.',
            examples: ['voice'],
          }),
      }),
    )
    .output(ApplicationCreatedSchema),
  getAppId: oc
    .route({
      method: 'GET',
      path: '/{app_id}',
      summary: 'Retrieve Application',
      description: 'You use a `GET` request to retrieve details about a single application.',
    })
    .input(z.object({ app_id: z.string(), api_key: z.string(), api_secret: z.string() }))
    .output(ApplicationSchema),
  putAppId: oc
    .route({
      method: 'PUT',
      path: '/{app_id}',
      summary: 'Update Application',
      description: 'You use a `PUT` request to update an existing application.',
    })
    .input(
      z.object({
        app_id: z.string(),
        answer_method: z
          .string()
          .default('GET')
          .meta({
            description:
              'The HTTP method used to make the request to `answer_url`. The default value is `GET`.',
            examples: ['GET'],
          })
          .exactOptional(),
        answer_url: z
          .url()
          .meta({
            description:
              'The URL where your webhook delivers the Nexmo Call Control Object that governs this call. As soon as your user answers a call Nexmo makes a request to `answer_url`.',
            examples: ['https://example.com/webhooks/answer'],
          })
          .exactOptional(),
        api_key: ApiKeySchema,
        api_secret: ApiSecretSchema,
        event_method: z
          .string()
          .default('POST')
          .meta({
            description:
              'The HTTP method used to send event information to `event_url`. The default value is POST.',
            examples: ['POST'],
          })
          .exactOptional(),
        event_url: z
          .url()
          .meta({
            description:
              'Nexmo sends event information asynchronously to this URL when status changes.',
            examples: ['https://example.com/webhooks/event'],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'The name of your application.', examples: ['UpdatedApplication'] }),
        type: z
          .enum(['voice', 'messages'])
          .meta({
            description:
              "The Nexmo product or products that you access with this application. Currently `voice` and `messages` application types are supported. You  can't change the type of application.",
            examples: ['voice'],
          }),
      }),
    )
    .output(ApplicationSchema),
  deleteAppId: oc
    .route({
      method: 'DELETE',
      path: '/{app_id}',
      summary: 'Destroy Application',
      description: 'You use a `DELETE` request to delete a single application.',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(z.object({ app_id: z.string() })),
}
