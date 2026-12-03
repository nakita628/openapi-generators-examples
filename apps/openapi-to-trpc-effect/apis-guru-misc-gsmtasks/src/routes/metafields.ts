import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { MetafieldSchema, PaginatedMetafieldListSchema, ValueTypeEnumSchema } from '../components'

const t = initTRPC.create()

export const metafieldsRouter = t.router({
  getMetafields: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account: Schema.optionalKey(Schema.String),
          created_at__date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          created_at__date_or_isnull: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          created_at__gt: Schema.optionalKey(Schema.String),
          created_at__gt_or_isnull: Schema.optionalKey(Schema.String),
          created_at__gte: Schema.optionalKey(Schema.String),
          created_at__gte_or_isnull: Schema.optionalKey(Schema.String),
          created_at__lt: Schema.optionalKey(Schema.String),
          created_at__lt_or_isnull: Schema.optionalKey(Schema.String),
          created_at__lte: Schema.optionalKey(Schema.String),
          created_at__lte_or_isnull: Schema.optionalKey(Schema.String),
          cursor: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          format: Schema.optionalKey(Schema.Literals(['json', 'xlsx'])),
          is_editable: Schema.optionalKey(Schema.String),
          is_editable_assignee: Schema.optionalKey(Schema.String),
          is_persistent: Schema.optionalKey(Schema.String),
          is_required: Schema.optionalKey(Schema.String),
          is_searchable: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          label: Schema.optionalKey(Schema.String),
          namespace: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
          show_in_detail_view: Schema.optionalKey(Schema.String),
          show_in_list_view: Schema.optionalKey(Schema.String),
          show_in_mobile_app: Schema.optionalKey(Schema.String),
          show_in_pod: Schema.optionalKey(Schema.String),
          show_when_task_type_assignment: Schema.optionalKey(Schema.String),
          show_when_task_type_drop_off: Schema.optionalKey(Schema.String),
          show_when_task_type_pick_up: Schema.optionalKey(Schema.String),
          updated_at__date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          updated_at__date_or_isnull: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          updated_at__gt: Schema.optionalKey(Schema.String),
          updated_at__gt_or_isnull: Schema.optionalKey(Schema.String),
          updated_at__gte: Schema.optionalKey(Schema.String),
          updated_at__gte_or_isnull: Schema.optionalKey(Schema.String),
          updated_at__lt: Schema.optionalKey(Schema.String),
          updated_at__lt_or_isnull: Schema.optionalKey(Schema.String),
          updated_at__lte: Schema.optionalKey(Schema.String),
          updated_at__lte_or_isnull: Schema.optionalKey(Schema.String),
          value_type: Schema.optionalKey(
            Schema.Literals(['string', 'integer', 'decimal', 'choice']),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedMetafieldListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMetafields: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'xlsx'])),
          account: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          choices: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 100, {
                    expected: 'a string of at most 100 characters',
                  }),
                ),
              ),
            ),
          ),
          choices_url: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => URL.canParse(input)),
                Schema.makeFilter((input) => [...input].length <= 200, {
                  expected: 'a string of at most 200 characters',
                }),
              ),
            ),
          ),
          created_at: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ readOnly: true }),
          field_name: Schema.String.annotate({ readOnly: true }),
          id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
          is_editable: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Editable by manager' }),
          ),
          is_editable_assignee: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Editable by assignee' }),
          ),
          is_persistent: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Metadata, that will be copied to on recurrence.',
            }),
          ),
          is_required: Schema.optionalKey(Schema.Boolean),
          is_searchable: Schema.optionalKey(Schema.Boolean),
          key: Schema.String.check(
            Schema.isPattern(/[a-z0-9]+$/),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
          label: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 40, {
                expected: 'a string of at most 40 characters',
              }),
            ),
          ),
          namespace: Schema.String.check(
            Schema.isPattern(/[a-z0-9]+$/),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ).pipe(Schema.withDecodingDefault(Effect.succeed('gsmtasks'))),
          ordering: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ),
          show_in_detail_view: Schema.optionalKey(Schema.Boolean),
          show_in_list_view: Schema.optionalKey(Schema.Boolean),
          show_in_mobile_app: Schema.optionalKey(Schema.Boolean),
          show_in_pod: Schema.optionalKey(Schema.Boolean),
          show_when_task_type_assignment: Schema.optionalKey(Schema.Boolean),
          show_when_task_type_drop_off: Schema.optionalKey(Schema.Boolean),
          show_when_task_type_pick_up: Schema.optionalKey(Schema.Boolean),
          updated_at: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ readOnly: true }),
          url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
            readOnly: true,
          }),
          value_type: Schema.optionalKey(ValueTypeEnumSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MetafieldSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetafieldsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'xlsx'])),
          id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MetafieldSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMetafieldsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'xlsx'])),
          id: Schema.String.check(Schema.isUUID()),
          account: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          choices: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 100, {
                    expected: 'a string of at most 100 characters',
                  }),
                ),
              ),
            ),
          ),
          choices_url: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => URL.canParse(input)),
                Schema.makeFilter((input) => [...input].length <= 200, {
                  expected: 'a string of at most 200 characters',
                }),
              ),
            ),
          ),
          created_at: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ readOnly: true }),
          field_name: Schema.String.annotate({ readOnly: true }),
          is_editable: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Editable by manager' }),
          ),
          is_editable_assignee: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Editable by assignee' }),
          ),
          is_persistent: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Metadata, that will be copied to on recurrence.',
            }),
          ),
          is_required: Schema.optionalKey(Schema.Boolean),
          is_searchable: Schema.optionalKey(Schema.Boolean),
          key: Schema.String.check(
            Schema.isPattern(/[a-z0-9]+$/),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
          label: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 40, {
                expected: 'a string of at most 40 characters',
              }),
            ),
          ),
          namespace: Schema.String.check(
            Schema.isPattern(/[a-z0-9]+$/),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ).pipe(Schema.withDecodingDefault(Effect.succeed('gsmtasks'))),
          ordering: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ),
          show_in_detail_view: Schema.optionalKey(Schema.Boolean),
          show_in_list_view: Schema.optionalKey(Schema.Boolean),
          show_in_mobile_app: Schema.optionalKey(Schema.Boolean),
          show_in_pod: Schema.optionalKey(Schema.Boolean),
          show_when_task_type_assignment: Schema.optionalKey(Schema.Boolean),
          show_when_task_type_drop_off: Schema.optionalKey(Schema.Boolean),
          show_when_task_type_pick_up: Schema.optionalKey(Schema.Boolean),
          updated_at: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ readOnly: true }),
          url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
            readOnly: true,
          }),
          value_type: Schema.optionalKey(ValueTypeEnumSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MetafieldSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMetafieldsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'xlsx'])),
          id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMetafieldsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'xlsx'])),
          id: Schema.String.check(Schema.isUUID()),
          account: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
          choices: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 100, {
                    expected: 'a string of at most 100 characters',
                  }),
                ),
              ),
            ),
          ),
          choices_url: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => URL.canParse(input)),
                Schema.makeFilter((input) => [...input].length <= 200, {
                  expected: 'a string of at most 200 characters',
                }),
              ),
            ),
          ),
          created_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ readOnly: true }),
          ),
          field_name: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          is_editable: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Editable by manager' }),
          ),
          is_editable_assignee: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Editable by assignee' }),
          ),
          is_persistent: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Metadata, that will be copied to on recurrence.',
            }),
          ),
          is_required: Schema.optionalKey(Schema.Boolean),
          is_searchable: Schema.optionalKey(Schema.Boolean),
          key: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[a-z0-9]+$/),
              Schema.makeFilter((input) => [...input].length <= 20, {
                expected: 'a string of at most 20 characters',
              }),
            ),
          ),
          label: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 40, {
                expected: 'a string of at most 40 characters',
              }),
            ),
          ),
          namespace: Schema.String.check(
            Schema.isPattern(/[a-z0-9]+$/),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ).pipe(Schema.withDecodingDefault(Effect.succeed('gsmtasks'))),
          ordering: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ),
          show_in_detail_view: Schema.optionalKey(Schema.Boolean),
          show_in_list_view: Schema.optionalKey(Schema.Boolean),
          show_in_mobile_app: Schema.optionalKey(Schema.Boolean),
          show_in_pod: Schema.optionalKey(Schema.Boolean),
          show_when_task_type_assignment: Schema.optionalKey(Schema.Boolean),
          show_when_task_type_drop_off: Schema.optionalKey(Schema.Boolean),
          show_when_task_type_pick_up: Schema.optionalKey(Schema.Boolean),
          updated_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ readOnly: true }),
          ),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
          value_type: Schema.optionalKey(ValueTypeEnumSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MetafieldSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
