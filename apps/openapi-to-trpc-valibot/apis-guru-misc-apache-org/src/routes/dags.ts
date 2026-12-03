import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        limit: v.optional(v.pipe(v.number(), v.integer()), 100),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        order_by: v.optional(v.string()),
        tags: v.optional(v.array(v.string())),
        only_active: v.optional(v.boolean(), true),
        dag_id_pattern: v.optional(v.string()),
      }),
    )
    .output(DAGCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDags: t.procedure
    .input(
      v.object({
        limit: v.optional(v.pipe(v.number(), v.integer()), 100),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        tags: v.optional(v.array(v.string())),
        update_mask: v.optional(v.array(v.string())),
        only_active: v.optional(v.boolean(), true),
        dag_id_pattern: v.string(),
        dag_id: v.optional(
          v.pipe(v.string(), v.description('The ID of the DAG.'), v.metadata({ readOnly: true })),
        ),
        default_view: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Default view of the DAG inside the webserver\n\n*New in version 2.3.0*\n',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'User-provided DAG description, which can consist of several sentences or paragraphs that describe DAG contents.\n',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        file_token: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The key containing the encrypted path to the file. Encryption and decryption take place only on the server. This prevents the client from reading an non-DAG file. This also ensures API extensibility, because the format of encrypted data may change.\n',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        fileloc: v.optional(
          v.pipe(
            v.string(),
            v.description('The absolute path to the file.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        has_import_errors: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Whether the DAG has import errors\n\n*New in version 2.3.0*\n'),
            v.metadata({ readOnly: true }),
          ),
        ),
        has_task_concurrency_limits: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Whether the DAG has task concurrency limits\n\n*New in version 2.3.0*\n',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        is_active: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Whether the DAG is currently seen by the scheduler(s).\n\n*New in version 2.1.1*\n\n*Changed in version 2.2.0*&#58; Field is read-only.\n',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        is_paused: v.optional(
          v.pipe(v.nullable(v.boolean()), v.description('Whether the DAG is paused.')),
        ),
        is_subdag: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the DAG is SubDAG.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        last_expired: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'Time when the DAG last received a refresh signal\n(e.g. the DAG\'s "refresh" button was clicked in the web UI)\n\n*New in version 2.3.0*\n',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        last_parsed_time: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('The last time the DAG was parsed.\n\n*New in version 2.3.0*\n'),
            v.metadata({ readOnly: true }),
          ),
        ),
        last_pickled: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('The last time the DAG was pickled.\n\n*New in version 2.3.0*\n'),
            v.metadata({ readOnly: true }),
          ),
        ),
        max_active_runs: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              'Maximum number of active DAG runs for the DAG\n\n*New in version 2.3.0*\n',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        max_active_tasks: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              'Maximum number of active tasks that can be run on the DAG\n\n*New in version 2.3.0*\n',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        next_dagrun: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('The logical date of the next dag run.\n\n*New in version 2.3.0*\n'),
            v.metadata({ readOnly: true }),
          ),
        ),
        next_dagrun_create_after: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'Earliest time at which this ``next_dagrun`` can be created.\n\n*New in version 2.3.0*\n',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        next_dagrun_data_interval_end: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'The end of the interval of the next dag run.\n\n*New in version 2.3.0*\n',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        next_dagrun_data_interval_start: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'The start of the interval of the next dag run.\n\n*New in version 2.3.0*\n',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        owners: v.optional(v.pipe(v.array(v.string()), v.metadata({ readOnly: true }))),
        pickle_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Foreign key to the latest pickle_id\n\n*New in version 2.3.0*\n'),
            v.metadata({ readOnly: true }),
          ),
        ),
        root_dag_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'If the DAG is SubDAG then it is the top level DAG identifier. Otherwise, null.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        schedule_interval: v.optional(ScheduleIntervalSchema),
        scheduler_lock: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Whether (one of) the scheduler is scheduling this DAG at the moment\n\n*New in version 2.3.0*\n',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        timetable_description: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Timetable/Schedule Interval description.\n\n*New in version 2.3.0*\n'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(DAGCollectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDagsDagId: t.procedure
    .input(v.object({ dag_id: v.string() }))
    .output(DAGSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDagsDagId: t.procedure.input(v.object({ dag_id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDagsDagId: t.procedure
    .input(
      v.object({
        dag_id: v.string(),
        update_mask: v.optional(v.array(v.string())),
        default_view: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Default view of the DAG inside the webserver\n\n*New in version 2.3.0*\n',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'User-provided DAG description, which can consist of several sentences or paragraphs that describe DAG contents.\n',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        file_token: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The key containing the encrypted path to the file. Encryption and decryption take place only on the server. This prevents the client from reading an non-DAG file. This also ensures API extensibility, because the format of encrypted data may change.\n',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        fileloc: v.optional(
          v.pipe(
            v.string(),
            v.description('The absolute path to the file.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        has_import_errors: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Whether the DAG has import errors\n\n*New in version 2.3.0*\n'),
            v.metadata({ readOnly: true }),
          ),
        ),
        has_task_concurrency_limits: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Whether the DAG has task concurrency limits\n\n*New in version 2.3.0*\n',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        is_active: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Whether the DAG is currently seen by the scheduler(s).\n\n*New in version 2.1.1*\n\n*Changed in version 2.2.0*&#58; Field is read-only.\n',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        is_paused: v.optional(
          v.pipe(v.nullable(v.boolean()), v.description('Whether the DAG is paused.')),
        ),
        is_subdag: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the DAG is SubDAG.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        last_expired: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'Time when the DAG last received a refresh signal\n(e.g. the DAG\'s "refresh" button was clicked in the web UI)\n\n*New in version 2.3.0*\n',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        last_parsed_time: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('The last time the DAG was parsed.\n\n*New in version 2.3.0*\n'),
            v.metadata({ readOnly: true }),
          ),
        ),
        last_pickled: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('The last time the DAG was pickled.\n\n*New in version 2.3.0*\n'),
            v.metadata({ readOnly: true }),
          ),
        ),
        max_active_runs: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              'Maximum number of active DAG runs for the DAG\n\n*New in version 2.3.0*\n',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        max_active_tasks: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              'Maximum number of active tasks that can be run on the DAG\n\n*New in version 2.3.0*\n',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        next_dagrun: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('The logical date of the next dag run.\n\n*New in version 2.3.0*\n'),
            v.metadata({ readOnly: true }),
          ),
        ),
        next_dagrun_create_after: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'Earliest time at which this ``next_dagrun`` can be created.\n\n*New in version 2.3.0*\n',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        next_dagrun_data_interval_end: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'The end of the interval of the next dag run.\n\n*New in version 2.3.0*\n',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        next_dagrun_data_interval_start: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'The start of the interval of the next dag run.\n\n*New in version 2.3.0*\n',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        owners: v.optional(v.pipe(v.array(v.string()), v.metadata({ readOnly: true }))),
        pickle_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Foreign key to the latest pickle_id\n\n*New in version 2.3.0*\n'),
            v.metadata({ readOnly: true }),
          ),
        ),
        root_dag_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'If the DAG is SubDAG then it is the top level DAG identifier. Otherwise, null.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        schedule_interval: v.optional(ScheduleIntervalSchema),
        scheduler_lock: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Whether (one of) the scheduler is scheduling this DAG at the moment\n\n*New in version 2.3.0*\n',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.nullable(v.array(TagSchema)),
            v.description('List of tags.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        timetable_description: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Timetable/Schedule Interval description.\n\n*New in version 2.3.0*\n'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(DAGSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDagsDagIdClearTaskInstances: t.procedure
    .input(
      v.object({
        dag_id: v.string(),
        dag_run_id: v.optional(
          v.pipe(v.nullable(v.string()), v.description('The DagRun ID for this task instance')),
        ),
        dry_run: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            "If set, don't actually run this operation. The response will contain a list of task instances\nplanned to be cleaned, but not modified in any way.\n",
          ),
        ),
        end_date: v.optional(
          v.pipe(v.string(), v.description('The maximum execution date to clear.')),
        ),
        include_downstream: v.pipe(
          v.optional(v.boolean(), false),
          v.description('If set to true, downstream tasks are also affected.'),
        ),
        include_future: v.pipe(
          v.optional(v.boolean(), false),
          v.description('If set to True, also tasks from future DAG Runs are affected.'),
        ),
        include_parentdag: v.optional(
          v.pipe(v.boolean(), v.description('Clear tasks in the parent dag of the subdag.')),
        ),
        include_past: v.pipe(
          v.optional(v.boolean(), false),
          v.description('If set to True, also tasks from past DAG Runs are affected.'),
        ),
        include_subdags: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Clear tasks in subdags and clear external tasks indicated by ExternalTaskMarker.',
            ),
          ),
        ),
        include_upstream: v.pipe(
          v.optional(v.boolean(), false),
          v.description('If set to true, upstream tasks are also affected.'),
        ),
        only_failed: v.pipe(
          v.optional(v.boolean(), true),
          v.description('Only clear failed tasks.'),
        ),
        only_running: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Only clear running tasks.'),
        ),
        reset_dag_runs: v.optional(
          v.pipe(v.boolean(), v.description('Set state of DAG runs to RUNNING.')),
        ),
        start_date: v.optional(
          v.pipe(v.string(), v.description('The minimum execution date to clear.')),
        ),
        task_ids: v.optional(
          v.pipe(
            v.pipe(v.array(v.string()), v.minLength(1)),
            v.description('A list of task ids to clear.\n\n*New in version 2.1.0*\n'),
          ),
        ),
      }),
    )
    .output(TaskInstanceReferenceCollectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDagsDagIdDagRuns: t.procedure
    .input(
      v.object({
        dag_id: v.string(),
        limit: v.optional(v.pipe(v.number(), v.integer()), 100),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        execution_date_gte: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        execution_date_lte: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        start_date_gte: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        start_date_lte: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end_date_gte: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end_date_lte: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        state: v.optional(v.array(v.string())),
        order_by: v.optional(v.string()),
      }),
    )
    .output(DAGRunCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDagsDagIdDagRuns: t.procedure
    .input(
      v.object({
        dag_id: v.string(),
        conf: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              'JSON object describing additional configuration parameters.\n\nThe value of this field can be set only when creating the object. If you try to modify the\nfield of an existing object, the request fails with an BAD_REQUEST error.\n',
            ),
          ),
        ),
        dag_run_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Run ID.\n\nThe value of this field can be set only when creating the object. If you try to modify the\nfield of an existing object, the request fails with an BAD_REQUEST error.\n\nIf not provided, a value will be generated based on execution_date.\n\nIf the specified dag_run_id is in use, the creation request fails with an ALREADY_EXISTS error.\n\nThis together with DAG_ID are a unique key.\n',
            ),
          ),
        ),
        data_interval_end: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        data_interval_start: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        end_date: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        execution_date: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              "The execution date. This is the same as logical_date, kept for backwards compatibility.\nIf both this field and logical_date are provided but with different values, the request\nwill fail with an BAD_REQUEST error.\n\n*Changed in version 2.2.0*&#58; Field becomes nullable.\n\n*Deprecated since version 2.2.0*&#58; Use 'logical_date' instead.\n",
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        external_trigger: v.pipe(v.optional(v.boolean(), true), v.metadata({ readOnly: true })),
        last_scheduling_decision: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        logical_date: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'The logical date (previously called execution date). This is the time or interval covered by\nthis DAG run, according to the DAG definition.\n\nThe value of this field can be set only when creating the object. If you try to modify the\nfield of an existing object, the request fails with an BAD_REQUEST error.\n\nThis together with DAG_ID are a unique key.\n\n*New in version 2.2.0*\n',
            ),
          ),
        ),
        note: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Contains manually entered notes by the user about the DagRun.\n\n*New in version 2.5.0*\n',
            ),
          ),
        ),
        run_type: v.optional(
          v.pipe(
            v.picklist(['backfill', 'manual', 'scheduled', 'dataset_triggered']),
            v.metadata({ readOnly: true }),
          ),
        ),
        start_date: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'The start time. The time when DAG run was actually created.\n\n*Changed in version 2.1.3*&#58; Field becomes nullable.\n',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        state: v.optional(v.pipe(DagStateSchema, v.metadata({ readOnly: true }))),
      }),
    )
    .output(DAGRunSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDagsDagIdDagRunsDagRunId: t.procedure
    .input(v.object({ dag_id: v.string(), dag_run_id: v.string() }))
    .output(DAGRunSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDagsDagIdDagRunsDagRunId: t.procedure
    .input(v.object({ dag_id: v.string(), dag_run_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDagsDagIdDagRunsDagRunId: t.procedure
    .input(
      v.object({
        dag_id: v.string(),
        dag_run_id: v.string(),
        state: v.optional(
          v.pipe(
            v.picklist(['success', 'failed', 'queued']),
            v.description('The state to set this DagRun'),
          ),
        ),
      }),
    )
    .output(DAGRunSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDagsDagIdDagRunsDagRunIdClear: t.procedure
    .input(
      v.object({
        dag_id: v.string(),
        dag_run_id: v.string(),
        dry_run: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            "If set, don't actually run this operation. The response will contain a list of task instances\nplanned to be cleaned, but not modified in any way.\n",
          ),
        ),
      }),
    )
    .output(DAGRunSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDagsDagIdDagRunsDagRunIdSetNote: t.procedure
    .input(
      v.object({
        dag_id: v.string(),
        dag_run_id: v.string(),
        note: v.optional(
          v.pipe(v.string(), v.description('Custom notes left by users for this Dag Run.')),
        ),
      }),
    )
    .output(DAGRunSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDagsDagIdDagRunsDagRunIdTaskInstances: t.procedure
    .input(
      v.object({
        dag_id: v.string(),
        dag_run_id: v.string(),
        execution_date_gte: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        execution_date_lte: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        start_date_gte: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        start_date_lte: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end_date_gte: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end_date_lte: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        duration_gte: v.optional(v.number()),
        duration_lte: v.optional(v.number()),
        state: v.optional(v.array(v.string())),
        pool: v.optional(v.array(v.string())),
        queue: v.optional(v.array(v.string())),
        limit: v.optional(v.pipe(v.number(), v.integer()), 100),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
      }),
    )
    .output(TaskInstanceCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDagsDagIdDagRunsDagRunIdTaskInstancesTaskId: t.procedure
    .input(v.object({ dag_id: v.string(), dag_run_id: v.string(), task_id: v.string() }))
    .output(TaskInstanceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDagsDagIdDagRunsDagRunIdTaskInstancesTaskId: t.procedure
    .input(
      v.object({
        dag_id: v.string(),
        dag_run_id: v.string(),
        task_id: v.string(),
        dry_run: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            "If set, don't actually run this operation. The response will contain the task instance\nplanned to be affected, but won't be modified in any way.\n",
          ),
        ),
        new_state: v.optional(
          v.pipe(v.picklist(['success', 'failed']), v.description('Expected new state.')),
        ),
      }),
    )
    .output(TaskInstanceReferenceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLinks: t.procedure
    .input(v.object({ dag_id: v.string(), dag_run_id: v.string(), task_id: v.string() }))
    .output(ExtraLinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdListMapped: t.procedure
    .input(
      v.object({
        dag_id: v.string(),
        dag_run_id: v.string(),
        task_id: v.string(),
        limit: v.optional(v.pipe(v.number(), v.integer()), 100),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        execution_date_gte: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        execution_date_lte: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        start_date_gte: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        start_date_lte: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end_date_gte: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end_date_lte: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        duration_gte: v.optional(v.number()),
        duration_lte: v.optional(v.number()),
        state: v.optional(v.array(v.string())),
        pool: v.optional(v.array(v.string())),
        queue: v.optional(v.array(v.string())),
        order_by: v.optional(v.string()),
      }),
    )
    .output(TaskInstanceCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLogsTaskTryNumber: t.procedure
    .input(
      v.object({
        dag_id: v.string(),
        dag_run_id: v.string(),
        task_id: v.string(),
        task_try_number: v.pipe(v.number(), v.integer()),
        full_content: v.optional(v.boolean()),
        map_index: v.optional(v.pipe(v.number(), v.integer())),
        token: v.optional(v.string()),
      }),
    )
    .output(v.partial(v.object({ content: v.string(), continuation_token: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdSetNote: t.procedure
    .input(
      v.object({
        dag_id: v.string(),
        dag_run_id: v.string(),
        task_id: v.string(),
        note: v.pipe(v.string(), v.description('The custom note to set for this Task Instance.')),
      }),
    )
    .output(TaskInstanceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntries: t.procedure
    .input(
      v.object({
        dag_id: v.string(),
        dag_run_id: v.string(),
        task_id: v.string(),
        limit: v.optional(v.pipe(v.number(), v.integer()), 100),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
      }),
    )
    .output(XComCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKey: t.procedure
    .input(
      v.object({
        dag_id: v.string(),
        dag_run_id: v.string(),
        task_id: v.string(),
        xcom_key: v.string(),
        deserialize: v.optional(v.boolean(), false),
      }),
    )
    .output(XComSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndex: t.procedure
    .input(
      v.object({
        dag_id: v.string(),
        dag_run_id: v.string(),
        task_id: v.string(),
        map_index: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(TaskInstanceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndex: t.procedure
    .input(
      v.object({
        dag_id: v.string(),
        dag_run_id: v.string(),
        task_id: v.string(),
        map_index: v.pipe(v.number(), v.integer()),
        dry_run: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            "If set, don't actually run this operation. The response will contain the task instance\nplanned to be affected, but won't be modified in any way.\n",
          ),
        ),
        new_state: v.optional(
          v.pipe(v.picklist(['success', 'failed']), v.description('Expected new state.')),
        ),
      }),
    )
    .output(TaskInstanceReferenceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexSetNote: t.procedure
    .input(
      v.object({
        dag_id: v.string(),
        dag_run_id: v.string(),
        task_id: v.string(),
        map_index: v.pipe(v.number(), v.integer()),
        note: v.pipe(v.string(), v.description('The custom note to set for this Task Instance.')),
      }),
    )
    .output(TaskInstanceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDagsDagIdDagRunsDagRunIdUpstreamDatasetEvents: t.procedure
    .input(v.object({ dag_id: v.string(), dag_run_id: v.string() }))
    .output(DatasetEventCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDagsDagIdDetails: t.procedure
    .input(v.object({ dag_id: v.string() }))
    .output(DAGDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDagsDagIdTasks: t.procedure
    .input(v.object({ dag_id: v.string(), order_by: v.optional(v.string()) }))
    .output(TaskCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDagsDagIdTasksTaskId: t.procedure
    .input(v.object({ dag_id: v.string(), task_id: v.string() }))
    .output(TaskSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDagsDagIdUpdateTaskInstancesState: t.procedure
    .input(
      v.object({
        dag_id: v.string(),
        dag_run_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The task instance's DAG run ID. Either set this or execution_date but not both.\n\n*New in version 2.3.0*\n",
            ),
          ),
        ),
        dry_run: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            "If set, don't actually run this operation. The response will contain a list of task instances\nplanned to be affected, but won't be modified in any way.\n",
          ),
        ),
        execution_date: v.optional(
          v.pipe(
            v.string(),
            v.description('The execution date. Either set this or dag_run_id but not both.'),
          ),
        ),
        include_downstream: v.optional(
          v.pipe(v.boolean(), v.description('If set to true, downstream tasks are also affected.')),
        ),
        include_future: v.optional(
          v.pipe(
            v.boolean(),
            v.description('If set to True, also tasks from future DAG Runs are affected.'),
          ),
        ),
        include_past: v.optional(
          v.pipe(
            v.boolean(),
            v.description('If set to True, also tasks from past DAG Runs are affected.'),
          ),
        ),
        include_upstream: v.optional(
          v.pipe(v.boolean(), v.description('If set to true, upstream tasks are also affected.')),
        ),
        new_state: v.optional(
          v.pipe(v.picklist(['success', 'failed']), v.description('Expected new state.')),
        ),
        task_id: v.optional(v.pipe(v.string(), v.description('The task ID.'))),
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
