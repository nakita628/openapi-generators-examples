import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  PaginationSchema,
  StatusPageImpactSchema,
  StatusPagePostPostRequestSchema,
  StatusPagePostPutRequestSchema,
  StatusPagePostSchema,
  StatusPagePostUpdateRequestSchema,
  StatusPagePostUpdateSchema,
  StatusPagePostmortemRequestSchema,
  StatusPagePostmortemSchema,
  StatusPageSchema,
  StatusPageServiceSchema,
  StatusPageSeveritySchema,
  StatusPageStatusSchema,
  StatusPageSubscriptionSchema,
} from '../components'

const t = initTRPC.create()

export const statusPagesRouter = t.router({
  getStatusPages: t.procedure
    .input(
      v.object({
        status_page_type: v.optional(v.picklist(['public', 'private', 'audience_specific'])),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)), 100),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
        total: v.optional(v.boolean(), false),
      }),
    )
    .output(
      v.intersect([
        PaginationSchema,
        v.partial(v.object({ status_pages: v.array(StatusPageSchema) })),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatusPagesIdImpacts: t.procedure
    .input(
      v.object({
        id: v.string(),
        post_type: v.optional(v.picklist(['incident', 'maintenance'])),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)), 100),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
        total: v.optional(v.boolean(), false),
      }),
    )
    .output(
      v.intersect([
        PaginationSchema,
        v.partial(v.object({ impacts: v.array(StatusPageImpactSchema) })),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatusPagesIdImpactsImpactId: t.procedure
    .input(v.object({ id: v.string(), impact_id: v.string() }))
    .output(v.partial(v.object({ impact: StatusPageImpactSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatusPagesIdServices: t.procedure
    .input(
      v.object({
        id: v.string(),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)), 100),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
        total: v.optional(v.boolean(), false),
      }),
    )
    .output(
      v.intersect([
        PaginationSchema,
        v.partial(v.object({ services: v.array(StatusPageServiceSchema) })),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatusPagesIdServicesServiceId: t.procedure
    .input(v.object({ id: v.string(), service_id: v.string() }))
    .output(v.partial(v.object({ service: StatusPageServiceSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatusPagesIdSeverities: t.procedure
    .input(
      v.object({
        id: v.string(),
        post_type: v.optional(v.picklist(['incident', 'maintenance'])),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)), 100),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
        total: v.optional(v.boolean(), false),
      }),
    )
    .output(
      v.intersect([
        PaginationSchema,
        v.partial(v.object({ severities: v.array(StatusPageSeveritySchema) })),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatusPagesIdSeveritiesSeverityId: t.procedure
    .input(v.object({ id: v.string(), severity_id: v.string() }))
    .output(v.partial(v.object({ severity: StatusPageSeveritySchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatusPagesIdStatuses: t.procedure
    .input(
      v.object({
        id: v.string(),
        post_type: v.optional(v.picklist(['incident', 'maintenance'])),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)), 100),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
        total: v.optional(v.boolean(), false),
      }),
    )
    .output(
      v.intersect([
        PaginationSchema,
        v.partial(v.object({ statuses: v.array(StatusPageStatusSchema) })),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatusPagesIdStatusesStatusId: t.procedure
    .input(v.object({ id: v.string(), status_id: v.string() }))
    .output(v.partial(v.object({ status: StatusPageStatusSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatusPagesIdPosts: t.procedure
    .input(
      v.object({
        id: v.string(),
        post_type: v.optional(v.picklist(['incident', 'maintenance'])),
        reviewed_status: v.optional(v.picklist(['approved', 'not_reviewed'])),
        'status[]': v.optional(
          v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)), 100),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
        total: v.optional(v.boolean(), false),
      }),
    )
    .output(
      v.intersect([
        PaginationSchema,
        v.partial(v.object({ posts: v.array(StatusPagePostSchema) })),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStatusPagesIdPosts: t.procedure
    .input(v.object({ id: v.string(), post: StatusPagePostPostRequestSchema }))
    .output(v.partial(v.object({ post: StatusPagePostSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatusPagesIdPostsPostId: t.procedure
    .input(
      v.object({
        id: v.string(),
        post_id: v.string(),
        'include[]': v.optional(v.array(v.literal('status_page_post_update'))),
      }),
    )
    .output(v.partial(v.object({ post: StatusPagePostSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStatusPagesIdPostsPostId: t.procedure
    .input(v.object({ id: v.string(), post_id: v.string(), post: StatusPagePostPutRequestSchema }))
    .output(v.partial(v.object({ post: StatusPagePostSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStatusPagesIdPostsPostId: t.procedure
    .input(v.object({ id: v.string(), post_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatusPagesIdPostsPostIdPostUpdates: t.procedure
    .input(
      v.object({
        id: v.string(),
        post_id: v.string(),
        reviewed_status: v.optional(v.picklist(['approved', 'not_reviewed'])),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)), 100),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
        total: v.optional(v.boolean(), false),
      }),
    )
    .output(
      v.intersect([
        PaginationSchema,
        v.partial(v.object({ post_updates: v.array(StatusPagePostUpdateSchema) })),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStatusPagesIdPostsPostIdPostUpdates: t.procedure
    .input(
      v.object({
        id: v.string(),
        post_id: v.string(),
        post_update: StatusPagePostUpdateRequestSchema,
      }),
    )
    .output(v.partial(v.object({ post_update: StatusPagePostUpdateSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatusPagesIdPostsPostIdPostUpdatesPostUpdateId: t.procedure
    .input(v.object({ id: v.string(), post_id: v.string(), post_update_id: v.string() }))
    .output(v.partial(v.object({ post_update: StatusPagePostUpdateSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStatusPagesIdPostsPostIdPostUpdatesPostUpdateId: t.procedure
    .input(
      v.object({
        id: v.string(),
        post_id: v.string(),
        post_update_id: v.string(),
        post_update: StatusPagePostUpdateRequestSchema,
      }),
    )
    .output(v.partial(v.object({ post_update: StatusPagePostUpdateSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStatusPagesIdPostsPostIdPostUpdatesPostUpdateId: t.procedure
    .input(v.object({ id: v.string(), post_id: v.string(), post_update_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatusPagesIdPostsPostIdPostmortem: t.procedure
    .input(v.object({ id: v.string(), post_id: v.string() }))
    .output(v.partial(v.object({ postmortem: StatusPagePostmortemSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStatusPagesIdPostsPostIdPostmortem: t.procedure
    .input(
      v.object({
        id: v.string(),
        post_id: v.string(),
        postmortem: StatusPagePostmortemRequestSchema,
      }),
    )
    .output(v.partial(v.object({ postmortem: StatusPagePostmortemSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStatusPagesIdPostsPostIdPostmortem: t.procedure
    .input(v.object({ id: v.string(), post_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatusPagesIdSubscriptions: t.procedure
    .input(
      v.object({
        id: v.string(),
        status: v.optional(v.picklist(['active', 'pending', 'suspended'])),
        channel: v.optional(v.picklist(['webhook', 'email', 'slack'])),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)), 100),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
        total: v.optional(v.boolean(), false),
      }),
    )
    .output(
      v.intersect([
        PaginationSchema,
        v.partial(v.object({ subscriptions: v.array(StatusPageSubscriptionSchema) })),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStatusPagesIdSubscriptions: t.procedure
    .input(
      v.object({
        id: v.string(),
        subscription: v.pipe(
          v.object({
            channel: v.pipe(
              v.picklist(['webhook', 'email']),
              v.description('The channel of the Subscription.'),
            ),
            contact: v.pipe(
              v.string(),
              v.description("The subscriber's contact - email address or webhook URL."),
            ),
            status_page: v.pipe(
              v.object({
                id: v.pipe(v.string(), v.description('The id of the status page.')),
                type: v.pipe(
                  v.string(),
                  v.description('A string that determines the schema of the object.'),
                ),
              }),
              v.description('Status Page'),
            ),
            subscribable_object: v.pipe(
              v.partial(
                v.object({
                  id: v.pipe(
                    v.string(),
                    v.description('The ID of the subscribed entity for a given subscription.'),
                  ),
                  type: v.pipe(
                    v.picklist(['status_page', 'status_page_service', 'status_page_post']),
                    v.description('The type of the subscribed entity for a given subscription.'),
                  ),
                }),
              ),
              v.description('The subscribed entity for a given subscription.'),
            ),
            type: v.pipe(
              v.string(),
              v.description('A string that determines the schema of the object.'),
            ),
          }),
          v.description('Request schema for creating a StatusPageSubscription.'),
        ),
      }),
    )
    .output(v.partial(v.object({ subscription: StatusPageSubscriptionSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatusPagesIdSubscriptionsSubscriptionId: t.procedure
    .input(v.object({ id: v.string(), subscription_id: v.string() }))
    .output(v.partial(v.object({ subscription: StatusPageSubscriptionSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStatusPagesIdSubscriptionsSubscriptionId: t.procedure
    .input(v.object({ id: v.string(), subscription_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
