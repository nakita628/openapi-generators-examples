import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      type: z.preprocess(
        (val) => {
          if (typeof val !== 'string') return val
          const text = val
          return text === '' ? [] : text.split(',')
        },
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.union([z.literal(1), z.literal(2), z.literal(3)]),
            ),
          ),
        ),
      ),
      edge: z.stringbool().exactOptional(),
    }),
  )
  .output(z.array(PortainerCustomTemplateSchema))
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      ComposeFilePathInRepository: z
        .string()
        .default('docker-compose.yml')
        .meta({
          description: 'Path to the Stack file inside the Git repository',
          examples: ['docker-compose.yml'],
        })
        .exactOptional(),
      Description: z
        .string()
        .meta({
          description: 'Description of the template',
          examples: ['High performance web server'],
        }),
      EdgeTemplate: z
        .boolean()
        .meta({
          description: 'EdgeTemplate indicates if this template purpose for Edge Stack',
          examples: [false],
        })
        .exactOptional(),
      FileContent: z.string().meta({ description: 'Content of stack file' }),
      IsComposeFormat: z
        .boolean()
        .meta({
          description:
            'IsComposeFormat indicates if the Kubernetes template is created from a Docker Compose file',
          examples: [false],
        })
        .exactOptional(),
      Logo: z
        .string()
        .meta({
          description: "URL of the template's logo",
          examples: ['https://portainer.io/img/logo.svg'],
        })
        .exactOptional(),
      Note: z
        .string()
        .meta({
          description: 'A note that will be displayed in the UI. Supports HTML content',
          examples: ['This is my <b>custom</b> template'],
        })
        .exactOptional(),
      Platform: PortainerCustomTemplatePlatformSchema.meta({
        description:
          "Platform associated to the template.\nValid values are: 1 - 'linux', 2 - 'windows'\nRequired for Docker stacks",
        examples: [1],
      }).exactOptional(),
      RepositoryAuthentication: z
        .boolean()
        .meta({
          description:
            'Deprecated: use SourceID instead. Use authentication to clone the Git repository.',
          examples: [true],
        })
        .exactOptional(),
      RepositoryPassword: z
        .string()
        .meta({
          description:
            'Deprecated: use SourceID instead. Password used in basic authentication or token used in token authentication. Required when RepositoryAuthentication is true.',
          examples: ['myGitPassword'],
        })
        .exactOptional(),
      RepositoryReferenceName: z
        .string()
        .meta({
          description: 'Reference name of a Git repository hosting the Stack file',
          examples: ['refs/heads/master'],
        })
        .exactOptional(),
      RepositoryURL: z
        .string()
        .meta({
          description:
            'Deprecated: use SourceID instead. URL of a Git repository hosting the Stack file.',
          examples: ['https://github.com/openfaas/faas'],
        })
        .exactOptional(),
      RepositoryUsername: z
        .string()
        .meta({
          description:
            'Deprecated: use SourceID instead. Username used in basic authentication. Required when RepositoryAuthentication is true.',
          examples: ['myGitUsername'],
        })
        .exactOptional(),
      SourceID: z
        .int()
        .meta({
          description:
            'SourceID references an existing Source for git credentials/URL.\nWhen set, the inline URL and authentication fields are ignored.',
          examples: [1],
        })
        .exactOptional(),
      TLSSkipVerify: z
        .boolean()
        .meta({
          description:
            'Deprecated: use SourceID instead. TLSSkipVerify skips SSL verification when cloning the Git repository.',
          examples: [false],
        })
        .exactOptional(),
      Title: z.string().meta({ description: 'Title of the template', examples: ['Nginx'] }),
      Type: PortainerStackTypeSchema.meta({
        description: 'Type of created stack (1 - swarm, 2 - compose, 3 - kubernetes)',
        examples: [1],
      }),
      Variables: z
        .array(PortainerCustomTemplateVariableDefinitionSchema)
        .meta({ description: 'Definitions of variables in the stack file' })
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
