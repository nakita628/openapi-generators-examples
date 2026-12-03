import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(
    v.object({
      summarizeStatuses: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.array(PortainerEdgeStackSchema))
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      DeploymentType: v.optional(PortainerEdgeStackDeploymentTypeSchema),
      EdgeGroups: v.optional(v.array(v.pipe(v.number(), v.integer()))),
      StackFileContent: v.optional(v.string()),
      UpdateVersion: v.optional(v.boolean()),
      UseManifestNamespaces: v.optional(
        v.pipe(
          v.boolean(),
          v.description("Uses the manifest's namespaces instead of the default one"),
        ),
      ),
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

export const getEdgeStacksIdFile = os
  .route({
    method: 'GET',
    path: '/edge_stacks/{id}/file',
    tags: ['edge_stacks'],
    summary: 'Fetches the stack file for an EdgeStack',
    description: '**Access policy**: administrator',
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      EndpointID: v.optional(v.pipe(v.number(), v.integer())),
      Error: v.optional(v.string()),
      Status: v.optional(PortainerEdgeStackStatusTypeSchema),
      Time: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      Version: v.optional(v.pipe(v.number(), v.integer())),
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
  .input(v.object({ dryrun: v.optional(v.string()) }))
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
    v.object({
      dryrun: v.optional(v.string()),
      DeploymentType: v.optional(
        v.pipe(
          PortainerEdgeStackDeploymentTypeSchema,
          v.description(
            "Deployment type to deploy this stack\nValid values are: 0 - 'compose', 1 - 'kubernetes'\ncompose is enabled only for docker environments\nkubernetes is enabled only for kubernetes environments",
          ),
          v.metadata({ examples: [0] }),
        ),
      ),
      EdgeGroups: v.pipe(
        v.array(v.pipe(v.number(), v.integer())),
        v.description('List of identifiers of EdgeGroups'),
        v.metadata({ examples: [[1]] }),
      ),
      FilePathInRepository: v.optional(
        v.pipe(
          v.optional(v.string(), 'docker-compose.yml'),
          v.description('Path to the Stack file inside the Git repository'),
          v.metadata({ examples: ['docker-compose.yml'] }),
        ),
      ),
      Name: v.pipe(
        v.string(),
        v.description(
          'Name of the stack\nMax length: 255\nName must only contains lowercase characters, numbers, hyphens, or underscores\nName must start with a lowercase character or number\nExample: stack-name or stack_123 or stackName',
        ),
        v.metadata({ examples: ['stack-name'] }),
      ),
      Registries: v.optional(
        v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.description('List of Registries to use for this stack'),
        ),
      ),
      RepositoryAuthentication: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Deprecated: Use SourceID instead. Use basic authentication to clone the Git repository.',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      RepositoryPassword: v.optional(
        v.pipe(
          v.string(),
          v.description('Deprecated: Use SourceID instead. Password used in basic authentication.'),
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
            'Deprecated: Use SourceID instead. URL of a Git repository hosting the Stack file.',
          ),
          v.metadata({ examples: ['https://github.com/openfaas/faas'] }),
        ),
      ),
      RepositoryUsername: v.optional(
        v.pipe(
          v.string(),
          v.description('Deprecated: Use SourceID instead. Username used in basic authentication.'),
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
            'Deprecated: Use SourceID instead. TLSSkipVerify skips SSL verification when cloning the Git repository.',
          ),
          v.metadata({ examples: [false] }),
        ),
      ),
      UseManifestNamespaces: v.optional(
        v.pipe(
          v.boolean(),
          v.description("Uses the manifest's namespaces instead of the default one"),
        ),
      ),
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
    v.object({
      dryrun: v.optional(v.string()),
      DeploymentType: v.optional(
        v.pipe(
          PortainerEdgeStackDeploymentTypeSchema,
          v.description(
            "Deployment type to deploy this stack\nValid values are: 0 - 'compose', 1 - 'kubernetes'\ncompose is enabled only for docker environments\nkubernetes is enabled only for kubernetes environments",
          ),
          v.metadata({ examples: [0] }),
        ),
      ),
      EdgeGroups: v.optional(
        v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.description('List of identifiers of EdgeGroups'),
          v.metadata({ examples: [[1]] }),
        ),
      ),
      Name: v.pipe(
        v.string(),
        v.description(
          'Name of the stack\nMax length: 255\nName must only contains lowercase characters, numbers, hyphens, or underscores\nName must start with a lowercase character or number\nExample: stack-name or stack_123 or stackName',
        ),
        v.metadata({ examples: ['stack-name'] }),
      ),
      Registries: v.optional(
        v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.description('List of Registries to use for this stack'),
        ),
      ),
      StackFileContent: v.pipe(
        v.string(),
        v.description('Content of the Stack file'),
        v.metadata({ examples: ['version: 3\n services:\n web:\n image:nginx'] }),
      ),
      UseManifestNamespaces: v.optional(
        v.pipe(
          v.boolean(),
          v.description("Uses the manifest's namespaces instead of the default one"),
        ),
      ),
    }),
  )
  .output(PortainerEdgeStackSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
