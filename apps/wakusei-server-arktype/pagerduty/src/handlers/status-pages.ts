import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'status_page_type?': type("'public' | 'private' | 'audience_specific'"),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 100'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type(PaginationSchema).and(type({ 'status_pages?': type(StatusPageSchema).array() })))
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
    type({
      id: type('string'),
      'post_type?': type("'incident' | 'maintenance'"),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 100'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type(PaginationSchema).and(type({ 'impacts?': type(StatusPageImpactSchema).array() })))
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
  .input(type({ id: type('string'), impact_id: type('string') }))
  .output(type({ 'impact?': StatusPageImpactSchema }))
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
    type({
      id: type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 100'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type(PaginationSchema).and(type({ 'services?': type(StatusPageServiceSchema).array() })))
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
  .input(type({ id: type('string'), service_id: type('string') }))
  .output(type({ 'service?': StatusPageServiceSchema }))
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
    type({
      id: type('string'),
      'post_type?': type("'incident' | 'maintenance'"),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 100'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(
    type(PaginationSchema).and(type({ 'severities?': type(StatusPageSeveritySchema).array() })),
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
  .input(type({ id: type('string'), severity_id: type('string') }))
  .output(type({ 'severity?': StatusPageSeveritySchema }))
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
    type({
      id: type('string'),
      'post_type?': type("'incident' | 'maintenance'"),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 100'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type(PaginationSchema).and(type({ 'statuses?': type(StatusPageStatusSchema).array() })))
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
  .input(type({ id: type('string'), status_id: type('string') }))
  .output(type({ 'status?': StatusPageStatusSchema }))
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
    type({
      id: type('string'),
      'post_type?': type("'incident' | 'maintenance'"),
      'reviewed_status?': type("'approved' | 'not_reviewed'"),
      'status[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 100'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type(PaginationSchema).and(type({ 'posts?': type(StatusPagePostSchema).array() })))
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
  .input(type({ id: type('string'), post: StatusPagePostPostRequestSchema }))
  .output(type({ 'post?': StatusPagePostSchema }))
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
    type({
      id: type('string'),
      post_id: type('string'),
      'include[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to("'status_page_post_update'[]"),
    }),
  )
  .output(type({ 'post?': StatusPagePostSchema }))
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
  .input(
    type({ id: type('string'), post_id: type('string'), post: StatusPagePostPutRequestSchema }),
  )
  .output(type({ 'post?': StatusPagePostSchema }))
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
  .input(type({ id: type('string'), post_id: type('string') }))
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
    type({
      id: type('string'),
      post_id: type('string'),
      'reviewed_status?': type("'approved' | 'not_reviewed'"),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 100'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(
    type(PaginationSchema).and(type({ 'post_updates?': type(StatusPagePostUpdateSchema).array() })),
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
    type({
      id: type('string'),
      post_id: type('string'),
      post_update: StatusPagePostUpdateRequestSchema,
    }),
  )
  .output(type({ 'post_update?': StatusPagePostUpdateSchema }))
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
  .input(type({ id: type('string'), post_id: type('string'), post_update_id: type('string') }))
  .output(type({ 'post_update?': StatusPagePostUpdateSchema }))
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
    type({
      id: type('string'),
      post_id: type('string'),
      post_update_id: type('string'),
      post_update: StatusPagePostUpdateRequestSchema,
    }),
  )
  .output(type({ 'post_update?': StatusPagePostUpdateSchema }))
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
  .input(type({ id: type('string'), post_id: type('string'), post_update_id: type('string') }))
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
  .input(type({ id: type('string'), post_id: type('string') }))
  .output(type({ 'postmortem?': StatusPagePostmortemSchema }))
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
    type({
      id: type('string'),
      post_id: type('string'),
      postmortem: StatusPagePostmortemRequestSchema,
    }),
  )
  .output(type({ 'postmortem?': StatusPagePostmortemSchema }))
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
  .input(type({ id: type('string'), post_id: type('string') }))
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
    type({
      id: type('string'),
      'status?': type("'active' | 'pending' | 'suspended'"),
      'channel?': type("'webhook' | 'email' | 'slack'"),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 100'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(
    type(PaginationSchema).and(
      type({ 'subscriptions?': type(StatusPageSubscriptionSchema).array() }),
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
    type({
      id: type('string'),
      subscription: type({
        channel: type("'webhook' | 'email'").describe('The channel of the Subscription.'),
        contact: type('string').describe(
          "The subscriber's contact - email address or webhook URL.",
        ),
        status_page: type({
          id: type('string').describe('The id of the status page.'),
          type: type('string').describe('A string that determines the schema of the object.'),
        }).describe('Status Page'),
        subscribable_object: type({
          'id?': type('string').describe(
            'The ID of the subscribed entity for a given subscription.',
          ),
          'type?': type("'status_page' | 'status_page_service' | 'status_page_post'").describe(
            'The type of the subscribed entity for a given subscription.',
          ),
        }).describe('The subscribed entity for a given subscription.'),
        type: type('string').describe('A string that determines the schema of the object.'),
      }).describe('Request schema for creating a StatusPageSubscription.'),
    }),
  )
  .output(type({ 'subscription?': StatusPageSubscriptionSchema }))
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
  .input(type({ id: type('string'), subscription_id: type('string') }))
  .output(type({ 'subscription?': StatusPageSubscriptionSchema }))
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
  .input(type({ id: type('string'), subscription_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
