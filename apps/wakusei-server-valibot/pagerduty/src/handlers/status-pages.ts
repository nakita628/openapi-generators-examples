import { os } from '@orpc/server'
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

export const getStatusPages = os
  .route({
    method: 'GET',
    path: '/status_pages',
    tags: ['Status Pages'],
    summary: 'List Status Pages',
    description: 'List Status Pages.\n\nScoped OAuth requires: `status_pages.read`\n',
  })
  .input(
    v.object({
      status_page_type: v.optional(v.picklist(['public', 'private', 'audience_specific'])),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      total: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(
    v.intersect([
      PaginationSchema,
      v.partial(v.object({ status_pages: v.array(StatusPageSchema) })),
    ]),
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
    v.object({
      id: v.string(),
      post_type: v.optional(v.picklist(['incident', 'maintenance'])),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      total: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(
    v.intersect([
      PaginationSchema,
      v.partial(v.object({ impacts: v.array(StatusPageImpactSchema) })),
    ]),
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
  .input(v.object({ id: v.string(), impact_id: v.string() }))
  .output(v.partial(v.object({ impact: StatusPageImpactSchema })))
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
    v.object({
      id: v.string(),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      total: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(
    v.intersect([
      PaginationSchema,
      v.partial(v.object({ services: v.array(StatusPageServiceSchema) })),
    ]),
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
  .input(v.object({ id: v.string(), service_id: v.string() }))
  .output(v.partial(v.object({ service: StatusPageServiceSchema })))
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
    v.object({
      id: v.string(),
      post_type: v.optional(v.picklist(['incident', 'maintenance'])),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      total: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(
    v.intersect([
      PaginationSchema,
      v.partial(v.object({ severities: v.array(StatusPageSeveritySchema) })),
    ]),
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
  .input(v.object({ id: v.string(), severity_id: v.string() }))
  .output(v.partial(v.object({ severity: StatusPageSeveritySchema })))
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
    v.object({
      id: v.string(),
      post_type: v.optional(v.picklist(['incident', 'maintenance'])),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      total: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(
    v.intersect([
      PaginationSchema,
      v.partial(v.object({ statuses: v.array(StatusPageStatusSchema) })),
    ]),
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
  .input(v.object({ id: v.string(), status_id: v.string() }))
  .output(v.partial(v.object({ status: StatusPageStatusSchema })))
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
    v.object({
      id: v.string(),
      post_type: v.optional(v.picklist(['incident', 'maintenance'])),
      reviewed_status: v.optional(v.picklist(['approved', 'not_reviewed'])),
      'status[]': v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      total: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(
    v.intersect([PaginationSchema, v.partial(v.object({ posts: v.array(StatusPagePostSchema) }))]),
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
  .input(v.object({ id: v.string(), post: StatusPagePostPostRequestSchema }))
  .output(v.partial(v.object({ post: StatusPagePostSchema })))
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
    v.object({
      id: v.string(),
      post_id: v.string(),
      'include[]': v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('status_page_post_update')),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ post: StatusPagePostSchema })))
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
  .input(v.object({ id: v.string(), post_id: v.string(), post: StatusPagePostPutRequestSchema }))
  .output(v.partial(v.object({ post: StatusPagePostSchema })))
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
  .input(v.object({ id: v.string(), post_id: v.string() }))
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
    v.object({
      id: v.string(),
      post_id: v.string(),
      reviewed_status: v.optional(v.picklist(['approved', 'not_reviewed'])),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      total: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(
    v.intersect([
      PaginationSchema,
      v.partial(v.object({ post_updates: v.array(StatusPagePostUpdateSchema) })),
    ]),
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
    v.object({
      id: v.string(),
      post_id: v.string(),
      post_update: StatusPagePostUpdateRequestSchema,
    }),
  )
  .output(v.partial(v.object({ post_update: StatusPagePostUpdateSchema })))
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
  .input(v.object({ id: v.string(), post_id: v.string(), post_update_id: v.string() }))
  .output(v.partial(v.object({ post_update: StatusPagePostUpdateSchema })))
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
    v.object({
      id: v.string(),
      post_id: v.string(),
      post_update_id: v.string(),
      post_update: StatusPagePostUpdateRequestSchema,
    }),
  )
  .output(v.partial(v.object({ post_update: StatusPagePostUpdateSchema })))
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
  .input(v.object({ id: v.string(), post_id: v.string(), post_update_id: v.string() }))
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
  .input(v.object({ id: v.string(), post_id: v.string() }))
  .output(v.partial(v.object({ postmortem: StatusPagePostmortemSchema })))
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
    v.object({
      id: v.string(),
      post_id: v.string(),
      postmortem: StatusPagePostmortemRequestSchema,
    }),
  )
  .output(v.partial(v.object({ postmortem: StatusPagePostmortemSchema })))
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
  .input(v.object({ id: v.string(), post_id: v.string() }))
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
    v.object({
      id: v.string(),
      status: v.optional(v.picklist(['active', 'pending', 'suspended'])),
      channel: v.optional(v.picklist(['webhook', 'email', 'slack'])),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      total: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(
    v.intersect([
      PaginationSchema,
      v.partial(v.object({ subscriptions: v.array(StatusPageSubscriptionSchema) })),
    ]),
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
  .input(v.object({ id: v.string(), subscription_id: v.string() }))
  .output(v.partial(v.object({ subscription: StatusPageSubscriptionSchema })))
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
  .input(v.object({ id: v.string(), subscription_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
