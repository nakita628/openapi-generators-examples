import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      nextToken: z.string().regex(/.*/).min(1).max(1000).exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(50),
        )
        .exactOptional(),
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
    z.object({
      Name: z
        .string()
        .regex(/^[a-zA-Z0-9\/\._\-]+$/)
        .min(1)
        .max(255)
        .meta({ description: 'The name of the event integration.' }),
      Description: z
        .string()
        .regex(/.*/)
        .min(1)
        .max(1000)
        .meta({ description: 'The description of the event integration.' })
        .exactOptional(),
      EventFilter: z
        .object({
          Source: z
            .intersection(SourceSchema, z.any().meta({ description: 'The source of the events.' }))
            .exactOptional(),
        })
        .meta({ description: 'The event filter.' }),
      EventBridgeBus: z
        .string()
        .regex(/^[a-zA-Z0-9\/\._\-]+$/)
        .min(1)
        .max(255)
        .meta({ description: 'The EventBridge bus.' }),
      ClientToken: z
        .string()
        .regex(/.*/)
        .min(1)
        .max(2048)
        .meta({
          description:
            'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
        })
        .exactOptional(),
      Tags: z
        .record(z.string(), TagValueSchema)
        .meta({
          description:
            'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
        })
        .exactOptional(),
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
    z.object({
      Name: z
        .string()
        .regex(/^[a-zA-Z0-9\/\._\-]+$/)
        .min(1)
        .max(255),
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
    z.object({
      Name: z
        .string()
        .regex(/^[a-zA-Z0-9\/\._\-]+$/)
        .min(1)
        .max(255),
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
    z.object({
      Name: z
        .string()
        .regex(/^[a-zA-Z0-9\/\._\-]+$/)
        .min(1)
        .max(255),
      Description: z
        .string()
        .regex(/.*/)
        .min(1)
        .max(1000)
        .meta({ description: 'The description of the event inegration.' })
        .exactOptional(),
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
    z.object({
      Name: z
        .string()
        .regex(/^[a-zA-Z0-9\/\._\-]+$/)
        .min(1)
        .max(255),
      nextToken: z.string().regex(/.*/).min(1).max(1000).exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(50),
        )
        .exactOptional(),
    }),
  )
  .output(ListEventIntegrationAssociationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
