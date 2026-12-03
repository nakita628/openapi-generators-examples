import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        status_page_type: z.enum(['public', 'private', 'audience_specific']).exactOptional(),
        limit: z.int().min(0).max(100).default(100).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
        total: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(
      z.intersection(
        PaginationSchema,
        z.object({ status_pages: z.array(StatusPageSchema).exactOptional() }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatusPagesIdImpacts: t.procedure
    .input(
      z.object({
        id: z.string(),
        post_type: z.enum(['incident', 'maintenance']).exactOptional(),
        limit: z.int().min(0).max(100).default(100).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
        total: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(
      z.intersection(
        PaginationSchema,
        z.object({ impacts: z.array(StatusPageImpactSchema).exactOptional() }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatusPagesIdImpactsImpactId: t.procedure
    .input(z.object({ id: z.string(), impact_id: z.string() }))
    .output(z.object({ impact: StatusPageImpactSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatusPagesIdServices: t.procedure
    .input(
      z.object({
        id: z.string(),
        limit: z.int().min(0).max(100).default(100).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
        total: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(
      z.intersection(
        PaginationSchema,
        z.object({ services: z.array(StatusPageServiceSchema).exactOptional() }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatusPagesIdServicesServiceId: t.procedure
    .input(z.object({ id: z.string(), service_id: z.string() }))
    .output(z.object({ service: StatusPageServiceSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatusPagesIdSeverities: t.procedure
    .input(
      z.object({
        id: z.string(),
        post_type: z.enum(['incident', 'maintenance']).exactOptional(),
        limit: z.int().min(0).max(100).default(100).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
        total: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(
      z.intersection(
        PaginationSchema,
        z.object({ severities: z.array(StatusPageSeveritySchema).exactOptional() }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatusPagesIdSeveritiesSeverityId: t.procedure
    .input(z.object({ id: z.string(), severity_id: z.string() }))
    .output(z.object({ severity: StatusPageSeveritySchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatusPagesIdStatuses: t.procedure
    .input(
      z.object({
        id: z.string(),
        post_type: z.enum(['incident', 'maintenance']).exactOptional(),
        limit: z.int().min(0).max(100).default(100).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
        total: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(
      z.intersection(
        PaginationSchema,
        z.object({ statuses: z.array(StatusPageStatusSchema).exactOptional() }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatusPagesIdStatusesStatusId: t.procedure
    .input(z.object({ id: z.string(), status_id: z.string() }))
    .output(z.object({ status: StatusPageStatusSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatusPagesIdPosts: t.procedure
    .input(
      z.object({
        id: z.string(),
        post_type: z.enum(['incident', 'maintenance']).exactOptional(),
        reviewed_status: z.enum(['approved', 'not_reviewed']).exactOptional(),
        'status[]': z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        limit: z.int().min(0).max(100).default(100).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
        total: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(
      z.intersection(
        PaginationSchema,
        z.object({ posts: z.array(StatusPagePostSchema).exactOptional() }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStatusPagesIdPosts: t.procedure
    .input(z.object({ id: z.string(), post: StatusPagePostPostRequestSchema }))
    .output(z.object({ post: StatusPagePostSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatusPagesIdPostsPostId: t.procedure
    .input(
      z.object({
        id: z.string(),
        post_id: z.string(),
        'include[]': z.array(z.literal('status_page_post_update')).exactOptional(),
      }),
    )
    .output(z.object({ post: StatusPagePostSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStatusPagesIdPostsPostId: t.procedure
    .input(z.object({ id: z.string(), post_id: z.string(), post: StatusPagePostPutRequestSchema }))
    .output(z.object({ post: StatusPagePostSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStatusPagesIdPostsPostId: t.procedure
    .input(z.object({ id: z.string(), post_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatusPagesIdPostsPostIdPostUpdates: t.procedure
    .input(
      z.object({
        id: z.string(),
        post_id: z.string(),
        reviewed_status: z.enum(['approved', 'not_reviewed']).exactOptional(),
        limit: z.int().min(0).max(100).default(100).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
        total: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(
      z.intersection(
        PaginationSchema,
        z.object({ post_updates: z.array(StatusPagePostUpdateSchema).exactOptional() }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStatusPagesIdPostsPostIdPostUpdates: t.procedure
    .input(
      z.object({
        id: z.string(),
        post_id: z.string(),
        post_update: StatusPagePostUpdateRequestSchema,
      }),
    )
    .output(z.object({ post_update: StatusPagePostUpdateSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatusPagesIdPostsPostIdPostUpdatesPostUpdateId: t.procedure
    .input(z.object({ id: z.string(), post_id: z.string(), post_update_id: z.string() }))
    .output(z.object({ post_update: StatusPagePostUpdateSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStatusPagesIdPostsPostIdPostUpdatesPostUpdateId: t.procedure
    .input(
      z.object({
        id: z.string(),
        post_id: z.string(),
        post_update_id: z.string(),
        post_update: StatusPagePostUpdateRequestSchema,
      }),
    )
    .output(z.object({ post_update: StatusPagePostUpdateSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStatusPagesIdPostsPostIdPostUpdatesPostUpdateId: t.procedure
    .input(z.object({ id: z.string(), post_id: z.string(), post_update_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatusPagesIdPostsPostIdPostmortem: t.procedure
    .input(z.object({ id: z.string(), post_id: z.string() }))
    .output(z.object({ postmortem: StatusPagePostmortemSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStatusPagesIdPostsPostIdPostmortem: t.procedure
    .input(
      z.object({
        id: z.string(),
        post_id: z.string(),
        postmortem: StatusPagePostmortemRequestSchema,
      }),
    )
    .output(z.object({ postmortem: StatusPagePostmortemSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStatusPagesIdPostsPostIdPostmortem: t.procedure
    .input(z.object({ id: z.string(), post_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatusPagesIdSubscriptions: t.procedure
    .input(
      z.object({
        id: z.string(),
        status: z.enum(['active', 'pending', 'suspended']).exactOptional(),
        channel: z.enum(['webhook', 'email', 'slack']).exactOptional(),
        limit: z.int().min(0).max(100).default(100).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
        total: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(
      z.intersection(
        PaginationSchema,
        z.object({ subscriptions: z.array(StatusPageSubscriptionSchema).exactOptional() }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStatusPagesIdSubscriptions: t.procedure
    .input(
      z.object({
        id: z.string(),
        subscription: z
          .object({
            channel: z
              .enum(['webhook', 'email'])
              .meta({ description: 'The channel of the Subscription.' }),
            contact: z
              .string()
              .meta({ description: "The subscriber's contact - email address or webhook URL." }),
            status_page: z
              .object({
                id: z.string().meta({ description: 'The id of the status page.' }),
                type: z
                  .string()
                  .meta({ description: 'A string that determines the schema of the object.' }),
              })
              .meta({ description: 'Status Page' }),
            subscribable_object: z
              .object({
                id: z
                  .string()
                  .meta({
                    description: 'The ID of the subscribed entity for a given subscription.',
                  })
                  .exactOptional(),
                type: z
                  .enum(['status_page', 'status_page_service', 'status_page_post'])
                  .meta({
                    description: 'The type of the subscribed entity for a given subscription.',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'The subscribed entity for a given subscription.' }),
            type: z
              .string()
              .meta({ description: 'A string that determines the schema of the object.' }),
          })
          .meta({ description: 'Request schema for creating a StatusPageSubscription.' }),
      }),
    )
    .output(z.object({ subscription: StatusPageSubscriptionSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatusPagesIdSubscriptionsSubscriptionId: t.procedure
    .input(z.object({ id: z.string(), subscription_id: z.string() }))
    .output(z.object({ subscription: StatusPageSubscriptionSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStatusPagesIdSubscriptionsSubscriptionId: t.procedure
    .input(z.object({ id: z.string(), subscription_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
