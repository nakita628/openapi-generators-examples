import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          count: v.pipe(v.number(), v.description('The total record count on the backend')),
          description_columns: v.partial(
            v.object({
              column_name: v.pipe(
                v.string(),
                v.description('The description for the column name. Will be translated by babel'),
                v.metadata({ examples: ['A Nice description for the column'] }),
              ),
            }),
          ),
          ids: v.pipe(
            v.array(v.string()),
            v.description("A list of item ids, useful when you don't know the column id"),
          ),
          label_columns: v.partial(
            v.object({
              column_name: v.pipe(
                v.string(),
                v.description('The label for the column name. Will be translated by babel'),
                v.metadata({ examples: ['A Nice label for the column'] }),
              ),
            }),
          ),
          list_columns: v.pipe(v.array(v.string()), v.description('A list of columns')),
          list_title: v.pipe(
            v.string(),
            v.description('A title to render. Will be translated by babel'),
            v.metadata({ examples: ['List Items'] }),
          ),
          order_columns: v.pipe(
            v.array(v.string()),
            v.description('A list of allowed columns to sort'),
          ),
          result: v.pipe(
            v.array(ReportScheduleRestApiGetListSchema),
            v.description('The result from the get list query'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReport: t.procedure
    .input(ReportScheduleRestApiPostSchema)
    .output(v.partial(v.object({ id: v.number(), result: ReportScheduleRestApiPostSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReport: t.procedure.output(v.partial(v.object({ message: v.string() }))).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getReportInfo: t.procedure
    .output(
      v.partial(
        v.object({
          add_columns: v.object({}),
          edit_columns: v.object({}),
          filters: v.partial(
            v.object({
              column_name: v.array(
                v.partial(
                  v.object({
                    name: v.pipe(
                      v.string(),
                      v.description('The filter name. Will be translated by babel'),
                    ),
                    operator: v.pipe(
                      v.string(),
                      v.description('The filter operation key to use on list filters'),
                    ),
                  }),
                ),
              ),
            }),
          ),
          permissions: v.pipe(
            v.array(v.string()),
            v.description('The user permissions for this API resource'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportRelatedColumnName: t.procedure
    .input(v.object({ column_name: v.string() }))
    .output(RelatedResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportPk: t.procedure
    .input(v.object({ pk: v.pipe(v.number(), v.integer()) }))
    .output(
      v.partial(
        v.object({
          description_columns: v.partial(
            v.object({
              column_name: v.pipe(
                v.string(),
                v.description('The description for the column name. Will be translated by babel'),
                v.metadata({ examples: ['A Nice description for the column'] }),
              ),
            }),
          ),
          id: v.pipe(v.string(), v.description('The item id')),
          label_columns: v.partial(
            v.object({
              column_name: v.pipe(
                v.string(),
                v.description('The label for the column name. Will be translated by babel'),
                v.metadata({ examples: ['A Nice label for the column'] }),
              ),
            }),
          ),
          result: ReportScheduleRestApiGetSchema,
          show_columns: v.pipe(v.array(v.string()), v.description('A list of columns')),
          show_title: v.pipe(
            v.string(),
            v.description('A title to render. Will be translated by babel'),
            v.metadata({ examples: ['Show Item Details'] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putReportPk: t.procedure
    .input(
      v.object({
        pk: v.pipe(v.number(), v.integer()),
        active: v.optional(v.boolean()),
        chart: v.optional(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
        ),
        context_markdown: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Markdown description')),
        ),
        creation_method: v.optional(
          v.pipe(
            v.nullable(v.any()),
            v.description(
              'Creation method is used to inform the frontend whether the report/alert was created in the dashboard, chart, or alerts and reports UI.',
            ),
          ),
        ),
        crontab: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1000)),
            v.description(
              'A CRON expression.[Crontab Guru](https://crontab.guru/) is a helpful resource that can help you craft a CRON expression.',
            ),
          ),
        ),
        dashboard: v.optional(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
        ),
        database: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        description: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Use a nice description to give context to this Alert/Report'),
            v.metadata({ examples: ['Daily sales dashboard to marketing'] }),
          ),
        ),
        grace_period: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
            v.description(
              'Once an alert is triggered, how long, in seconds, before Superset nags you again. (in seconds)',
            ),
            v.metadata({ examples: [14400] }),
          ),
        ),
        log_retention: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
            v.description('How long to keep the logs around for this report (in days)'),
            v.metadata({ examples: [90] }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(150)),
            v.description('The report schedule name.'),
          ),
        ),
        owners: v.optional(
          v.array(
            v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description(
                'Owner are users ids allowed to delete or change this report. If left empty you will be one of the owners of the report.',
              ),
            ),
          ),
        ),
        recipients: v.optional(v.array(ReportRecipientSchema)),
        report_format: v.optional(v.picklist(['PNG', 'CSV', 'TEXT'])),
        sql: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'A SQL statement that defines whether the alert should get triggered or not. The query is expected to return either NULL or a number value.',
            ),
            v.metadata({ examples: ['SELECT value FROM time_series_table'] }),
          ),
        ),
        timezone: v.optional(
          v.pipe(
            v.string(),
            v.description('A timezone string that represents the location of the timezone.'),
          ),
        ),
        type: v.optional(
          v.pipe(v.picklist(['Alert', 'Report']), v.description('The report schedule type')),
        ),
        validator_config_json: v.optional(ValidatorConfigJSONSchema),
        validator_type: v.optional(
          v.pipe(
            v.nullable(v.picklist(['not null', 'operator'])),
            v.description(
              'Determines when to trigger alert based off value from alert query. Alerts will be triggered with these validator types:\n- Not Null - When the return value is Not NULL, Empty, or 0\n- Operator - When `sql_return_value comparison_operator threshold` is True e.g. `50 <= 75`<br>Supports the comparison operators <, <=, >, >=, ==, and !=',
            ),
          ),
        ),
        working_timeout: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.number(),
                v.integer(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
              ),
            ),
            v.description(
              "If an alert is staled at a working state, how long until it's state is reseted to error",
            ),
            v.metadata({ examples: [3600] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ id: v.number(), result: ReportScheduleRestApiPutSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReportPk: t.procedure
    .input(v.object({ pk: v.pipe(v.number(), v.integer()) }))
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportPkLog: t.procedure
    .input(v.object({ pk: v.pipe(v.number(), v.integer()) }))
    .output(
      v.partial(
        v.object({
          count: v.pipe(v.number(), v.description('The total record count on the backend')),
          ids: v.pipe(v.array(v.string()), v.description('A list of log ids')),
          result: v.pipe(
            v.array(ReportExecutionLogRestApiGetListSchema),
            v.description('The result from the get list query'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportPkLogLogId: t.procedure
    .input(
      v.object({ pk: v.pipe(v.number(), v.integer()), log_id: v.pipe(v.number(), v.integer()) }),
    )
    .output(
      v.partial(
        v.object({
          id: v.pipe(v.string(), v.description('The log id')),
          result: ReportExecutionLogRestApiGetSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
