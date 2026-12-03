import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { MetafieldSchema, PaginatedMetafieldListSchema, ValueTypeEnumSchema } from '../components'

const t = initTRPC.create()

export const metafieldsRouter = t.router({
  getMetafields: t.procedure
    .input(
      v.partial(
        v.object({
          account: v.string(),
          created_at__date: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          created_at__date_or_isnull: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          created_at__gt: v.string(),
          created_at__gt_or_isnull: v.string(),
          created_at__gte: v.string(),
          created_at__gte_or_isnull: v.string(),
          created_at__lt: v.string(),
          created_at__lt_or_isnull: v.string(),
          created_at__lte: v.string(),
          created_at__lte_or_isnull: v.string(),
          cursor: v.pipe(v.number(), v.integer()),
          format: v.picklist(['json', 'xlsx']),
          is_editable: v.string(),
          is_editable_assignee: v.string(),
          is_persistent: v.string(),
          is_required: v.string(),
          is_searchable: v.string(),
          key: v.string(),
          label: v.string(),
          namespace: v.string(),
          ordering: v.string(),
          page_size: v.pipe(v.number(), v.integer()),
          search: v.string(),
          show_in_detail_view: v.string(),
          show_in_list_view: v.string(),
          show_in_mobile_app: v.string(),
          show_in_pod: v.string(),
          show_when_task_type_assignment: v.string(),
          show_when_task_type_drop_off: v.string(),
          show_when_task_type_pick_up: v.string(),
          updated_at__date: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          updated_at__date_or_isnull: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          updated_at__gt: v.string(),
          updated_at__gt_or_isnull: v.string(),
          updated_at__gte: v.string(),
          updated_at__gte_or_isnull: v.string(),
          updated_at__lt: v.string(),
          updated_at__lt_or_isnull: v.string(),
          updated_at__lte: v.string(),
          updated_at__lte_or_isnull: v.string(),
          value_type: v.picklist(['string', 'integer', 'decimal', 'choice']),
        }),
      ),
    )
    .output(PaginatedMetafieldListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMetafields: t.procedure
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
        is_editable_assignee: v.optional(
          v.pipe(v.boolean(), v.description('Editable by assignee')),
        ),
        is_persistent: v.optional(
          v.pipe(v.boolean(), v.description('Metadata, that will be copied to on recurrence.')),
        ),
        is_required: v.optional(v.boolean()),
        is_searchable: v.optional(v.boolean()),
        key: v.pipe(v.string(), v.regex(/[a-z0-9]+$/), v.maxCodePoints(20)),
        label: v.optional(v.pipe(v.string(), v.maxCodePoints(40))),
        namespace: v.optional(
          v.pipe(v.string(), v.regex(/[a-z0-9]+$/), v.maxCodePoints(20)),
          'gsmtasks',
        ),
        ordering: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
        ),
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
    .output(MetafieldSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetafieldsId: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xlsx'])),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(MetafieldSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMetafieldsId: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xlsx'])),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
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
        is_editable_assignee: v.optional(
          v.pipe(v.boolean(), v.description('Editable by assignee')),
        ),
        is_persistent: v.optional(
          v.pipe(v.boolean(), v.description('Metadata, that will be copied to on recurrence.')),
        ),
        is_required: v.optional(v.boolean()),
        is_searchable: v.optional(v.boolean()),
        key: v.pipe(v.string(), v.regex(/[a-z0-9]+$/), v.maxCodePoints(20)),
        label: v.optional(v.pipe(v.string(), v.maxCodePoints(40))),
        namespace: v.optional(
          v.pipe(v.string(), v.regex(/[a-z0-9]+$/), v.maxCodePoints(20)),
          'gsmtasks',
        ),
        ordering: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
        ),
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
    .output(MetafieldSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMetafieldsId: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xlsx'])),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMetafieldsId: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xlsx'])),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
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
        is_editable_assignee: v.optional(
          v.pipe(v.boolean(), v.description('Editable by assignee')),
        ),
        is_persistent: v.optional(
          v.pipe(v.boolean(), v.description('Metadata, that will be copied to on recurrence.')),
        ),
        is_required: v.optional(v.boolean()),
        is_searchable: v.optional(v.boolean()),
        key: v.optional(v.pipe(v.string(), v.regex(/[a-z0-9]+$/), v.maxCodePoints(20))),
        label: v.optional(v.pipe(v.string(), v.maxCodePoints(40))),
        namespace: v.optional(
          v.pipe(v.string(), v.regex(/[a-z0-9]+$/), v.maxCodePoints(20)),
          'gsmtasks',
        ),
        ordering: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
        ),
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
    .output(MetafieldSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
