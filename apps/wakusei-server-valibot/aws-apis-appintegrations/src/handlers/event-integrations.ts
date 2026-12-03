import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      nextToken: v.optional(
        v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(1), v.maxCodePoints(1000)),
      ),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(50),
        ),
      ),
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
    v.object({
      Name: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9\/\._\-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        v.description('The name of the event integration.'),
      ),
      Description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(1), v.maxCodePoints(1000)),
          v.description('The description of the event integration.'),
        ),
      ),
      EventFilter: v.pipe(
        v.partial(
          v.object({
            Source: v.intersect([
              SourceSchema,
              v.pipe(v.any(), v.description('The source of the events.')),
            ]),
          }),
        ),
        v.description('The event filter.'),
      ),
      EventBridgeBus: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9\/\._\-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        v.description('The EventBridge bus.'),
      ),
      ClientToken: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(1), v.maxCodePoints(2048)),
          v.description(
            'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
          ),
        ),
      ),
      Tags: v.optional(
        v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description(
            'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          ),
        ),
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
    v.object({
      Name: v.pipe(
        v.string(),
        v.regex(/^[a-zA-Z0-9\/\._\-]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(255),
      ),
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
    v.object({
      Name: v.pipe(
        v.string(),
        v.regex(/^[a-zA-Z0-9\/\._\-]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(255),
      ),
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
    v.object({
      Name: v.pipe(
        v.string(),
        v.regex(/^[a-zA-Z0-9\/\._\-]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(255),
      ),
      Description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(1), v.maxCodePoints(1000)),
          v.description('The description of the event inegration.'),
        ),
      ),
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
    v.object({
      Name: v.pipe(
        v.string(),
        v.regex(/^[a-zA-Z0-9\/\._\-]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(255),
      ),
      nextToken: v.optional(
        v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(1), v.maxCodePoints(1000)),
      ),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(50),
        ),
      ),
    }),
  )
  .output(ListEventIntegrationAssociationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
