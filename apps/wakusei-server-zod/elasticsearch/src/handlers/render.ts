import { os } from '@orpc/server'
import * as z from 'zod'
import { TypesIdSchema, TypesScriptSourceSchema } from '../components'

export const getRenderTemplate = os
  .route({
    method: 'GET',
    path: '/_render/template',
    tags: ['search'],
    summary: 'Render a search template',
    description:
      'Render a search template as a search request body.\n\n## Required authorization\n\n* Index privileges: `read`\n',
  })
  .input(
    z.object({
      id: TypesIdSchema.meta({
        description:
          'The ID of the search template to render.\nIf no `source` is specified, this or the `<template-id>` request path parameter is required.\nIf you specify both this parameter and the `<template-id>` parameter, the API uses only `<template-id>`.',
      }).exactOptional(),
      file: z.string().exactOptional(),
      params: z
        .record(z.string(), z.object({}))
        .meta({
          description:
            'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
        })
        .exactOptional(),
      source: TypesScriptSourceSchema.meta({
        description:
          "An inline search template.\nIt supports the same parameters as the search API's request body.\nThese parameters also support Mustache variables.\nIf no `id` or `<templated-id>` is specified, this parameter is required.",
      }).exactOptional(),
    }),
  )
  .output(z.object({ template_output: z.record(z.string(), z.object({})) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRenderTemplate = os
  .route({
    method: 'POST',
    path: '/_render/template',
    tags: ['search'],
    summary: 'Render a search template',
    description:
      'Render a search template as a search request body.\n\n## Required authorization\n\n* Index privileges: `read`\n',
  })
  .input(
    z.object({
      id: TypesIdSchema.meta({
        description:
          'The ID of the search template to render.\nIf no `source` is specified, this or the `<template-id>` request path parameter is required.\nIf you specify both this parameter and the `<template-id>` parameter, the API uses only `<template-id>`.',
      }).exactOptional(),
      file: z.string().exactOptional(),
      params: z
        .record(z.string(), z.object({}))
        .meta({
          description:
            'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
        })
        .exactOptional(),
      source: TypesScriptSourceSchema.meta({
        description:
          "An inline search template.\nIt supports the same parameters as the search API's request body.\nThese parameters also support Mustache variables.\nIf no `id` or `<templated-id>` is specified, this parameter is required.",
      }).exactOptional(),
    }),
  )
  .output(z.object({ template_output: z.record(z.string(), z.object({})) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRenderTemplateId = os
  .route({
    method: 'GET',
    path: '/_render/template/{id}',
    tags: ['search'],
    summary: 'Render a search template',
    description:
      'Render a search template as a search request body.\n\n## Required authorization\n\n* Index privileges: `read`\n',
  })
  .input(
    z.object({
      id: TypesIdSchema,
      file: z.string().exactOptional(),
      params: z
        .record(z.string(), z.object({}))
        .meta({
          description:
            'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
        })
        .exactOptional(),
      source: TypesScriptSourceSchema.meta({
        description:
          "An inline search template.\nIt supports the same parameters as the search API's request body.\nThese parameters also support Mustache variables.\nIf no `id` or `<templated-id>` is specified, this parameter is required.",
      }).exactOptional(),
    }),
  )
  .output(z.object({ template_output: z.record(z.string(), z.object({})) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRenderTemplateId = os
  .route({
    method: 'POST',
    path: '/_render/template/{id}',
    tags: ['search'],
    summary: 'Render a search template',
    description:
      'Render a search template as a search request body.\n\n## Required authorization\n\n* Index privileges: `read`\n',
  })
  .input(
    z.object({
      id: TypesIdSchema,
      file: z.string().exactOptional(),
      params: z
        .record(z.string(), z.object({}))
        .meta({
          description:
            'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
        })
        .exactOptional(),
      source: TypesScriptSourceSchema.meta({
        description:
          "An inline search template.\nIt supports the same parameters as the search API's request body.\nThese parameters also support Mustache variables.\nIf no `id` or `<templated-id>` is specified, this parameter is required.",
      }).exactOptional(),
    }),
  )
  .output(z.object({ template_output: z.record(z.string(), z.object({})) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
