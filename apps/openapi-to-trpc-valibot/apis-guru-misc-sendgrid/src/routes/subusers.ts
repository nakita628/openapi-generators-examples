import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CategoryStatsSchema,
  MonitorSchema,
  SubuserPostSchema,
  SubuserSchema,
  SubuserStatsSchema,
} from '../components'

const t = initTRPC.create()

export const subusersRouter = t.router({
  getSubusers: t.procedure
    .input(
      v.partial(
        v.object({
          username: v.string(),
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(v.array(SubuserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubusers: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubusersReputations: t.procedure
    .input(v.partial(v.object({ usernames: v.string() })))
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubusersStats: t.procedure
    .input(
      v.object({
        limit: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        aggregated_by: v.optional(v.picklist(['day', 'week', 'month'])),
        subusers: v.string(),
        start_date: v.string(),
        end_date: v.optional(v.string()),
      }),
    )
    .output(CategoryStatsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubusersStatsMonthly: t.procedure
    .input(
      v.object({
        date: v.string(),
        subuser: v.optional(v.string()),
        sort_by_metric: v.optional(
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
        sort_by_direction: v.optional(v.picklist(['desc', 'asc']), 'desc'),
        limit: v.optional(v.pipe(v.number(), v.integer()), 5),
        offset: v.optional(v.pipe(v.number(), v.integer()), 0),
      }),
    )
    .output(SubuserStatsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubusersStatsSums: t.procedure
    .input(
      v.object({
        sort_by_direction: v.optional(v.picklist(['desc', 'asc']), 'desc'),
        start_date: v.string(),
        end_date: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer()), 5),
        offset: v.optional(v.pipe(v.number(), v.integer()), 0),
        aggregated_by: v.optional(v.string()),
        sort_by_metric: v.optional(v.string(), 'delivered'),
      }),
    )
    .output(CategoryStatsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSubusersSubuserName: t.procedure
    .input(v.object({ subuser_name: v.string() }))
    .output(v.partial(v.object({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSubusersSubuserName: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSubusersSubuserNameIps: t.procedure
    .input(
      v.object({
        subuser_name: v.string(),
        body: v.pipe(
          v.array(v.pipe(v.string(), v.ipv4())),
          v.description('The IP addresses you would like to assign to the subuser.'),
          v.metadata({ examples: [['127.0.0.1']] }),
        ),
      }),
    )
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubusersSubuserNameMonitor: t.procedure
    .input(v.object({ subuser_name: v.string() }))
    .output(MonitorSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSubusersSubuserNameMonitor: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubusersSubuserNameMonitor: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSubusersSubuserNameMonitor: t.procedure
    .input(v.object({ subuser_name: v.string() }))
    .output(v.partial(v.object({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubusersSubuserNameStatsMonthly: t.procedure
    .input(
      v.object({
        subuser_name: v.string(),
        date: v.string(),
        sort_by_metric: v.optional(v.string(), 'delivered'),
        sort_by_direction: v.optional(v.picklist(['desc', 'asc']), 'desc'),
        limit: v.optional(v.pipe(v.number(), v.integer()), 5),
        offset: v.optional(v.pipe(v.number(), v.integer()), 0),
      }),
    )
    .output(SubuserStatsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
