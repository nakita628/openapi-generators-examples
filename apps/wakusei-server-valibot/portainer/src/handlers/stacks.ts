import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  PortainerAutoUpdateSettingsSchema,
  PortainerPairSchema,
  PortainerStackSchema,
  StacksCreateKubernetesStackResponseSchema,
  StacksStackFileResponseSchema,
  StacksStackResponseSchema,
} from '../components'

export const getStacks = os
  .route({
    method: 'GET',
    path: '/stacks',
    tags: ['stacks'],
    summary: 'List stacks',
    description:
      'List all stacks based on the current user authorizations.\nWill return all stacks if using an administrator account otherwise it\nwill only return the list of stacks the user have access to.\nLimited stacks will not be returned by this endpoint.\n**Access policy**: authenticated',
    successDescription: 'Success',
  })
  .input(v.object({ filters: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStacksId = os
  .route({
    method: 'GET',
    path: '/stacks/{id}',
    tags: ['stacks'],
    summary: 'Inspect a stack',
    description: 'Retrieve details about a stack.\n**Access policy**: restricted',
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
  .output(StacksStackResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putStacksId = os
  .route({
    method: 'PUT',
    path: '/stacks/{id}',
    tags: ['stacks'],
    summary: 'Update a stack',
    description: 'Update a stack, only for file based stacks.\n**Access policy**: authenticated',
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
      endpointId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      Env: v.optional(
        v.pipe(
          v.array(PortainerPairSchema),
          v.description('A list of environment(endpoint) variables used during stack deployment'),
        ),
      ),
      Prune: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Prune services that are no longer referenced'),
          v.metadata({ examples: [true] }),
        ),
      ),
      PullImage: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Deprecated(2.36): use RepullImageAndRedeploy instead for cleaner responsibility\nForce a pulling to current image with the original tag though the image is already the latest',
          ),
          v.metadata({ examples: [false] }),
        ),
      ),
      RepullImageAndRedeploy: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'RepullImageAndRedeploy indicates whether to force repulling images and redeploying the stack',
          ),
        ),
      ),
      StackFileContent: v.optional(
        v.pipe(
          v.string(),
          v.description('New content of the Stack file'),
          v.metadata({ examples: ['version: 3\n services:\n web:\n image:nginx'] }),
        ),
      ),
    }),
  )
  .output(PortainerStackSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteStacksId = os
  .route({
    method: 'DELETE',
    path: '/stacks/{id}',
    tags: ['stacks'],
    summary: 'Remove a stack',
    description: 'Remove a stack.\n**Access policy**: restricted',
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
      external: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      endpointId: v.pipe(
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

export const putStacksIdAssociate = os
  .route({
    method: 'PUT',
    path: '/stacks/{id}/associate',
    tags: ['stacks'],
    summary: 'Associate an orphaned stack to a new environment(endpoint)',
    description: '**Access policy**: administrator',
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
      endpointId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      swarmId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      orphanedRunning: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  )
  .output(PortainerStackSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStacksIdFile = os
  .route({
    method: 'GET',
    path: '/stacks/{id}/file',
    tags: ['stacks'],
    summary: 'Retrieve the content of the Stack file for the specified stack',
    description: 'Get Stack file content.\n**Access policy**: restricted',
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
  .output(StacksStackFileResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStacksIdGit = os
  .route({
    method: 'POST',
    path: '/stacks/{id}/git',
    tags: ['stacks'],
    summary: "Update a stack's Git configs",
    description:
      'Update the Git settings in a stack, e.g., RepositoryReferenceName and AutoUpdate. When SourceID is set, URL/auth/TLS are taken from the referenced Source.\n**Access policy**: authenticated',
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
      endpointId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      AdditionalFiles: v.optional(v.array(v.string())),
      AutoUpdate: v.optional(PortainerAutoUpdateSettingsSchema),
      ConfigFilePath: v.optional(v.string()),
      Env: v.optional(v.array(PortainerPairSchema)),
      Prune: v.optional(v.boolean()),
      RepositoryAuthentication: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Deprecated: use SourceID instead. Use basic authentication to clone the Git repository.',
          ),
        ),
      ),
      RepositoryPassword: v.optional(
        v.pipe(
          v.string(),
          v.description('Deprecated: use SourceID instead. Password used in basic authentication.'),
        ),
      ),
      RepositoryReferenceName: v.optional(v.string()),
      RepositoryURL: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Deprecated: use SourceID instead. URL of a Git repository hosting the Stack file.',
          ),
        ),
      ),
      RepositoryUsername: v.optional(
        v.pipe(
          v.string(),
          v.description('Deprecated: use SourceID instead. Username used in basic authentication.'),
        ),
      ),
      SourceID: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'SourceID references an existing Source for git credentials/URL.\nWhen set, the inline URL and authentication fields are ignored.',
          ),
        ),
      ),
      TLSSkipVerify: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Deprecated: use SourceID instead. Skip TLS verification when cloning the Git repository.',
          ),
        ),
      ),
    }),
  )
  .output(StacksStackResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putStacksIdGitRedeploy = os
  .route({
    method: 'PUT',
    path: '/stacks/{id}/git/redeploy',
    tags: ['stacks'],
    summary: 'Redeploy a stack',
    description: 'Pull and redeploy a stack via Git\n**Access policy**: authenticated',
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
      endpointId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      Env: v.optional(v.array(PortainerPairSchema)),
      Prune: v.optional(v.boolean()),
      PullImage: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Deprecated(2.36): use RepullImageAndRedeploy instead for cleaner responsibility\nForce a pulling to current image with the original tag though the image is already the latest',
          ),
          v.metadata({ examples: [false] }),
        ),
      ),
      RepositoryAuthentication: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'When true and RepositoryPassword is non-empty, stored credentials are replaced.',
          ),
        ),
      ),
      RepositoryPassword: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Non-empty value (with RepositoryAuthentication=true) replaces stored credentials; leave blank to keep them.',
          ),
        ),
      ),
      RepositoryReferenceName: v.optional(v.string()),
      RepositoryUsername: v.optional(v.string()),
      RepullImageAndRedeploy: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'RepullImageAndRedeploy indicates whether to force repulling images and redeploying the stack',
          ),
        ),
      ),
      StackName: v.optional(v.string()),
    }),
  )
  .output(PortainerStackSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStacksIdMigrate = os
  .route({
    method: 'POST',
    path: '/stacks/{id}/migrate',
    tags: ['stacks'],
    summary: 'Migrate a stack to another environment(endpoint)',
    description:
      'Migrate a stack from an environment(endpoint) to another environment(endpoint). It will re-create the stack inside the target environment(endpoint) before removing the original stack.\n**Access policy**: authenticated',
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
      EndpointID: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Environment(Endpoint) identifier of the target environment(endpoint) where the stack will be relocated',
        ),
        v.metadata({ examples: [2] }),
      ),
      Name: v.optional(
        v.pipe(
          v.string(),
          v.description('If provided will rename the migrated stack'),
          v.metadata({ examples: ['new-stack'] }),
        ),
      ),
      SwarmID: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Swarm cluster identifier, must match the identifier of the cluster where the stack will be relocated',
          ),
          v.metadata({ examples: ['jpofkc0i9uo9wtx1zesuk649w'] }),
        ),
      ),
    }),
  )
  .output(PortainerStackSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStacksIdStart = os
  .route({
    method: 'POST',
    path: '/stacks/{id}/start',
    tags: ['stacks'],
    summary: 'Starts a stopped Stack',
    description: 'Starts a stopped Stack.\n**Access policy**: authenticated',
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
      endpointId: v.pipe(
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

export const postStacksIdStop = os
  .route({
    method: 'POST',
    path: '/stacks/{id}/stop',
    tags: ['stacks'],
    summary: 'Stop a running Stack',
    description: 'Stop a running Stack.\n**Access policy**: authenticated',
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
      endpointId: v.pipe(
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

export const postStacksCreateKubernetesRepository = os
  .route({
    method: 'POST',
    path: '/stacks/create/kubernetes/repository',
    tags: ['stacks'],
    summary: 'Deploy a new kubernetes stack from a git repository',
    description:
      'Deploy a new stack into a Docker environment specified via the environment identifier.\n**Access policy**: authenticated',
  })
  .input(
    v.object({
      endpointId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      AdditionalFiles: v.optional(v.array(v.string())),
      AutoUpdate: v.optional(PortainerAutoUpdateSettingsSchema),
      ComposeFormat: v.optional(v.boolean()),
      ManifestFile: v.optional(v.string()),
      Namespace: v.optional(v.string()),
      RepositoryAuthentication: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Deprecated: use SourceID instead. Use basic authentication to clone the Git repository.',
          ),
        ),
      ),
      RepositoryPassword: v.optional(
        v.pipe(
          v.string(),
          v.description('Deprecated: use SourceID instead. Password used in basic authentication.'),
        ),
      ),
      RepositoryReferenceName: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Deprecated: use SourceID instead. Reference name of a Git repository hosting the Stack file.',
          ),
        ),
      ),
      RepositoryURL: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Deprecated: use SourceID instead. URL of a Git repository hosting the Stack file.',
          ),
        ),
      ),
      RepositoryUsername: v.optional(
        v.pipe(
          v.string(),
          v.description('Deprecated: use SourceID instead. Username used in basic authentication.'),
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
      StackName: v.optional(v.string()),
      TLSSkipVerify: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Deprecated: use SourceID instead. TLSSkipVerify skips SSL verification when cloning the Git repository.',
          ),
          v.metadata({ examples: [false] }),
        ),
      ),
    }),
  )
  .output(StacksCreateKubernetesStackResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStacksCreateKubernetesString = os
  .route({
    method: 'POST',
    path: '/stacks/create/kubernetes/string',
    tags: ['stacks'],
    summary: 'Deploy a new kubernetes stack from a file',
    description:
      'Deploy a new stack into a Docker environment specified via the environment identifier.\n**Access policy**: authenticated',
  })
  .input(
    v.object({
      endpointId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      ComposeFormat: v.optional(v.boolean()),
      FromAppTemplate: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether the stack is from a app template'),
          v.metadata({ examples: [false] }),
        ),
      ),
      Namespace: v.optional(v.string()),
      StackFileContent: v.optional(v.string()),
      StackName: v.optional(v.string()),
    }),
  )
  .output(StacksCreateKubernetesStackResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStacksCreateKubernetesUrl = os
  .route({
    method: 'POST',
    path: '/stacks/create/kubernetes/url',
    tags: ['stacks'],
    summary: 'Deploy a new kubernetes stack from a url',
    description:
      'Deploy a new stack into a Docker environment specified via the environment identifier.\n**Access policy**: authenticated',
  })
  .input(
    v.object({
      endpointId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      ComposeFormat: v.optional(v.boolean()),
      ManifestURL: v.optional(v.string()),
      Namespace: v.optional(v.string()),
      StackName: v.optional(v.string()),
    }),
  )
  .output(StacksCreateKubernetesStackResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStacksCreateStandaloneFile = os
  .route({
    method: 'POST',
    path: '/stacks/create/standalone/file',
    tags: ['stacks'],
    summary: 'Deploy a new compose stack from a file',
    description:
      'Deploy a new stack into a Docker environment specified via the environment identifier.\n**Access policy**: authenticated',
  })
  .input(
    v.object({
      endpointId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(PortainerStackSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStacksCreateStandaloneRepository = os
  .route({
    method: 'POST',
    path: '/stacks/create/standalone/repository',
    tags: ['stacks'],
    summary: 'Deploy a new compose stack from repository',
    description:
      'Deploy a new stack into a Docker environment specified via the environment identifier.\n**Access policy**: authenticated',
  })
  .input(
    v.object({
      endpointId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      AdditionalFiles: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('Applicable when deploying with multiple stack files'),
          v.metadata({ examples: [['[nz.compose.yml', ' uat.compose.yml]']] }),
        ),
      ),
      AutoUpdate: v.optional(
        v.pipe(
          PortainerAutoUpdateSettingsSchema,
          v.description('Optional GitOps update configuration'),
        ),
      ),
      ComposeFile: v.optional(
        v.pipe(
          v.optional(v.string(), 'docker-compose.yml'),
          v.description('Path to the Stack file inside the Git repository'),
          v.metadata({ examples: ['docker-compose.yml'] }),
        ),
      ),
      Env: v.optional(
        v.pipe(
          v.array(PortainerPairSchema),
          v.description('A list of environment variables used during stack deployment'),
        ),
      ),
      FromAppTemplate: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether the stack is from a app template'),
          v.metadata({ examples: [false] }),
        ),
      ),
      Name: v.pipe(
        v.string(),
        v.description('Name of the stack'),
        v.metadata({ examples: ['myStack'] }),
      ),
      RepositoryAuthentication: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Deprecated: use SourceID instead. Use basic authentication to clone the Git repository.',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      RepositoryPassword: v.optional(
        v.pipe(
          v.string(),
          v.description('Deprecated: use SourceID instead. Password used in basic authentication.'),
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
          v.description('Deprecated: use SourceID instead. Username used in basic authentication.'),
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
    }),
  )
  .output(PortainerStackSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStacksCreateStandaloneString = os
  .route({
    method: 'POST',
    path: '/stacks/create/standalone/string',
    tags: ['stacks'],
    summary: 'Deploy a new compose stack from a text',
    description:
      'Deploy a new stack into a Docker environment specified via the environment identifier.\n**Access policy**: authenticated',
  })
  .input(
    v.object({
      endpointId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      Env: v.optional(
        v.pipe(
          v.array(PortainerPairSchema),
          v.description('A list of environment variables used during stack deployment'),
        ),
      ),
      FromAppTemplate: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether the stack is from a app template'),
          v.metadata({ examples: [false] }),
        ),
      ),
      Name: v.pipe(
        v.string(),
        v.description('Name of the stack'),
        v.metadata({ examples: ['myStack'] }),
      ),
      StackFileContent: v.pipe(
        v.string(),
        v.description('Content of the Stack file'),
        v.metadata({ examples: ['version: 3\n services:\n web:\n image:nginx'] }),
      ),
    }),
  )
  .output(PortainerStackSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStacksCreateSwarmFile = os
  .route({
    method: 'POST',
    path: '/stacks/create/swarm/file',
    tags: ['stacks'],
    summary: 'Deploy a new swarm stack from a file',
    description:
      'Deploy a new stack into a Docker environment specified via the environment identifier.\n**Access policy**: authenticated',
  })
  .input(
    v.object({
      endpointId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(PortainerStackSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStacksCreateSwarmRepository = os
  .route({
    method: 'POST',
    path: '/stacks/create/swarm/repository',
    tags: ['stacks'],
    summary: 'Deploy a new swarm stack from a git repository',
    description:
      'Deploy a new stack into a Docker environment specified via the environment identifier.\n**Access policy**: authenticated',
  })
  .input(
    v.object({
      endpointId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      AdditionalFiles: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('Applicable when deploying with multiple stack files'),
          v.metadata({ examples: [['[nz.compose.yml', ' uat.compose.yml]']] }),
        ),
      ),
      AutoUpdate: v.optional(
        v.pipe(
          PortainerAutoUpdateSettingsSchema,
          v.description('Optional GitOps update configuration'),
        ),
      ),
      ComposeFile: v.optional(
        v.pipe(
          v.optional(v.string(), 'docker-compose.yml'),
          v.description('Path to the Stack file inside the Git repository'),
          v.metadata({ examples: ['docker-compose.yml'] }),
        ),
      ),
      Env: v.optional(
        v.pipe(
          v.array(PortainerPairSchema),
          v.description('A list of environment variables used during stack deployment'),
        ),
      ),
      FromAppTemplate: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether the stack is from a app template'),
          v.metadata({ examples: [false] }),
        ),
      ),
      Name: v.pipe(
        v.string(),
        v.description('Name of the stack'),
        v.metadata({ examples: ['myStack'] }),
      ),
      RepositoryAuthentication: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Deprecated: use SourceID instead. Use basic authentication to clone the Git repository.',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      RepositoryPassword: v.optional(
        v.pipe(
          v.string(),
          v.description('Deprecated: use SourceID instead. Password used in basic authentication.'),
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
          v.description('Deprecated: use SourceID instead. Username used in basic authentication.'),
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
      SwarmID: v.pipe(
        v.string(),
        v.description('Swarm cluster identifier'),
        v.metadata({ examples: ['jpofkc0i9uo9wtx1zesuk649w'] }),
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
    }),
  )
  .output(PortainerStackSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStacksCreateSwarmString = os
  .route({
    method: 'POST',
    path: '/stacks/create/swarm/string',
    tags: ['stacks'],
    summary: 'Deploy a new swarm stack from a text',
    description:
      'Deploy a new stack into a Docker environment specified via the environment identifier.\n**Access policy**: authenticated',
  })
  .input(
    v.object({
      endpointId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      Env: v.optional(
        v.pipe(
          v.array(PortainerPairSchema),
          v.description('A list of environment variables used during stack deployment'),
        ),
      ),
      FromAppTemplate: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether the stack is from a app template'),
          v.metadata({ examples: [false] }),
        ),
      ),
      Name: v.pipe(
        v.string(),
        v.description('Name of the stack'),
        v.metadata({ examples: ['myStack'] }),
      ),
      StackFileContent: v.pipe(
        v.string(),
        v.description('Content of the Stack file'),
        v.metadata({ examples: ['version: 3\n services:\n web:\n image:nginx'] }),
      ),
      SwarmID: v.pipe(
        v.string(),
        v.description('Swarm cluster identifier'),
        v.metadata({ examples: ['jpofkc0i9uo9wtx1zesuk649w'] }),
      ),
    }),
  )
  .output(PortainerStackSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteStacksNameName = os
  .route({
    method: 'DELETE',
    path: '/stacks/name/{name}',
    tags: ['stacks'],
    summary: 'Remove Kubernetes stacks by name',
    description: 'Remove a stack.\n**Access policy**: restricted',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      name: v.string(),
      external: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      endpointId: v.pipe(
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

export const postStacksWebhooksWebhookID = os
  .route({
    method: 'POST',
    path: '/stacks/webhooks/{webhookID}',
    tags: ['stacks'],
    summary: 'Webhook for triggering stack updates from git',
    description: '**Access policy**: public',
    successDescription: 'Success',
  })
  .input(v.object({ webhookID: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
