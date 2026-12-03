import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DAGCollectionSchema,
  DAGDetailSchema,
  DAGRunCollectionSchema,
  DAGRunSchema,
  DAGSchema,
  DagStateSchema,
  DatasetEventCollectionSchema,
  ExtraLinkCollectionSchema,
  ListDagRunsFormSchema,
  ListTaskInstanceFormSchema,
  ScheduleIntervalSchema,
  TagSchema,
  TaskCollectionSchema,
  TaskInstanceCollectionSchema,
  TaskInstanceReferenceCollectionSchema,
  TaskInstanceReferenceSchema,
  TaskInstanceSchema,
  TaskSchema,
  XComCollectionSchema,
  XComSchema,
} from '../components'

const t = initTRPC.create()

export const dagsRouter = t.router({
  getDags: t.procedure
    .input(
      z.object({
        limit: z.int().default(100).exactOptional(),
        offset: z.int().min(0).exactOptional(),
        order_by: z.string().exactOptional(),
        tags: z.array(z.string()).exactOptional(),
        only_active: z.boolean().default(true).exactOptional(),
        dag_id_pattern: z.string().exactOptional(),
      }),
    )
    .output(DAGCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDags: t.procedure
    .input(
      z.object({
        limit: z.int().default(100).exactOptional(),
        offset: z.int().min(0).exactOptional(),
        tags: z.array(z.string()).exactOptional(),
        update_mask: z.array(z.string()).exactOptional(),
        only_active: z.boolean().default(true).exactOptional(),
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
    .output(DAGCollectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDagsDagId: t.procedure
    .input(z.object({ dag_id: z.string() }))
    .output(DAGSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDagsDagId: t.procedure.input(z.object({ dag_id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDagsDagId: t.procedure
    .input(
      z.object({
        dag_id: z.string(),
        update_mask: z.array(z.string()).exactOptional(),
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
    .output(DAGSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDagsDagIdClearTaskInstances: t.procedure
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
    .output(TaskInstanceReferenceCollectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDagsDagIdDagRuns: t.procedure
    .input(
      z.object({
        dag_id: z.string(),
        limit: z.int().default(100).exactOptional(),
        offset: z.int().min(0).exactOptional(),
        execution_date_gte: z.iso.datetime({ offset: true }).exactOptional(),
        execution_date_lte: z.iso.datetime({ offset: true }).exactOptional(),
        start_date_gte: z.iso.datetime({ offset: true }).exactOptional(),
        start_date_lte: z.iso.datetime({ offset: true }).exactOptional(),
        end_date_gte: z.iso.datetime({ offset: true }).exactOptional(),
        end_date_lte: z.iso.datetime({ offset: true }).exactOptional(),
        state: z.array(z.string()).exactOptional(),
        order_by: z.string().exactOptional(),
      }),
    )
    .output(DAGRunCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDagsDagIdDagRuns: t.procedure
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
        state: DagStateSchema.meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(DAGRunSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDagsDagIdDagRunsDagRunId: t.procedure
    .input(z.object({ dag_id: z.string(), dag_run_id: z.string() }))
    .output(DAGRunSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDagsDagIdDagRunsDagRunId: t.procedure
    .input(z.object({ dag_id: z.string(), dag_run_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDagsDagIdDagRunsDagRunId: t.procedure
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
    .output(DAGRunSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDagsDagIdDagRunsDagRunIdClear: t.procedure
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
    .output(DAGRunSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDagsDagIdDagRunsDagRunIdSetNote: t.procedure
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
    .output(DAGRunSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDagsDagIdDagRunsDagRunIdTaskInstances: t.procedure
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
        duration_gte: z.number().exactOptional(),
        duration_lte: z.number().exactOptional(),
        state: z.array(z.string()).exactOptional(),
        pool: z.array(z.string()).exactOptional(),
        queue: z.array(z.string()).exactOptional(),
        limit: z.int().default(100).exactOptional(),
        offset: z.int().min(0).exactOptional(),
      }),
    )
    .output(TaskInstanceCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDagsDagIdDagRunsDagRunIdTaskInstancesTaskId: t.procedure
    .input(z.object({ dag_id: z.string(), dag_run_id: z.string(), task_id: z.string() }))
    .output(TaskInstanceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDagsDagIdDagRunsDagRunIdTaskInstancesTaskId: t.procedure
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
    .output(TaskInstanceReferenceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLinks: t.procedure
    .input(z.object({ dag_id: z.string(), dag_run_id: z.string(), task_id: z.string() }))
    .output(ExtraLinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdListMapped: t.procedure
    .input(
      z.object({
        dag_id: z.string(),
        dag_run_id: z.string(),
        task_id: z.string(),
        limit: z.int().default(100).exactOptional(),
        offset: z.int().min(0).exactOptional(),
        execution_date_gte: z.iso.datetime({ offset: true }).exactOptional(),
        execution_date_lte: z.iso.datetime({ offset: true }).exactOptional(),
        start_date_gte: z.iso.datetime({ offset: true }).exactOptional(),
        start_date_lte: z.iso.datetime({ offset: true }).exactOptional(),
        end_date_gte: z.iso.datetime({ offset: true }).exactOptional(),
        end_date_lte: z.iso.datetime({ offset: true }).exactOptional(),
        duration_gte: z.number().exactOptional(),
        duration_lte: z.number().exactOptional(),
        state: z.array(z.string()).exactOptional(),
        pool: z.array(z.string()).exactOptional(),
        queue: z.array(z.string()).exactOptional(),
        order_by: z.string().exactOptional(),
      }),
    )
    .output(TaskInstanceCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLogsTaskTryNumber: t.procedure
    .input(
      z.object({
        dag_id: z.string(),
        dag_run_id: z.string(),
        task_id: z.string(),
        task_try_number: z.int(),
        full_content: z.boolean().exactOptional(),
        map_index: z.int().exactOptional(),
        token: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        content: z.string().exactOptional(),
        continuation_token: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdSetNote: t.procedure
    .input(
      z.object({
        dag_id: z.string(),
        dag_run_id: z.string(),
        task_id: z.string(),
        note: z.string().meta({ description: 'The custom note to set for this Task Instance.' }),
      }),
    )
    .output(TaskInstanceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntries: t.procedure
    .input(
      z.object({
        dag_id: z.string(),
        dag_run_id: z.string(),
        task_id: z.string(),
        limit: z.int().default(100).exactOptional(),
        offset: z.int().min(0).exactOptional(),
      }),
    )
    .output(XComCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKey: t.procedure
    .input(
      z.object({
        dag_id: z.string(),
        dag_run_id: z.string(),
        task_id: z.string(),
        xcom_key: z.string(),
        deserialize: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(XComSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndex: t.procedure
    .input(
      z.object({
        dag_id: z.string(),
        dag_run_id: z.string(),
        task_id: z.string(),
        map_index: z.int(),
      }),
    )
    .output(TaskInstanceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndex: t.procedure
    .input(
      z.object({
        dag_id: z.string(),
        dag_run_id: z.string(),
        task_id: z.string(),
        map_index: z.int(),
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
    .output(TaskInstanceReferenceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexSetNote: t.procedure
    .input(
      z.object({
        dag_id: z.string(),
        dag_run_id: z.string(),
        task_id: z.string(),
        map_index: z.int(),
        note: z.string().meta({ description: 'The custom note to set for this Task Instance.' }),
      }),
    )
    .output(TaskInstanceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDagsDagIdDagRunsDagRunIdUpstreamDatasetEvents: t.procedure
    .input(z.object({ dag_id: z.string(), dag_run_id: z.string() }))
    .output(DatasetEventCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDagsDagIdDetails: t.procedure
    .input(z.object({ dag_id: z.string() }))
    .output(DAGDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDagsDagIdTasks: t.procedure
    .input(z.object({ dag_id: z.string(), order_by: z.string().exactOptional() }))
    .output(TaskCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDagsDagIdTasksTaskId: t.procedure
    .input(z.object({ dag_id: z.string(), task_id: z.string() }))
    .output(TaskSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDagsDagIdUpdateTaskInstancesState: t.procedure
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
    .output(TaskInstanceReferenceCollectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDagsDagRunsList: t.procedure
    .input(ListDagRunsFormSchema)
    .output(DAGRunCollectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDagsDagRunsTaskInstancesList: t.procedure
    .input(ListTaskInstanceFormSchema)
    .output(TaskInstanceCollectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
