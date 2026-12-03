import { os } from '@orpc/server'
import { type } from 'arktype'
import { ValueTypeEnumSchema } from '../components'

export const getMetafields = os
  .route({ method: 'GET', path: '/metafields/', tags: ['metafields'] })
  .input(
    type({
      'account?': type('string'),
      'created_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__gt?': type('string'),
      'created_at__gt_or_isnull?': type('string'),
      'created_at__gte?': type('string'),
      'created_at__gte_or_isnull?': type('string'),
      'created_at__lt?': type('string'),
      'created_at__lt_or_isnull?': type('string'),
      'created_at__lte?': type('string'),
      'created_at__lte_or_isnull?': type('string'),
      'cursor?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'format?': type("'json' | 'xlsx'"),
      'is_editable?': type('string'),
      'is_editable_assignee?': type('string'),
      'is_persistent?': type('string'),
      'is_required?': type('string'),
      'is_searchable?': type('string'),
      'key?': type('string'),
      'label?': type('string'),
      'namespace?': type('string'),
      'ordering?': type('string'),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': type('string'),
      'show_in_detail_view?': type('string'),
      'show_in_list_view?': type('string'),
      'show_in_mobile_app?': type('string'),
      'show_in_pod?': type('string'),
      'show_when_task_type_assignment?': type('string'),
      'show_when_task_type_drop_off?': type('string'),
      'show_when_task_type_pick_up?': type('string'),
      'updated_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__gt?': type('string'),
      'updated_at__gt_or_isnull?': type('string'),
      'updated_at__gte?': type('string'),
      'updated_at__gte_or_isnull?': type('string'),
      'updated_at__lt?': type('string'),
      'updated_at__lt_or_isnull?': type('string'),
      'updated_at__lte?': type('string'),
      'updated_at__lte_or_isnull?': type('string'),
      'value_type?': type("'string' | 'integer' | 'decimal' | 'choice'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMetafields = os
  .route({ method: 'POST', path: '/metafields/', tags: ['metafields'], successStatus: 201 })
  .input(
    type({
      'format?': type("'json' | 'xlsx'"),
      account: type('string.url'),
      'choices?': type(
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
        ).array(),
      ).or('null'),
      'choices_url?': type(
        type('string.url').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
      ).or('null'),
      created_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      field_name: type('string'),
      id: type('string.uuid'),
      'is_editable?': type('boolean').describe('Editable by manager'),
      'is_editable_assignee?': type('boolean').describe('Editable by assignee'),
      'is_persistent?': type('boolean').describe('Metadata, that will be copied to on recurrence.'),
      'is_required?': type('boolean'),
      'is_searchable?': type('boolean'),
      key: type('string')
        .and(/[a-z0-9]+$/)
        .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
      'label?': type('string').narrow(
        (data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'),
      ),
      'namespace?': type('string')
        .and(/[a-z0-9]+$/)
        .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
      'ordering?': type('number.integer >= 0 & number.integer <= 2147483647'),
      'show_in_detail_view?': type('boolean'),
      'show_in_list_view?': type('boolean'),
      'show_in_mobile_app?': type('boolean'),
      'show_in_pod?': type('boolean'),
      'show_when_task_type_assignment?': type('boolean'),
      'show_when_task_type_drop_off?': type('boolean'),
      'show_when_task_type_pick_up?': type('boolean'),
      updated_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      url: type('string.url'),
      'value_type?': ValueTypeEnumSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMetafieldsId = os
  .route({ method: 'GET', path: '/metafields/{id}/', tags: ['metafields'] })
  .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xlsx'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMetafieldsId = os
  .route({ method: 'PUT', path: '/metafields/{id}/', tags: ['metafields'] })
  .input(
    type({
      id: type('string.uuid'),
      'format?': type("'json' | 'xlsx'"),
      account: type('string.url'),
      'choices?': type(
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
        ).array(),
      ).or('null'),
      'choices_url?': type(
        type('string.url').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
      ).or('null'),
      created_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      field_name: type('string'),
      'is_editable?': type('boolean').describe('Editable by manager'),
      'is_editable_assignee?': type('boolean').describe('Editable by assignee'),
      'is_persistent?': type('boolean').describe('Metadata, that will be copied to on recurrence.'),
      'is_required?': type('boolean'),
      'is_searchable?': type('boolean'),
      key: type('string')
        .and(/[a-z0-9]+$/)
        .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
      'label?': type('string').narrow(
        (data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'),
      ),
      'namespace?': type('string')
        .and(/[a-z0-9]+$/)
        .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
      'ordering?': type('number.integer >= 0 & number.integer <= 2147483647'),
      'show_in_detail_view?': type('boolean'),
      'show_in_list_view?': type('boolean'),
      'show_in_mobile_app?': type('boolean'),
      'show_in_pod?': type('boolean'),
      'show_when_task_type_assignment?': type('boolean'),
      'show_when_task_type_drop_off?': type('boolean'),
      'show_when_task_type_pick_up?': type('boolean'),
      updated_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      url: type('string.url'),
      'value_type?': ValueTypeEnumSchema,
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
  .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xlsx'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchMetafieldsId = os
  .route({ method: 'PATCH', path: '/metafields/{id}/', tags: ['metafields'] })
  .input(
    type({
      id: type('string.uuid'),
      'format?': type("'json' | 'xlsx'"),
      'account?': type('string.url'),
      'choices?': type(
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
        ).array(),
      ).or('null'),
      'choices_url?': type(
        type('string.url').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
      ).or('null'),
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'field_name?': type('string'),
      'is_editable?': type('boolean').describe('Editable by manager'),
      'is_editable_assignee?': type('boolean').describe('Editable by assignee'),
      'is_persistent?': type('boolean').describe('Metadata, that will be copied to on recurrence.'),
      'is_required?': type('boolean'),
      'is_searchable?': type('boolean'),
      'key?': type('string')
        .and(/[a-z0-9]+$/)
        .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
      'label?': type('string').narrow(
        (data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'),
      ),
      'namespace?': type('string')
        .and(/[a-z0-9]+$/)
        .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
      'ordering?': type('number.integer >= 0 & number.integer <= 2147483647'),
      'show_in_detail_view?': type('boolean'),
      'show_in_list_view?': type('boolean'),
      'show_in_mobile_app?': type('boolean'),
      'show_in_pod?': type('boolean'),
      'show_when_task_type_assignment?': type('boolean'),
      'show_when_task_type_drop_off?': type('boolean'),
      'show_when_task_type_pick_up?': type('boolean'),
      'updated_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'url?': type('string.url'),
      'value_type?': ValueTypeEnumSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
