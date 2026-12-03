import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        order_by: z.string().exactOptional(),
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
    .input(z.object({ connection_id: z.string() }))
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
    .input(z.object({ connection_id: z.string() })),
  patchConnectionsConnectionId: oc
    .route({
      method: 'PATCH',
      path: '/connections/{connection_id}',
      tags: ['Connection'],
      summary: 'Update a connection',
      successDescription: 'Success.',
    })
    .input(
      z.object({
        connection_id: z.string(),
        update_mask: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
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
    .input(z.object({ file_token: z.string() }))
    .output(z.object({ content: z.string().exactOptional() })),
  getDagWarnings: oc
    .route({
      method: 'GET',
      path: '/dagWarnings',
      tags: ['DagWarning'],
      summary: 'List dag warnings',
      successDescription: 'Success.',
    })
    .input(
      z.object({
        dag_id: z.string().exactOptional(),
        warning_type: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        order_by: z.string().exactOptional(),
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        order_by: z.string().exactOptional(),
        tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        only_active: z.stringbool().default(true).exactOptional(),
        dag_id_pattern: z.string().exactOptional(),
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        update_mask: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        only_active: z.stringbool().default(true).exactOptional(),
        dag_id_pattern: z.string(),
        dag_id: z
          .string()
          .meta({ description: 'The ID of the DAG.', readOnly: true })
          .exactOptional(),
        default_view: z
          .string()
          .nullable()
          .meta({
            description: 'Default view of the DAG inside the webserver\n\n*New in version 2.3.0*\n',
            readOnly: true,
          })
          .exactOptional(),
        description: z
          .string()
          .nullable()
          .meta({
            description:
              'User-provided DAG description, which can consist of several sentences or paragraphs that describe DAG contents.\n',
            readOnly: true,
          })
          .exactOptional(),
        file_token: z
          .string()
          .meta({
            description:
              'The key containing the encrypted path to the file. Encryption and decryption take place only on the server. This prevents the client from reading an non-DAG file. This also ensures API extensibility, because the format of encrypted data may change.\n',
            readOnly: true,
          })
          .exactOptional(),
        fileloc: z
          .string()
          .meta({ description: 'The absolute path to the file.', readOnly: true })
          .exactOptional(),
        has_import_errors: z
          .boolean()
          .nullable()
          .meta({
            description: 'Whether the DAG has import errors\n\n*New in version 2.3.0*\n',
            readOnly: true,
          })
          .exactOptional(),
        has_task_concurrency_limits: z
          .boolean()
          .nullable()
          .meta({
            description: 'Whether the DAG has task concurrency limits\n\n*New in version 2.3.0*\n',
            readOnly: true,
          })
          .exactOptional(),
        is_active: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Whether the DAG is currently seen by the scheduler(s).\n\n*New in version 2.1.1*\n\n*Changed in version 2.2.0*&#58; Field is read-only.\n',
            readOnly: true,
          })
          .exactOptional(),
        is_paused: z
          .boolean()
          .nullable()
          .meta({ description: 'Whether the DAG is paused.' })
          .exactOptional(),
        is_subdag: z
          .boolean()
          .meta({ description: 'Whether the DAG is SubDAG.', readOnly: true })
          .exactOptional(),
        last_expired: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'Time when the DAG last received a refresh signal\n(e.g. the DAG\'s "refresh" button was clicked in the web UI)\n\n*New in version 2.3.0*\n',
            readOnly: true,
          })
          .exactOptional(),
        last_parsed_time: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description: 'The last time the DAG was parsed.\n\n*New in version 2.3.0*\n',
            readOnly: true,
          })
          .exactOptional(),
        last_pickled: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description: 'The last time the DAG was pickled.\n\n*New in version 2.3.0*\n',
            readOnly: true,
          })
          .exactOptional(),
        max_active_runs: z
          .int()
          .nullable()
          .meta({
            description:
              'Maximum number of active DAG runs for the DAG\n\n*New in version 2.3.0*\n',
            readOnly: true,
          })
          .exactOptional(),
        max_active_tasks: z
          .int()
          .nullable()
          .meta({
            description:
              'Maximum number of active tasks that can be run on the DAG\n\n*New in version 2.3.0*\n',
            readOnly: true,
          })
          .exactOptional(),
        next_dagrun: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description: 'The logical date of the next dag run.\n\n*New in version 2.3.0*\n',
            readOnly: true,
          })
          .exactOptional(),
        next_dagrun_create_after: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'Earliest time at which this ``next_dagrun`` can be created.\n\n*New in version 2.3.0*\n',
            readOnly: true,
          })
          .exactOptional(),
        next_dagrun_data_interval_end: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description: 'The end of the interval of the next dag run.\n\n*New in version 2.3.0*\n',
            readOnly: true,
          })
          .exactOptional(),
        next_dagrun_data_interval_start: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'The start of the interval of the next dag run.\n\n*New in version 2.3.0*\n',
            readOnly: true,
          })
          .exactOptional(),
        owners: z.array(z.string()).meta({ readOnly: true }).exactOptional(),
        pickle_id: z
          .string()
          .nullable()
          .meta({
            description: 'Foreign key to the latest pickle_id\n\n*New in version 2.3.0*\n',
            readOnly: true,
          })
          .exactOptional(),
        root_dag_id: z
          .string()
          .nullable()
          .meta({
            description:
              'If the DAG is SubDAG then it is the top level DAG identifier. Otherwise, null.',
            readOnly: true,
          })
          .exactOptional(),
        schedule_interval: ScheduleIntervalSchema.exactOptional(),
        scheduler_lock: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Whether (one of) the scheduler is scheduling this DAG at the moment\n\n*New in version 2.3.0*\n',
            readOnly: true,
          })
          .exactOptional(),
        timetable_description: z
          .string()
          .nullable()
          .meta({
            description: 'Timetable/Schedule Interval description.\n\n*New in version 2.3.0*\n',
            readOnly: true,
          })
          .exactOptional(),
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
    .input(z.object({ dag_id: z.string() }))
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
    .input(z.object({ dag_id: z.string() })),
  patchDagsDagId: oc
    .route({
      method: 'PATCH',
      path: '/dags/{dag_id}',
      tags: ['DAG'],
      summary: 'Update a DAG',
      successDescription: 'Success.',
    })
    .input(
      z.object({
        dag_id: z.string(),
        update_mask: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        default_view: z
          .string()
          .nullable()
          .meta({
            description: 'Default view of the DAG inside the webserver\n\n*New in version 2.3.0*\n',
            readOnly: true,
          })
          .exactOptional(),
        description: z
          .string()
          .nullable()
          .meta({
            description:
              'User-provided DAG description, which can consist of several sentences or paragraphs that describe DAG contents.\n',
            readOnly: true,
          })
          .exactOptional(),
        file_token: z
          .string()
          .meta({
            description:
              'The key containing the encrypted path to the file. Encryption and decryption take place only on the server. This prevents the client from reading an non-DAG file. This also ensures API extensibility, because the format of encrypted data may change.\n',
            readOnly: true,
          })
          .exactOptional(),
        fileloc: z
          .string()
          .meta({ description: 'The absolute path to the file.', readOnly: true })
          .exactOptional(),
        has_import_errors: z
          .boolean()
          .nullable()
          .meta({
            description: 'Whether the DAG has import errors\n\n*New in version 2.3.0*\n',
            readOnly: true,
          })
          .exactOptional(),
        has_task_concurrency_limits: z
          .boolean()
          .nullable()
          .meta({
            description: 'Whether the DAG has task concurrency limits\n\n*New in version 2.3.0*\n',
            readOnly: true,
          })
          .exactOptional(),
        is_active: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Whether the DAG is currently seen by the scheduler(s).\n\n*New in version 2.1.1*\n\n*Changed in version 2.2.0*&#58; Field is read-only.\n',
            readOnly: true,
          })
          .exactOptional(),
        is_paused: z
          .boolean()
          .nullable()
          .meta({ description: 'Whether the DAG is paused.' })
          .exactOptional(),
        is_subdag: z
          .boolean()
          .meta({ description: 'Whether the DAG is SubDAG.', readOnly: true })
          .exactOptional(),
        last_expired: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'Time when the DAG last received a refresh signal\n(e.g. the DAG\'s "refresh" button was clicked in the web UI)\n\n*New in version 2.3.0*\n',
            readOnly: true,
          })
          .exactOptional(),
        last_parsed_time: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description: 'The last time the DAG was parsed.\n\n*New in version 2.3.0*\n',
            readOnly: true,
          })
          .exactOptional(),
        last_pickled: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description: 'The last time the DAG was pickled.\n\n*New in version 2.3.0*\n',
            readOnly: true,
          })
          .exactOptional(),
        max_active_runs: z
          .int()
          .nullable()
          .meta({
            description:
              'Maximum number of active DAG runs for the DAG\n\n*New in version 2.3.0*\n',
            readOnly: true,
          })
          .exactOptional(),
        max_active_tasks: z
          .int()
          .nullable()
          .meta({
            description:
              'Maximum number of active tasks that can be run on the DAG\n\n*New in version 2.3.0*\n',
            readOnly: true,
          })
          .exactOptional(),
        next_dagrun: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description: 'The logical date of the next dag run.\n\n*New in version 2.3.0*\n',
            readOnly: true,
          })
          .exactOptional(),
        next_dagrun_create_after: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'Earliest time at which this ``next_dagrun`` can be created.\n\n*New in version 2.3.0*\n',
            readOnly: true,
          })
          .exactOptional(),
        next_dagrun_data_interval_end: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description: 'The end of the interval of the next dag run.\n\n*New in version 2.3.0*\n',
            readOnly: true,
          })
          .exactOptional(),
        next_dagrun_data_interval_start: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'The start of the interval of the next dag run.\n\n*New in version 2.3.0*\n',
            readOnly: true,
          })
          .exactOptional(),
        owners: z.array(z.string()).meta({ readOnly: true }).exactOptional(),
        pickle_id: z
          .string()
          .nullable()
          .meta({
            description: 'Foreign key to the latest pickle_id\n\n*New in version 2.3.0*\n',
            readOnly: true,
          })
          .exactOptional(),
        root_dag_id: z
          .string()
          .nullable()
          .meta({
            description:
              'If the DAG is SubDAG then it is the top level DAG identifier. Otherwise, null.',
            readOnly: true,
          })
          .exactOptional(),
        schedule_interval: ScheduleIntervalSchema.exactOptional(),
        scheduler_lock: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Whether (one of) the scheduler is scheduling this DAG at the moment\n\n*New in version 2.3.0*\n',
            readOnly: true,
          })
          .exactOptional(),
        tags: z
          .array(TagSchema)
          .nullable()
          .meta({ description: 'List of tags.', readOnly: true })
          .exactOptional(),
        timetable_description: z
          .string()
          .nullable()
          .meta({
            description: 'Timetable/Schedule Interval description.\n\n*New in version 2.3.0*\n',
            readOnly: true,
          })
          .exactOptional(),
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
      z.object({
        dag_id: z.string(),
        dag_run_id: z
          .string()
          .nullable()
          .meta({ description: 'The DagRun ID for this task instance' })
          .exactOptional(),
        dry_run: z
          .boolean()
          .default(true)
          .meta({
            description:
              "If set, don't actually run this operation. The response will contain a list of task instances\nplanned to be cleaned, but not modified in any way.\n",
          })
          .exactOptional(),
        end_date: z
          .string()
          .meta({ description: 'The maximum execution date to clear.' })
          .exactOptional(),
        include_downstream: z
          .boolean()
          .default(false)
          .meta({ description: 'If set to true, downstream tasks are also affected.' })
          .exactOptional(),
        include_future: z
          .boolean()
          .default(false)
          .meta({ description: 'If set to True, also tasks from future DAG Runs are affected.' })
          .exactOptional(),
        include_parentdag: z
          .boolean()
          .meta({ description: 'Clear tasks in the parent dag of the subdag.' })
          .exactOptional(),
        include_past: z
          .boolean()
          .default(false)
          .meta({ description: 'If set to True, also tasks from past DAG Runs are affected.' })
          .exactOptional(),
        include_subdags: z
          .boolean()
          .meta({
            description:
              'Clear tasks in subdags and clear external tasks indicated by ExternalTaskMarker.',
          })
          .exactOptional(),
        include_upstream: z
          .boolean()
          .default(false)
          .meta({ description: 'If set to true, upstream tasks are also affected.' })
          .exactOptional(),
        only_failed: z
          .boolean()
          .default(true)
          .meta({ description: 'Only clear failed tasks.' })
          .exactOptional(),
        only_running: z
          .boolean()
          .default(false)
          .meta({ description: 'Only clear running tasks.' })
          .exactOptional(),
        reset_dag_runs: z
          .boolean()
          .meta({ description: 'Set state of DAG runs to RUNNING.' })
          .exactOptional(),
        start_date: z
          .string()
          .meta({ description: 'The minimum execution date to clear.' })
          .exactOptional(),
        task_ids: z
          .array(z.string())
          .min(1)
          .meta({ description: 'A list of task ids to clear.\n\n*New in version 2.1.0*\n' })
          .exactOptional(),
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
      z.object({
        dag_id: z.string(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        execution_date_gte: z.iso.datetime({ offset: true }).exactOptional(),
        execution_date_lte: z.iso.datetime({ offset: true }).exactOptional(),
        start_date_gte: z.iso.datetime({ offset: true }).exactOptional(),
        start_date_lte: z.iso.datetime({ offset: true }).exactOptional(),
        end_date_gte: z.iso.datetime({ offset: true }).exactOptional(),
        end_date_lte: z.iso.datetime({ offset: true }).exactOptional(),
        state: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        order_by: z.string().exactOptional(),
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
      z.object({
        dag_id: z.string(),
        conf: z
          .object({})
          .meta({
            description:
              'JSON object describing additional configuration parameters.\n\nThe value of this field can be set only when creating the object. If you try to modify the\nfield of an existing object, the request fails with an BAD_REQUEST error.\n',
          })
          .exactOptional(),
        dag_run_id: z
          .string()
          .nullable()
          .meta({
            description:
              'Run ID.\n\nThe value of this field can be set only when creating the object. If you try to modify the\nfield of an existing object, the request fails with an BAD_REQUEST error.\n\nIf not provided, a value will be generated based on execution_date.\n\nIf the specified dag_run_id is in use, the creation request fails with an ALREADY_EXISTS error.\n\nThis together with DAG_ID are a unique key.\n',
          })
          .exactOptional(),
        data_interval_end: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        data_interval_start: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        end_date: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        execution_date: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              "The execution date. This is the same as logical_date, kept for backwards compatibility.\nIf both this field and logical_date are provided but with different values, the request\nwill fail with an BAD_REQUEST error.\n\n*Changed in version 2.2.0*&#58; Field becomes nullable.\n\n*Deprecated since version 2.2.0*&#58; Use 'logical_date' instead.\n",
            deprecated: true,
          })
          .exactOptional(),
        external_trigger: z.boolean().default(true).meta({ readOnly: true }).exactOptional(),
        last_scheduling_decision: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        logical_date: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'The logical date (previously called execution date). This is the time or interval covered by\nthis DAG run, according to the DAG definition.\n\nThe value of this field can be set only when creating the object. If you try to modify the\nfield of an existing object, the request fails with an BAD_REQUEST error.\n\nThis together with DAG_ID are a unique key.\n\n*New in version 2.2.0*\n',
          })
          .exactOptional(),
        note: z
          .string()
          .nullable()
          .meta({
            description:
              'Contains manually entered notes by the user about the DagRun.\n\n*New in version 2.5.0*\n',
          })
          .exactOptional(),
        run_type: z
          .enum(['backfill', 'manual', 'scheduled', 'dataset_triggered'])
          .meta({ readOnly: true })
          .exactOptional(),
        start_date: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'The start time. The time when DAG run was actually created.\n\n*Changed in version 2.1.3*&#58; Field becomes nullable.\n',
            readOnly: true,
          })
          .exactOptional(),
        state: DagStateSchema.exactOptional(),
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
    .input(z.object({ dag_id: z.string(), dag_run_id: z.string() }))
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
    .input(z.object({ dag_id: z.string(), dag_run_id: z.string() })),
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
      z.object({
        dag_id: z.string(),
        dag_run_id: z.string(),
        state: z
          .enum(['success', 'failed', 'queued'])
          .meta({ description: 'The state to set this DagRun' })
          .exactOptional(),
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
      z.object({
        dag_id: z.string(),
        dag_run_id: z.string(),
        dry_run: z
          .boolean()
          .default(true)
          .meta({
            description:
              "If set, don't actually run this operation. The response will contain a list of task instances\nplanned to be cleaned, but not modified in any way.\n",
          })
          .exactOptional(),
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
      z.object({
        dag_id: z.string(),
        dag_run_id: z.string(),
        note: z
          .string()
          .meta({ description: 'Custom notes left by users for this Dag Run.' })
          .exactOptional(),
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
      z.object({
        dag_id: z.string(),
        dag_run_id: z.string(),
        execution_date_gte: z.iso.datetime({ offset: true }).exactOptional(),
        execution_date_lte: z.iso.datetime({ offset: true }).exactOptional(),
        start_date_gte: z.iso.datetime({ offset: true }).exactOptional(),
        start_date_lte: z.iso.datetime({ offset: true }).exactOptional(),
        end_date_gte: z.iso.datetime({ offset: true }).exactOptional(),
        end_date_lte: z.iso.datetime({ offset: true }).exactOptional(),
        duration_gte: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        duration_lte: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        state: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        pool: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        queue: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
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
    .input(z.object({ dag_id: z.string(), dag_run_id: z.string(), task_id: z.string() }))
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
      z.object({
        dag_id: z.string(),
        dag_run_id: z.string(),
        task_id: z.string(),
        dry_run: z
          .boolean()
          .default(false)
          .meta({
            description:
              "If set, don't actually run this operation. The response will contain the task instance\nplanned to be affected, but won't be modified in any way.\n",
          })
          .exactOptional(),
        new_state: z
          .enum(['success', 'failed'])
          .meta({ description: 'Expected new state.' })
          .exactOptional(),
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
    .input(z.object({ dag_id: z.string(), dag_run_id: z.string(), task_id: z.string() }))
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
      z.object({
        dag_id: z.string(),
        dag_run_id: z.string(),
        task_id: z.string(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        execution_date_gte: z.iso.datetime({ offset: true }).exactOptional(),
        execution_date_lte: z.iso.datetime({ offset: true }).exactOptional(),
        start_date_gte: z.iso.datetime({ offset: true }).exactOptional(),
        start_date_lte: z.iso.datetime({ offset: true }).exactOptional(),
        end_date_gte: z.iso.datetime({ offset: true }).exactOptional(),
        end_date_lte: z.iso.datetime({ offset: true }).exactOptional(),
        duration_gte: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        duration_lte: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        state: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        pool: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        queue: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        order_by: z.string().exactOptional(),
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
      z.object({
        dag_id: z.string(),
        dag_run_id: z.string(),
        task_id: z.string(),
        task_try_number: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        full_content: z.stringbool().exactOptional(),
        map_index: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        token: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        content: z.string().exactOptional(),
        continuation_token: z.string().exactOptional(),
      }),
    ),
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
      z.object({
        dag_id: z.string(),
        dag_run_id: z.string(),
        task_id: z.string(),
        note: z.string().meta({ description: 'The custom note to set for this Task Instance.' }),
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
      z.object({
        dag_id: z.string(),
        dag_run_id: z.string(),
        task_id: z.string(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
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
      z.object({
        dag_id: z.string(),
        dag_run_id: z.string(),
        task_id: z.string(),
        xcom_key: z.string(),
        deserialize: z.stringbool().default(false).exactOptional(),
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
      z.object({
        dag_id: z.string(),
        dag_run_id: z.string(),
        task_id: z.string(),
        map_index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        dag_id: z.string(),
        dag_run_id: z.string(),
        task_id: z.string(),
        map_index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        dry_run: z
          .boolean()
          .default(false)
          .meta({
            description:
              "If set, don't actually run this operation. The response will contain the task instance\nplanned to be affected, but won't be modified in any way.\n",
          })
          .exactOptional(),
        new_state: z
          .enum(['success', 'failed'])
          .meta({ description: 'Expected new state.' })
          .exactOptional(),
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
      z.object({
        dag_id: z.string(),
        dag_run_id: z.string(),
        task_id: z.string(),
        map_index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        note: z.string().meta({ description: 'The custom note to set for this Task Instance.' }),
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
    .input(z.object({ dag_id: z.string(), dag_run_id: z.string() }))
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
    .input(z.object({ dag_id: z.string() }))
    .output(DAGDetailSchema),
  getDagsDagIdTasks: oc
    .route({
      method: 'GET',
      path: '/dags/{dag_id}/tasks',
      tags: ['DAG'],
      summary: 'Get tasks for DAG',
      successDescription: 'Success.',
    })
    .input(z.object({ dag_id: z.string(), order_by: z.string().exactOptional() }))
    .output(TaskCollectionSchema),
  getDagsDagIdTasksTaskId: oc
    .route({
      method: 'GET',
      path: '/dags/{dag_id}/tasks/{task_id}',
      tags: ['DAG'],
      summary: 'Get simplified representation of a task',
      successDescription: 'Success.',
    })
    .input(z.object({ dag_id: z.string(), task_id: z.string() }))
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
      z.object({
        dag_id: z.string(),
        dag_run_id: z
          .string()
          .meta({
            description:
              "The task instance's DAG run ID. Either set this or execution_date but not both.\n\n*New in version 2.3.0*\n",
          })
          .exactOptional(),
        dry_run: z
          .boolean()
          .default(true)
          .meta({
            description:
              "If set, don't actually run this operation. The response will contain a list of task instances\nplanned to be affected, but won't be modified in any way.\n",
          })
          .exactOptional(),
        execution_date: z
          .string()
          .meta({ description: 'The execution date. Either set this or dag_run_id but not both.' })
          .exactOptional(),
        include_downstream: z
          .boolean()
          .meta({ description: 'If set to true, downstream tasks are also affected.' })
          .exactOptional(),
        include_future: z
          .boolean()
          .meta({ description: 'If set to True, also tasks from future DAG Runs are affected.' })
          .exactOptional(),
        include_past: z
          .boolean()
          .meta({ description: 'If set to True, also tasks from past DAG Runs are affected.' })
          .exactOptional(),
        include_upstream: z
          .boolean()
          .meta({ description: 'If set to true, upstream tasks are also affected.' })
          .exactOptional(),
        new_state: z
          .enum(['success', 'failed'])
          .meta({ description: 'Expected new state.' })
          .exactOptional(),
        task_id: z.string().meta({ description: 'The task ID.' }).exactOptional(),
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        order_by: z.string().exactOptional(),
        uri_pattern: z.string().exactOptional(),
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        order_by: z.string().exactOptional(),
        dataset_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        source_dag_id: z.string().exactOptional(),
        source_task_id: z.string().exactOptional(),
        source_run_id: z.string().exactOptional(),
        source_map_index: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
    .input(z.object({ uri: z.string() }))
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        order_by: z.string().exactOptional(),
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
      z.object({
        event_log_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        order_by: z.string().exactOptional(),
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
      z.object({
        import_error_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        order_by: z.string().exactOptional(),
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
    .input(z.object({ pool_name: z.string() }))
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
    .input(z.object({ pool_name: z.string() })),
  patchPoolsPoolName: oc
    .route({
      method: 'PATCH',
      path: '/pools/{pool_name}',
      tags: ['Pool'],
      summary: 'Update a pool',
      successDescription: 'Success.',
    })
    .input(
      z.object({
        pool_name: z.string(),
        update_mask: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        description: z
          .string()
          .nullable()
          .meta({ description: 'The description of the pool.\n\n*New in version 2.3.0*\n' })
          .exactOptional(),
        name: z.string().meta({ description: 'The name of pool.' }).exactOptional(),
        occupied_slots: z
          .int()
          .meta({
            description: 'The number of slots used by running/queued tasks at the moment.',
            readOnly: true,
          })
          .exactOptional(),
        open_slots: z
          .int()
          .meta({ description: 'The number of free slots at the moment.', readOnly: true })
          .exactOptional(),
        queued_slots: z
          .int()
          .meta({
            description: 'The number of slots used by queued tasks at the moment.',
            readOnly: true,
          })
          .exactOptional(),
        slots: z
          .int()
          .meta({
            description:
              'The maximum number of slots that can be assigned to tasks. One job may occupy one or more slots.\n',
          })
          .exactOptional(),
        used_slots: z
          .int()
          .meta({
            description: 'The number of slots used by running tasks at the moment.',
            readOnly: true,
          })
          .exactOptional(),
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
    .output(z.intersection(ProviderCollectionSchema, CollectionInfoSchema)),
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        order_by: z.string().exactOptional(),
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
    .input(z.object({ role_name: z.string() }))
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
    .input(z.object({ role_name: z.string() })),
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
      z.object({
        role_name: z.string(),
        update_mask: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        actions: z.array(ActionResourceSchema).exactOptional(),
        name: z
          .string()
          .min(1)
          .meta({
            description:
              "The name of the role\n\n*Changed in version 2.3.0*&#58; A minimum character length requirement ('minLength') is added.\n",
          })
          .exactOptional(),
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        order_by: z.string().exactOptional(),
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
    .input(z.object({ username: z.string() }))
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
    .input(z.object({ username: z.string() })),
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
      z.object({
        username: z.string(),
        update_mask: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        order_by: z.string().exactOptional(),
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
    .input(z.object({ variable_key: z.string() }))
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
    .input(z.object({ variable_key: z.string() })),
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
      z.object({
        variable_key: z.string(),
        update_mask: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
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
