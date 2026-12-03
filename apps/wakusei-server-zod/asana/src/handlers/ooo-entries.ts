import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      ooo_entry_gid: z.string(),
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      opt_fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'created_by',
                'created_by.name',
                'end_date',
                'start_date',
                'user',
                'user.name',
              ]),
            ),
          ),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ data: OooEntryResponseSchema.exactOptional() }))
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
    z.object({
      ooo_entry_gid: z.string(),
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      opt_fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'created_by',
                'created_by.name',
                'end_date',
                'start_date',
                'user',
                'user.name',
              ]),
            ),
          ),
        )
        .exactOptional(),
      data: OooEntryBaseSchema.exactOptional(),
    }),
  )
  .output(z.object({ data: OooEntryResponseSchema.exactOptional() }))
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
    z.object({
      ooo_entry_gid: z.string(),
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
    }),
  )
  .output(z.object({ data: EmptyResponseSchema.exactOptional() }))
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
    z.object({
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      user: z.string(),
      workspace: z.string(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      offset: z.string().exactOptional(),
      start_date: z.iso.date().exactOptional(),
      end_date: z.iso.date().exactOptional(),
      opt_fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
        )
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.array(OooEntryResponseSchema).exactOptional(),
      next_page: NextPageSchema.exactOptional(),
    }),
  )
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
    z.object({
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      opt_fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'created_by',
                'created_by.name',
                'end_date',
                'start_date',
                'user',
                'user.name',
              ]),
            ),
          ),
        )
        .exactOptional(),
      data: z
        .intersection(
          OooEntryCreateRequestSchema,
          z
            .looseObject({})
            .refine((val) =>
              ['user', 'workspace', 'start_date', 'end_date'].every((key) => key in val),
            ),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ data: OooEntryResponseSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
