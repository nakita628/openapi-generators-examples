import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      repo: z.string(),
      chart: z.string().exactOptional(),
      useCache: z.string().exactOptional(),
    }),
  )
  .output(z.string())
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
    z.object({
      command: z.string(),
      repo: z.string().exactOptional(),
      chart: z.string(),
      version: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
