import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CreateEventIntegrationResponseSchema,
  DeleteEventIntegrationResponseSchema,
  GetEventIntegrationResponseSchema,
  ListEventIntegrationAssociationsResponseSchema,
  ListEventIntegrationsResponseSchema,
  SourceSchema,
  TagValueSchema,
  UpdateEventIntegrationResponseSchema,
} from '../components'

export const getEventIntegrations = os
  .route({
    method: 'GET',
    path: '/eventIntegrations',
    description: 'Returns a paginated list of event integrations in the account.',
    successDescription: 'Success',
  })
  .input(
    type({
      'nextToken?': type('string')
        .and(/.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50'),
    }),
  )
  .output(ListEventIntegrationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEventIntegrations = os
  .route({
    method: 'POST',
    path: '/eventIntegrations',
    description:
      'Creates an EventIntegration, given a specified name, description, and a reference to an Amazon EventBridge bus in your account and a partner event source that pushes events to that bus. No objects are created in the your account, only metadata that is persisted on the EventIntegration control plane.',
    successDescription: 'Success',
  })
  .input(
    type({
      Name: type('string')
        .and(/^[a-zA-Z0-9\/\._\-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The name of the event integration.'),
      'Description?': type('string')
        .and(/.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe('The description of the event integration.'),
      EventFilter: type({
        'Source?': type(SourceSchema).and(type('unknown').describe('The source of the events.')),
      }).describe('The event filter.'),
      EventBridgeBus: type('string')
        .and(/^[a-zA-Z0-9\/\._\-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The EventBridge bus.'),
      'ClientToken?': type('string')
        .and(/.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
        ),
      'Tags?': type({ '[string]': TagValueSchema }).describe(
        'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
      ),
    }),
  )
  .output(CreateEventIntegrationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventIntegrationsName = os
  .route({
    method: 'GET',
    path: '/eventIntegrations/{Name}',
    description: 'Returns information about the event integration.',
    successDescription: 'Success',
  })
  .input(
    type({
      Name: type('string')
        .and(/^[a-zA-Z0-9\/\._\-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    }),
  )
  .output(GetEventIntegrationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEventIntegrationsName = os
  .route({
    method: 'DELETE',
    path: '/eventIntegrations/{Name}',
    description:
      'Deletes the specified existing event integration. If the event integration is associated with clients, the request is rejected.',
    successDescription: 'Success',
  })
  .input(
    type({
      Name: type('string')
        .and(/^[a-zA-Z0-9\/\._\-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    }),
  )
  .output(DeleteEventIntegrationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEventIntegrationsName = os
  .route({
    method: 'PATCH',
    path: '/eventIntegrations/{Name}',
    description: 'Updates the description of an event integration.',
    successDescription: 'Success',
  })
  .input(
    type({
      Name: type('string')
        .and(/^[a-zA-Z0-9\/\._\-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'Description?': type('string')
        .and(/.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe('The description of the event inegration.'),
    }),
  )
  .output(UpdateEventIntegrationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventIntegrationsNameAssociations = os
  .route({
    method: 'GET',
    path: '/eventIntegrations/{Name}/associations',
    description: 'Returns a paginated list of event integration associations in the account. ',
    successDescription: 'Success',
  })
  .input(
    type({
      Name: type('string')
        .and(/^[a-zA-Z0-9\/\._\-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'nextToken?': type('string')
        .and(/.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50'),
    }),
  )
  .output(ListEventIntegrationAssociationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
