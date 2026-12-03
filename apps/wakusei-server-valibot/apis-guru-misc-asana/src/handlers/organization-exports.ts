import { os } from '@orpc/server'
import * as v from 'valibot'
import { OrganizationExportCompactSchema, OrganizationExportRequestSchema } from '../components'

export const postOrganizationExports = os
  .route({
    method: 'POST',
    path: '/organization_exports',
    tags: ['Organization exports'],
    summary: 'Create an organization export request',
    description:
      'This method creates a request to export an Organization. Asana will complete the export at some point after you create the request.',
    successStatus: 201,
    successDescription: 'Successfully created organization export request.',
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
          v.array(v.string()),
        ),
      ),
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
      offset: v.optional(v.string()),
      data: v.optional(OrganizationExportRequestSchema),
    }),
  )
  .output(v.partial(v.object({ data: OrganizationExportCompactSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationExportsOrganizationExportGid = os
  .route({
    method: 'GET',
    path: '/organization_exports/{organization_export_gid}',
    tags: ['Organization exports'],
    summary: 'Get details on an org export request',
    description: 'Returns details of a previously-requested Organization export.',
    successDescription: 'Successfully retrieved organization export object.',
  })
  .input(
    v.object({
      organization_export_gid: v.string(),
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
          v.array(v.string()),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: OrganizationExportCompactSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
