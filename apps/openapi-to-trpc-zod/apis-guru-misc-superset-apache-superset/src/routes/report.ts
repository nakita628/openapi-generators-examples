import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        count: z
          .number()
          .meta({ description: 'The total record count on the backend' })
          .exactOptional(),
        description_columns: z
          .object({
            column_name: z
              .string()
              .meta({
                description: 'The description for the column name. Will be translated by babel',
                examples: ['A Nice description for the column'],
              })
              .exactOptional(),
          })
          .exactOptional(),
        ids: z
          .array(z.string())
          .meta({ description: "A list of item ids, useful when you don't know the column id" })
          .exactOptional(),
        label_columns: z
          .object({
            column_name: z
              .string()
              .meta({
                description: 'The label for the column name. Will be translated by babel',
                examples: ['A Nice label for the column'],
              })
              .exactOptional(),
          })
          .exactOptional(),
        list_columns: z
          .array(z.string())
          .meta({ description: 'A list of columns' })
          .exactOptional(),
        list_title: z
          .string()
          .meta({
            description: 'A title to render. Will be translated by babel',
            examples: ['List Items'],
          })
          .exactOptional(),
        order_columns: z
          .array(z.string())
          .meta({ description: 'A list of allowed columns to sort' })
          .exactOptional(),
        result: z
          .array(ReportScheduleRestApiGetListSchema)
          .meta({ description: 'The result from the get list query' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReport: t.procedure
    .input(ReportScheduleRestApiPostSchema)
    .output(
      z.object({
        id: z.number().exactOptional(),
        result: ReportScheduleRestApiPostSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReport: t.procedure
    .output(z.object({ message: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportInfo: t.procedure
    .output(
      z.object({
        add_columns: z.object({}).exactOptional(),
        edit_columns: z.object({}).exactOptional(),
        filters: z
          .object({
            column_name: z
              .array(
                z.object({
                  name: z
                    .string()
                    .meta({ description: 'The filter name. Will be translated by babel' })
                    .exactOptional(),
                  operator: z
                    .string()
                    .meta({ description: 'The filter operation key to use on list filters' })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .exactOptional(),
        permissions: z
          .array(z.string())
          .meta({ description: 'The user permissions for this API resource' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportRelatedColumnName: t.procedure
    .input(z.object({ column_name: z.string() }))
    .output(RelatedResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportPk: t.procedure
    .input(z.object({ pk: z.int() }))
    .output(
      z.object({
        description_columns: z
          .object({
            column_name: z
              .string()
              .meta({
                description: 'The description for the column name. Will be translated by babel',
                examples: ['A Nice description for the column'],
              })
              .exactOptional(),
          })
          .exactOptional(),
        id: z.string().meta({ description: 'The item id' }).exactOptional(),
        label_columns: z
          .object({
            column_name: z
              .string()
              .meta({
                description: 'The label for the column name. Will be translated by babel',
                examples: ['A Nice label for the column'],
              })
              .exactOptional(),
          })
          .exactOptional(),
        result: ReportScheduleRestApiGetSchema.exactOptional(),
        show_columns: z
          .array(z.string())
          .meta({ description: 'A list of columns' })
          .exactOptional(),
        show_title: z
          .string()
          .meta({
            description: 'A title to render. Will be translated by babel',
            examples: ['Show Item Details'],
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putReportPk: t.procedure
    .input(
      z.object({
        pk: z.int(),
        active: z.boolean().exactOptional(),
        chart: z.int32().nullable().exactOptional(),
        context_markdown: z
          .string()
          .nullable()
          .meta({ description: 'Markdown description' })
          .exactOptional(),
        creation_method: z
          .any()
          .nullable()
          .meta({
            description:
              'Creation method is used to inform the frontend whether the report/alert was created in the dashboard, chart, or alerts and reports UI.',
          })
          .exactOptional(),
        crontab: z
          .string()
          .min(1)
          .max(1000)
          .meta({
            description:
              'A CRON expression.[Crontab Guru](https://crontab.guru/) is a helpful resource that can help you craft a CRON expression.',
          })
          .exactOptional(),
        dashboard: z.int32().nullable().exactOptional(),
        database: z.int32().exactOptional(),
        description: z
          .string()
          .nullable()
          .meta({
            description: 'Use a nice description to give context to this Alert/Report',
            examples: ['Daily sales dashboard to marketing'],
          })
          .exactOptional(),
        grace_period: z
          .int32()
          .min(1)
          .meta({
            description:
              'Once an alert is triggered, how long, in seconds, before Superset nags you again. (in seconds)',
            examples: [14400],
          })
          .exactOptional(),
        log_retention: z
          .int32()
          .min(1)
          .meta({
            description: 'How long to keep the logs around for this report (in days)',
            examples: [90],
          })
          .exactOptional(),
        name: z
          .string()
          .min(1)
          .max(150)
          .meta({ description: 'The report schedule name.' })
          .exactOptional(),
        owners: z
          .array(
            z
              .int32()
              .meta({
                description:
                  'Owner are users ids allowed to delete or change this report. If left empty you will be one of the owners of the report.',
              }),
          )
          .exactOptional(),
        recipients: z.array(ReportRecipientSchema).exactOptional(),
        report_format: z.enum(['PNG', 'CSV', 'TEXT']).exactOptional(),
        sql: z
          .string()
          .nullable()
          .meta({
            description:
              'A SQL statement that defines whether the alert should get triggered or not. The query is expected to return either NULL or a number value.',
            examples: ['SELECT value FROM time_series_table'],
          })
          .exactOptional(),
        timezone: z
          .string()
          .meta({ description: 'A timezone string that represents the location of the timezone.' })
          .exactOptional(),
        type: z
          .enum(['Alert', 'Report'])
          .meta({ description: 'The report schedule type' })
          .exactOptional(),
        validator_config_json: ValidatorConfigJSONSchema.exactOptional(),
        validator_type: z
          .enum(['not null', 'operator'])
          .nullable()
          .meta({
            description:
              'Determines when to trigger alert based off value from alert query. Alerts will be triggered with these validator types:\n- Not Null - When the return value is Not NULL, Empty, or 0\n- Operator - When `sql_return_value comparison_operator threshold` is True e.g. `50 <= 75`<br>Supports the comparison operators <, <=, >, >=, ==, and !=',
          })
          .exactOptional(),
        working_timeout: z
          .int32()
          .min(1)
          .nullable()
          .meta({
            description:
              "If an alert is staled at a working state, how long until it's state is reseted to error",
            examples: [3600],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        id: z.number().exactOptional(),
        result: ReportScheduleRestApiPutSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReportPk: t.procedure
    .input(z.object({ pk: z.int() }))
    .output(z.object({ message: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportPkLog: t.procedure
    .input(z.object({ pk: z.int() }))
    .output(
      z.object({
        count: z
          .number()
          .meta({ description: 'The total record count on the backend' })
          .exactOptional(),
        ids: z.array(z.string()).meta({ description: 'A list of log ids' }).exactOptional(),
        result: z
          .array(ReportExecutionLogRestApiGetListSchema)
          .meta({ description: 'The result from the get list query' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportPkLogLogId: t.procedure
    .input(z.object({ pk: z.int(), log_id: z.int() }))
    .output(
      z.object({
        id: z.string().meta({ description: 'The log id' }).exactOptional(),
        result: ReportExecutionLogRestApiGetSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
