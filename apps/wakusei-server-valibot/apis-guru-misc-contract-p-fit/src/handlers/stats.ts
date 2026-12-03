import { os } from '@orpc/server'
import * as v from 'valibot'

export const getStatsUsage = os
  .route({ method: 'GET', path: '/stats/usage', tags: ['stats'], successDescription: 'Success' })
  .input(
    v.object({
      inbox_id: v.optional(v.string()),
      start_date: v.optional(v.string(), '2023-01-31T13:36:39'),
      end_date: v.optional(v.string(), '2023-03-02T13:36:39'),
      excel_output: v.optional(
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatsInboxId = os
  .route({
    method: 'GET',
    path: '/stats/{inbox_id}',
    tags: ['stats'],
    summary: 'Get inbox statistics',
    description:
      'Compute and return statistics on the given inbox, optionally restricted to a date range and a field.\n\nStats will return per field:\n- accuracy\n- precision\n- f1 score\n- recall\n\n**Note** Depending on the date range and fields, computation might be intensive\n\n**Permission required:** view_statistics',
    successDescription: 'Success',
  })
  .input(
    v.object({
      inbox_id: v.string(),
      field_name: v.optional(v.string()),
      start_date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      end_date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      version_name: v.optional(v.pipe(v.string(), v.regex(/^[A-z0-9_-]+$/))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatsInboxIdAutomationBlockers = os
  .route({
    method: 'GET',
    path: '/stats/{inbox_id}/automation_blockers',
    tags: ['stats'],
    summary: 'Get summary or details of automation blockers',
    description: '**Permission required:** view_statistics',
  })
  .input(
    v.object({
      inbox_id: v.string(),
      start_date: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          '2023-02-02T13:36:39.252495',
        ),
      ),
      end_date: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          '2023-03-02T13:36:39.252527',
        ),
      ),
      version_name: v.optional(
        v.optional(v.pipe(v.string(), v.regex(/^[A-z0-9_-]+$/)), 'predicted'),
      ),
      include_detail: v.optional(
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStatsInboxIdBlueDots = os
  .route({
    method: 'POST',
    path: '/stats/{inbox_id}/blue_dots',
    tags: ['stats'],
    summary: 'Get the Blue Dots statistics for the inbox',
    description:
      'Compute and return the blue dots statistics, optionally restricted to date range, fields and versions\n\n**Permission required:** submit',
    successDescription: 'Success',
  })
  .input(v.object({ inbox_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatsInboxIdEvaluatedVersions = os
  .route({
    method: 'GET',
    path: '/stats/{inbox_id}/evaluated_versions',
    tags: ['stats'],
    summary: 'Get the documents with evaluated versions',
    description:
      'If filter_on_version_date is True, the document\nversions are filtered by timestamp, otherwise, documents are filtered by receive_time.\n\n**Permission required:** view_statistics',
    successDescription: 'Success',
  })
  .input(
    v.object({
      inbox_id: v.string(),
      start_date: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          '2023-02-02T13:36:39.251355',
        ),
      ),
      end_date: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          '2023-03-02T13:36:39.251385',
        ),
      ),
      filter_versions: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      last_one_only: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      version_name: v.optional(v.pipe(v.string(), v.regex(/^[A-z0-9_-]+$/))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatsInboxIdProcessing = os
  .route({
    method: 'GET',
    path: '/stats/{inbox_id}/processing',
    tags: ['stats'],
    summary: 'Get processing runtime stats',
    description:
      '**This endpoint is in _preview_ and its interface may change.**\n\nCompute statistics over the documents in the inbox. These stats include:\n- mean\n- min\n- max\n- standard deviation\n- 50th percentile\n- 95th percentile\n- 99th percentile\n\nDocuments are grouped by their page count: this is currently the *only* supported group by attribute.\n\nDocuments can be further filter by any given start or end date: the filter will apply to the start\nprocessing date, and *not* to the done date.\n\n**Permission required:** view_statistics',
  })
  .input(
    v.object({
      inbox_id: v.string(),
      start_date: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          '2023-02-02T13:36:39.251761',
        ),
      ),
      end_date: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          '2023-03-02T13:36:39.251794',
        ),
      ),
      group_by: v.optional(v.optional(v.string(), 'pages')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatsInboxIdVolume = os
  .route({
    method: 'GET',
    path: '/stats/{inbox_id}/volume',
    tags: ['stats'],
    summary: '**Permission required:** view_statistics',
  })
  .input(
    v.object({
      inbox_id: v.string(),
      start_date: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          '2023-02-02T13:36:39.252098',
        ),
      ),
      end_date: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          '2023-03-02T13:36:39.252127',
        ),
      ),
      status: v.optional(v.optional(v.string(), 'to_review')),
      user: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatsScopeAccuracy = os
  .route({
    method: 'GET',
    path: '/stats/{scope}/accuracy',
    tags: ['stats'],
    summary: 'Get the Accuracy counts on documents, sections and fields in the given inbox',
    description: '**Permission required:** view_statistics',
    successDescription: 'Success',
  })
  .input(
    v.object({
      scope: v.string(),
      start_date: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          '2023-02-02T13:36:39.250494',
        ),
      ),
      end_date: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          '2023-03-02T13:36:39.250527',
        ),
      ),
      stp_files_only: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      stp_fields_only: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      version_name: v.optional(v.pipe(v.string(), v.regex(/^[A-z0-9_-]+$/))),
      filter_by: v.optional(v.pipe(v.string(), v.regex(/^[A-z0-9_-]+$/))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatsScopeStp = os
  .route({
    method: 'GET',
    path: '/stats/{scope}/stp',
    tags: ['stats'],
    summary: 'Get the STP counts on documents, sections and fields in the given inbox',
    description: '**Permission required:** view_statistics',
    successDescription: 'Success',
  })
  .input(
    v.object({
      scope: v.string(),
      start_date: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          '2023-02-02T13:36:39.250021',
        ),
      ),
      end_date: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          '2023-03-02T13:36:39.250091',
        ),
      ),
      version_name: v.optional(
        v.optional(v.pipe(v.string(), v.regex(/^[A-z0-9_-]+$/)), 'predicted'),
      ),
      filter_by: v.optional(v.pipe(v.string(), v.regex(/^[A-z0-9_-]+$/))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
