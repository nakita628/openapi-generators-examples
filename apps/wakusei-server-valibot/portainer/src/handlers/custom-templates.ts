import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      type: v.pipe(
        v.unknown(),
        v.transform((input) => {
          if (typeof input !== 'string') return input
          const text = input
          return text === '' ? [] : text.split(',')
        }),
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', enum: [1, 2, 3] }),
            v.transform((input) => Number(input)),
            v.union([v.literal(1), v.literal(2), v.literal(3)]),
          ),
        ),
      ),
      edge: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.array(PortainerCustomTemplateSchema))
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      ComposeFilePathInRepository: v.optional(
        v.pipe(
          v.optional(v.string(), 'docker-compose.yml'),
          v.description('Path to the Stack file inside the Git repository'),
          v.metadata({ examples: ['docker-compose.yml'] }),
        ),
      ),
      Description: v.pipe(
        v.string(),
        v.description('Description of the template'),
        v.metadata({ examples: ['High performance web server'] }),
      ),
      EdgeTemplate: v.optional(
        v.pipe(
          v.boolean(),
          v.description('EdgeTemplate indicates if this template purpose for Edge Stack'),
          v.metadata({ examples: [false] }),
        ),
      ),
      FileContent: v.pipe(v.string(), v.description('Content of stack file')),
      IsComposeFormat: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'IsComposeFormat indicates if the Kubernetes template is created from a Docker Compose file',
          ),
          v.metadata({ examples: [false] }),
        ),
      ),
      Logo: v.optional(
        v.pipe(
          v.string(),
          v.description("URL of the template's logo"),
          v.metadata({ examples: ['https://portainer.io/img/logo.svg'] }),
        ),
      ),
      Note: v.optional(
        v.pipe(
          v.string(),
          v.description('A note that will be displayed in the UI. Supports HTML content'),
          v.metadata({ examples: ['This is my <b>custom</b> template'] }),
        ),
      ),
      Platform: v.optional(
        v.pipe(
          PortainerCustomTemplatePlatformSchema,
          v.description(
            "Platform associated to the template.\nValid values are: 1 - 'linux', 2 - 'windows'\nRequired for Docker stacks",
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      RepositoryAuthentication: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Deprecated: use SourceID instead. Use authentication to clone the Git repository.',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      RepositoryPassword: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Deprecated: use SourceID instead. Password used in basic authentication or token used in token authentication. Required when RepositoryAuthentication is true.',
          ),
          v.metadata({ examples: ['myGitPassword'] }),
        ),
      ),
      RepositoryReferenceName: v.optional(
        v.pipe(
          v.string(),
          v.description('Reference name of a Git repository hosting the Stack file'),
          v.metadata({ examples: ['refs/heads/master'] }),
        ),
      ),
      RepositoryURL: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Deprecated: use SourceID instead. URL of a Git repository hosting the Stack file.',
          ),
          v.metadata({ examples: ['https://github.com/openfaas/faas'] }),
        ),
      ),
      RepositoryUsername: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Deprecated: use SourceID instead. Username used in basic authentication. Required when RepositoryAuthentication is true.',
          ),
          v.metadata({ examples: ['myGitUsername'] }),
        ),
      ),
      SourceID: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'SourceID references an existing Source for git credentials/URL.\nWhen set, the inline URL and authentication fields are ignored.',
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      TLSSkipVerify: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Deprecated: use SourceID instead. TLSSkipVerify skips SSL verification when cloning the Git repository.',
          ),
          v.metadata({ examples: [false] }),
        ),
      ),
      Title: v.pipe(
        v.string(),
        v.description('Title of the template'),
        v.metadata({ examples: ['Nginx'] }),
      ),
      Type: v.pipe(
        PortainerStackTypeSchema,
        v.description('Type of created stack (1 - swarm, 2 - compose, 3 - kubernetes)'),
        v.metadata({ examples: [1] }),
      ),
      Variables: v.optional(
        v.pipe(
          v.array(PortainerCustomTemplateVariableDefinitionSchema),
          v.description('Definitions of variables in the stack file'),
        ),
      ),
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
