import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SubuserSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubusers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          ).annotate({ description: 'The email address of the subuser.' }),
          ips: Schema.Array(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
              ),
            ),
          ).annotate({ description: 'The IP addresses that should be assigned to this subuser.' }),
          password: Schema.String.annotate({
            description: 'The password this subuser will use when logging into SendGrid.',
          }),
          username: Schema.String.annotate({ description: 'The username for this subuser.' }),
        }).annotate({
          jsonSchemaExamples: [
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
    .output(Schema.toStandardSchemaV1(SubuserPostSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubusersReputations: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ usernames: Schema.optionalKey(Schema.String) })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            reputation: Schema.Number.annotate({
              description: 'The sender reputation this subuser has attained.',
            }),
            username: Schema.String.annotate({
              description: 'The subuser that has this reputation.f',
            }),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubusersStats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          aggregated_by: Schema.optionalKey(Schema.Literals(['day', 'week', 'month'])),
          subusers: Schema.String,
          start_date: Schema.String,
          end_date: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CategoryStatsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubusersStatsMonthly: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date: Schema.String,
          subuser: Schema.optionalKey(Schema.String),
          sort_by_metric: Schema.Literals([
            'blocks',
            'bounces',
            'clicks',
            'delivered',
            'opens',
            'requests',
            'unique_clicks',
            'unique_opens',
            'unsubscribes',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('delivered'))),
          sort_by_direction: Schema.Literals(['desc', 'asc']).pipe(
            Schema.withDecodingDefault(Effect.succeed('desc')),
          ),
          limit: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(5)),
          ),
          offset: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubuserStatsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubusersStatsSums: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sort_by_direction: Schema.Literals(['desc', 'asc']).pipe(
            Schema.withDecodingDefault(Effect.succeed('desc')),
          ),
          start_date: Schema.String,
          end_date: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(5)),
          ),
          offset: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          aggregated_by: Schema.optionalKey(Schema.String),
          sort_by_metric: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('delivered')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CategoryStatsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSubusersSubuserName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ subuser_name: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSubusersSubuserName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subuser_name: Schema.String,
          disabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether or not this subuser is disabled. True means disabled, False means enabled.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSubusersSubuserNameIps: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subuser_name: Schema.String,
          body: Schema.Array(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
              ),
            ),
          ).annotate({
            description: 'The IP addresses you would like to assign to the subuser.',
            jsonSchemaExamples: [['127.0.0.1']],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ips: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
                ),
              ),
            ).annotate({ description: 'The IP addresses that are assigned to the subuser.' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubusersSubuserNameMonitor: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ subuser_name: Schema.String })))
    .output(Schema.toStandardSchemaV1(MonitorSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSubusersSubuserNameMonitor: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subuser_name: Schema.String,
          email: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          ).annotate({
            description: 'The email address to which Sendgrid should send emails for monitoring.',
          }),
          frequency: Schema.Number.annotate({
            description:
              'The frequency at which to forward monitoring emails. An email will be sent when your subuser sends this many (e.g., 1,000) emails.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MonitorSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubusersSubuserNameMonitor: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subuser_name: Schema.String,
          email: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          ).annotate({
            description: 'The email address to which Sendgrid should send emails for monitoring.',
          }),
          frequency: Schema.Number.annotate({
            description:
              'The frequency at which to forward monitoring emails. An email will be sent when your subuser sends this many (e.g., 1,000) emails.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MonitorSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSubusersSubuserNameMonitor: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ subuser_name: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubusersSubuserNameStatsMonthly: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subuser_name: Schema.String,
          date: Schema.String,
          sort_by_metric: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('delivered')),
          ),
          sort_by_direction: Schema.Literals(['desc', 'asc']).pipe(
            Schema.withDecodingDefault(Effect.succeed('desc')),
          ),
          limit: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(5)),
          ),
          offset: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubuserStatsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
