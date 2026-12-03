import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'id?': TypesIdSchema.describe(
        'The ID of the search template to render.\nIf no `source` is specified, this or the `<template-id>` request path parameter is required.\nIf you specify both this parameter and the `<template-id>` parameter, the API uses only `<template-id>`.',
      ),
      'file?': 'string',
      'params?': type({ '[string]': type({}) }).describe(
        'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
      ),
      'source?': TypesScriptSourceSchema.describe(
        "An inline search template.\nIt supports the same parameters as the search API's request body.\nThese parameters also support Mustache variables.\nIf no `id` or `<templated-id>` is specified, this parameter is required.",
      ),
    }),
  )
  .output(type({ template_output: type({ '[string]': type({}) }) }))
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
    type({
      'id?': TypesIdSchema.describe(
        'The ID of the search template to render.\nIf no `source` is specified, this or the `<template-id>` request path parameter is required.\nIf you specify both this parameter and the `<template-id>` parameter, the API uses only `<template-id>`.',
      ),
      'file?': 'string',
      'params?': type({ '[string]': type({}) }).describe(
        'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
      ),
      'source?': TypesScriptSourceSchema.describe(
        "An inline search template.\nIt supports the same parameters as the search API's request body.\nThese parameters also support Mustache variables.\nIf no `id` or `<templated-id>` is specified, this parameter is required.",
      ),
    }),
  )
  .output(type({ template_output: type({ '[string]': type({}) }) }))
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
    type({
      id: TypesIdSchema,
      'file?': type('string'),
      'params?': type({ '[string]': type({}) }).describe(
        'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
      ),
      'source?': TypesScriptSourceSchema.describe(
        "An inline search template.\nIt supports the same parameters as the search API's request body.\nThese parameters also support Mustache variables.\nIf no `id` or `<templated-id>` is specified, this parameter is required.",
      ),
    }),
  )
  .output(type({ template_output: type({ '[string]': type({}) }) }))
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
    type({
      id: TypesIdSchema,
      'file?': type('string'),
      'params?': type({ '[string]': type({}) }).describe(
        'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
      ),
      'source?': TypesScriptSourceSchema.describe(
        "An inline search template.\nIt supports the same parameters as the search API's request body.\nThese parameters also support Mustache variables.\nIf no `id` or `<templated-id>` is specified, this parameter is required.",
      ),
    }),
  )
  .output(type({ template_output: type({ '[string]': type({}) }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
