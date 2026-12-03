import { os } from '@orpc/server'
import { type } from 'arktype'
import { BlankEnumSchema, NullEnumSchema, SourceEnumSchema } from '../components'

export const getDocuments = os
  .route({ method: 'GET', path: '/documents/', tags: ['documents'] })
  .input(
    type({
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
      'created_by?': type('string.uuid'),
      'created_by__in?': type('string'),
      'cursor?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filename?': type('string'),
      'filename__icontains?': type('string'),
      'filename__iexact?': type('string'),
      'filename__iregex?': type('string'),
      'filename__istartswith?': type('string'),
      'filename__search?': type('string'),
      'format?': type("'json' | 'xlsx'"),
      'mimetype?': type('string'),
      'order?': type('string'),
      'ordering?': type('string'),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': type('string'),
      'source?': type("'web' | 'mobile' | 'integration'"),
      'task?': type('string'),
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
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDocuments = os
  .route({ method: 'POST', path: '/documents/', tags: ['documents'], successStatus: 201 })
  .input(
    type({
      'format?': type("'json' | 'xlsx'"),
      'account?': type('string.url'),
      created_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      created_by: type('string.url'),
      'description?': type('string'),
      'external_id?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
      ).or('null'),
      file: type('string.url'),
      file_name: type('string'),
      'file_upload?': type('string.url | null'),
      id: type('string.uuid'),
      mimetype: type('string'),
      'order?': type('string.url | null'),
      'source?': type(type(type(SourceEnumSchema).or(BlankEnumSchema)).or(NullEnumSchema)).or(
        'null',
      ),
      'task?': type('string.url | null'),
      thumbnail: type('string.url'),
      updated_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      url: type('string.url'),
      'visible_to_client?': type('boolean'),
      'visible_to_worker?': type('boolean'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDocumentsBatchDelete = os
  .route({
    method: 'POST',
    path: '/documents/batch_delete/',
    tags: ['documents'],
    description: 'Available from version 2.4.2',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    type({
      'format?': type("'json' | 'xlsx'"),
      account: type('string.url'),
      documents: type('string.url[]'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDocumentsId = os
  .route({ method: 'GET', path: '/documents/{id}/', tags: ['documents'] })
  .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xlsx'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDocumentsId = os
  .route({
    method: 'DELETE',
    path: '/documents/{id}/',
    tags: ['documents'],
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xlsx'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
