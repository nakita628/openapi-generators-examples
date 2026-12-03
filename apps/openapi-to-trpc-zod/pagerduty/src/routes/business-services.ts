import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BusinessServiceSchema,
  ImpactSchema,
  ImpactorSchema,
  LiveListResponseSchema,
  NotificationSubscriberSchema,
  NotificationSubscriptionWithContextSchema,
  PaginationSchema,
} from '../components'

const t = initTRPC.create()

export const businessServicesRouter = t.router({
  getBusinessServices: t.procedure
    .input(
      z.object({
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(
      z.intersection(
        PaginationSchema,
        z.object({ business_services: z.array(BusinessServiceSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessServices: t.procedure
    .input(
      z.object({
        business_service: z
          .object({
            name: z
              .string()
              .meta({ description: 'The name of the Business Service.' })
              .exactOptional(),
            description: z
              .string()
              .meta({ description: 'The description of the Business Service.' })
              .exactOptional(),
            point_of_contact: z
              .string()
              .meta({ description: 'The owner of the Business Service.' })
              .exactOptional(),
            team: z
              .object({ id: z.string().meta({ description: 'The Team ID' }).exactOptional() })
              .meta({ description: 'Reference to the team that owns the Business Service.' })
              .exactOptional(),
          })
          .meta({ description: 'The Business Service to be created' })
          .exactOptional(),
      }),
    )
    .output(z.object({ business_service: BusinessServiceSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessServicesId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.object({ business_service: BusinessServiceSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBusinessServicesId: t.procedure
    .input(
      z.object({
        id: z.string(),
        business_service: z
          .object({
            name: z
              .string()
              .meta({ description: 'The name of the Business Service.' })
              .exactOptional(),
            description: z
              .string()
              .meta({ description: 'The description of the Business Service.' })
              .exactOptional(),
            point_of_contact: z
              .string()
              .meta({ description: 'The owner of the Business Service.' })
              .exactOptional(),
            team: z
              .object({ id: z.string().meta({ description: 'The team ID' }).exactOptional() })
              .meta({ description: 'Reference to the team that owns the Business Service.' })
              .exactOptional(),
          })
          .meta({ description: 'The Business Service to be created' })
          .exactOptional(),
      }),
    )
    .output(z.object({ business_service: BusinessServiceSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBusinessServicesId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postBusinessServicesIdAccountSubscription: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.object({ account_is_subscribed: z.boolean() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBusinessServicesIdAccountSubscription: t.procedure
    .input(z.object({ id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessServicesIdSubscribers: t.procedure
    .input(z.object({ id: z.string() }))
    .output(
      z.intersection(
        z.intersection(
          PaginationSchema,
          z.object({ subscribers: z.array(NotificationSubscriberSchema).exactOptional() }),
        ),
        z.object({
          account_id: z
            .string()
            .meta({ description: 'The ID of the account belonging to the subscriber entity' })
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessServicesIdSubscribers: t.procedure
    .input(
      z.object({
        id: z.string(),
        subscribers: z
          .array(NotificationSubscriberSchema)
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      }),
    )
    .output(
      z.object({
        subscriptions: z.array(NotificationSubscriptionWithContextSchema).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessServicesIdSupportingServicesImpacts: t.procedure
    .input(
      z.object({
        id: z.string(),
        'additional_fields[]': z
          .enum(['services.highest_impacting_priority', 'total_impacted_count'])
          .exactOptional(),
        'ids[]': z.string().exactOptional(),
      }),
    )
    .output(
      z.intersection(
        z.intersection(
          LiveListResponseSchema,
          z.object({ services: z.array(ImpactSchema).exactOptional() }),
        ),
        z.object({
          additional_fields: z
            .object({ total_impacted_count: z.int().exactOptional() })
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessServicesIdUnsubscribe: t.procedure
    .input(
      z.object({
        id: z.string(),
        subscribers: z
          .array(NotificationSubscriberSchema)
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      }),
    )
    .output(
      z.object({
        deleted_count: z.number(),
        unauthorized_count: z.number(),
        non_existent_count: z.number(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessServicesImpactors: t.procedure
    .input(z.object({ 'ids[]': z.string().exactOptional() }))
    .output(
      z.intersection(
        LiveListResponseSchema,
        z.object({ impactors: z.array(ImpactorSchema).exactOptional() }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessServicesImpacts: t.procedure
    .input(
      z.object({
        'additional_fields[]': z
          .enum(['services.highest_impacting_priority', 'total_impacted_count'])
          .exactOptional(),
        'ids[]': z.string().exactOptional(),
      }),
    )
    .output(
      z.intersection(
        z.intersection(
          LiveListResponseSchema,
          z.object({ services: z.array(ImpactSchema).exactOptional() }),
        ),
        z.object({
          additional_fields: z
            .object({ total_impacted_count: z.int().exactOptional() })
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessServicesPriorityThresholds: t.procedure
    .output(
      z.object({
        global_threshold: z
          .object({ id: z.string().exactOptional(), order: z.int().exactOptional() })
          .nullable()
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBusinessServicesPriorityThresholds: t.procedure
    .input(
      z
        .object({ global_threshold: z.object({ id: z.string().min(1), order: z.number() }) })
        .meta({ description: '' }),
    )
    .output(
      z
        .object({ global_threshold: z.object({ id: z.string(), order: z.number() }) })
        .meta({ description: '' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBusinessServicesPriorityThresholds: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
