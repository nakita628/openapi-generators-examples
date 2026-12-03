import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  RelatedResponseSchemaSchema,
  ReportExecutionLogRestApiGetListSchema,
  ReportExecutionLogRestApiGetSchema,
  ReportRecipientSchema,
  ReportScheduleRestApiGetListSchema,
  ReportScheduleRestApiGetSchema,
  ReportScheduleRestApiPostSchema,
  ReportScheduleRestApiPutSchema,
  ValidatorConfigJSONSchema,
} from '../components'

const t = initTRPC.create()

export const reportRouter = t.router({
  getReport: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(
            Schema.Number.annotate({ description: 'The total record count on the backend' }),
          ),
          description_columns: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The description for the column name. Will be translated by babel',
                  jsonSchemaExamples: ['A Nice description for the column'],
                }),
              ),
            }),
          ),
          ids: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: "A list of item ids, useful when you don't know the column id",
            }),
          ),
          label_columns: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The label for the column name. Will be translated by babel',
                  jsonSchemaExamples: ['A Nice label for the column'],
                }),
              ),
            }),
          ),
          list_columns: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'A list of columns' }),
          ),
          list_title: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A title to render. Will be translated by babel',
              jsonSchemaExamples: ['List Items'],
            }),
          ),
          order_columns: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A list of allowed columns to sort',
            }),
          ),
          result: Schema.optionalKey(
            Schema.Array(ReportScheduleRestApiGetListSchema).annotate({
              description: 'The result from the get list query',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReport: t.procedure
    .input(Schema.toStandardSchemaV1(ReportScheduleRestApiPostSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.Number),
          result: Schema.optionalKey(ReportScheduleRestApiPostSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReport: t.procedure
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportInfo: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          add_columns: Schema.optionalKey(Schema.Struct({})),
          edit_columns: Schema.optionalKey(Schema.Struct({})),
          filters: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    name: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The filter name. Will be translated by babel',
                      }),
                    ),
                    operator: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The filter operation key to use on list filters',
                      }),
                    ),
                  }),
                ),
              ),
            }),
          ),
          permissions: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The user permissions for this API resource',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportRelatedColumnName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ column_name: Schema.String })))
    .output(Schema.toStandardSchemaV1(RelatedResponseSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportPk: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pk: Schema.Number.check(Schema.isInt()) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description_columns: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The description for the column name. Will be translated by babel',
                  jsonSchemaExamples: ['A Nice description for the column'],
                }),
              ),
            }),
          ),
          id: Schema.optionalKey(Schema.String.annotate({ description: 'The item id' })),
          label_columns: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The label for the column name. Will be translated by babel',
                  jsonSchemaExamples: ['A Nice label for the column'],
                }),
              ),
            }),
          ),
          result: Schema.optionalKey(ReportScheduleRestApiGetSchema),
          show_columns: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'A list of columns' }),
          ),
          show_title: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A title to render. Will be translated by babel',
              jsonSchemaExamples: ['Show Item Details'],
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putReportPk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.Number.check(Schema.isInt()),
          active: Schema.optionalKey(Schema.Boolean),
          chart: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
          context_markdown: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Markdown description' }),
          ),
          creation_method: Schema.optionalKey(
            Schema.NullOr(Schema.Unknown).annotate({
              description:
                'Creation method is used to inform the frontend whether the report/alert was created in the dashboard, chart, or alerts and reports UI.',
            }),
          ),
          crontab: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({
              description:
                'A CRON expression.[Crontab Guru](https://crontab.guru/) is a helpful resource that can help you craft a CRON expression.',
            }),
          ),
          dashboard: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
          database: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          description: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Use a nice description to give context to this Alert/Report',
              jsonSchemaExamples: ['Daily sales dashboard to marketing'],
            }),
          ),
          grace_period: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).annotate({
              description:
                'Once an alert is triggered, how long, in seconds, before Superset nags you again. (in seconds)',
              jsonSchemaExamples: [14400],
            }),
          ),
          log_retention: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).annotate({
              description: 'How long to keep the logs around for this report (in days)',
              jsonSchemaExamples: [90],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 150, {
                expected: 'a string of at most 150 characters',
              }),
            ).annotate({ description: 'The report schedule name.' }),
          ),
          owners: Schema.optionalKey(
            Schema.Array(
              Schema.Number.check(Schema.isInt32()).annotate({
                description:
                  'Owner are users ids allowed to delete or change this report. If left empty you will be one of the owners of the report.',
              }),
            ),
          ),
          recipients: Schema.optionalKey(Schema.Array(ReportRecipientSchema)),
          report_format: Schema.optionalKey(Schema.Literals(['PNG', 'CSV', 'TEXT'])),
          sql: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'A SQL statement that defines whether the alert should get triggered or not. The query is expected to return either NULL or a number value.',
              jsonSchemaExamples: ['SELECT value FROM time_series_table'],
            }),
          ),
          timezone: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A timezone string that represents the location of the timezone.',
            }),
          ),
          type: Schema.optionalKey(
            Schema.Literals(['Alert', 'Report']).annotate({
              description: 'The report schedule type',
            }),
          ),
          validator_config_json: Schema.optionalKey(ValidatorConfigJSONSchema),
          validator_type: Schema.optionalKey(
            Schema.NullOr(Schema.Literals(['not null', 'operator'])).annotate({
              description:
                'Determines when to trigger alert based off value from alert query. Alerts will be triggered with these validator types:\n- Not Null - When the return value is Not NULL, Empty, or 0\n- Operator - When `sql_return_value comparison_operator threshold` is True e.g. `50 <= 75`<br>Supports the comparison operators <, <=, >, >=, ==, and !=',
            }),
          ),
          working_timeout: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
            ).annotate({
              description:
                "If an alert is staled at a working state, how long until it's state is reseted to error",
              jsonSchemaExamples: [3600],
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.Number),
          result: Schema.optionalKey(ReportScheduleRestApiPutSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReportPk: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pk: Schema.Number.check(Schema.isInt()) })))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportPkLog: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pk: Schema.Number.check(Schema.isInt()) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(
            Schema.Number.annotate({ description: 'The total record count on the backend' }),
          ),
          ids: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'A list of log ids' }),
          ),
          result: Schema.optionalKey(
            Schema.Array(ReportExecutionLogRestApiGetListSchema).annotate({
              description: 'The result from the get list query',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportPkLogLogId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.Number.check(Schema.isInt()),
          log_id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String.annotate({ description: 'The log id' })),
          result: Schema.optionalKey(ReportExecutionLogRestApiGetSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
