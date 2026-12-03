import { os } from '@orpc/server'
import * as v from 'valibot'
import { ValueTypeEnumSchema } from '../components'

export const getMetafields = os
  .route({ method: 'GET', path: '/metafields/', tags: ['metafields'] })
  .input(
    v.object({
      account: v.optional(v.string()),
      created_at__date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      created_at__date_or_isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      created_at__gt: v.optional(v.string()),
      created_at__gt_or_isnull: v.optional(v.string()),
      created_at__gte: v.optional(v.string()),
      created_at__gte_or_isnull: v.optional(v.string()),
      created_at__lt: v.optional(v.string()),
      created_at__lt_or_isnull: v.optional(v.string()),
      created_at__lte: v.optional(v.string()),
      created_at__lte_or_isnull: v.optional(v.string()),
      cursor: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      format: v.optional(v.picklist(['json', 'xlsx'])),
      is_editable: v.optional(v.string()),
      is_editable_assignee: v.optional(v.string()),
      is_persistent: v.optional(v.string()),
      is_required: v.optional(v.string()),
      is_searchable: v.optional(v.string()),
      key: v.optional(v.string()),
      label: v.optional(v.string()),
      namespace: v.optional(v.string()),
      ordering: v.optional(v.string()),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      search: v.optional(v.string()),
      show_in_detail_view: v.optional(v.string()),
      show_in_list_view: v.optional(v.string()),
      show_in_mobile_app: v.optional(v.string()),
      show_in_pod: v.optional(v.string()),
      show_when_task_type_assignment: v.optional(v.string()),
      show_when_task_type_drop_off: v.optional(v.string()),
      show_when_task_type_pick_up: v.optional(v.string()),
      updated_at__date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      updated_at__date_or_isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      updated_at__gt: v.optional(v.string()),
      updated_at__gt_or_isnull: v.optional(v.string()),
      updated_at__gte: v.optional(v.string()),
      updated_at__gte_or_isnull: v.optional(v.string()),
      updated_at__lt: v.optional(v.string()),
      updated_at__lt_or_isnull: v.optional(v.string()),
      updated_at__lte: v.optional(v.string()),
      updated_at__lte_or_isnull: v.optional(v.string()),
      value_type: v.optional(v.picklist(['string', 'integer', 'decimal', 'choice'])),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMetafields = os
  .route({ method: 'POST', path: '/metafields/', tags: ['metafields'], successStatus: 201 })
  .input(
    v.object({
      format: v.optional(v.picklist(['json', 'xlsx'])),
      account: v.pipe(v.string(), v.url()),
      choices: v.optional(v.nullable(v.array(v.pipe(v.string(), v.maxCodePoints(100))))),
      choices_url: v.optional(v.nullable(v.pipe(v.string(), v.url(), v.maxCodePoints(200)))),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      field_name: v.pipe(v.string(), v.metadata({ readOnly: true })),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      is_editable: v.optional(v.pipe(v.boolean(), v.description('Editable by manager'))),
      is_editable_assignee: v.optional(v.pipe(v.boolean(), v.description('Editable by assignee'))),
      is_persistent: v.optional(
        v.pipe(v.boolean(), v.description('Metadata, that will be copied to on recurrence.')),
      ),
      is_required: v.optional(v.boolean()),
      is_searchable: v.optional(v.boolean()),
      key: v.pipe(v.string(), v.regex(/[a-z0-9]+$/), v.maxCodePoints(20)),
      label: v.optional(v.pipe(v.string(), v.maxCodePoints(40))),
      namespace: v.optional(
        v.optional(v.pipe(v.string(), v.regex(/[a-z0-9]+$/), v.maxCodePoints(20)), 'gsmtasks'),
      ),
      ordering: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
      show_in_detail_view: v.optional(v.boolean()),
      show_in_list_view: v.optional(v.boolean()),
      show_in_mobile_app: v.optional(v.boolean()),
      show_in_pod: v.optional(v.boolean()),
      show_when_task_type_assignment: v.optional(v.boolean()),
      show_when_task_type_drop_off: v.optional(v.boolean()),
      show_when_task_type_pick_up: v.optional(v.boolean()),
      updated_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      value_type: v.optional(ValueTypeEnumSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMetafieldsId = os
  .route({ method: 'GET', path: '/metafields/{id}/', tags: ['metafields'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      format: v.optional(v.picklist(['json', 'xlsx'])),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMetafieldsId = os
  .route({ method: 'PUT', path: '/metafields/{id}/', tags: ['metafields'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      format: v.optional(v.picklist(['json', 'xlsx'])),
      account: v.pipe(v.string(), v.url()),
      choices: v.optional(v.nullable(v.array(v.pipe(v.string(), v.maxCodePoints(100))))),
      choices_url: v.optional(v.nullable(v.pipe(v.string(), v.url(), v.maxCodePoints(200)))),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      field_name: v.pipe(v.string(), v.metadata({ readOnly: true })),
      is_editable: v.optional(v.pipe(v.boolean(), v.description('Editable by manager'))),
      is_editable_assignee: v.optional(v.pipe(v.boolean(), v.description('Editable by assignee'))),
      is_persistent: v.optional(
        v.pipe(v.boolean(), v.description('Metadata, that will be copied to on recurrence.')),
      ),
      is_required: v.optional(v.boolean()),
      is_searchable: v.optional(v.boolean()),
      key: v.pipe(v.string(), v.regex(/[a-z0-9]+$/), v.maxCodePoints(20)),
      label: v.optional(v.pipe(v.string(), v.maxCodePoints(40))),
      namespace: v.optional(
        v.optional(v.pipe(v.string(), v.regex(/[a-z0-9]+$/), v.maxCodePoints(20)), 'gsmtasks'),
      ),
      ordering: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
      show_in_detail_view: v.optional(v.boolean()),
      show_in_list_view: v.optional(v.boolean()),
      show_in_mobile_app: v.optional(v.boolean()),
      show_in_pod: v.optional(v.boolean()),
      show_when_task_type_assignment: v.optional(v.boolean()),
      show_when_task_type_drop_off: v.optional(v.boolean()),
      show_when_task_type_pick_up: v.optional(v.boolean()),
      updated_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      value_type: v.optional(ValueTypeEnumSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMetafieldsId = os
  .route({
    method: 'DELETE',
    path: '/metafields/{id}/',
    tags: ['metafields'],
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      format: v.optional(v.picklist(['json', 'xlsx'])),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchMetafieldsId = os
  .route({ method: 'PATCH', path: '/metafields/{id}/', tags: ['metafields'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      format: v.optional(v.picklist(['json', 'xlsx'])),
      account: v.optional(v.pipe(v.string(), v.url())),
      choices: v.optional(v.nullable(v.array(v.pipe(v.string(), v.maxCodePoints(100))))),
      choices_url: v.optional(v.nullable(v.pipe(v.string(), v.url(), v.maxCodePoints(200)))),
      created_at: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      field_name: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      is_editable: v.optional(v.pipe(v.boolean(), v.description('Editable by manager'))),
      is_editable_assignee: v.optional(v.pipe(v.boolean(), v.description('Editable by assignee'))),
      is_persistent: v.optional(
        v.pipe(v.boolean(), v.description('Metadata, that will be copied to on recurrence.')),
      ),
      is_required: v.optional(v.boolean()),
      is_searchable: v.optional(v.boolean()),
      key: v.optional(v.pipe(v.string(), v.regex(/[a-z0-9]+$/), v.maxCodePoints(20))),
      label: v.optional(v.pipe(v.string(), v.maxCodePoints(40))),
      namespace: v.optional(
        v.optional(v.pipe(v.string(), v.regex(/[a-z0-9]+$/), v.maxCodePoints(20)), 'gsmtasks'),
      ),
      ordering: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
      show_in_detail_view: v.optional(v.boolean()),
      show_in_list_view: v.optional(v.boolean()),
      show_in_mobile_app: v.optional(v.boolean()),
      show_in_pod: v.optional(v.boolean()),
      show_when_task_type_assignment: v.optional(v.boolean()),
      show_when_task_type_drop_off: v.optional(v.boolean()),
      show_when_task_type_pick_up: v.optional(v.boolean()),
      updated_at: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      value_type: v.optional(ValueTypeEnumSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
