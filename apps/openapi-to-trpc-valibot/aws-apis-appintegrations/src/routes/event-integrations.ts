import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const eventIntegrationsRouter = t.router({
  getEventIntegrations: t.procedure
    .input(
      v.partial(
        v.object({
          nextToken: v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(1), v.maxCodePoints(1000)),
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
        }),
      ),
    )
    .output(ListEventIntegrationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventIntegrations: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventIntegrationsName: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEventIntegrationsName: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEventIntegrationsName: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventIntegrationsNameAssociations: t.procedure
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
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50))),
      }),
    )
    .output(ListEventIntegrationAssociationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
