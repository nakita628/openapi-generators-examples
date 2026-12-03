import { os } from '@orpc/server'
import * as z from 'zod'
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
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z.string().exactOptional(),
      data: OrganizationExportRequestSchema.exactOptional(),
    }),
  )
  .output(z.object({ data: OrganizationExportCompactSchema.exactOptional() }))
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
    z.object({
      organization_export_gid: z.string(),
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
            z.array(z.string()),
          ),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ data: OrganizationExportCompactSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
