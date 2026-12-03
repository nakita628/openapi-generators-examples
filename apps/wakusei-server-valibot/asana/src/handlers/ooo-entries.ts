import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      ooo_entry_gid: v.string(),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'created_by',
              'created_by.name',
              'end_date',
              'start_date',
              'user',
              'user.name',
            ]),
          ),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: OooEntryResponseSchema })))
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
    v.object({
      ooo_entry_gid: v.string(),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'created_by',
              'created_by.name',
              'end_date',
              'start_date',
              'user',
              'user.name',
            ]),
          ),
        ),
      ),
      data: v.optional(OooEntryBaseSchema),
    }),
  )
  .output(v.partial(v.object({ data: OooEntryResponseSchema })))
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
    v.object({
      ooo_entry_gid: v.string(),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: EmptyResponseSchema })))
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
    v.object({
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      user: v.string(),
      workspace: v.string(),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
      offset: v.optional(v.string()),
      start_date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      end_date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'created_by',
              'created_by.name',
              'end_date',
              'offset',
              'path',
              'start_date',
              'uri',
              'user',
              'user.name',
            ]),
          ),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: v.array(OooEntryResponseSchema), next_page: NextPageSchema })))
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
    v.object({
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'created_by',
              'created_by.name',
              'end_date',
              'start_date',
              'user',
              'user.name',
            ]),
          ),
        ),
      ),
      data: v.optional(
        v.intersect([
          OooEntryCreateRequestSchema,
          v.pipe(
            v.looseObject({}),
            v.check((input) =>
              ['user', 'workspace', 'start_date', 'end_date'].every((key) => key in input),
            ),
          ),
        ]),
      ),
    }),
  )
  .output(v.partial(v.object({ data: OooEntryResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
