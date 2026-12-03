import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const scheduleRouter = t.router({
  getScheduleScheduleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'schedule-id': Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'The unique ID of the schedule.',
          }),
          timetable: Schema.Union([
            Schema.Struct({
              'per-hour': Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'Number of times a schedule triggers per hour, value must be between 1 and 60',
              }),
              'hours-of-day': Schema.Array(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Hour in a day in UTC, value must be between 0 and 24',
                }),
              ).annotate({ description: 'Hours in a day in which the schedule triggers.' }),
              'days-of-week': Schema.Array(
                Schema.Literals(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI']).annotate({
                  description: 'Day in a week, in three letters format',
                }),
              ).annotate({ description: 'Days in a week in which the schedule triggers.' }),
              'days-of-month': Schema.optionalKey(
                Schema.Array(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Day in a month, between 1 and 31.',
                  }),
                ).annotate({
                  description:
                    'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
                }),
              ),
              months: Schema.optionalKey(
                Schema.Array(
                  Schema.Literals([
                    'MAR',
                    'NOV',
                    'DEC',
                    'JUN',
                    'MAY',
                    'OCT',
                    'FEB',
                    'APR',
                    'SEP',
                    'AUG',
                    'JAN',
                    'JUL',
                  ]).annotate({ description: 'Month, in three letters format.' }),
                ).annotate({ description: 'Months in which the schedule triggers.' }),
              ),
            }),
            Schema.Struct({
              'per-hour': Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'Number of times a schedule triggers per hour, value must be between 1 and 60',
              }),
              'hours-of-day': Schema.Array(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Hour in a day in UTC, value must be between 0 and 24',
                }),
              ).annotate({ description: 'Hours in a day in which the schedule triggers.' }),
              'days-of-month': Schema.Array(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Day in a month, between 1 and 31.',
                }),
              ).annotate({
                description:
                  'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
              }),
              'days-of-week': Schema.optionalKey(
                Schema.Array(
                  Schema.Literals(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI']).annotate({
                    description: 'Day in a week, in three letters format',
                  }),
                ).annotate({ description: 'Days in a week in which the schedule triggers.' }),
              ),
              months: Schema.optionalKey(
                Schema.Array(
                  Schema.Literals([
                    'MAR',
                    'NOV',
                    'DEC',
                    'JUN',
                    'MAY',
                    'OCT',
                    'FEB',
                    'APR',
                    'SEP',
                    'AUG',
                    'JAN',
                    'JUL',
                  ]).annotate({ description: 'Month, in three letters format.' }),
                ).annotate({ description: 'Months in which the schedule triggers.' }),
              ),
            }),
          ]).annotate({ description: 'Timetable that specifies when a schedule triggers.' }),
          'updated-at': Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'The date and time the pipeline was last updated.' }),
          name: Schema.String.annotate({ description: 'Name of the schedule.' }),
          'created-at': Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'The date and time the pipeline was created.' }),
          'project-slug': Schema.String.annotate({
            description: 'The project-slug for the schedule',
            jsonSchemaExamples: ['gh/CircleCI-Public/api-preview-docs'],
          }),
          parameters: Schema.Record(
            Schema.String,
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.String, Schema.Boolean]),
          ).annotate({
            description:
              'Pipeline parameters represented as key-value pairs. Must contain branch or tag.',
            jsonSchemaExamples: [{ deploy_prod: true, branch: 'feature/design-new-api' }],
          }),
          actor: Schema.Struct({
            avatar_url: Schema.String.annotate({
              description: "URL to the user's avatar on the VCS",
            }),
            id: Schema.String.check(Schema.isUUID()).annotate({
              description: 'The unique ID of the user.',
            }),
            login: Schema.String.annotate({
              description: 'The login information for the user on the VCS.',
            }),
            name: Schema.String.annotate({ description: 'The name of the user.' }),
          }).annotate({
            description: 'The attribution actor who will run the scheduled pipeline.',
          }),
          description: Schema.String.annotate({ description: 'Description of the schedule.' }),
        }).annotate({ description: 'A schedule response' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteScheduleScheduleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'schedule-id': Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message: Schema.String.annotate({ description: 'A human-readable message' }),
        }).annotate({ description: 'message response' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchScheduleScheduleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'schedule-id': Schema.String.check(Schema.isUUID()),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Description of the schedule.' }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Name of the schedule.' }),
          ),
          timetable: Schema.optionalKey(
            Schema.Struct({
              'per-hour': Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'Number of times a schedule triggers per hour, value must be between 1 and 60',
                }),
              ),
              'hours-of-day': Schema.optionalKey(
                Schema.Array(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Hour in a day in UTC, value must be between 0 and 24',
                  }),
                ).annotate({ description: 'Hours in a day in which the schedule triggers.' }),
              ),
              'days-of-week': Schema.optionalKey(
                Schema.Array(
                  Schema.Literals(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI']).annotate({
                    description: 'Day in a week, in three letters format',
                  }),
                ).annotate({ description: 'Days in a week in which the schedule triggers.' }),
              ),
              'days-of-month': Schema.optionalKey(
                Schema.Array(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Day in a month, between 1 and 31.',
                  }),
                ).annotate({
                  description:
                    'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
                }),
              ),
              months: Schema.optionalKey(
                Schema.Array(
                  Schema.Literals([
                    'MAR',
                    'NOV',
                    'DEC',
                    'JUN',
                    'MAY',
                    'OCT',
                    'FEB',
                    'APR',
                    'SEP',
                    'AUG',
                    'JAN',
                    'JUL',
                  ]).annotate({ description: 'Month, in three letters format.' }),
                ).annotate({ description: 'Months in which the schedule triggers.' }),
              ),
            }).annotate({ description: 'Timetable that specifies when a schedule triggers.' }),
          ),
          'attribution-actor': Schema.optionalKey(
            Schema.Literals(['current', 'system']).annotate({
              description: 'The attribution-actor of the scheduled pipeline.',
              jsonSchemaExamples: ['current'],
            }),
          ),
          parameters: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Union([Schema.Number.check(Schema.isInt()), Schema.String, Schema.Boolean]),
            ).annotate({
              description:
                'Pipeline parameters represented as key-value pairs. Must contain branch or tag.',
              jsonSchemaExamples: [{ deploy_prod: true, branch: 'feature/design-new-api' }],
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'The unique ID of the schedule.',
          }),
          timetable: Schema.Union([
            Schema.Struct({
              'per-hour': Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'Number of times a schedule triggers per hour, value must be between 1 and 60',
              }),
              'hours-of-day': Schema.Array(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Hour in a day in UTC, value must be between 0 and 24',
                }),
              ).annotate({ description: 'Hours in a day in which the schedule triggers.' }),
              'days-of-week': Schema.Array(
                Schema.Literals(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI']).annotate({
                  description: 'Day in a week, in three letters format',
                }),
              ).annotate({ description: 'Days in a week in which the schedule triggers.' }),
              'days-of-month': Schema.optionalKey(
                Schema.Array(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Day in a month, between 1 and 31.',
                  }),
                ).annotate({
                  description:
                    'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
                }),
              ),
              months: Schema.optionalKey(
                Schema.Array(
                  Schema.Literals([
                    'MAR',
                    'NOV',
                    'DEC',
                    'JUN',
                    'MAY',
                    'OCT',
                    'FEB',
                    'APR',
                    'SEP',
                    'AUG',
                    'JAN',
                    'JUL',
                  ]).annotate({ description: 'Month, in three letters format.' }),
                ).annotate({ description: 'Months in which the schedule triggers.' }),
              ),
            }),
            Schema.Struct({
              'per-hour': Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'Number of times a schedule triggers per hour, value must be between 1 and 60',
              }),
              'hours-of-day': Schema.Array(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Hour in a day in UTC, value must be between 0 and 24',
                }),
              ).annotate({ description: 'Hours in a day in which the schedule triggers.' }),
              'days-of-month': Schema.Array(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Day in a month, between 1 and 31.',
                }),
              ).annotate({
                description:
                  'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
              }),
              'days-of-week': Schema.optionalKey(
                Schema.Array(
                  Schema.Literals(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI']).annotate({
                    description: 'Day in a week, in three letters format',
                  }),
                ).annotate({ description: 'Days in a week in which the schedule triggers.' }),
              ),
              months: Schema.optionalKey(
                Schema.Array(
                  Schema.Literals([
                    'MAR',
                    'NOV',
                    'DEC',
                    'JUN',
                    'MAY',
                    'OCT',
                    'FEB',
                    'APR',
                    'SEP',
                    'AUG',
                    'JAN',
                    'JUL',
                  ]).annotate({ description: 'Month, in three letters format.' }),
                ).annotate({ description: 'Months in which the schedule triggers.' }),
              ),
            }),
          ]).annotate({ description: 'Timetable that specifies when a schedule triggers.' }),
          'updated-at': Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'The date and time the pipeline was last updated.' }),
          name: Schema.String.annotate({ description: 'Name of the schedule.' }),
          'created-at': Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'The date and time the pipeline was created.' }),
          'project-slug': Schema.String.annotate({
            description: 'The project-slug for the schedule',
            jsonSchemaExamples: ['gh/CircleCI-Public/api-preview-docs'],
          }),
          parameters: Schema.Record(
            Schema.String,
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.String, Schema.Boolean]),
          ).annotate({
            description:
              'Pipeline parameters represented as key-value pairs. Must contain branch or tag.',
            jsonSchemaExamples: [{ deploy_prod: true, branch: 'feature/design-new-api' }],
          }),
          actor: Schema.Struct({
            avatar_url: Schema.String.annotate({
              description: "URL to the user's avatar on the VCS",
            }),
            id: Schema.String.check(Schema.isUUID()).annotate({
              description: 'The unique ID of the user.',
            }),
            login: Schema.String.annotate({
              description: 'The login information for the user on the VCS.',
            }),
            name: Schema.String.annotate({ description: 'The name of the user.' }),
          }).annotate({
            description: 'The attribution actor who will run the scheduled pipeline.',
          }),
          description: Schema.String.annotate({ description: 'Description of the schedule.' }),
        }).annotate({ description: 'A schedule response' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
