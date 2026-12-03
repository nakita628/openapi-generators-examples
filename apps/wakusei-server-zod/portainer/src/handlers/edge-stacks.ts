import { os } from '@orpc/server'
import * as z from 'zod'
import {
  EdgestacksStackFileResponseSchema,
  PortainerEdgeStackDeploymentTypeSchema,
  PortainerEdgeStackSchema,
  PortainerEdgeStackStatusTypeSchema,
} from '../components'

export const getEdgeStacks = os
  .route({
    method: 'GET',
    path: '/edge_stacks',
    tags: ['edge_stacks'],
    summary: 'Fetches the list of EdgeStacks',
    description: '**Access policy**: administrator',
  })
  .input(z.object({ summarizeStatuses: z.stringbool().exactOptional() }))
  .output(z.array(PortainerEdgeStackSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEdgeStacksId = os
  .route({
    method: 'GET',
    path: '/edge_stacks/{id}',
    tags: ['edge_stacks'],
    summary: 'Inspect an EdgeStack',
    description: '**Access policy**: administrator',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(PortainerEdgeStackSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putEdgeStacksId = os
  .route({
    method: 'PUT',
    path: '/edge_stacks/{id}',
    tags: ['edge_stacks'],
    summary: 'Update an EdgeStack',
    description: '**Access policy**: administrator',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      DeploymentType: PortainerEdgeStackDeploymentTypeSchema.exactOptional(),
      EdgeGroups: z.array(z.int()).exactOptional(),
      StackFileContent: z.string().exactOptional(),
      UpdateVersion: z.boolean().exactOptional(),
      UseManifestNamespaces: z
        .boolean()
        .meta({ description: "Uses the manifest's namespaces instead of the default one" })
        .exactOptional(),
    }),
  )
  .output(PortainerEdgeStackSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEdgeStacksId = os
  .route({
    method: 'DELETE',
    path: '/edge_stacks/{id}',
    tags: ['edge_stacks'],
    summary: 'Delete an EdgeStack',
    description: '**Access policy**: administrator',
    successStatus: 204,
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

export const getEdgeStacksIdFile = os
  .route({
    method: 'GET',
    path: '/edge_stacks/{id}/file',
    tags: ['edge_stacks'],
    summary: 'Fetches the stack file for an EdgeStack',
    description: '**Access policy**: administrator',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(EdgestacksStackFileResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putEdgeStacksIdStatus = os
  .route({
    method: 'PUT',
    path: '/edge_stacks/{id}/status',
    tags: ['edge_stacks'],
    summary: 'Update an EdgeStack status',
    description: 'Authorized only if the request is done by an Edge Environment(Endpoint)',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      EndpointID: z.int().exactOptional(),
      Error: z.string().exactOptional(),
      Status: PortainerEdgeStackStatusTypeSchema.exactOptional(),
      Time: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      Version: z.int().exactOptional(),
    }),
  )
  .output(PortainerEdgeStackSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEdgeStacksCreateFile = os
  .route({
    method: 'POST',
    path: '/edge_stacks/create/file',
    tags: ['edge_stacks'],
    summary: 'Create an EdgeStack from file',
    description: '**Access policy**: administrator',
  })
  .input(z.object({ dryrun: z.string().exactOptional() }))
  .output(PortainerEdgeStackSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEdgeStacksCreateRepository = os
  .route({
    method: 'POST',
    path: '/edge_stacks/create/repository',
    tags: ['edge_stacks'],
    summary: 'Create an EdgeStack from a git repository',
    description: '**Access policy**: administrator',
  })
  .input(
    z.object({
      dryrun: z.string().exactOptional(),
      DeploymentType: PortainerEdgeStackDeploymentTypeSchema.meta({
        description:
          "Deployment type to deploy this stack\nValid values are: 0 - 'compose', 1 - 'kubernetes'\ncompose is enabled only for docker environments\nkubernetes is enabled only for kubernetes environments",
        examples: [0],
      }).exactOptional(),
      EdgeGroups: z
        .array(z.int())
        .meta({ description: 'List of identifiers of EdgeGroups', examples: [[1]] }),
      FilePathInRepository: z
        .string()
        .default('docker-compose.yml')
        .meta({
          description: 'Path to the Stack file inside the Git repository',
          examples: ['docker-compose.yml'],
        })
        .exactOptional(),
      Name: z
        .string()
        .meta({
          description:
            'Name of the stack\nMax length: 255\nName must only contains lowercase characters, numbers, hyphens, or underscores\nName must start with a lowercase character or number\nExample: stack-name or stack_123 or stackName',
          examples: ['stack-name'],
        }),
      Registries: z
        .array(z.int())
        .meta({ description: 'List of Registries to use for this stack' })
        .exactOptional(),
      RepositoryAuthentication: z
        .boolean()
        .meta({
          description:
            'Deprecated: Use SourceID instead. Use basic authentication to clone the Git repository.',
          examples: [true],
        })
        .exactOptional(),
      RepositoryPassword: z
        .string()
        .meta({
          description: 'Deprecated: Use SourceID instead. Password used in basic authentication.',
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
            'Deprecated: Use SourceID instead. URL of a Git repository hosting the Stack file.',
          examples: ['https://github.com/openfaas/faas'],
        })
        .exactOptional(),
      RepositoryUsername: z
        .string()
        .meta({
          description: 'Deprecated: Use SourceID instead. Username used in basic authentication.',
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
            'Deprecated: Use SourceID instead. TLSSkipVerify skips SSL verification when cloning the Git repository.',
          examples: [false],
        })
        .exactOptional(),
      UseManifestNamespaces: z
        .boolean()
        .meta({ description: "Uses the manifest's namespaces instead of the default one" })
        .exactOptional(),
    }),
  )
  .output(PortainerEdgeStackSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEdgeStacksCreateString = os
  .route({
    method: 'POST',
    path: '/edge_stacks/create/string',
    tags: ['edge_stacks'],
    summary: 'Create an EdgeStack from a text',
    description: '**Access policy**: administrator',
  })
  .input(
    z.object({
      dryrun: z.string().exactOptional(),
      DeploymentType: PortainerEdgeStackDeploymentTypeSchema.meta({
        description:
          "Deployment type to deploy this stack\nValid values are: 0 - 'compose', 1 - 'kubernetes'\ncompose is enabled only for docker environments\nkubernetes is enabled only for kubernetes environments",
        examples: [0],
      }).exactOptional(),
      EdgeGroups: z
        .array(z.int())
        .meta({ description: 'List of identifiers of EdgeGroups', examples: [[1]] })
        .exactOptional(),
      Name: z
        .string()
        .meta({
          description:
            'Name of the stack\nMax length: 255\nName must only contains lowercase characters, numbers, hyphens, or underscores\nName must start with a lowercase character or number\nExample: stack-name or stack_123 or stackName',
          examples: ['stack-name'],
        }),
      Registries: z
        .array(z.int())
        .meta({ description: 'List of Registries to use for this stack' })
        .exactOptional(),
      StackFileContent: z
        .string()
        .meta({
          description: 'Content of the Stack file',
          examples: ['version: 3\n services:\n web:\n image:nginx'],
        }),
      UseManifestNamespaces: z
        .boolean()
        .meta({ description: "Uses the manifest's namespaces instead of the default one" })
        .exactOptional(),
    }),
  )
  .output(PortainerEdgeStackSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
