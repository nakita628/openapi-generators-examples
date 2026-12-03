import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AuditRecordResponseSchemaSchema,
  IpAllowListSchema,
  IpAllowListUpdateSchema,
} from '../components'

export const getIpAllowLists = os
  .route({
    method: 'GET',
    path: '/ip_allow_lists',
    tags: ['IP Allow Lists'],
    summary: 'List IP allow lists',
    description:
      'Return all IP allow lists for the account.\n\nOnly Account Owners, Global Admins, and Account API Keys can call this endpoint.\n\nScoped OAuth requires: `ip_allow_lists.read`\n',
    successDescription: 'IP allow lists retrieved successfully.',
  })
  .output(v.object({ ip_allow_lists: v.pipe(v.array(IpAllowListSchema), v.maxLength(1)) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIpAllowLists = os
  .route({
    method: 'POST',
    path: '/ip_allow_lists',
    tags: ['IP Allow Lists'],
    summary: 'Create an IP allow list',
    description:
      "Create the account's IP allow list.\n\n`targets` is required. A `400` is returned when `targets` is missing or empty, contains duplicates, or contains a value other than `web` or `mobile`.\n\nOnly Account Owners, Global Admins, and Account API Keys can call this endpoint.\n\nScoped OAuth requires: `ip_allow_lists.write`\n",
    successStatus: 201,
    successDescription: 'IP allow list created.',
  })
  .input(v.object({ ip_allow_list: IpAllowListSchema }))
  .output(v.object({ ip_allow_list: IpAllowListSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpAllowListsId = os
  .route({
    method: 'GET',
    path: '/ip_allow_lists/{id}',
    tags: ['IP Allow Lists'],
    summary: 'Get an IP allow list',
    description:
      'Return the IP allow list with the given `id`.\n\nOnly Account Owners, Global Admins, and Account API Keys can call this endpoint.\n\nScoped OAuth requires: `ip_allow_lists.read`\n',
    successDescription: 'IP allow list retrieved successfully.',
  })
  .input(v.object({ id: v.string() }))
  .output(v.object({ ip_allow_list: IpAllowListSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIpAllowListsId = os
  .route({
    method: 'PUT',
    path: '/ip_allow_lists/{id}',
    tags: ['IP Allow Lists'],
    summary: 'Update an IP allow list',
    description:
      'Update the IP allow list with the given `id`. Updates are applied per field: any field omitted from the request body is left unchanged, and a provided `cidr_entries` or `targets` array fully replaces the existing one.\n\nA `400` is returned when `targets` is empty, contains duplicates, or contains a value other than `web` or `mobile`.\n\nOnly Account Owners, Global Admins, and Account API Keys can call this endpoint.\n\nScoped OAuth requires: `ip_allow_lists.write`\n',
    successDescription: 'IP allow list updated successfully.',
  })
  .input(v.object({ id: v.string(), ip_allow_list: IpAllowListUpdateSchema }))
  .output(v.object({ ip_allow_list: IpAllowListSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIpAllowListsId = os
  .route({
    method: 'DELETE',
    path: '/ip_allow_lists/{id}',
    tags: ['IP Allow Lists'],
    summary: 'Delete an IP allow list',
    description:
      'Delete the IP allow list with the given `id`. Subsequent `GET` and `PUT` requests for the same `id` will return `404`. The list is no longer enforced once deleted.\n\nOnly Account Owners, Global Admins, and Account API Keys can call this endpoint.\n\nScoped OAuth requires: `ip_allow_lists.write`\n',
    successStatus: 204,
    successDescription: 'IP allow list deleted successfully. No response body.',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpAllowListsIdAuditRecords = os
  .route({
    method: 'GET',
    path: '/ip_allow_lists/{id}/audit/records',
    tags: ['IP Allow Lists'],
    summary: 'List audit records for an IP allow list',
    description:
      'The response will include audit records with changes that are made to the given IP allow list.\n\nThe returned records are sorted by the `execution_time` from newest to oldest.\n\nSee [`Cursor-based pagination`](https://developer.pagerduty.com/docs/rest-api-v2/pagination/) for instructions on how to paginate through the result set.\n\nFor more information see the [Audit API Document](https://developer.pagerduty.com/docs/rest-api-v2/audit-records-api/).\n\nScoped OAuth requires: `audit_records.read`\n',
    successDescription: 'Records matching the query criteria.',
  })
  .input(
    v.object({
      id: v.string(),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      cursor: v.optional(v.string()),
      since: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      until: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  )
  .output(AuditRecordResponseSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
