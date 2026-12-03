import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        limit: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        total: v.optional(v.boolean(), false),
      }),
    )
    .output(
      v.intersect([
        PaginationSchema,
        v.object({ business_services: v.array(BusinessServiceSchema) }),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessServices: t.procedure
    .input(
      v.partial(
        v.object({
          business_service: v.pipe(
            v.partial(
              v.object({
                name: v.pipe(v.string(), v.description('The name of the Business Service.')),
                description: v.pipe(
                  v.string(),
                  v.description('The description of the Business Service.'),
                ),
                point_of_contact: v.pipe(
                  v.string(),
                  v.description('The owner of the Business Service.'),
                ),
                team: v.pipe(
                  v.partial(v.object({ id: v.pipe(v.string(), v.description('The Team ID')) })),
                  v.description('Reference to the team that owns the Business Service.'),
                ),
              }),
            ),
            v.description('The Business Service to be created'),
          ),
        }),
      ),
    )
    .output(v.object({ business_service: BusinessServiceSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessServicesId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.object({ business_service: BusinessServiceSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBusinessServicesId: t.procedure
    .input(
      v.object({
        id: v.string(),
        business_service: v.optional(
          v.pipe(
            v.partial(
              v.object({
                name: v.pipe(v.string(), v.description('The name of the Business Service.')),
                description: v.pipe(
                  v.string(),
                  v.description('The description of the Business Service.'),
                ),
                point_of_contact: v.pipe(
                  v.string(),
                  v.description('The owner of the Business Service.'),
                ),
                team: v.pipe(
                  v.partial(v.object({ id: v.pipe(v.string(), v.description('The team ID')) })),
                  v.description('Reference to the team that owns the Business Service.'),
                ),
              }),
            ),
            v.description('The Business Service to be created'),
          ),
        ),
      }),
    )
    .output(v.object({ business_service: BusinessServiceSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBusinessServicesId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postBusinessServicesIdAccountSubscription: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.object({ account_is_subscribed: v.boolean() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBusinessServicesIdAccountSubscription: t.procedure
    .input(v.object({ id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessServicesIdSubscribers: t.procedure
    .input(v.object({ id: v.string() }))
    .output(
      v.intersect([
        PaginationSchema,
        v.partial(v.object({ subscribers: v.array(NotificationSubscriberSchema) })),
        v.partial(
          v.object({
            account_id: v.pipe(
              v.string(),
              v.description('The ID of the account belonging to the subscriber entity'),
            ),
          }),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessServicesIdSubscribers: t.procedure
    .input(
      v.object({
        id: v.string(),
        subscribers: v.pipe(
          v.array(NotificationSubscriberSchema),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    )
    .output(
      v.partial(v.object({ subscriptions: v.array(NotificationSubscriptionWithContextSchema) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessServicesIdSupportingServicesImpacts: t.procedure
    .input(
      v.object({
        id: v.string(),
        'additional_fields[]': v.optional(
          v.picklist(['services.highest_impacting_priority', 'total_impacted_count']),
        ),
        'ids[]': v.optional(v.string()),
      }),
    )
    .output(
      v.intersect([
        LiveListResponseSchema,
        v.partial(v.object({ services: v.array(ImpactSchema) })),
        v.partial(
          v.object({
            additional_fields: v.partial(
              v.object({ total_impacted_count: v.pipe(v.number(), v.integer()) }),
            ),
          }),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessServicesIdUnsubscribe: t.procedure
    .input(
      v.object({
        id: v.string(),
        subscribers: v.pipe(
          v.array(NotificationSubscriberSchema),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    )
    .output(
      v.object({
        deleted_count: v.number(),
        unauthorized_count: v.number(),
        non_existent_count: v.number(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessServicesImpactors: t.procedure
    .input(v.partial(v.object({ 'ids[]': v.string() })))
    .output(
      v.intersect([
        LiveListResponseSchema,
        v.partial(v.object({ impactors: v.array(ImpactorSchema) })),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessServicesImpacts: t.procedure
    .input(
      v.partial(
        v.object({
          'additional_fields[]': v.picklist([
            'services.highest_impacting_priority',
            'total_impacted_count',
          ]),
          'ids[]': v.string(),
        }),
      ),
    )
    .output(
      v.intersect([
        LiveListResponseSchema,
        v.partial(v.object({ services: v.array(ImpactSchema) })),
        v.partial(
          v.object({
            additional_fields: v.partial(
              v.object({ total_impacted_count: v.pipe(v.number(), v.integer()) }),
            ),
          }),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessServicesPriorityThresholds: t.procedure
    .output(
      v.partial(
        v.object({
          global_threshold: v.nullable(
            v.partial(v.object({ id: v.string(), order: v.pipe(v.number(), v.integer()) })),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBusinessServicesPriorityThresholds: t.procedure
    .input(
      v.pipe(
        v.object({
          global_threshold: v.object({
            id: v.pipe(v.string(), v.minCodePoints(1)),
            order: v.number(),
          }),
        }),
        v.description(''),
      ),
    )
    .output(
      v.pipe(
        v.object({ global_threshold: v.object({ id: v.string(), order: v.number() }) }),
        v.description(''),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBusinessServicesPriorityThresholds: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
