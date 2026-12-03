import { os } from '@orpc/server'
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

export const getDags = os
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
    v.object({
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      order_by: v.optional(v.string()),
      tags: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      only_active: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      dag_id_pattern: v.optional(v.string()),
    }),
  )
  .output(DAGCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDags = os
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
    v.object({
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      tags: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      update_mask: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      only_active: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      dag_id_pattern: v.string(),
      dag_id: v.optional(
        v.pipe(v.string(), v.description('The ID of the DAG.'), v.metadata({ readOnly: true })),
      ),
      default_view: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('Default view of the DAG inside the webserver\n\n*New in version 2.3.0*\n'),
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
          v.description('Whether the DAG has task concurrency limits\n\n*New in version 2.3.0*\n'),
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
          v.description('The end of the interval of the next dag run.\n\n*New in version 2.3.0*\n'),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDagsDagId = os
  .route({
    method: 'GET',
    path: '/dags/{dag_id}',
    tags: ['DAG'],
    summary: 'Get basic information about a DAG',
    description:
      'Presents only information available in database (DAGModel).\nIf you need detailed information, consider using GET /dags/{dag_id}/details.\n',
    successDescription: 'Success.',
  })
  .input(v.object({ dag_id: v.string() }))
  .output(DAGSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDagsDagId = os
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
  .input(v.object({ dag_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDagsDagId = os
  .route({
    method: 'PATCH',
    path: '/dags/{dag_id}',
    tags: ['DAG'],
    summary: 'Update a DAG',
    successDescription: 'Success.',
  })
  .input(
    v.object({
      dag_id: v.string(),
      update_mask: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      default_view: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('Default view of the DAG inside the webserver\n\n*New in version 2.3.0*\n'),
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
          v.description('Whether the DAG has task concurrency limits\n\n*New in version 2.3.0*\n'),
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
          v.description('The end of the interval of the next dag run.\n\n*New in version 2.3.0*\n'),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDagsDagIdClearTaskInstances = os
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
    v.object({
      dag_id: v.string(),
      dag_run_id: v.optional(
        v.pipe(v.nullable(v.string()), v.description('The DagRun ID for this task instance')),
      ),
      dry_run: v.optional(
        v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            "If set, don't actually run this operation. The response will contain a list of task instances\nplanned to be cleaned, but not modified in any way.\n",
          ),
        ),
      ),
      end_date: v.optional(
        v.pipe(v.string(), v.description('The maximum execution date to clear.')),
      ),
      include_downstream: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description('If set to true, downstream tasks are also affected.'),
        ),
      ),
      include_future: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description('If set to True, also tasks from future DAG Runs are affected.'),
        ),
      ),
      include_parentdag: v.optional(
        v.pipe(v.boolean(), v.description('Clear tasks in the parent dag of the subdag.')),
      ),
      include_past: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description('If set to True, also tasks from past DAG Runs are affected.'),
        ),
      ),
      include_subdags: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Clear tasks in subdags and clear external tasks indicated by ExternalTaskMarker.',
          ),
        ),
      ),
      include_upstream: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description('If set to true, upstream tasks are also affected.'),
        ),
      ),
      only_failed: v.optional(
        v.pipe(v.optional(v.boolean(), true), v.description('Only clear failed tasks.')),
      ),
      only_running: v.optional(
        v.pipe(v.optional(v.boolean(), false), v.description('Only clear running tasks.')),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDagsDagIdDagRuns = os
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
    v.object({
      dag_id: v.string(),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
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
      state: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      order_by: v.optional(v.string()),
    }),
  )
  .output(DAGRunCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDagsDagIdDagRuns = os
  .route({
    method: 'POST',
    path: '/dags/{dag_id}/dagRuns',
    tags: ['DAGRun'],
    summary: 'Trigger a new DAG run',
    successDescription: 'Success.',
  })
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
      external_trigger: v.optional(
        v.pipe(v.optional(v.boolean(), true), v.metadata({ readOnly: true })),
      ),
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
      state: v.optional(DagStateSchema),
    }),
  )
  .output(DAGRunSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDagsDagIdDagRunsDagRunId = os
  .route({
    method: 'GET',
    path: '/dags/{dag_id}/dagRuns/{dag_run_id}',
    tags: ['DAGRun'],
    summary: 'Get a DAG run',
    successDescription: 'Success.',
  })
  .input(v.object({ dag_id: v.string(), dag_run_id: v.string() }))
  .output(DAGRunSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDagsDagIdDagRunsDagRunId = os
  .route({
    method: 'DELETE',
    path: '/dags/{dag_id}/dagRuns/{dag_run_id}',
    tags: ['DAGRun'],
    summary: 'Delete a DAG run',
    successStatus: 204,
    successDescription: 'Success.',
  })
  .input(v.object({ dag_id: v.string(), dag_run_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDagsDagIdDagRunsDagRunId = os
  .route({
    method: 'PATCH',
    path: '/dags/{dag_id}/dagRuns/{dag_run_id}',
    tags: ['DAGRun'],
    summary: 'Modify a DAG run',
    description: 'Modify a DAG run.\n\n*New in version 2.2.0*\n',
    successDescription: 'Success.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDagsDagIdDagRunsDagRunIdClear = os
  .route({
    method: 'POST',
    path: '/dags/{dag_id}/dagRuns/{dag_run_id}/clear',
    tags: ['DAGRun'],
    summary: 'Clear a DAG run',
    description: 'Clear a DAG run.\n\n*New in version 2.4.0*\n',
    successDescription: 'Success.',
  })
  .input(
    v.object({
      dag_id: v.string(),
      dag_run_id: v.string(),
      dry_run: v.optional(
        v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            "If set, don't actually run this operation. The response will contain a list of task instances\nplanned to be cleaned, but not modified in any way.\n",
          ),
        ),
      ),
    }),
  )
  .output(DAGRunSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDagsDagIdDagRunsDagRunIdSetNote = os
  .route({
    method: 'PATCH',
    path: '/dags/{dag_id}/dagRuns/{dag_run_id}/setNote',
    tags: ['DAGRun'],
    summary: 'Update the DagRun note.',
    description: 'Update the manual user note of a DagRun.\n\n*New in version 2.5.0*\n',
    successDescription: 'Success.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDagsDagIdDagRunsDagRunIdTaskInstances = os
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
      duration_gte: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      duration_lte: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      state: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      pool: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      queue: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
    }),
  )
  .output(TaskInstanceCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDagsDagIdDagRunsDagRunIdTaskInstancesTaskId = os
  .route({
    method: 'GET',
    path: '/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}',
    tags: ['TaskInstance'],
    summary: 'Get a task instance',
    successDescription: 'Success.',
  })
  .input(v.object({ dag_id: v.string(), dag_run_id: v.string(), task_id: v.string() }))
  .output(TaskInstanceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDagsDagIdDagRunsDagRunIdTaskInstancesTaskId = os
  .route({
    method: 'PATCH',
    path: '/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}',
    tags: ['TaskInstance'],
    summary: 'Updates the state of a task instance',
    description: 'Updates the state for single task instance.\n*New in version 2.5.0*\n',
    successDescription: 'Success.',
  })
  .input(
    v.object({
      dag_id: v.string(),
      dag_run_id: v.string(),
      task_id: v.string(),
      dry_run: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            "If set, don't actually run this operation. The response will contain the task instance\nplanned to be affected, but won't be modified in any way.\n",
          ),
        ),
      ),
      new_state: v.optional(
        v.pipe(v.picklist(['success', 'failed']), v.description('Expected new state.')),
      ),
    }),
  )
  .output(TaskInstanceReferenceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLinks = os
  .route({
    method: 'GET',
    path: '/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/links',
    tags: ['TaskInstance'],
    summary: 'List extra links',
    description: 'List extra links for task instance.\n',
    successDescription: 'Success.',
  })
  .input(v.object({ dag_id: v.string(), dag_run_id: v.string(), task_id: v.string() }))
  .output(ExtraLinkCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdListMapped = os
  .route({
    method: 'GET',
    path: '/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/listMapped',
    tags: ['TaskInstance'],
    summary: 'List mapped task instances',
    description: 'Get details of all mapped task instances.\n\n*New in version 2.3.0*\n',
    successDescription: 'Success.',
  })
  .input(
    v.object({
      dag_id: v.string(),
      dag_run_id: v.string(),
      task_id: v.string(),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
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
      duration_gte: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      duration_lte: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      state: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      pool: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      queue: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      order_by: v.optional(v.string()),
    }),
  )
  .output(TaskInstanceCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLogsTaskTryNumber = os
  .route({
    method: 'GET',
    path: '/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/logs/{task_try_number}',
    tags: ['TaskInstance'],
    summary: 'Get logs',
    description: 'Get logs for a specific task instance and its try number.',
    successDescription: 'Success.',
  })
  .input(
    v.object({
      dag_id: v.string(),
      dag_run_id: v.string(),
      task_id: v.string(),
      task_try_number: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      full_content: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      map_index: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      token: v.optional(v.string()),
    }),
  )
  .output(v.partial(v.object({ content: v.string(), continuation_token: v.string() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdSetNote = os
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
    v.object({
      dag_id: v.string(),
      dag_run_id: v.string(),
      task_id: v.string(),
      note: v.pipe(v.string(), v.description('The custom note to set for this Task Instance.')),
    }),
  )
  .output(TaskInstanceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntries = os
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
    v.object({
      dag_id: v.string(),
      dag_run_id: v.string(),
      task_id: v.string(),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
    }),
  )
  .output(XComCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKey = os
  .route({
    method: 'GET',
    path: '/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/xcomEntries/{xcom_key}',
    tags: ['XCom'],
    summary: 'Get an XCom entry',
    successDescription: 'Success.',
  })
  .input(
    v.object({
      dag_id: v.string(),
      dag_run_id: v.string(),
      task_id: v.string(),
      xcom_key: v.string(),
      deserialize: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(XComSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndex = os
  .route({
    method: 'GET',
    path: '/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/{map_index}',
    tags: ['TaskInstance'],
    summary: 'Get a mapped task instance',
    description: 'Get details of a mapped task instance.\n\n*New in version 2.3.0*\n',
    successDescription: 'Success.',
  })
  .input(
    v.object({
      dag_id: v.string(),
      dag_run_id: v.string(),
      task_id: v.string(),
      map_index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(TaskInstanceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndex = os
  .route({
    method: 'PATCH',
    path: '/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/{map_index}',
    tags: ['TaskInstance'],
    summary: 'Updates the state of a mapped task instance',
    description: 'Updates the state for single mapped task instance.\n*New in version 2.5.0*\n',
    successDescription: 'Success.',
  })
  .input(
    v.object({
      dag_id: v.string(),
      dag_run_id: v.string(),
      task_id: v.string(),
      map_index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      dry_run: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            "If set, don't actually run this operation. The response will contain the task instance\nplanned to be affected, but won't be modified in any way.\n",
          ),
        ),
      ),
      new_state: v.optional(
        v.pipe(v.picklist(['success', 'failed']), v.description('Expected new state.')),
      ),
    }),
  )
  .output(TaskInstanceReferenceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexSetNote = os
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
    v.object({
      dag_id: v.string(),
      dag_run_id: v.string(),
      task_id: v.string(),
      map_index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      note: v.pipe(v.string(), v.description('The custom note to set for this Task Instance.')),
    }),
  )
  .output(TaskInstanceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDagsDagIdDagRunsDagRunIdUpstreamDatasetEvents = os
  .route({
    method: 'GET',
    path: '/dags/{dag_id}/dagRuns/{dag_run_id}/upstreamDatasetEvents',
    tags: ['DAGRun', 'Dataset'],
    summary: 'Get dataset events for a DAG run',
    description: 'Get datasets for a dag run.\n\n*New in version 2.4.0*\n',
    successDescription: 'Success.',
  })
  .input(v.object({ dag_id: v.string(), dag_run_id: v.string() }))
  .output(DatasetEventCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDagsDagIdDetails = os
  .route({
    method: 'GET',
    path: '/dags/{dag_id}/details',
    tags: ['DAG'],
    summary: 'Get a simplified representation of DAG',
    description:
      'The response contains many DAG attributes, so the response can be large. If possible, consider using GET /dags/{dag_id}.\n',
    successDescription: 'Success.',
  })
  .input(v.object({ dag_id: v.string() }))
  .output(DAGDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDagsDagIdTasks = os
  .route({
    method: 'GET',
    path: '/dags/{dag_id}/tasks',
    tags: ['DAG'],
    summary: 'Get tasks for DAG',
    successDescription: 'Success.',
  })
  .input(v.object({ dag_id: v.string(), order_by: v.optional(v.string()) }))
  .output(TaskCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDagsDagIdTasksTaskId = os
  .route({
    method: 'GET',
    path: '/dags/{dag_id}/tasks/{task_id}',
    tags: ['DAG'],
    summary: 'Get simplified representation of a task',
    successDescription: 'Success.',
  })
  .input(v.object({ dag_id: v.string(), task_id: v.string() }))
  .output(TaskSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDagsDagIdUpdateTaskInstancesState = os
  .route({
    method: 'POST',
    path: '/dags/{dag_id}/updateTaskInstancesState',
    tags: ['DAG'],
    summary: 'Set a state of task instances',
    description: 'Updates the state for multiple task instances simultaneously.\n',
    successDescription: 'Success.',
  })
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
      dry_run: v.optional(
        v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            "If set, don't actually run this operation. The response will contain a list of task instances\nplanned to be affected, but won't be modified in any way.\n",
          ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDagsDagRunsList = os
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
  .output(DAGRunCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDagsDagRunsTaskInstancesList = os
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
  .output(TaskInstanceCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
