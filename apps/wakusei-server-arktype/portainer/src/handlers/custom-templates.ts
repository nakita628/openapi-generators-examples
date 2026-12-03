import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CustomtemplatesCustomTemplateFromFileContentPayloadSchema,
  CustomtemplatesCustomTemplateFromGitRepositoryPayloadSchema,
  CustomtemplatesFileResponseSchema,
  PortainerCustomTemplatePlatformSchema,
  PortainerCustomTemplateSchema,
  PortainerCustomTemplateVariableDefinitionSchema,
  PortainerStackTypeSchema,
} from '../components'

export const getCustomTemplates = os
  .route({
    method: 'GET',
    path: '/custom_templates',
    tags: ['custom_templates'],
    summary: 'List available custom templates',
    description: 'List available custom templates.\n**Access policy**: authenticated',
    successDescription: 'Success',
  })
  .input(
    type({
      type: type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('1 | 2 | 3'),
          ).array(),
        ),
      ),
      'edge?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type(PortainerCustomTemplateSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCustomTemplatesId = os
  .route({
    method: 'GET',
    path: '/custom_templates/{id}',
    tags: ['custom_templates'],
    summary: 'Inspect a custom template',
    description: 'Retrieve details about a template.\n**Access policy**: authenticated',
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
  .output(PortainerCustomTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCustomTemplatesId = os
  .route({
    method: 'PUT',
    path: '/custom_templates/{id}',
    tags: ['custom_templates'],
    summary: 'Update a template',
    description: 'Update a template.\n**Access policy**: authenticated',
    successDescription: 'Success',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'ComposeFilePathInRepository?': type('string').describe(
        'Path to the Stack file inside the Git repository',
      ),
      Description: type('string').describe('Description of the template'),
      'EdgeTemplate?': type('boolean').describe(
        'EdgeTemplate indicates if this template purpose for Edge Stack',
      ),
      FileContent: type('string').describe('Content of stack file'),
      'IsComposeFormat?': type('boolean').describe(
        'IsComposeFormat indicates if the Kubernetes template is created from a Docker Compose file',
      ),
      'Logo?': type('string').describe("URL of the template's logo"),
      'Note?': type('string').describe(
        'A note that will be displayed in the UI. Supports HTML content',
      ),
      'Platform?': PortainerCustomTemplatePlatformSchema.describe(
        "Platform associated to the template.\nValid values are: 1 - 'linux', 2 - 'windows'\nRequired for Docker stacks",
      ),
      'RepositoryAuthentication?': type('boolean').describe(
        'Deprecated: use SourceID instead. Use authentication to clone the Git repository.',
      ),
      'RepositoryPassword?': type('string').describe(
        'Deprecated: use SourceID instead. Password used in basic authentication or token used in token authentication. Required when RepositoryAuthentication is true.',
      ),
      'RepositoryReferenceName?': type('string').describe(
        'Reference name of a Git repository hosting the Stack file',
      ),
      'RepositoryURL?': type('string').describe(
        'Deprecated: use SourceID instead. URL of a Git repository hosting the Stack file.',
      ),
      'RepositoryUsername?': type('string').describe(
        'Deprecated: use SourceID instead. Username used in basic authentication. Required when RepositoryAuthentication is true.',
      ),
      'SourceID?': type('number.integer').describe(
        'SourceID references an existing Source for git credentials/URL.\nWhen set, the inline URL and authentication fields are ignored.',
      ),
      'TLSSkipVerify?': type('boolean').describe(
        'Deprecated: use SourceID instead. TLSSkipVerify skips SSL verification when cloning the Git repository.',
      ),
      Title: type('string').describe('Title of the template'),
      Type: PortainerStackTypeSchema.describe(
        'Type of created stack (1 - swarm, 2 - compose, 3 - kubernetes)',
      ),
      'Variables?': type(PortainerCustomTemplateVariableDefinitionSchema)
        .array()
        .describe('Definitions of variables in the stack file'),
    }),
  )
  .output(PortainerCustomTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCustomTemplatesId = os
  .route({
    method: 'DELETE',
    path: '/custom_templates/{id}',
    tags: ['custom_templates'],
    summary: 'Remove a template',
    description: 'Remove a template.\n**Access policy**: authenticated',
    successStatus: 204,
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCustomTemplatesIdFile = os
  .route({
    method: 'GET',
    path: '/custom_templates/{id}/file',
    tags: ['custom_templates'],
    summary: 'Get Template stack file content.',
    description:
      'Retrieve the content of the Stack file for the specified custom template\n**Access policy**: authenticated',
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
  .output(CustomtemplatesFileResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCustomTemplatesIdGitFetch = os
  .route({
    method: 'PUT',
    path: '/custom_templates/{id}/git_fetch',
    tags: ['custom_templates'],
    summary:
      "Fetch the latest config file content based on custom template's git repository configuration",
    description:
      'Retrieve details about a template created from git repository method.\n**Access policy**: authenticated',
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
  .output(CustomtemplatesFileResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCustomTemplatesCreateFile = os
  .route({
    method: 'POST',
    path: '/custom_templates/create/file',
    tags: ['custom_templates'],
    summary: 'Create a custom template',
    description: 'Create a custom template.\n**Access policy**: authenticated',
  })
  .output(PortainerCustomTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCustomTemplatesCreateRepository = os
  .route({
    method: 'POST',
    path: '/custom_templates/create/repository',
    tags: ['custom_templates'],
    summary: 'Create a custom template',
    description: 'Create a custom template.\n**Access policy**: authenticated',
  })
  .input(CustomtemplatesCustomTemplateFromGitRepositoryPayloadSchema)
  .output(PortainerCustomTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCustomTemplatesCreateString = os
  .route({
    method: 'POST',
    path: '/custom_templates/create/string',
    tags: ['custom_templates'],
    summary: 'Create a custom template',
    description: 'Create a custom template.\n**Access policy**: authenticated',
  })
  .input(CustomtemplatesCustomTemplateFromFileContentPayloadSchema)
  .output(PortainerCustomTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
