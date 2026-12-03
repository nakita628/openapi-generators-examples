import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  ActionCollectionSchema,
  ActionResourceSchema,
  CollectionInfoSchema,
  ConfigSchema,
  ConnectionCollectionSchema,
  ConnectionSchema,
  ConnectionTestSchema,
  DAGCollectionSchema,
  DAGDetailSchema,
  DAGRunCollectionSchema,
  DAGRunSchema,
  DAGSchema,
  DagStateSchema,
  DagWarningCollectionSchema,
  DatasetCollectionSchema,
  DatasetEventCollectionSchema,
  DatasetSchema,
  EventLogCollectionSchema,
  EventLogSchema,
  ExtraLinkCollectionSchema,
  HealthInfoSchema,
  ImportErrorCollectionSchema,
  ImportErrorSchema,
  ListDagRunsFormSchema,
  ListTaskInstanceFormSchema,
  PluginCollectionSchema,
  PoolCollectionSchema,
  PoolSchema,
  ProviderCollectionSchema,
  RoleCollectionSchema,
  RoleSchema,
  ScheduleIntervalSchema,
  TagSchema,
  TaskCollectionSchema,
  TaskInstanceCollectionSchema,
  TaskInstanceReferenceCollectionSchema,
  TaskInstanceReferenceSchema,
  TaskInstanceSchema,
  TaskSchema,
  UserCollectionItemSchema,
  UserCollectionSchema,
  UserSchema,
  VariableCollectionSchema,
  VariableSchema,
  VersionInfoSchema,
  XComCollectionSchema,
  XComSchema,
} from './components'

export const contract = {
  getConfig: oc
    .route({
      method: 'GET',
      path: '/config',
      tags: ['Config'],
      summary: 'Get current configuration',
      successDescription: 'Success.',
    })
    .output(ConfigSchema),
  getConnections: oc
    .route({
      method: 'GET',
      path: '/connections',
      tags: ['Connection'],
      summary: 'List connections',
      successDescription: 'Success.',
    })
    .input(
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'order_by?': type('string'),
      }),
    )
    .output(ConnectionCollectionSchema),
  postConnections: oc
    .route({
      method: 'POST',
      path: '/connections',
      tags: ['Connection'],
      summary: 'Create a connection',
      successDescription: 'Success.',
    })
    .input(ConnectionSchema)
    .output(ConnectionSchema),
  postConnectionsTest: oc
    .route({
      method: 'POST',
      path: '/connections/test',
      tags: ['Connection'],
      summary: 'Test a connection',
      description: 'Test a connection.\n\n*New in version 2.2.0*\n',
      successDescription: 'Success.',
    })
    .input(ConnectionSchema)
    .output(ConnectionTestSchema),
  getConnectionsConnectionId: oc
    .route({
      method: 'GET',
      path: '/connections/{connection_id}',
      tags: ['Connection'],
      summary: 'Get a connection',
      successDescription: 'Success.',
    })
    .input(type({ connection_id: type('string') }))
    .output(ConnectionSchema),
  deleteConnectionsConnectionId: oc
    .route({
      method: 'DELETE',
      path: '/connections/{connection_id}',
      tags: ['Connection'],
      summary: 'Delete a connection',
      successStatus: 204,
      successDescription: 'Success.',
    })
    .input(type({ connection_id: type('string') })),
  patchConnectionsConnectionId: oc
    .route({
      method: 'PATCH',
      path: '/connections/{connection_id}',
      tags: ['Connection'],
      summary: 'Update a connection',
      successDescription: 'Success.',
    })
    .input(
      type({
        connection_id: type('string'),
        'update_mask?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
      }),
    )
    .output(ConnectionSchema),
  getDagSourcesFileToken: oc
    .route({
      method: 'GET',
      path: '/dagSources/{file_token}',
      tags: ['DAG'],
      summary: 'Get a source code',
      description: 'Get a source code using file token.\n',
      successDescription: 'Success.',
    })
    .input(type({ file_token: type('string') }))
    .output(type({ 'content?': 'string' })),
  getDagWarnings: oc
    .route({
      method: 'GET',
      path: '/dagWarnings',
      tags: ['DagWarning'],
      summary: 'List dag warnings',
      successDescription: 'Success.',
    })
    .input(
      type({
        'dag_id?': type('string'),
        'warning_type?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'order_by?': type('string'),
      }),
    )
    .output(DagWarningCollectionSchema),
  getDags: oc
    .route({
      method: 'GET',
      path: '/dags',
      tags: ['DAG'],
      summary: 'List DAGs',
      description:
        'List DAGs in the database.\n`dag_id_pattern` can be set to match dags of a specific pattern\n',
      successDescription: 'Success.',
    })
    .input(
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'order_by?': type('string'),
        'tags?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'only_active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'dag_id_pattern?': type('string'),
      }),
    )
    .output(DAGCollectionSchema),
  patchDags: oc
    .route({
      method: 'PATCH',
      path: '/dags',
      tags: ['DAG'],
      summary: 'Update DAGs',
      description:
        'Update DAGs of a given dag_id_pattern using UpdateMask.\nThis endpoint allows specifying `~` as the dag_id_pattern to update all DAGs.\n*New in version 2.3.0*\n',
      successDescription: 'Success.',
    })
    .input(
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'tags?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'update_mask?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'only_active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        dag_id_pattern: type('string'),
        'dag_id?': type('string').describe('The ID of the DAG.'),
        'default_view?': type('string | null').describe(
          'Default view of the DAG inside the webserver\n\n*New in version 2.3.0*\n',
        ),
        'description?': type('string | null').describe(
          'User-provided DAG description, which can consist of several sentences or paragraphs that describe DAG contents.\n',
        ),
        'file_token?': type('string').describe(
          'The key containing the encrypted path to the file. Encryption and decryption take place only on the server. This prevents the client from reading an non-DAG file. This also ensures API extensibility, because the format of encrypted data may change.\n',
        ),
        'fileloc?': type('string').describe('The absolute path to the file.'),
        'has_import_errors?': type('boolean | null').describe(
          'Whether the DAG has import errors\n\n*New in version 2.3.0*\n',
        ),
        'has_task_concurrency_limits?': type('boolean | null').describe(
          'Whether the DAG has task concurrency limits\n\n*New in version 2.3.0*\n',
        ),
        'is_active?': type('boolean | null').describe(
          'Whether the DAG is currently seen by the scheduler(s).\n\n*New in version 2.1.1*\n\n*Changed in version 2.2.0*&#58; Field is read-only.\n',
        ),
        'is_paused?': type('boolean | null').describe('Whether the DAG is paused.'),
        'is_subdag?': type('boolean').describe('Whether the DAG is SubDAG.'),
        'last_expired?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            'Time when the DAG last received a refresh signal\n(e.g. the DAG\'s "refresh" button was clicked in the web UI)\n\n*New in version 2.3.0*\n',
          ),
        'last_parsed_time?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('The last time the DAG was parsed.\n\n*New in version 2.3.0*\n'),
        'last_pickled?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('The last time the DAG was pickled.\n\n*New in version 2.3.0*\n'),
        'max_active_runs?': type('number.integer | null').describe(
          'Maximum number of active DAG runs for the DAG\n\n*New in version 2.3.0*\n',
        ),
        'max_active_tasks?': type('number.integer | null').describe(
          'Maximum number of active tasks that can be run on the DAG\n\n*New in version 2.3.0*\n',
        ),
        'next_dagrun?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('The logical date of the next dag run.\n\n*New in version 2.3.0*\n'),
        'next_dagrun_create_after?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            'Earliest time at which this ``next_dagrun`` can be created.\n\n*New in version 2.3.0*\n',
          ),
        'next_dagrun_data_interval_end?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('The end of the interval of the next dag run.\n\n*New in version 2.3.0*\n'),
        'next_dagrun_data_interval_start?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('The start of the interval of the next dag run.\n\n*New in version 2.3.0*\n'),
        'owners?': type('string[]'),
        'pickle_id?': type('string | null').describe(
          'Foreign key to the latest pickle_id\n\n*New in version 2.3.0*\n',
        ),
        'root_dag_id?': type('string | null').describe(
          'If the DAG is SubDAG then it is the top level DAG identifier. Otherwise, null.',
        ),
        'schedule_interval?': ScheduleIntervalSchema,
        'scheduler_lock?': type('boolean | null').describe(
          'Whether (one of) the scheduler is scheduling this DAG at the moment\n\n*New in version 2.3.0*\n',
        ),
        'timetable_description?': type('string | null').describe(
          'Timetable/Schedule Interval description.\n\n*New in version 2.3.0*\n',
        ),
      }),
    )
    .output(DAGCollectionSchema),
  getDagsDagId: oc
    .route({
      method: 'GET',
      path: '/dags/{dag_id}',
      tags: ['DAG'],
      summary: 'Get basic information about a DAG',
      description:
        'Presents only information available in database (DAGModel).\nIf you need detailed information, consider using GET /dags/{dag_id}/details.\n',
      successDescription: 'Success.',
    })
    .input(type({ dag_id: type('string') }))
    .output(DAGSchema),
  deleteDagsDagId: oc
    .route({
      method: 'DELETE',
      path: '/dags/{dag_id}',
      tags: ['DAG'],
      summary: 'Delete a DAG',
      description:
        'Deletes all metadata related to the DAG, including finished DAG Runs and Tasks.\nLogs are not deleted. This action cannot be undone.\n\n*New in version 2.2.0*\n',
      successStatus: 204,
      successDescription: 'Success.',
    })
    .input(type({ dag_id: type('string') })),
  patchDagsDagId: oc
    .route({
      method: 'PATCH',
      path: '/dags/{dag_id}',
      tags: ['DAG'],
      summary: 'Update a DAG',
      successDescription: 'Success.',
    })
    .input(
      type({
        dag_id: type('string'),
        'update_mask?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'default_view?': type('string | null').describe(
          'Default view of the DAG inside the webserver\n\n*New in version 2.3.0*\n',
        ),
        'description?': type('string | null').describe(
          'User-provided DAG description, which can consist of several sentences or paragraphs that describe DAG contents.\n',
        ),
        'file_token?': type('string').describe(
          'The key containing the encrypted path to the file. Encryption and decryption take place only on the server. This prevents the client from reading an non-DAG file. This also ensures API extensibility, because the format of encrypted data may change.\n',
        ),
        'fileloc?': type('string').describe('The absolute path to the file.'),
        'has_import_errors?': type('boolean | null').describe(
          'Whether the DAG has import errors\n\n*New in version 2.3.0*\n',
        ),
        'has_task_concurrency_limits?': type('boolean | null').describe(
          'Whether the DAG has task concurrency limits\n\n*New in version 2.3.0*\n',
        ),
        'is_active?': type('boolean | null').describe(
          'Whether the DAG is currently seen by the scheduler(s).\n\n*New in version 2.1.1*\n\n*Changed in version 2.2.0*&#58; Field is read-only.\n',
        ),
        'is_paused?': type('boolean | null').describe('Whether the DAG is paused.'),
        'is_subdag?': type('boolean').describe('Whether the DAG is SubDAG.'),
        'last_expired?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            'Time when the DAG last received a refresh signal\n(e.g. the DAG\'s "refresh" button was clicked in the web UI)\n\n*New in version 2.3.0*\n',
          ),
        'last_parsed_time?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('The last time the DAG was parsed.\n\n*New in version 2.3.0*\n'),
        'last_pickled?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('The last time the DAG was pickled.\n\n*New in version 2.3.0*\n'),
        'max_active_runs?': type('number.integer | null').describe(
          'Maximum number of active DAG runs for the DAG\n\n*New in version 2.3.0*\n',
        ),
        'max_active_tasks?': type('number.integer | null').describe(
          'Maximum number of active tasks that can be run on the DAG\n\n*New in version 2.3.0*\n',
        ),
        'next_dagrun?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('The logical date of the next dag run.\n\n*New in version 2.3.0*\n'),
        'next_dagrun_create_after?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            'Earliest time at which this ``next_dagrun`` can be created.\n\n*New in version 2.3.0*\n',
          ),
        'next_dagrun_data_interval_end?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('The end of the interval of the next dag run.\n\n*New in version 2.3.0*\n'),
        'next_dagrun_data_interval_start?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('The start of the interval of the next dag run.\n\n*New in version 2.3.0*\n'),
        'owners?': type('string[]'),
        'pickle_id?': type('string | null').describe(
          'Foreign key to the latest pickle_id\n\n*New in version 2.3.0*\n',
        ),
        'root_dag_id?': type('string | null').describe(
          'If the DAG is SubDAG then it is the top level DAG identifier. Otherwise, null.',
        ),
        'schedule_interval?': ScheduleIntervalSchema,
        'scheduler_lock?': type('boolean | null').describe(
          'Whether (one of) the scheduler is scheduling this DAG at the moment\n\n*New in version 2.3.0*\n',
        ),
        'tags?': type(type(TagSchema).array()).or('null').describe('List of tags.'),
        'timetable_description?': type('string | null').describe(
          'Timetable/Schedule Interval description.\n\n*New in version 2.3.0*\n',
        ),
      }),
    )
    .output(DAGSchema),
  postDagsDagIdClearTaskInstances: oc
    .route({
      method: 'POST',
      path: '/dags/{dag_id}/clearTaskInstances',
      tags: ['DAG'],
      summary: 'Clear a set of task instances',
      description:
        'Clears a set of task instances associated with the DAG for a specified date range.\n',
      successDescription: 'Success.',
    })
    .input(
      type({
        dag_id: type('string'),
        'dag_run_id?': type('string | null').describe('The DagRun ID for this task instance'),
        'dry_run?': type('boolean').describe(
          "If set, don't actually run this operation. The response will contain a list of task instances\nplanned to be cleaned, but not modified in any way.\n",
        ),
        'end_date?': type('string').describe('The maximum execution date to clear.'),
        'include_downstream?': type('boolean').describe(
          'If set to true, downstream tasks are also affected.',
        ),
        'include_future?': type('boolean').describe(
          'If set to True, also tasks from future DAG Runs are affected.',
        ),
        'include_parentdag?': type('boolean').describe(
          'Clear tasks in the parent dag of the subdag.',
        ),
        'include_past?': type('boolean').describe(
          'If set to True, also tasks from past DAG Runs are affected.',
        ),
        'include_subdags?': type('boolean').describe(
          'Clear tasks in subdags and clear external tasks indicated by ExternalTaskMarker.',
        ),
        'include_upstream?': type('boolean').describe(
          'If set to true, upstream tasks are also affected.',
        ),
        'only_failed?': type('boolean').describe('Only clear failed tasks.'),
        'only_running?': type('boolean').describe('Only clear running tasks.'),
        'reset_dag_runs?': type('boolean').describe('Set state of DAG runs to RUNNING.'),
        'start_date?': type('string').describe('The minimum execution date to clear.'),
        'task_ids?': type('string[]')
          .and(type('unknown[] >= 1'))
          .describe('A list of task ids to clear.\n\n*New in version 2.1.0*\n'),
      }),
    )
    .output(TaskInstanceReferenceCollectionSchema),
  getDagsDagIdDagRuns: oc
    .route({
      method: 'GET',
      path: '/dags/{dag_id}/dagRuns',
      tags: ['DAGRun'],
      summary: 'List DAG runs',
      description:
        'This endpoint allows specifying `~` as the dag_id to retrieve DAG runs for all DAGs.\n',
      successDescription: 'List of DAG runs.',
    })
    .input(
      type({
        dag_id: type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'execution_date_gte?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'execution_date_lte?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'start_date_gte?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'start_date_lte?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end_date_gte?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end_date_lte?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'state?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'order_by?': type('string'),
      }),
    )
    .output(DAGRunCollectionSchema),
  postDagsDagIdDagRuns: oc
    .route({
      method: 'POST',
      path: '/dags/{dag_id}/dagRuns',
      tags: ['DAGRun'],
      summary: 'Trigger a new DAG run',
      successDescription: 'Success.',
    })
    .input(
      type({
        dag_id: type('string'),
        'conf?': type({}).describe(
          'JSON object describing additional configuration parameters.\n\nThe value of this field can be set only when creating the object. If you try to modify the\nfield of an existing object, the request fails with an BAD_REQUEST error.\n',
        ),
        'dag_run_id?': type('string | null').describe(
          'Run ID.\n\nThe value of this field can be set only when creating the object. If you try to modify the\nfield of an existing object, the request fails with an BAD_REQUEST error.\n\nIf not provided, a value will be generated based on execution_date.\n\nIf the specified dag_run_id is in use, the creation request fails with an ALREADY_EXISTS error.\n\nThis together with DAG_ID are a unique key.\n',
        ),
        'data_interval_end?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'data_interval_start?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'end_date?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'execution_date?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            "The execution date. This is the same as logical_date, kept for backwards compatibility.\nIf both this field and logical_date are provided but with different values, the request\nwill fail with an BAD_REQUEST error.\n\n*Changed in version 2.2.0*&#58; Field becomes nullable.\n\n*Deprecated since version 2.2.0*&#58; Use 'logical_date' instead.\n",
          ),
        'external_trigger?': type('boolean'),
        'last_scheduling_decision?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'logical_date?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            'The logical date (previously called execution date). This is the time or interval covered by\nthis DAG run, according to the DAG definition.\n\nThe value of this field can be set only when creating the object. If you try to modify the\nfield of an existing object, the request fails with an BAD_REQUEST error.\n\nThis together with DAG_ID are a unique key.\n\n*New in version 2.2.0*\n',
          ),
        'note?': type('string | null').describe(
          'Contains manually entered notes by the user about the DagRun.\n\n*New in version 2.5.0*\n',
        ),
        'run_type?': type("'backfill' | 'manual' | 'scheduled' | 'dataset_triggered'"),
        'start_date?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            'The start time. The time when DAG run was actually created.\n\n*Changed in version 2.1.3*&#58; Field becomes nullable.\n',
          ),
        'state?': DagStateSchema,
      }),
    )
    .output(DAGRunSchema),
  getDagsDagIdDagRunsDagRunId: oc
    .route({
      method: 'GET',
      path: '/dags/{dag_id}/dagRuns/{dag_run_id}',
      tags: ['DAGRun'],
      summary: 'Get a DAG run',
      successDescription: 'Success.',
    })
    .input(type({ dag_id: type('string'), dag_run_id: type('string') }))
    .output(DAGRunSchema),
  deleteDagsDagIdDagRunsDagRunId: oc
    .route({
      method: 'DELETE',
      path: '/dags/{dag_id}/dagRuns/{dag_run_id}',
      tags: ['DAGRun'],
      summary: 'Delete a DAG run',
      successStatus: 204,
      successDescription: 'Success.',
    })
    .input(type({ dag_id: type('string'), dag_run_id: type('string') })),
  patchDagsDagIdDagRunsDagRunId: oc
    .route({
      method: 'PATCH',
      path: '/dags/{dag_id}/dagRuns/{dag_run_id}',
      tags: ['DAGRun'],
      summary: 'Modify a DAG run',
      description: 'Modify a DAG run.\n\n*New in version 2.2.0*\n',
      successDescription: 'Success.',
    })
    .input(
      type({
        dag_id: type('string'),
        dag_run_id: type('string'),
        'state?': type("'success' | 'failed' | 'queued'").describe('The state to set this DagRun'),
      }),
    )
    .output(DAGRunSchema),
  postDagsDagIdDagRunsDagRunIdClear: oc
    .route({
      method: 'POST',
      path: '/dags/{dag_id}/dagRuns/{dag_run_id}/clear',
      tags: ['DAGRun'],
      summary: 'Clear a DAG run',
      description: 'Clear a DAG run.\n\n*New in version 2.4.0*\n',
      successDescription: 'Success.',
    })
    .input(
      type({
        dag_id: type('string'),
        dag_run_id: type('string'),
        'dry_run?': type('boolean').describe(
          "If set, don't actually run this operation. The response will contain a list of task instances\nplanned to be cleaned, but not modified in any way.\n",
        ),
      }),
    )
    .output(DAGRunSchema),
  patchDagsDagIdDagRunsDagRunIdSetNote: oc
    .route({
      method: 'PATCH',
      path: '/dags/{dag_id}/dagRuns/{dag_run_id}/setNote',
      tags: ['DAGRun'],
      summary: 'Update the DagRun note.',
      description: 'Update the manual user note of a DagRun.\n\n*New in version 2.5.0*\n',
      successDescription: 'Success.',
    })
    .input(
      type({
        dag_id: type('string'),
        dag_run_id: type('string'),
        'note?': type('string').describe('Custom notes left by users for this Dag Run.'),
      }),
    )
    .output(DAGRunSchema),
  getDagsDagIdDagRunsDagRunIdTaskInstances: oc
    .route({
      method: 'GET',
      path: '/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances',
      tags: ['TaskInstance'],
      summary: 'List task instances',
      description:
        'This endpoint allows specifying `~` as the dag_id, dag_run_id to retrieve DAG runs for all DAGs and DAG runs.\n',
      successDescription: 'Success.',
    })
    .input(
      type({
        dag_id: type('string'),
        dag_run_id: type('string'),
        'execution_date_gte?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'execution_date_lte?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'start_date_gte?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'start_date_lte?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end_date_gte?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end_date_lte?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'duration_gte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'duration_lte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'state?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'pool?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'queue?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    )
    .output(TaskInstanceCollectionSchema),
  getDagsDagIdDagRunsDagRunIdTaskInstancesTaskId: oc
    .route({
      method: 'GET',
      path: '/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}',
      tags: ['TaskInstance'],
      summary: 'Get a task instance',
      successDescription: 'Success.',
    })
    .input(type({ dag_id: type('string'), dag_run_id: type('string'), task_id: type('string') }))
    .output(TaskInstanceSchema),
  patchDagsDagIdDagRunsDagRunIdTaskInstancesTaskId: oc
    .route({
      method: 'PATCH',
      path: '/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}',
      tags: ['TaskInstance'],
      summary: 'Updates the state of a task instance',
      description: 'Updates the state for single task instance.\n*New in version 2.5.0*\n',
      successDescription: 'Success.',
    })
    .input(
      type({
        dag_id: type('string'),
        dag_run_id: type('string'),
        task_id: type('string'),
        'dry_run?': type('boolean').describe(
          "If set, don't actually run this operation. The response will contain the task instance\nplanned to be affected, but won't be modified in any way.\n",
        ),
        'new_state?': type("'success' | 'failed'").describe('Expected new state.'),
      }),
    )
    .output(TaskInstanceReferenceSchema),
  getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLinks: oc
    .route({
      method: 'GET',
      path: '/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/links',
      tags: ['TaskInstance'],
      summary: 'List extra links',
      description: 'List extra links for task instance.\n',
      successDescription: 'Success.',
    })
    .input(type({ dag_id: type('string'), dag_run_id: type('string'), task_id: type('string') }))
    .output(ExtraLinkCollectionSchema),
  getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdListMapped: oc
    .route({
      method: 'GET',
      path: '/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/listMapped',
      tags: ['TaskInstance'],
      summary: 'List mapped task instances',
      description: 'Get details of all mapped task instances.\n\n*New in version 2.3.0*\n',
      successDescription: 'Success.',
    })
    .input(
      type({
        dag_id: type('string'),
        dag_run_id: type('string'),
        task_id: type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'execution_date_gte?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'execution_date_lte?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'start_date_gte?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'start_date_lte?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end_date_gte?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end_date_lte?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'duration_gte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'duration_lte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'state?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'pool?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'queue?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'order_by?': type('string'),
      }),
    )
    .output(TaskInstanceCollectionSchema),
  getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLogsTaskTryNumber: oc
    .route({
      method: 'GET',
      path: '/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/logs/{task_try_number}',
      tags: ['TaskInstance'],
      summary: 'Get logs',
      description: 'Get logs for a specific task instance and its try number.',
      successDescription: 'Success.',
    })
    .input(
      type({
        dag_id: type('string'),
        dag_run_id: type('string'),
        task_id: type('string'),
        task_try_number: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'full_content?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'map_index?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'token?': type('string'),
      }),
    )
    .output(type({ 'content?': 'string', 'continuation_token?': 'string' })),
  patchDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdSetNote: oc
    .route({
      method: 'PATCH',
      path: '/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/setNote',
      tags: ['TaskInstance'],
      summary: 'Update the TaskInstance note.',
      description:
        'Update the manual user note of a non-mapped Task Instance.\n\n*New in version 2.5.0*\n',
      successDescription: 'Success.',
    })
    .input(
      type({
        dag_id: type('string'),
        dag_run_id: type('string'),
        task_id: type('string'),
        note: type('string').describe('The custom note to set for this Task Instance.'),
      }),
    )
    .output(TaskInstanceSchema),
  getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntries: oc
    .route({
      method: 'GET',
      path: '/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/xcomEntries',
      tags: ['XCom'],
      summary: 'List XCom entries',
      description:
        "This endpoint allows specifying `~` as the dag_id, dag_run_id, task_id to retrieve XCOM entries for for all DAGs, DAG runs and task instances. XCom values won't be returned as they can be large. Use this endpoint to get a list of XCom entries and then fetch individual entry to get value.",
      successDescription: 'Success.',
    })
    .input(
      type({
        dag_id: type('string'),
        dag_run_id: type('string'),
        task_id: type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    )
    .output(XComCollectionSchema),
  getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKey: oc
    .route({
      method: 'GET',
      path: '/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/xcomEntries/{xcom_key}',
      tags: ['XCom'],
      summary: 'Get an XCom entry',
      successDescription: 'Success.',
    })
    .input(
      type({
        dag_id: type('string'),
        dag_run_id: type('string'),
        task_id: type('string'),
        xcom_key: type('string'),
        'deserialize?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(XComSchema),
  getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndex: oc
    .route({
      method: 'GET',
      path: '/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/{map_index}',
      tags: ['TaskInstance'],
      summary: 'Get a mapped task instance',
      description: 'Get details of a mapped task instance.\n\n*New in version 2.3.0*\n',
      successDescription: 'Success.',
    })
    .input(
      type({
        dag_id: type('string'),
        dag_run_id: type('string'),
        task_id: type('string'),
        map_index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(TaskInstanceSchema),
  patchDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndex: oc
    .route({
      method: 'PATCH',
      path: '/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/{map_index}',
      tags: ['TaskInstance'],
      summary: 'Updates the state of a mapped task instance',
      description: 'Updates the state for single mapped task instance.\n*New in version 2.5.0*\n',
      successDescription: 'Success.',
    })
    .input(
      type({
        dag_id: type('string'),
        dag_run_id: type('string'),
        task_id: type('string'),
        map_index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'dry_run?': type('boolean').describe(
          "If set, don't actually run this operation. The response will contain the task instance\nplanned to be affected, but won't be modified in any way.\n",
        ),
        'new_state?': type("'success' | 'failed'").describe('Expected new state.'),
      }),
    )
    .output(TaskInstanceReferenceSchema),
  patchDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexSetNote: oc
    .route({
      method: 'PATCH',
      path: '/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/{map_index}/setNote',
      tags: ['TaskInstance'],
      summary: 'Update the TaskInstance note.',
      description:
        'Update the manual user note of a mapped Task Instance.\n\n*New in version 2.5.0*\n',
      successDescription: 'Success.',
    })
    .input(
      type({
        dag_id: type('string'),
        dag_run_id: type('string'),
        task_id: type('string'),
        map_index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        note: type('string').describe('The custom note to set for this Task Instance.'),
      }),
    )
    .output(TaskInstanceSchema),
  getDagsDagIdDagRunsDagRunIdUpstreamDatasetEvents: oc
    .route({
      method: 'GET',
      path: '/dags/{dag_id}/dagRuns/{dag_run_id}/upstreamDatasetEvents',
      tags: ['DAGRun', 'Dataset'],
      summary: 'Get dataset events for a DAG run',
      description: 'Get datasets for a dag run.\n\n*New in version 2.4.0*\n',
      successDescription: 'Success.',
    })
    .input(type({ dag_id: type('string'), dag_run_id: type('string') }))
    .output(DatasetEventCollectionSchema),
  getDagsDagIdDetails: oc
    .route({
      method: 'GET',
      path: '/dags/{dag_id}/details',
      tags: ['DAG'],
      summary: 'Get a simplified representation of DAG',
      description:
        'The response contains many DAG attributes, so the response can be large. If possible, consider using GET /dags/{dag_id}.\n',
      successDescription: 'Success.',
    })
    .input(type({ dag_id: type('string') }))
    .output(DAGDetailSchema),
  getDagsDagIdTasks: oc
    .route({
      method: 'GET',
      path: '/dags/{dag_id}/tasks',
      tags: ['DAG'],
      summary: 'Get tasks for DAG',
      successDescription: 'Success.',
    })
    .input(type({ dag_id: type('string'), 'order_by?': type('string') }))
    .output(TaskCollectionSchema),
  getDagsDagIdTasksTaskId: oc
    .route({
      method: 'GET',
      path: '/dags/{dag_id}/tasks/{task_id}',
      tags: ['DAG'],
      summary: 'Get simplified representation of a task',
      successDescription: 'Success.',
    })
    .input(type({ dag_id: type('string'), task_id: type('string') }))
    .output(TaskSchema),
  postDagsDagIdUpdateTaskInstancesState: oc
    .route({
      method: 'POST',
      path: '/dags/{dag_id}/updateTaskInstancesState',
      tags: ['DAG'],
      summary: 'Set a state of task instances',
      description: 'Updates the state for multiple task instances simultaneously.\n',
      successDescription: 'Success.',
    })
    .input(
      type({
        dag_id: type('string'),
        'dag_run_id?': type('string').describe(
          "The task instance's DAG run ID. Either set this or execution_date but not both.\n\n*New in version 2.3.0*\n",
        ),
        'dry_run?': type('boolean').describe(
          "If set, don't actually run this operation. The response will contain a list of task instances\nplanned to be affected, but won't be modified in any way.\n",
        ),
        'execution_date?': type('string').describe(
          'The execution date. Either set this or dag_run_id but not both.',
        ),
        'include_downstream?': type('boolean').describe(
          'If set to true, downstream tasks are also affected.',
        ),
        'include_future?': type('boolean').describe(
          'If set to True, also tasks from future DAG Runs are affected.',
        ),
        'include_past?': type('boolean').describe(
          'If set to True, also tasks from past DAG Runs are affected.',
        ),
        'include_upstream?': type('boolean').describe(
          'If set to true, upstream tasks are also affected.',
        ),
        'new_state?': type("'success' | 'failed'").describe('Expected new state.'),
        'task_id?': type('string').describe('The task ID.'),
      }),
    )
    .output(TaskInstanceReferenceCollectionSchema),
  postDagsDagRunsList: oc
    .route({
      method: 'POST',
      path: '/dags/~/dagRuns/list',
      tags: ['DAGRun'],
      summary: 'List DAG runs (batch)',
      description:
        'This endpoint is a POST to allow filtering across a large number of DAG IDs, where as a GET it would run in to maximum HTTP request URL length limit.\n',
      successDescription: 'Success.',
    })
    .input(ListDagRunsFormSchema)
    .output(DAGRunCollectionSchema),
  postDagsDagRunsTaskInstancesList: oc
    .route({
      method: 'POST',
      path: '/dags/~/dagRuns/~/taskInstances/list',
      tags: ['TaskInstance'],
      summary: 'List task instances (batch)',
      description:
        'List task instances from all DAGs and DAG runs.\nThis endpoint is a POST to allow filtering across a large number of DAG IDs, where as a GET it would run in to maximum HTTP request URL length limits.\n',
      successDescription: 'Success.',
    })
    .input(ListTaskInstanceFormSchema)
    .output(TaskInstanceCollectionSchema),
  getDatasets: oc
    .route({
      method: 'GET',
      path: '/datasets',
      tags: ['Dataset'],
      summary: 'List datasets',
      successDescription: 'Success.',
    })
    .input(
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'order_by?': type('string'),
        'uri_pattern?': type('string'),
      }),
    )
    .output(DatasetCollectionSchema),
  getDatasetsEvents: oc
    .route({
      method: 'GET',
      path: '/datasets/events',
      tags: ['Dataset'],
      summary: 'Get dataset events',
      description: 'Get dataset events',
      successDescription: 'Success.',
    })
    .input(
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'order_by?': type('string'),
        'dataset_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'source_dag_id?': type('string'),
        'source_task_id?': type('string'),
        'source_run_id?': type('string'),
        'source_map_index?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(DatasetEventCollectionSchema),
  getDatasetsUri: oc
    .route({
      method: 'GET',
      path: '/datasets/{uri}',
      tags: ['Dataset'],
      summary: 'Get a dataset',
      description: 'Get a dataset by uri.',
      successDescription: 'Success.',
    })
    .input(type({ uri: type('string') }))
    .output(DatasetSchema),
  getEventLogs: oc
    .route({
      method: 'GET',
      path: '/eventLogs',
      tags: ['EventLog'],
      summary: 'List log entries',
      description: 'List log entries from event log.',
      successDescription: 'Success.',
    })
    .input(
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'order_by?': type('string'),
      }),
    )
    .output(EventLogCollectionSchema),
  getEventLogsEventLogId: oc
    .route({
      method: 'GET',
      path: '/eventLogs/{event_log_id}',
      tags: ['EventLog'],
      summary: 'Get a log entry',
      successDescription: 'Success.',
    })
    .input(
      type({
        event_log_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(EventLogSchema),
  getHealth: oc
    .route({
      method: 'GET',
      path: '/health',
      tags: ['Monitoring'],
      summary: 'Get instance status',
      description:
        "Get the status of Airflow's metadatabase and scheduler. It includes info about\nmetadatabase and last heartbeat of scheduler.\n",
      successDescription: 'Success.',
    })
    .output(HealthInfoSchema),
  getImportErrors: oc
    .route({
      method: 'GET',
      path: '/importErrors',
      tags: ['ImportError'],
      summary: 'List import errors',
      successDescription: 'Success.',
    })
    .input(
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'order_by?': type('string'),
      }),
    )
    .output(ImportErrorCollectionSchema),
  getImportErrorsImportErrorId: oc
    .route({
      method: 'GET',
      path: '/importErrors/{import_error_id}',
      tags: ['ImportError'],
      summary: 'Get an import error',
      successDescription: 'Success.',
    })
    .input(
      type({
        import_error_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(ImportErrorSchema),
  getPermissions: oc
    .route({
      method: 'GET',
      path: '/permissions',
      tags: ['Permission'],
      summary: 'List permissions',
      description: 'Get a list of permissions.\n\n*New in version 2.1.0*\n',
      successDescription: 'Success.',
    })
    .input(
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    )
    .output(ActionCollectionSchema),
  getPlugins: oc
    .route({
      method: 'GET',
      path: '/plugins',
      tags: ['Plugin'],
      summary: 'Get a list of loaded plugins',
      description: 'Get a list of loaded plugins.\n\n*New in version 2.1.0*\n',
      successDescription: 'Success',
    })
    .input(
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    )
    .output(PluginCollectionSchema),
  getPools: oc
    .route({
      method: 'GET',
      path: '/pools',
      tags: ['Pool'],
      summary: 'List pools',
      successDescription: 'List of pools.',
    })
    .input(
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'order_by?': type('string'),
      }),
    )
    .output(PoolCollectionSchema),
  postPools: oc
    .route({
      method: 'POST',
      path: '/pools',
      tags: ['Pool'],
      summary: 'Create a pool',
      successDescription: 'Success.',
    })
    .input(PoolSchema)
    .output(PoolSchema),
  getPoolsPoolName: oc
    .route({
      method: 'GET',
      path: '/pools/{pool_name}',
      tags: ['Pool'],
      summary: 'Get a pool',
      successDescription: 'Success.',
    })
    .input(type({ pool_name: type('string') }))
    .output(PoolSchema),
  deletePoolsPoolName: oc
    .route({
      method: 'DELETE',
      path: '/pools/{pool_name}',
      tags: ['Pool'],
      summary: 'Delete a pool',
      successStatus: 204,
      successDescription: 'Success.',
    })
    .input(type({ pool_name: type('string') })),
  patchPoolsPoolName: oc
    .route({
      method: 'PATCH',
      path: '/pools/{pool_name}',
      tags: ['Pool'],
      summary: 'Update a pool',
      successDescription: 'Success.',
    })
    .input(
      type({
        pool_name: type('string'),
        'update_mask?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'description?': type('string | null').describe(
          'The description of the pool.\n\n*New in version 2.3.0*\n',
        ),
        'name?': type('string').describe('The name of pool.'),
        'occupied_slots?': type('number.integer').describe(
          'The number of slots used by running/queued tasks at the moment.',
        ),
        'open_slots?': type('number.integer').describe('The number of free slots at the moment.'),
        'queued_slots?': type('number.integer').describe(
          'The number of slots used by queued tasks at the moment.',
        ),
        'slots?': type('number.integer').describe(
          'The maximum number of slots that can be assigned to tasks. One job may occupy one or more slots.\n',
        ),
        'used_slots?': type('number.integer').describe(
          'The number of slots used by running tasks at the moment.',
        ),
      }),
    )
    .output(PoolSchema),
  getProviders: oc
    .route({
      method: 'GET',
      path: '/providers',
      tags: ['Provider'],
      summary: 'List providers',
      description: 'Get a list of providers.\n\n*New in version 2.1.0*\n',
      successDescription: 'List of providers.',
    })
    .output(type(ProviderCollectionSchema).and(CollectionInfoSchema)),
  getRoles: oc
    .route({
      method: 'GET',
      path: '/roles',
      tags: ['Role'],
      summary: 'List roles',
      description: 'Get a list of roles.\n\n*New in version 2.1.0*\n',
      successDescription: 'Success.',
    })
    .input(
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'order_by?': type('string'),
      }),
    )
    .output(RoleCollectionSchema),
  postRoles: oc
    .route({
      method: 'POST',
      path: '/roles',
      tags: ['Role'],
      summary: 'Create a role',
      description: 'Create a new role.\n\n*New in version 2.1.0*\n',
      successDescription: 'Success.',
    })
    .input(RoleSchema)
    .output(RoleSchema),
  getRolesRoleName: oc
    .route({
      method: 'GET',
      path: '/roles/{role_name}',
      tags: ['Role'],
      summary: 'Get a role',
      description: 'Get a role.\n\n*New in version 2.1.0*\n',
      successDescription: 'Success.',
    })
    .input(type({ role_name: type('string') }))
    .output(RoleSchema),
  deleteRolesRoleName: oc
    .route({
      method: 'DELETE',
      path: '/roles/{role_name}',
      tags: ['Role'],
      summary: 'Delete a role',
      description: 'Delete a role.\n\n*New in version 2.1.0*\n',
      successStatus: 204,
      successDescription: 'Success.',
    })
    .input(type({ role_name: type('string') })),
  patchRolesRoleName: oc
    .route({
      method: 'PATCH',
      path: '/roles/{role_name}',
      tags: ['Role'],
      summary: 'Update a role',
      description: 'Update a role.\n\n*New in version 2.1.0*\n',
      successDescription: 'Success.',
    })
    .input(
      type({
        role_name: type('string'),
        'update_mask?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'actions?': type(ActionResourceSchema).array(),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            "The name of the role\n\n*Changed in version 2.3.0*&#58; A minimum character length requirement ('minLength') is added.\n",
          ),
      }),
    )
    .output(RoleSchema),
  getUsers: oc
    .route({
      method: 'GET',
      path: '/users',
      tags: ['User'],
      summary: 'List users',
      description: 'Get a list of users.\n\n*New in version 2.1.0*\n',
      successDescription: 'Success.',
    })
    .input(
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'order_by?': type('string'),
      }),
    )
    .output(UserCollectionSchema),
  postUsers: oc
    .route({
      method: 'POST',
      path: '/users',
      tags: ['User'],
      summary: 'Create a user',
      description: 'Create a new user with unique username and email.\n\n*New in version 2.2.0*\n',
      successDescription: 'Success.',
    })
    .input(UserSchema)
    .output(UserSchema),
  getUsersUsername: oc
    .route({
      method: 'GET',
      path: '/users/{username}',
      tags: ['User'],
      summary: 'Get a user',
      description: 'Get a user with a specific username.\n\n*New in version 2.1.0*\n',
      successDescription: 'Success.',
    })
    .input(type({ username: type('string') }))
    .output(UserCollectionItemSchema),
  deleteUsersUsername: oc
    .route({
      method: 'DELETE',
      path: '/users/{username}',
      tags: ['User'],
      summary: 'Delete a user',
      description: 'Delete a user with a specific username.\n\n*New in version 2.2.0*\n',
      successStatus: 204,
      successDescription: 'Success.',
    })
    .input(type({ username: type('string') })),
  patchUsersUsername: oc
    .route({
      method: 'PATCH',
      path: '/users/{username}',
      tags: ['User'],
      summary: 'Update a user',
      description: 'Update fields for a user.\n\n*New in version 2.2.0*\n',
      successDescription: 'Success.',
    })
    .input(
      type({
        username: type('string'),
        'update_mask?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
      }),
    )
    .output(RoleSchema),
  getVariables: oc
    .route({
      method: 'GET',
      path: '/variables',
      tags: ['Variable'],
      summary: 'List variables',
      description:
        'The collection does not contain data. To get data, you must get a single entity.',
      successDescription: 'Success.',
    })
    .input(
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'order_by?': type('string'),
      }),
    )
    .output(VariableCollectionSchema),
  postVariables: oc
    .route({
      method: 'POST',
      path: '/variables',
      tags: ['Variable'],
      summary: 'Create a variable',
      successDescription: 'Success.',
    })
    .input(VariableSchema)
    .output(VariableSchema),
  getVariablesVariableKey: oc
    .route({
      method: 'GET',
      path: '/variables/{variable_key}',
      tags: ['Variable'],
      summary: 'Get a variable',
      description: 'Get a variable by key.',
      successDescription: 'Success.',
    })
    .input(type({ variable_key: type('string') }))
    .output(VariableSchema),
  deleteVariablesVariableKey: oc
    .route({
      method: 'DELETE',
      path: '/variables/{variable_key}',
      tags: ['Variable'],
      summary: 'Delete a variable',
      successStatus: 204,
      successDescription: 'Success.',
    })
    .input(type({ variable_key: type('string') })),
  patchVariablesVariableKey: oc
    .route({
      method: 'PATCH',
      path: '/variables/{variable_key}',
      tags: ['Variable'],
      summary: 'Update a variable',
      description: 'Update a variable by key.',
      successDescription: 'Success.',
    })
    .input(
      type({
        variable_key: type('string'),
        'update_mask?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
      }),
    )
    .output(VariableSchema),
  getVersion: oc
    .route({
      method: 'GET',
      path: '/version',
      tags: ['Monitoring'],
      summary: 'Get version information',
      successDescription: 'Success.',
    })
    .output(VersionInfoSchema),
}
