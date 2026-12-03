import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ApiKeySchema,
  ApiSecretSchema,
  ApplicationCreatedSchema,
  ApplicationSchema,
  ApplicationsSchema,
} from '../components'

export const get = os
  .route({
    method: 'GET',
    path: '/',
    summary: 'Retrieve all Applications',
    description:
      'You use a `GET` request to retrieve details of all applications associated with your account.',
  })
  .input(
    type({
      api_key: type('string'),
      api_secret: type('string'),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_index?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(ApplicationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const post = os
  .route({
    method: 'POST',
    path: '/',
    summary: 'Create Application',
    description: 'You use a `POST` request to create a new application.',
    successStatus: 201,
  })
  .input(
    type({
      'answer_method?': type('string').describe(
        'The HTTP method used to make the request to `answer_url`. The default value is `GET`.',
      ),
      'answer_url?': type('string').describe(
        'The URL where your webhook delivers the Nexmo Call Control Object that governs this call. As soon as your user answers a call Nexmo makes a request to `answer_url`. Required for inbound calls only.',
      ),
      api_key: ApiKeySchema,
      api_secret: ApiSecretSchema,
      'event_method?': type('string').describe(
        'The HTTP method used to send event information to `event_url`. The default value is `POST`. For `voice` type applications only.',
      ),
      'event_url?': type('string').describe(
        'Nexmo sends event information asynchronously to this URL when status changes for `voice` applications. Always required for `voice` applications.',
      ),
      'inbound_method?': type('string').describe(
        'The HTTP method used to send event information to `inbound_url`. The default value is `POST`. For `messages` type applications only.',
      ),
      'inbound_url?': type('string').describe(
        'Nexmo sends a request to this URL when an inbound message is received. Required for `messages` type applications only.',
      ),
      name: type('string').describe('The name of your application.'),
      'status_method?': type('string').describe(
        'The HTTP method used to send event information to `status_url`. The default value is `POST`. For `messages` type applications only.',
      ),
      'status_url?': type('string').describe(
        'Nexmo sends event information asynchronously to this URL when status changes. Required for `messages` type applications only.',
      ),
      type: type("'voice' | 'messages'").describe(
        'The Nexmo product or products that you access with this application. Currently `voice` and `messages` application types are supported.',
      ),
    }),
  )
  .output(ApplicationCreatedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppId = os
  .route({
    method: 'GET',
    path: '/{app_id}',
    summary: 'Retrieve Application',
    description: 'You use a `GET` request to retrieve details about a single application.',
  })
  .input(type({ app_id: type('string'), api_key: type('string'), api_secret: type('string') }))
  .output(ApplicationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAppId = os
  .route({
    method: 'PUT',
    path: '/{app_id}',
    summary: 'Update Application',
    description: 'You use a `PUT` request to update an existing application.',
  })
  .input(
    type({
      app_id: type('string'),
      'answer_method?': type('string').describe(
        'The HTTP method used to make the request to `answer_url`. The default value is `GET`.',
      ),
      'answer_url?': type('string.url').describe(
        'The URL where your webhook delivers the Nexmo Call Control Object that governs this call. As soon as your user answers a call Nexmo makes a request to `answer_url`.',
      ),
      api_key: ApiKeySchema,
      api_secret: ApiSecretSchema,
      'event_method?': type('string').describe(
        'The HTTP method used to send event information to `event_url`. The default value is POST.',
      ),
      'event_url?': type('string.url').describe(
        'Nexmo sends event information asynchronously to this URL when status changes.',
      ),
      name: type('string').describe('The name of your application.'),
      type: type("'voice' | 'messages'").describe(
        "The Nexmo product or products that you access with this application. Currently `voice` and `messages` application types are supported. You  can't change the type of application.",
      ),
    }),
  )
  .output(ApplicationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAppId = os
  .route({
    method: 'DELETE',
    path: '/{app_id}',
    summary: 'Destroy Application',
    description: 'You use a `DELETE` request to delete a single application.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(type({ app_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
