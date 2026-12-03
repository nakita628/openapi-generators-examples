import { os } from '@orpc/server'
import { type } from 'arktype'
import { TemplatesFileResponseSchema, TemplatesListResponseSchema } from '../components'

export const getTemplates = os
  .route({
    method: 'GET',
    path: '/templates',
    tags: ['templates'],
    summary: 'List available templates',
    description: 'List available templates.\n**Access policy**: authenticated',
    successDescription: 'Success',
  })
  .output(TemplatesListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTemplatesIdFile = os
  .route({
    method: 'POST',
    path: '/templates/{id}/file',
    tags: ['templates'],
    summary: "Get a template's file",
    description: "Get a template's file\n**Access policy**: authenticated",
    successDescription: 'Success',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(TemplatesFileResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTemplatesHelm = os
  .route({
    method: 'GET',
    path: '/templates/helm',
    tags: ['helm'],
    summary: 'Search Helm Charts',
    description: '**Access policy**: authenticated',
    successDescription: 'Success',
  })
  .input(type({ repo: type('string'), 'chart?': type('string'), 'useCache?': type('string') }))
  .output(type('string'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTemplatesHelmCommand = os
  .route({
    method: 'GET',
    path: '/templates/helm/{command}',
    tags: ['helm'],
    summary: 'Show Helm Chart Information',
    description:
      '**Access policy**: authenticated\n`repo` may be omitted when `chart` is a self-contained "oci://host/path" reference.',
    successDescription: 'Success',
  })
  .input(
    type({
      command: type('string'),
      'repo?': type('string'),
      chart: type('string'),
      'version?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
