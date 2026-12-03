import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CategoryStatsSchema,
  MonitorSchema,
  SubuserPostSchema,
  SubuserSchema,
  SubuserStatsSchema,
} from '../components'

export const getSubusers = os
  .route({
    method: 'GET',
    path: '/subusers',
    tags: ['Subusers API'],
    summary: 'List all Subusers',
    description:
      '**This endpoint allows you to retrieve a list of all of your subusers.**\n\nYou can choose to retrieve specific subusers as well as limit the results that come back from the API.',
  })
  .input(
    v.object({
      username: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(v.array(SubuserSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSubusers = os
  .route({
    method: 'POST',
    path: '/subusers',
    tags: ['Subusers API'],
    summary: 'Create Subuser',
    description: '**This endpoint allows you to create a new subuser.**',
  })
  .input(
    v.pipe(
      v.object({
        email: v.pipe(
          v.pipe(v.string(), v.email()),
          v.description('The email address of the subuser.'),
        ),
        ips: v.pipe(
          v.array(v.pipe(v.string(), v.ipv4())),
          v.description('The IP addresses that should be assigned to this subuser.'),
        ),
        password: v.pipe(
          v.string(),
          v.description('The password this subuser will use when logging into SendGrid.'),
        ),
        username: v.pipe(v.string(), v.description('The username for this subuser.')),
      }),
      v.metadata({
        examples: [
          {
            email: 'John@example.com',
            ips: ['1.1.1.1', '2.2.2.2'],
            password: 'johns_password',
            username: 'John@example.com',
          },
        ],
      }),
    ),
  )
  .output(SubuserPostSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSubusersReputations = os
  .route({
    method: 'GET',
    path: '/subusers/reputations',
    tags: ['Subusers API'],
    summary: 'Retrieve Subuser Reputations',
    description:
      '**This endpoint allows you to request the reputations for your subusers.**\n\nSubuser sender reputations give a good idea how well a sender is doing with regards to how recipients and recipient servers react to the mail that is being received. When a bounce, spam report, or other negative action happens on a sent email, it will affect your sender rating.',
  })
  .input(v.object({ usernames: v.optional(v.string()) }))
  .output(
    v.array(
      v.object({
        reputation: v.pipe(
          v.number(),
          v.description('The sender reputation this subuser has attained.'),
        ),
        username: v.pipe(v.string(), v.description('The subuser that has this reputation.f')),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSubusersStats = os
  .route({
    method: 'GET',
    path: '/subusers/stats',
    tags: ['Subuser Statistics'],
    summary: 'Retrieve email statistics for your subusers.',
    description:
      '**This endpoint allows you to retrieve the email statistics for the given subusers.**\n\nYou may retrieve statistics for up to 10 different subusers by including an additional _subusers_ parameter for each additional subuser.',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      aggregated_by: v.optional(v.picklist(['day', 'week', 'month'])),
      subusers: v.string(),
      start_date: v.string(),
      end_date: v.optional(v.string()),
    }),
  )
  .output(CategoryStatsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSubusersStatsMonthly = os
  .route({
    method: 'GET',
    path: '/subusers/stats/monthly',
    tags: ['Subuser Statistics'],
    summary: 'Retrieve monthly stats for all subusers',
    description:
      '**This endpoint allows you to retrieve the monthly email statistics for all subusers over the given date range.**\n\nWhen using the `sort_by_metric` to sort your stats by a specific metric, you can not sort by the following metrics:\n`bounce_drops`, `deferred`, `invalid_emails`, `processed`, `spam_report_drops`, `spam_reports`, or `unsubscribe_drops`.',
  })
  .input(
    v.object({
      date: v.string(),
      subuser: v.optional(v.string()),
      sort_by_metric: v.optional(
        v.optional(
          v.picklist([
            'blocks',
            'bounces',
            'clicks',
            'delivered',
            'opens',
            'requests',
            'unique_clicks',
            'unique_opens',
            'unsubscribes',
          ]),
          'delivered',
        ),
      ),
      sort_by_direction: v.optional(v.optional(v.picklist(['desc', 'asc']), 'desc')),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '5',
          ),
          v.metadata({ default: 5 }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
    }),
  )
  .output(SubuserStatsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSubusersStatsSums = os
  .route({
    method: 'GET',
    path: '/subusers/stats/sums',
    tags: ['Subuser Statistics'],
    summary: 'Retrieve the totals for each email statistic metric for all subusers.',
    description:
      '**This endpoint allows you to retrieve the total sums of each email statistic metric for all subusers over the given date range.**',
  })
  .input(
    v.object({
      sort_by_direction: v.optional(v.optional(v.picklist(['desc', 'asc']), 'desc')),
      start_date: v.string(),
      end_date: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '5',
          ),
          v.metadata({ default: 5 }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      aggregated_by: v.optional(v.string()),
      sort_by_metric: v.optional(v.optional(v.string(), 'delivered')),
    }),
  )
  .output(CategoryStatsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSubusersSubuserName = os
  .route({
    method: 'DELETE',
    path: '/subusers/{subuser_name}',
    tags: ['Subusers API'],
    summary: 'Delete a subuser',
    description:
      '**This endpoint allows you to delete a subuser.**\n\nThis is a permanent action. Once deleted, a subuser cannot be retrieved.',
    successStatus: 204,
  })
  .input(v.object({ subuser_name: v.string() }))
  .output(v.partial(v.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSubusersSubuserName = os
  .route({
    method: 'PATCH',
    path: '/subusers/{subuser_name}',
    tags: ['Subusers API'],
    summary: 'Enable/disable a subuser',
    description: '**This endpoint allows you to enable or disable a subuser.**',
    successStatus: 204,
  })
  .input(
    v.object({
      subuser_name: v.string(),
      disabled: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Whether or not this subuser is disabled. True means disabled, False means enabled.',
          ),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSubusersSubuserNameIps = os
  .route({
    method: 'PUT',
    path: '/subusers/{subuser_name}/ips',
    tags: ['Subusers API'],
    summary: 'Update IPs assigned to a subuser',
    description:
      "**This endpoint allows you update your subusers' assigned IP.**\n\nEach subuser should be assigned to an IP address from which all of this subuser's mail will be sent. Often, this is the same IP as the parent account, but each subuser can have one or more of their own IP addresses as well. \n\nMore information:\n\n* [How to request more IPs](https://sendgrid.com/docs/ui/account-and-settings/dedicated-ip-addresses/)\n* [Setup Reverse DNS](https://sendgrid.com/docs/ui/account-and-settings/how-to-set-up-reverse-dns/)",
  })
  .input(v.object({ subuser_name: v.string() }))
  .output(
    v.partial(
      v.object({
        ips: v.pipe(
          v.array(v.pipe(v.string(), v.ipv4())),
          v.description('The IP addresses that are assigned to the subuser.'),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSubusersSubuserNameMonitor = os
  .route({
    method: 'GET',
    path: '/subusers/{subuser_name}/monitor',
    tags: ['Subuser Monitor Settings'],
    summary: 'Retrieve monitor settings for a subuser',
  })
  .input(v.object({ subuser_name: v.string() }))
  .output(MonitorSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSubusersSubuserNameMonitor = os
  .route({
    method: 'POST',
    path: '/subusers/{subuser_name}/monitor',
    tags: ['Subuser Monitor Settings'],
    summary: 'Create monitor settings',
  })
  .input(
    v.object({
      subuser_name: v.string(),
      email: v.pipe(
        v.pipe(v.string(), v.email()),
        v.description('The email address to which Sendgrid should send emails for monitoring.'),
      ),
      frequency: v.pipe(
        v.number(),
        v.description(
          'The frequency at which to forward monitoring emails. An email will be sent when your subuser sends this many (e.g., 1,000) emails.',
        ),
      ),
    }),
  )
  .output(MonitorSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSubusersSubuserNameMonitor = os
  .route({
    method: 'PUT',
    path: '/subusers/{subuser_name}/monitor',
    tags: ['Subuser Monitor Settings'],
    summary: 'Update Monitor Settings for a subuser',
  })
  .input(
    v.object({
      subuser_name: v.string(),
      email: v.pipe(
        v.pipe(v.string(), v.email()),
        v.description('The email address to which Sendgrid should send emails for monitoring.'),
      ),
      frequency: v.pipe(
        v.number(),
        v.description(
          'The frequency at which to forward monitoring emails. An email will be sent when your subuser sends this many (e.g., 1,000) emails.',
        ),
      ),
    }),
  )
  .output(MonitorSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSubusersSubuserNameMonitor = os
  .route({
    method: 'DELETE',
    path: '/subusers/{subuser_name}/monitor',
    tags: ['Subuser Monitor Settings'],
    summary: 'Delete monitor settings',
    successStatus: 204,
  })
  .input(v.object({ subuser_name: v.string() }))
  .output(v.partial(v.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSubusersSubuserNameStatsMonthly = os
  .route({
    method: 'GET',
    path: '/subusers/{subuser_name}/stats/monthly',
    tags: ['Subuser Statistics'],
    summary: 'Retrieve the monthly email statistics for a single subuser',
    description:
      '**This endpoint allows you to retrive the monthly email statistics for a specific subuser.**\n\nWhen using the `sort_by_metric` to sort your stats by a specific metric, you can not sort by the following metrics:\n`bounce_drops`, `deferred`, `invalid_emails`, `processed`, `spam_report_drops`, `spam_reports`, or `unsubscribe_drops`.',
  })
  .input(
    v.object({
      subuser_name: v.string(),
      date: v.string(),
      sort_by_metric: v.optional(v.optional(v.string(), 'delivered')),
      sort_by_direction: v.optional(v.optional(v.picklist(['desc', 'asc']), 'desc')),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '5',
          ),
          v.metadata({ default: 5 }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
    }),
  )
  .output(SubuserStatsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
