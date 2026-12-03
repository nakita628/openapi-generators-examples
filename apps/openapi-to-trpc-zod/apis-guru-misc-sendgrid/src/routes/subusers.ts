import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        username: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
      }),
    )
    .output(z.array(SubuserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubusers: t.procedure
    .input(
      z
        .object({
          email: z.email().meta({ description: 'The email address of the subuser.' }),
          ips: z
            .array(z.ipv4())
            .meta({ description: 'The IP addresses that should be assigned to this subuser.' }),
          password: z
            .string()
            .meta({
              description: 'The password this subuser will use when logging into SendGrid.',
            }),
          username: z.string().meta({ description: 'The username for this subuser.' }),
        })
        .meta({
          examples: [
            {
              email: 'John@example.com',
              ips: ['1.1.1.1', '2.2.2.2'],
              password: 'johns_password',
              username: 'John@example.com',
            },
          ],
        }),
    )
    .output(SubuserPostSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubusersReputations: t.procedure
    .input(z.object({ usernames: z.string().exactOptional() }))
    .output(
      z.array(
        z.object({
          reputation: z
            .number()
            .meta({ description: 'The sender reputation this subuser has attained.' }),
          username: z.string().meta({ description: 'The subuser that has this reputation.f' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubusersStats: t.procedure
    .input(
      z.object({
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        aggregated_by: z.enum(['day', 'week', 'month']).exactOptional(),
        subusers: z.string(),
        start_date: z.string(),
        end_date: z.string().exactOptional(),
      }),
    )
    .output(CategoryStatsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubusersStatsMonthly: t.procedure
    .input(
      z.object({
        date: z.string(),
        subuser: z.string().exactOptional(),
        sort_by_metric: z
          .enum([
            'blocks',
            'bounces',
            'clicks',
            'delivered',
            'opens',
            'requests',
            'unique_clicks',
            'unique_opens',
            'unsubscribes',
          ])
          .default('delivered')
          .exactOptional(),
        sort_by_direction: z.enum(['desc', 'asc']).default('desc').exactOptional(),
        limit: z.int().default(5).exactOptional(),
        offset: z.int().default(0).exactOptional(),
      }),
    )
    .output(SubuserStatsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubusersStatsSums: t.procedure
    .input(
      z.object({
        sort_by_direction: z.enum(['desc', 'asc']).default('desc').exactOptional(),
        start_date: z.string(),
        end_date: z.string().exactOptional(),
        limit: z.int().default(5).exactOptional(),
        offset: z.int().default(0).exactOptional(),
        aggregated_by: z.string().exactOptional(),
        sort_by_metric: z.string().default('delivered').exactOptional(),
      }),
    )
    .output(CategoryStatsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSubusersSubuserName: t.procedure
    .input(z.object({ subuser_name: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSubusersSubuserName: t.procedure
    .input(
      z.object({
        subuser_name: z.string(),
        disabled: z
          .boolean()
          .meta({
            description:
              'Whether or not this subuser is disabled. True means disabled, False means enabled.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSubusersSubuserNameIps: t.procedure
    .input(
      z.object({
        subuser_name: z.string(),
        body: z
          .array(z.ipv4())
          .meta({
            description: 'The IP addresses you would like to assign to the subuser.',
            examples: [['127.0.0.1']],
          }),
      }),
    )
    .output(
      z.object({
        ips: z
          .array(z.ipv4())
          .meta({ description: 'The IP addresses that are assigned to the subuser.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubusersSubuserNameMonitor: t.procedure
    .input(z.object({ subuser_name: z.string() }))
    .output(MonitorSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSubusersSubuserNameMonitor: t.procedure
    .input(
      z.object({
        subuser_name: z.string(),
        email: z
          .email()
          .meta({
            description: 'The email address to which Sendgrid should send emails for monitoring.',
          }),
        frequency: z
          .number()
          .meta({
            description:
              'The frequency at which to forward monitoring emails. An email will be sent when your subuser sends this many (e.g., 1,000) emails.',
          }),
      }),
    )
    .output(MonitorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubusersSubuserNameMonitor: t.procedure
    .input(
      z.object({
        subuser_name: z.string(),
        email: z
          .email()
          .meta({
            description: 'The email address to which Sendgrid should send emails for monitoring.',
          }),
        frequency: z
          .number()
          .meta({
            description:
              'The frequency at which to forward monitoring emails. An email will be sent when your subuser sends this many (e.g., 1,000) emails.',
          }),
      }),
    )
    .output(MonitorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSubusersSubuserNameMonitor: t.procedure
    .input(z.object({ subuser_name: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubusersSubuserNameStatsMonthly: t.procedure
    .input(
      z.object({
        subuser_name: z.string(),
        date: z.string(),
        sort_by_metric: z.string().default('delivered').exactOptional(),
        sort_by_direction: z.enum(['desc', 'asc']).default('desc').exactOptional(),
        limit: z.int().default(5).exactOptional(),
        offset: z.int().default(0).exactOptional(),
      }),
    )
    .output(SubuserStatsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
