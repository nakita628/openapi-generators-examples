import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  GetDeleteIdsSchemaSchema,
  GetInfoSchemaSchema,
  GetItemSchemaSchema,
  GetListSchemaSchema,
  GetRelatedSchemaSchema,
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

export const getReport = os
  .route({
    method: 'GET',
    path: '/report/',
    tags: ['Report Schedules'],
    description:
      'Get a list of report schedules, use Rison or JSON query parameters for filtering, sorting, pagination and for selecting specific columns and metadata.',
    successDescription: 'Items from Model',
  })
  .input(v.object({ q: v.optional(GetListSchemaSchema) }))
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReport = os
  .route({
    method: 'POST',
    path: '/report/',
    tags: ['Report Schedules'],
    description: 'Create a report schedule',
    successStatus: 201,
    successDescription: 'Report schedule added',
  })
  .input(ReportScheduleRestApiPostSchema)
  .output(v.partial(v.object({ id: v.number(), result: ReportScheduleRestApiPostSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteReport = os
  .route({
    method: 'DELETE',
    path: '/report/',
    tags: ['Report Schedules'],
    description: 'Deletes multiple report schedules in a bulk operation.',
    successDescription: 'Report Schedule bulk delete',
  })
  .input(v.object({ q: v.optional(GetDeleteIdsSchemaSchema) }))
  .output(v.partial(v.object({ message: v.string() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportInfo = os
  .route({
    method: 'GET',
    path: '/report/_info',
    tags: ['Report Schedules'],
    description: 'Get metadata information about this API resource',
    successDescription: 'Item from Model',
  })
  .input(v.object({ q: v.optional(GetInfoSchemaSchema) }))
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportRelatedColumnName = os
  .route({
    method: 'GET',
    path: '/report/related/{column_name}',
    tags: ['Report Schedules'],
    successDescription: 'Related column data',
  })
  .input(v.object({ column_name: v.string(), q: v.optional(GetRelatedSchemaSchema) }))
  .output(RelatedResponseSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportPk = os
  .route({
    method: 'GET',
    path: '/report/{pk}',
    tags: ['Report Schedules'],
    description: 'Get a report schedule',
    successDescription: 'Item from Model',
  })
  .input(
    v.object({
      pk: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      q: v.optional(GetItemSchemaSchema),
    }),
  )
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putReportPk = os
  .route({
    method: 'PUT',
    path: '/report/{pk}',
    tags: ['Report Schedules'],
    description: 'Update a report schedule',
    successDescription: 'Report Schedule changed',
  })
  .input(
    v.object({
      pk: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteReportPk = os
  .route({
    method: 'DELETE',
    path: '/report/{pk}',
    tags: ['Report Schedules'],
    description: 'Delete a report schedule',
    successDescription: 'Item deleted',
  })
  .input(
    v.object({
      pk: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.partial(v.object({ message: v.string() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportPkLog = os
  .route({
    method: 'GET',
    path: '/report/{pk}/log/',
    tags: ['Report Schedules'],
    description:
      'Get a list of report schedule logs, use Rison or JSON query parameters for filtering, sorting, pagination and for selecting specific columns and metadata.',
    successDescription: 'Items from logs',
  })
  .input(
    v.object({
      pk: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      q: v.optional(GetListSchemaSchema),
    }),
  )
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportPkLogLogId = os
  .route({
    method: 'GET',
    path: '/report/{pk}/log/{log_id}',
    tags: ['Report Schedules'],
    description: 'Get a report schedule log',
    successDescription: 'Item log',
  })
  .input(
    v.object({
      pk: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      log_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      q: v.optional(GetItemSchemaSchema),
    }),
  )
  .output(
    v.partial(
      v.object({
        id: v.pipe(v.string(), v.description('The log id')),
        result: ReportExecutionLogRestApiGetSchema,
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
