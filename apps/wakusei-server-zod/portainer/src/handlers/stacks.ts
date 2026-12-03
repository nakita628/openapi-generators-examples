import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ filters: z.string().exactOptional() }))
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      endpointId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      Env: z
        .array(PortainerPairSchema)
        .meta({
          description: 'A list of environment(endpoint) variables used during stack deployment',
        })
        .exactOptional(),
      Prune: z
        .boolean()
        .meta({ description: 'Prune services that are no longer referenced', examples: [true] })
        .exactOptional(),
      PullImage: z
        .boolean()
        .meta({
          description:
            'Deprecated(2.36): use RepullImageAndRedeploy instead for cleaner responsibility\nForce a pulling to current image with the original tag though the image is already the latest',
          examples: [false],
        })
        .exactOptional(),
      RepullImageAndRedeploy: z
        .boolean()
        .meta({
          description:
            'RepullImageAndRedeploy indicates whether to force repulling images and redeploying the stack',
        })
        .exactOptional(),
      StackFileContent: z
        .string()
        .meta({
          description: 'New content of the Stack file',
          examples: ['version: 3\n services:\n web:\n image:nginx'],
        })
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      external: z.stringbool().exactOptional(),
      endpointId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      endpointId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      swarmId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      orphanedRunning: z.stringbool(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      endpointId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      AdditionalFiles: z.array(z.string()).exactOptional(),
      AutoUpdate: PortainerAutoUpdateSettingsSchema.exactOptional(),
      ConfigFilePath: z.string().exactOptional(),
      Env: z.array(PortainerPairSchema).exactOptional(),
      Prune: z.boolean().exactOptional(),
      RepositoryAuthentication: z
        .boolean()
        .meta({
          description:
            'Deprecated: use SourceID instead. Use basic authentication to clone the Git repository.',
        })
        .exactOptional(),
      RepositoryPassword: z
        .string()
        .meta({
          description: 'Deprecated: use SourceID instead. Password used in basic authentication.',
        })
        .exactOptional(),
      RepositoryReferenceName: z.string().exactOptional(),
      RepositoryURL: z
        .string()
        .meta({
          description:
            'Deprecated: use SourceID instead. URL of a Git repository hosting the Stack file.',
        })
        .exactOptional(),
      RepositoryUsername: z
        .string()
        .meta({
          description: 'Deprecated: use SourceID instead. Username used in basic authentication.',
        })
        .exactOptional(),
      SourceID: z
        .int()
        .meta({
          description:
            'SourceID references an existing Source for git credentials/URL.\nWhen set, the inline URL and authentication fields are ignored.',
        })
        .exactOptional(),
      TLSSkipVerify: z
        .boolean()
        .meta({
          description:
            'Deprecated: use SourceID instead. Skip TLS verification when cloning the Git repository.',
        })
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      endpointId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      Env: z.array(PortainerPairSchema).exactOptional(),
      Prune: z.boolean().exactOptional(),
      PullImage: z
        .boolean()
        .meta({
          description:
            'Deprecated(2.36): use RepullImageAndRedeploy instead for cleaner responsibility\nForce a pulling to current image with the original tag though the image is already the latest',
          examples: [false],
        })
        .exactOptional(),
      RepositoryAuthentication: z
        .boolean()
        .meta({
          description:
            'When true and RepositoryPassword is non-empty, stored credentials are replaced.',
        })
        .exactOptional(),
      RepositoryPassword: z
        .string()
        .meta({
          description:
            'Non-empty value (with RepositoryAuthentication=true) replaces stored credentials; leave blank to keep them.',
        })
        .exactOptional(),
      RepositoryReferenceName: z.string().exactOptional(),
      RepositoryUsername: z.string().exactOptional(),
      RepullImageAndRedeploy: z
        .boolean()
        .meta({
          description:
            'RepullImageAndRedeploy indicates whether to force repulling images and redeploying the stack',
        })
        .exactOptional(),
      StackName: z.string().exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      EndpointID: z
        .int()
        .meta({
          description:
            'Environment(Endpoint) identifier of the target environment(endpoint) where the stack will be relocated',
          examples: [2],
        }),
      Name: z
        .string()
        .meta({
          description: 'If provided will rename the migrated stack',
          examples: ['new-stack'],
        })
        .exactOptional(),
      SwarmID: z
        .string()
        .meta({
          description:
            'Swarm cluster identifier, must match the identifier of the cluster where the stack will be relocated',
          examples: ['jpofkc0i9uo9wtx1zesuk649w'],
        })
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      endpointId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      endpointId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      endpointId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      AdditionalFiles: z.array(z.string()).exactOptional(),
      AutoUpdate: PortainerAutoUpdateSettingsSchema.exactOptional(),
      ComposeFormat: z.boolean().exactOptional(),
      ManifestFile: z.string().exactOptional(),
      Namespace: z.string().exactOptional(),
      RepositoryAuthentication: z
        .boolean()
        .meta({
          description:
            'Deprecated: use SourceID instead. Use basic authentication to clone the Git repository.',
        })
        .exactOptional(),
      RepositoryPassword: z
        .string()
        .meta({
          description: 'Deprecated: use SourceID instead. Password used in basic authentication.',
        })
        .exactOptional(),
      RepositoryReferenceName: z
        .string()
        .meta({
          description:
            'Deprecated: use SourceID instead. Reference name of a Git repository hosting the Stack file.',
        })
        .exactOptional(),
      RepositoryURL: z
        .string()
        .meta({
          description:
            'Deprecated: use SourceID instead. URL of a Git repository hosting the Stack file.',
        })
        .exactOptional(),
      RepositoryUsername: z
        .string()
        .meta({
          description: 'Deprecated: use SourceID instead. Username used in basic authentication.',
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
      StackName: z.string().exactOptional(),
      TLSSkipVerify: z
        .boolean()
        .meta({
          description:
            'Deprecated: use SourceID instead. TLSSkipVerify skips SSL verification when cloning the Git repository.',
          examples: [false],
        })
        .exactOptional(),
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
    z.object({
      endpointId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      ComposeFormat: z.boolean().exactOptional(),
      FromAppTemplate: z
        .boolean()
        .meta({ description: 'Whether the stack is from a app template', examples: [false] })
        .exactOptional(),
      Namespace: z.string().exactOptional(),
      StackFileContent: z.string().exactOptional(),
      StackName: z.string().exactOptional(),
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
    z.object({
      endpointId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      ComposeFormat: z.boolean().exactOptional(),
      ManifestURL: z.string().exactOptional(),
      Namespace: z.string().exactOptional(),
      StackName: z.string().exactOptional(),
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
    z.object({
      endpointId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      endpointId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      AdditionalFiles: z
        .array(z.string())
        .meta({
          description: 'Applicable when deploying with multiple stack files',
          examples: [['[nz.compose.yml', ' uat.compose.yml]']],
        })
        .exactOptional(),
      AutoUpdate: PortainerAutoUpdateSettingsSchema.meta({
        description: 'Optional GitOps update configuration',
      }).exactOptional(),
      ComposeFile: z
        .string()
        .default('docker-compose.yml')
        .meta({
          description: 'Path to the Stack file inside the Git repository',
          examples: ['docker-compose.yml'],
        })
        .exactOptional(),
      Env: z
        .array(PortainerPairSchema)
        .meta({ description: 'A list of environment variables used during stack deployment' })
        .exactOptional(),
      FromAppTemplate: z
        .boolean()
        .meta({ description: 'Whether the stack is from a app template', examples: [false] })
        .exactOptional(),
      Name: z.string().meta({ description: 'Name of the stack', examples: ['myStack'] }),
      RepositoryAuthentication: z
        .boolean()
        .meta({
          description:
            'Deprecated: use SourceID instead. Use basic authentication to clone the Git repository.',
          examples: [true],
        })
        .exactOptional(),
      RepositoryPassword: z
        .string()
        .meta({
          description: 'Deprecated: use SourceID instead. Password used in basic authentication.',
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
          description: 'Deprecated: use SourceID instead. Username used in basic authentication.',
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
    z.object({
      endpointId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      Env: z
        .array(PortainerPairSchema)
        .meta({ description: 'A list of environment variables used during stack deployment' })
        .exactOptional(),
      FromAppTemplate: z
        .boolean()
        .meta({ description: 'Whether the stack is from a app template', examples: [false] })
        .exactOptional(),
      Name: z.string().meta({ description: 'Name of the stack', examples: ['myStack'] }),
      StackFileContent: z
        .string()
        .meta({
          description: 'Content of the Stack file',
          examples: ['version: 3\n services:\n web:\n image:nginx'],
        }),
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
    z.object({
      endpointId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      endpointId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      AdditionalFiles: z
        .array(z.string())
        .meta({
          description: 'Applicable when deploying with multiple stack files',
          examples: [['[nz.compose.yml', ' uat.compose.yml]']],
        })
        .exactOptional(),
      AutoUpdate: PortainerAutoUpdateSettingsSchema.meta({
        description: 'Optional GitOps update configuration',
      }).exactOptional(),
      ComposeFile: z
        .string()
        .default('docker-compose.yml')
        .meta({
          description: 'Path to the Stack file inside the Git repository',
          examples: ['docker-compose.yml'],
        })
        .exactOptional(),
      Env: z
        .array(PortainerPairSchema)
        .meta({ description: 'A list of environment variables used during stack deployment' })
        .exactOptional(),
      FromAppTemplate: z
        .boolean()
        .meta({ description: 'Whether the stack is from a app template', examples: [false] })
        .exactOptional(),
      Name: z.string().meta({ description: 'Name of the stack', examples: ['myStack'] }),
      RepositoryAuthentication: z
        .boolean()
        .meta({
          description:
            'Deprecated: use SourceID instead. Use basic authentication to clone the Git repository.',
          examples: [true],
        })
        .exactOptional(),
      RepositoryPassword: z
        .string()
        .meta({
          description: 'Deprecated: use SourceID instead. Password used in basic authentication.',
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
          description: 'Deprecated: use SourceID instead. Username used in basic authentication.',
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
      SwarmID: z
        .string()
        .meta({ description: 'Swarm cluster identifier', examples: ['jpofkc0i9uo9wtx1zesuk649w'] }),
      TLSSkipVerify: z
        .boolean()
        .meta({
          description:
            'Deprecated: use SourceID instead. TLSSkipVerify skips SSL verification when cloning the Git repository.',
          examples: [false],
        })
        .exactOptional(),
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
    z.object({
      endpointId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      Env: z
        .array(PortainerPairSchema)
        .meta({ description: 'A list of environment variables used during stack deployment' })
        .exactOptional(),
      FromAppTemplate: z
        .boolean()
        .meta({ description: 'Whether the stack is from a app template', examples: [false] })
        .exactOptional(),
      Name: z.string().meta({ description: 'Name of the stack', examples: ['myStack'] }),
      StackFileContent: z
        .string()
        .meta({
          description: 'Content of the Stack file',
          examples: ['version: 3\n services:\n web:\n image:nginx'],
        }),
      SwarmID: z
        .string()
        .meta({ description: 'Swarm cluster identifier', examples: ['jpofkc0i9uo9wtx1zesuk649w'] }),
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
    z.object({
      name: z.string(),
      external: z.stringbool().exactOptional(),
      endpointId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
  .input(z.object({ webhookID: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
