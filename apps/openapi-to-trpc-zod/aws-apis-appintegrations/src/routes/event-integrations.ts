import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const eventIntegrationsRouter = t.router({
  getEventIntegrations: t.procedure
    .input(
      z.object({
        nextToken: z.string().regex(/.*/).min(1).max(1000).exactOptional(),
        maxResults: z.int().min(1).max(50).exactOptional(),
      }),
    )
    .output(ListEventIntegrationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventIntegrations: t.procedure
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
              .intersection(
                SourceSchema,
                z.any().meta({ description: 'The source of the events.' }),
              )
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventIntegrationsName: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEventIntegrationsName: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEventIntegrationsName: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventIntegrationsNameAssociations: t.procedure
    .input(
      z.object({
        Name: z
          .string()
          .regex(/^[a-zA-Z0-9\/\._\-]+$/)
          .min(1)
          .max(255),
        nextToken: z.string().regex(/.*/).min(1).max(1000).exactOptional(),
        maxResults: z.int().min(1).max(50).exactOptional(),
      }),
    )
    .output(ListEventIntegrationAssociationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
