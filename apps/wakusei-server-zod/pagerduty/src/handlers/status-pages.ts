import { os } from '@orpc/server'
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

export const getStatusPages = os
  .route({
    method: 'GET',
    path: '/status_pages',
    tags: ['Status Pages'],
    summary: 'List Status Pages',
    description: 'List Status Pages.\n\nScoped OAuth requires: `status_pages.read`\n',
  })
  .input(
    z.object({
      status_page_type: z.enum(['public', 'private', 'audience_specific']).exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(100),
        )
        .default(100)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .default(0)
        .exactOptional(),
      total: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(
    z.intersection(
      PaginationSchema,
      z.object({ status_pages: z.array(StatusPageSchema).exactOptional() }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatusPagesIdImpacts = os
  .route({
    method: 'GET',
    path: '/status_pages/{id}/impacts',
    tags: ['Status Pages'],
    summary: 'List Status Page Impacts',
    description:
      'List Impacts for a Status Page by Status Page ID.\n\nScoped OAuth requires: `status_pages.read`\n',
  })
  .input(
    z.object({
      id: z.string(),
      post_type: z.enum(['incident', 'maintenance']).exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(100),
        )
        .default(100)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .default(0)
        .exactOptional(),
      total: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(
    z.intersection(
      PaginationSchema,
      z.object({ impacts: z.array(StatusPageImpactSchema).exactOptional() }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatusPagesIdImpactsImpactId = os
  .route({
    method: 'GET',
    path: '/status_pages/{id}/impacts/{impact_id}',
    tags: ['Status Pages'],
    summary: 'Get a Status Page Impact',
    description:
      'Get an Impact for a Status Page by Status Page ID and Impact ID.\n\nScoped OAuth requires: `status_pages.read`\n',
  })
  .input(z.object({ id: z.string(), impact_id: z.string() }))
  .output(z.object({ impact: StatusPageImpactSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatusPagesIdServices = os
  .route({
    method: 'GET',
    path: '/status_pages/{id}/services',
    tags: ['Status Pages'],
    summary: 'List Status Page Services',
    description:
      'List Services for a Status Page by Status Page ID.\n\nScoped OAuth requires: `status_pages.read`\n',
  })
  .input(
    z.object({
      id: z.string(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(100),
        )
        .default(100)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .default(0)
        .exactOptional(),
      total: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(
    z.intersection(
      PaginationSchema,
      z.object({ services: z.array(StatusPageServiceSchema).exactOptional() }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatusPagesIdServicesServiceId = os
  .route({
    method: 'GET',
    path: '/status_pages/{id}/services/{service_id}',
    tags: ['Status Pages'],
    summary: 'Get a Status Page Service',
    description:
      'Get a Service for a Status Page by Status Page ID and Service ID.\n\nScoped OAuth requires: `status_pages.read`\n',
  })
  .input(z.object({ id: z.string(), service_id: z.string() }))
  .output(z.object({ service: StatusPageServiceSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatusPagesIdSeverities = os
  .route({
    method: 'GET',
    path: '/status_pages/{id}/severities',
    tags: ['Status Pages'],
    summary: 'List Status Page Severities',
    description:
      'List Severities for a Status Page by Status Page ID.\n\nScoped OAuth requires: `status_pages.read`\n',
  })
  .input(
    z.object({
      id: z.string(),
      post_type: z.enum(['incident', 'maintenance']).exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(100),
        )
        .default(100)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .default(0)
        .exactOptional(),
      total: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(
    z.intersection(
      PaginationSchema,
      z.object({ severities: z.array(StatusPageSeveritySchema).exactOptional() }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatusPagesIdSeveritiesSeverityId = os
  .route({
    method: 'GET',
    path: '/status_pages/{id}/severities/{severity_id}',
    tags: ['Status Pages'],
    summary: 'Get a Status Page Severity',
    description:
      'Get a Severity for a Status Page by Status Page ID and Severity ID.\n\nScoped OAuth requires: `status_pages.read`\n',
  })
  .input(z.object({ id: z.string(), severity_id: z.string() }))
  .output(z.object({ severity: StatusPageSeveritySchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatusPagesIdStatuses = os
  .route({
    method: 'GET',
    path: '/status_pages/{id}/statuses',
    tags: ['Status Pages'],
    summary: 'List Status Page Statuses',
    description:
      'List Statuses for a Status Page by Status Page ID.\n\nScoped OAuth requires: `status_pages.read`\n',
  })
  .input(
    z.object({
      id: z.string(),
      post_type: z.enum(['incident', 'maintenance']).exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(100),
        )
        .default(100)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .default(0)
        .exactOptional(),
      total: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(
    z.intersection(
      PaginationSchema,
      z.object({ statuses: z.array(StatusPageStatusSchema).exactOptional() }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatusPagesIdStatusesStatusId = os
  .route({
    method: 'GET',
    path: '/status_pages/{id}/statuses/{status_id}',
    tags: ['Status Pages'],
    summary: 'Get a Status Page Status',
    description:
      'Get a Status for a Status Page by Status Page ID and Status ID.\n\nScoped OAuth requires: `status_pages.read`\n',
  })
  .input(z.object({ id: z.string(), status_id: z.string() }))
  .output(z.object({ status: StatusPageStatusSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatusPagesIdPosts = os
  .route({
    method: 'GET',
    path: '/status_pages/{id}/posts',
    tags: ['Status Pages'],
    summary: 'List Status Page Posts',
    description:
      'List Posts for a Status Page by Status Page ID.\n\nScoped OAuth requires: `status_pages.read`\n',
  })
  .input(
    z.object({
      id: z.string(),
      post_type: z.enum(['incident', 'maintenance']).exactOptional(),
      reviewed_status: z.enum(['approved', 'not_reviewed']).exactOptional(),
      'status[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()).refine((val) => new Set(val).size === val.length),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(100),
        )
        .default(100)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .default(0)
        .exactOptional(),
      total: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(
    z.intersection(
      PaginationSchema,
      z.object({ posts: z.array(StatusPagePostSchema).exactOptional() }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStatusPagesIdPosts = os
  .route({
    method: 'POST',
    path: '/status_pages/{id}/posts',
    tags: ['Status Pages'],
    summary: 'Create a Status Page Post',
    description:
      'Create a Post for a Status Page by Status Page ID.\n\nScoped OAuth requires: `status_pages.write`\n',
    successStatus: 201,
  })
  .input(z.object({ id: z.string(), post: StatusPagePostPostRequestSchema }))
  .output(z.object({ post: StatusPagePostSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatusPagesIdPostsPostId = os
  .route({
    method: 'GET',
    path: '/status_pages/{id}/posts/{post_id}',
    tags: ['Status Pages'],
    summary: 'Get a Status Page Post',
    description:
      'Get a Post for a Status Page by Status Page ID and Post ID.\n\nScoped OAuth requires: `status_pages.read`\n',
  })
  .input(
    z.object({
      id: z.string(),
      post_id: z.string(),
      'include[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.literal('status_page_post_update')),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ post: StatusPagePostSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putStatusPagesIdPostsPostId = os
  .route({
    method: 'PUT',
    path: '/status_pages/{id}/posts/{post_id}',
    tags: ['Status Pages'],
    summary: 'Update a Status Page Post',
    description:
      'Update a Post for a Status Page by Status Page ID.\n\nScoped OAuth requires: `status_pages.write`\n',
  })
  .input(z.object({ id: z.string(), post_id: z.string(), post: StatusPagePostPutRequestSchema }))
  .output(z.object({ post: StatusPagePostSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteStatusPagesIdPostsPostId = os
  .route({
    method: 'DELETE',
    path: '/status_pages/{id}/posts/{post_id}',
    tags: ['Status Pages'],
    summary: 'Delete a Status Page Post',
    description:
      'Delete a Post for a Status Page by Status Page ID and Post ID.\n\nScoped OAuth requires: `status_pages.write`\n',
    successStatus: 204,
  })
  .input(z.object({ id: z.string(), post_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatusPagesIdPostsPostIdPostUpdates = os
  .route({
    method: 'GET',
    path: '/status_pages/{id}/posts/{post_id}/post_updates',
    tags: ['Status Pages'],
    summary: 'List Status Page Post Updates',
    description:
      'List Post Updates for a Status Page by Status Page ID and Post ID.\n\nScoped OAuth requires: `status_pages.read`\n',
  })
  .input(
    z.object({
      id: z.string(),
      post_id: z.string(),
      reviewed_status: z.enum(['approved', 'not_reviewed']).exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(100),
        )
        .default(100)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .default(0)
        .exactOptional(),
      total: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(
    z.intersection(
      PaginationSchema,
      z.object({ post_updates: z.array(StatusPagePostUpdateSchema).exactOptional() }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStatusPagesIdPostsPostIdPostUpdates = os
  .route({
    method: 'POST',
    path: '/status_pages/{id}/posts/{post_id}/post_updates',
    tags: ['Status Pages'],
    summary: 'Create a Status Page Post Update',
    description:
      'Create a Post Update for a Post by Post ID.\n\nScoped OAuth requires: `status_pages.write`\n',
    successStatus: 201,
  })
  .input(
    z.object({
      id: z.string(),
      post_id: z.string(),
      post_update: StatusPagePostUpdateRequestSchema,
    }),
  )
  .output(z.object({ post_update: StatusPagePostUpdateSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatusPagesIdPostsPostIdPostUpdatesPostUpdateId = os
  .route({
    method: 'GET',
    path: '/status_pages/{id}/posts/{post_id}/post_updates/{post_update_id}',
    tags: ['Status Pages'],
    summary: 'Get a Status Page Post Update',
    description:
      'Get a Post Update for a Post by Post ID and Post Update ID.\n\nScoped OAuth requires: `status_pages.read`\n',
  })
  .input(z.object({ id: z.string(), post_id: z.string(), post_update_id: z.string() }))
  .output(z.object({ post_update: StatusPagePostUpdateSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putStatusPagesIdPostsPostIdPostUpdatesPostUpdateId = os
  .route({
    method: 'PUT',
    path: '/status_pages/{id}/posts/{post_id}/post_updates/{post_update_id}',
    tags: ['Status Pages'],
    summary: 'Update a Status Page Post Update',
    description:
      'Update a Post Update for a Post by Post ID and Post Update ID.\n\nScoped OAuth requires: `status_pages.write`\n',
  })
  .input(
    z.object({
      id: z.string(),
      post_id: z.string(),
      post_update_id: z.string(),
      post_update: StatusPagePostUpdateRequestSchema,
    }),
  )
  .output(z.object({ post_update: StatusPagePostUpdateSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteStatusPagesIdPostsPostIdPostUpdatesPostUpdateId = os
  .route({
    method: 'DELETE',
    path: '/status_pages/{id}/posts/{post_id}/post_updates/{post_update_id}',
    tags: ['Status Pages'],
    summary: 'Delete a Status Page Post Update',
    description:
      'Delete a Post Update for a Post by Post ID and Post Update ID.\n\nScoped OAuth requires: `status_pages.write`\n',
    successStatus: 204,
  })
  .input(z.object({ id: z.string(), post_id: z.string(), post_update_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatusPagesIdPostsPostIdPostmortem = os
  .route({
    method: 'GET',
    path: '/status_pages/{id}/posts/{post_id}/postmortem',
    tags: ['Status Pages'],
    summary: 'Get a Post Postmortem',
    description:
      'Get a Postmortem for a Post by Post ID.\n\nScoped OAuth requires: `status_pages.read`\n',
  })
  .input(z.object({ id: z.string(), post_id: z.string() }))
  .output(z.object({ postmortem: StatusPagePostmortemSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putStatusPagesIdPostsPostIdPostmortem = os
  .route({
    method: 'PUT',
    path: '/status_pages/{id}/posts/{post_id}/postmortem',
    tags: ['Status Pages'],
    summary: 'Create or Update a Post Postmortem',
    description:
      'Create or Update a Postmortem for a Post by Post ID.\n\nScoped OAuth requires: `status_pages.write`\n',
  })
  .input(
    z.object({
      id: z.string(),
      post_id: z.string(),
      postmortem: StatusPagePostmortemRequestSchema,
    }),
  )
  .output(z.object({ postmortem: StatusPagePostmortemSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteStatusPagesIdPostsPostIdPostmortem = os
  .route({
    method: 'DELETE',
    path: '/status_pages/{id}/posts/{post_id}/postmortem',
    tags: ['Status Pages'],
    summary: 'Delete a Post Postmortem',
    description:
      'Delete a Postmortem for a Post by Post ID.\n\nScoped OAuth requires: `status_pages.write`\n',
    successStatus: 204,
  })
  .input(z.object({ id: z.string(), post_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatusPagesIdSubscriptions = os
  .route({
    method: 'GET',
    path: '/status_pages/{id}/subscriptions',
    tags: ['Status Pages'],
    summary: 'List Status Page Subscriptions',
    description:
      'List Subscriptions for a Status Page by Status Page ID.\n\nScoped OAuth requires: `status_pages.read`\n',
  })
  .input(
    z.object({
      id: z.string(),
      status: z.enum(['active', 'pending', 'suspended']).exactOptional(),
      channel: z.enum(['webhook', 'email', 'slack']).exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(100),
        )
        .default(100)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .default(0)
        .exactOptional(),
      total: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(
    z.intersection(
      PaginationSchema,
      z.object({ subscriptions: z.array(StatusPageSubscriptionSchema).exactOptional() }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStatusPagesIdSubscriptions = os
  .route({
    method: 'POST',
    path: '/status_pages/{id}/subscriptions',
    tags: ['Status Pages'],
    summary: 'Create a Status Page Subscription',
    description:
      'Create a Subscription for a Status Page by Status Page ID.\n\nScoped OAuth requires: `status_pages.write`\n',
    successStatus: 201,
  })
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
                .meta({ description: 'The ID of the subscribed entity for a given subscription.' })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatusPagesIdSubscriptionsSubscriptionId = os
  .route({
    method: 'GET',
    path: '/status_pages/{id}/subscriptions/{subscription_id}',
    tags: ['Status Pages'],
    summary: 'Get a Status Page Subscription',
    description:
      'Get a Subscription for a Status Page by Status Page ID and Subscription ID.\n\nScoped OAuth requires: `status_pages.read`\n',
  })
  .input(z.object({ id: z.string(), subscription_id: z.string() }))
  .output(z.object({ subscription: StatusPageSubscriptionSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteStatusPagesIdSubscriptionsSubscriptionId = os
  .route({
    method: 'DELETE',
    path: '/status_pages/{id}/subscriptions/{subscription_id}',
    tags: ['Status Pages'],
    summary: 'Delete a Status Page Subscription',
    description:
      'Delete a Subscription for a Status Page by Status Page ID and Subscription ID.\n\nScoped OAuth requires: `status_pages.write`\n',
    successStatus: 204,
  })
  .input(z.object({ id: z.string(), subscription_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
