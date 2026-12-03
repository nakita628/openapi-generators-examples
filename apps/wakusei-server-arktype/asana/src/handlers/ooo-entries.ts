import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  EmptyResponseSchema,
  NextPageSchema,
  OooEntryBaseSchema,
  OooEntryCreateRequestSchema,
  OooEntryResponseSchema,
} from '../components'

export const getOooEntriesOooEntryGid = os
  .route({
    method: 'GET',
    path: '/ooo_entries/{ooo_entry_gid}',
    tags: ['Ooo entries'],
    summary: 'Get an OOO entry',
    description:
      '<b>Required scope: </b><code>ooo_entries:read</code>\n\nReturns the complete OOO entry record for a single OOO entry.',
    successDescription: 'Successfully retrieved the record for a single OOO entry.',
  })
  .input(
    type({
      ooo_entry_gid: type('string'),
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'created_by' | 'created_by.name' | 'end_date' | 'start_date' | 'user' | 'user.name'",
          ).array(),
        ),
      ),
    }),
  )
  .output(type({ 'data?': OooEntryResponseSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOooEntriesOooEntryGid = os
  .route({
    method: 'PUT',
    path: '/ooo_entries/{ooo_entry_gid}',
    tags: ['Ooo entries'],
    summary: 'Update an OOO entry',
    description:
      '<b>Required scope: </b><code>ooo_entries:write</code>\n\nAn existing OOO entry can be updated by making a PUT request on the URL for\nthat OOO entry. Only the fields provided in the `data` block will be updated;\nany unspecified fields will remain unchanged.\n\nReturns the complete updated OOO entry record.',
    successDescription: 'Successfully updated the OOO entry.',
  })
  .input(
    type({
      ooo_entry_gid: type('string'),
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'created_by' | 'created_by.name' | 'end_date' | 'start_date' | 'user' | 'user.name'",
          ).array(),
        ),
      ),
      'data?': OooEntryBaseSchema,
    }),
  )
  .output(type({ 'data?': OooEntryResponseSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOooEntriesOooEntryGid = os
  .route({
    method: 'DELETE',
    path: '/ooo_entries/{ooo_entry_gid}',
    tags: ['Ooo entries'],
    summary: 'Delete an OOO entry',
    description:
      '<b>Required scope: </b><code>ooo_entries:delete</code>\n\nA specific, existing OOO entry can be deleted by making a DELETE request on the URL for that OOO entry.\n\nReturns an empty data record.',
    successDescription: 'Successfully deleted the specified OOO entry.',
  })
  .input(
    type({
      ooo_entry_gid: type('string'),
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
    }),
  )
  .output(type({ 'data?': EmptyResponseSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOooEntries = os
  .route({
    method: 'GET',
    path: '/ooo_entries',
    tags: ['Ooo entries'],
    summary: 'Get OOO entries for a user',
    description:
      '<b>Required scope: </b><code>ooo_entries:read</code>\n\nReturns a list of OOO entries for the specified user.',
    successDescription: 'Successfully retrieved the requested OOO entries.',
  })
  .input(
    type({
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      user: type('string'),
      workspace: type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': type('string'),
      'start_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'end_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'created_by' | 'created_by.name' | 'end_date' | 'offset' | 'path' | 'start_date' | 'uri' | 'user' | 'user.name'",
          ).array(),
        ),
      ),
    }),
  )
  .output(type({ 'data?': type(OooEntryResponseSchema).array(), 'next_page?': NextPageSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOooEntries = os
  .route({
    method: 'POST',
    path: '/ooo_entries',
    tags: ['Ooo entries'],
    summary: 'Create an OOO entry',
    description:
      '<b>Required scope: </b><code>ooo_entries:write</code>\n\nCreates a new OOO entry.\n\nReturns the full record of the newly created OOO entry.',
    successStatus: 201,
    successDescription: 'Successfully created a new OOO entry.',
  })
  .input(
    type({
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'created_by' | 'created_by.name' | 'end_date' | 'start_date' | 'user' | 'user.name'",
          ).array(),
        ),
      ),
      'data?': type(OooEntryCreateRequestSchema).and(
        type({ user: 'unknown', workspace: 'unknown', start_date: 'unknown', end_date: 'unknown' }),
      ),
    }),
  )
  .output(type({ 'data?': OooEntryResponseSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
