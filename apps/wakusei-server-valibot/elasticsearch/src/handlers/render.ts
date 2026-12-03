import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.partial(
      v.object({
        id: v.pipe(
          TypesIdSchema,
          v.description(
            'The ID of the search template to render.\nIf no `source` is specified, this or the `<template-id>` request path parameter is required.\nIf you specify both this parameter and the `<template-id>` parameter, the API uses only `<template-id>`.',
          ),
        ),
        file: v.string(),
        params: v.pipe(
          v.record(v.string(), v.object({})),
          v.description(
            'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
          ),
        ),
        source: v.pipe(
          TypesScriptSourceSchema,
          v.description(
            "An inline search template.\nIt supports the same parameters as the search API's request body.\nThese parameters also support Mustache variables.\nIf no `id` or `<templated-id>` is specified, this parameter is required.",
          ),
        ),
      }),
    ),
  )
  .output(v.object({ template_output: v.record(v.string(), v.object({})) }))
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
    v.partial(
      v.object({
        id: v.pipe(
          TypesIdSchema,
          v.description(
            'The ID of the search template to render.\nIf no `source` is specified, this or the `<template-id>` request path parameter is required.\nIf you specify both this parameter and the `<template-id>` parameter, the API uses only `<template-id>`.',
          ),
        ),
        file: v.string(),
        params: v.pipe(
          v.record(v.string(), v.object({})),
          v.description(
            'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
          ),
        ),
        source: v.pipe(
          TypesScriptSourceSchema,
          v.description(
            "An inline search template.\nIt supports the same parameters as the search API's request body.\nThese parameters also support Mustache variables.\nIf no `id` or `<templated-id>` is specified, this parameter is required.",
          ),
        ),
      }),
    ),
  )
  .output(v.object({ template_output: v.record(v.string(), v.object({})) }))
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
    v.object({
      id: TypesIdSchema,
      file: v.optional(v.string()),
      params: v.optional(
        v.pipe(
          v.record(v.string(), v.object({})),
          v.description(
            'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
          ),
        ),
      ),
      source: v.optional(
        v.pipe(
          TypesScriptSourceSchema,
          v.description(
            "An inline search template.\nIt supports the same parameters as the search API's request body.\nThese parameters also support Mustache variables.\nIf no `id` or `<templated-id>` is specified, this parameter is required.",
          ),
        ),
      ),
    }),
  )
  .output(v.object({ template_output: v.record(v.string(), v.object({})) }))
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
    v.object({
      id: TypesIdSchema,
      file: v.optional(v.string()),
      params: v.optional(
        v.pipe(
          v.record(v.string(), v.object({})),
          v.description(
            'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
          ),
        ),
      ),
      source: v.optional(
        v.pipe(
          TypesScriptSourceSchema,
          v.description(
            "An inline search template.\nIt supports the same parameters as the search API's request body.\nThese parameters also support Mustache variables.\nIf no `id` or `<templated-id>` is specified, this parameter is required.",
          ),
        ),
      ),
    }),
  )
  .output(v.object({ template_output: v.record(v.string(), v.object({})) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
