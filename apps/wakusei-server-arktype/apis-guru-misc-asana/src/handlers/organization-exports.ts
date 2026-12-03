import { os } from '@orpc/server'
import { type } from 'arktype'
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
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string'),
      'data?': OrganizationExportRequestSchema,
    }),
  )
  .output(type({ 'data?': OrganizationExportCompactSchema }))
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
    type({
      organization_export_gid: type('string'),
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
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type({ 'data?': OrganizationExportCompactSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
