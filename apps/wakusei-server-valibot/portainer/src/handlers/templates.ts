import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
  .input(
    v.object({ repo: v.string(), chart: v.optional(v.string()), useCache: v.optional(v.string()) }),
  )
  .output(v.string())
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
    v.object({
      command: v.string(),
      repo: v.optional(v.string()),
      chart: v.string(),
      version: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
