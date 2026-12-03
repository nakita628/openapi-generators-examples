import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ 'filters?': type('string') }))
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'endpointId?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'Env?': type(PortainerPairSchema)
        .array()
        .describe('A list of environment(endpoint) variables used during stack deployment'),
      'Prune?': type('boolean').describe('Prune services that are no longer referenced'),
      'PullImage?': type('boolean').describe(
        'Deprecated(2.36): use RepullImageAndRedeploy instead for cleaner responsibility\nForce a pulling to current image with the original tag though the image is already the latest',
      ),
      'RepullImageAndRedeploy?': type('boolean').describe(
        'RepullImageAndRedeploy indicates whether to force repulling images and redeploying the stack',
      ),
      'StackFileContent?': type('string').describe('New content of the Stack file'),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'external?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      endpointId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      endpointId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      swarmId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      orphanedRunning: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'endpointId?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'AdditionalFiles?': type('string[]'),
      'AutoUpdate?': PortainerAutoUpdateSettingsSchema,
      'ConfigFilePath?': type('string'),
      'Env?': type(PortainerPairSchema).array(),
      'Prune?': type('boolean'),
      'RepositoryAuthentication?': type('boolean').describe(
        'Deprecated: use SourceID instead. Use basic authentication to clone the Git repository.',
      ),
      'RepositoryPassword?': type('string').describe(
        'Deprecated: use SourceID instead. Password used in basic authentication.',
      ),
      'RepositoryReferenceName?': type('string'),
      'RepositoryURL?': type('string').describe(
        'Deprecated: use SourceID instead. URL of a Git repository hosting the Stack file.',
      ),
      'RepositoryUsername?': type('string').describe(
        'Deprecated: use SourceID instead. Username used in basic authentication.',
      ),
      'SourceID?': type('number.integer').describe(
        'SourceID references an existing Source for git credentials/URL.\nWhen set, the inline URL and authentication fields are ignored.',
      ),
      'TLSSkipVerify?': type('boolean').describe(
        'Deprecated: use SourceID instead. Skip TLS verification when cloning the Git repository.',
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'endpointId?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'Env?': type(PortainerPairSchema).array(),
      'Prune?': type('boolean'),
      'PullImage?': type('boolean').describe(
        'Deprecated(2.36): use RepullImageAndRedeploy instead for cleaner responsibility\nForce a pulling to current image with the original tag though the image is already the latest',
      ),
      'RepositoryAuthentication?': type('boolean').describe(
        'When true and RepositoryPassword is non-empty, stored credentials are replaced.',
      ),
      'RepositoryPassword?': type('string').describe(
        'Non-empty value (with RepositoryAuthentication=true) replaces stored credentials; leave blank to keep them.',
      ),
      'RepositoryReferenceName?': type('string'),
      'RepositoryUsername?': type('string'),
      'RepullImageAndRedeploy?': type('boolean').describe(
        'RepullImageAndRedeploy indicates whether to force repulling images and redeploying the stack',
      ),
      'StackName?': type('string'),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      EndpointID: type('number.integer').describe(
        'Environment(Endpoint) identifier of the target environment(endpoint) where the stack will be relocated',
      ),
      'Name?': type('string').describe('If provided will rename the migrated stack'),
      'SwarmID?': type('string').describe(
        'Swarm cluster identifier, must match the identifier of the cluster where the stack will be relocated',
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      endpointId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      endpointId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      endpointId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'AdditionalFiles?': type('string[]'),
      'AutoUpdate?': PortainerAutoUpdateSettingsSchema,
      'ComposeFormat?': type('boolean'),
      'ManifestFile?': type('string'),
      'Namespace?': type('string'),
      'RepositoryAuthentication?': type('boolean').describe(
        'Deprecated: use SourceID instead. Use basic authentication to clone the Git repository.',
      ),
      'RepositoryPassword?': type('string').describe(
        'Deprecated: use SourceID instead. Password used in basic authentication.',
      ),
      'RepositoryReferenceName?': type('string').describe(
        'Deprecated: use SourceID instead. Reference name of a Git repository hosting the Stack file.',
      ),
      'RepositoryURL?': type('string').describe(
        'Deprecated: use SourceID instead. URL of a Git repository hosting the Stack file.',
      ),
      'RepositoryUsername?': type('string').describe(
        'Deprecated: use SourceID instead. Username used in basic authentication.',
      ),
      'SourceID?': type('number.integer').describe(
        'SourceID references an existing Source for git credentials/URL.\nWhen set, the inline URL and authentication fields are ignored.',
      ),
      'StackName?': type('string'),
      'TLSSkipVerify?': type('boolean').describe(
        'Deprecated: use SourceID instead. TLSSkipVerify skips SSL verification when cloning the Git repository.',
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
    type({
      endpointId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'ComposeFormat?': type('boolean'),
      'FromAppTemplate?': type('boolean').describe('Whether the stack is from a app template'),
      'Namespace?': type('string'),
      'StackFileContent?': type('string'),
      'StackName?': type('string'),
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
    type({
      endpointId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'ComposeFormat?': type('boolean'),
      'ManifestURL?': type('string'),
      'Namespace?': type('string'),
      'StackName?': type('string'),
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
    type({
      endpointId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      endpointId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'AdditionalFiles?': type('string[]').describe(
        'Applicable when deploying with multiple stack files',
      ),
      'AutoUpdate?': PortainerAutoUpdateSettingsSchema.describe(
        'Optional GitOps update configuration',
      ),
      'ComposeFile?': type('string').describe('Path to the Stack file inside the Git repository'),
      'Env?': type(PortainerPairSchema)
        .array()
        .describe('A list of environment variables used during stack deployment'),
      'FromAppTemplate?': type('boolean').describe('Whether the stack is from a app template'),
      Name: type('string').describe('Name of the stack'),
      'RepositoryAuthentication?': type('boolean').describe(
        'Deprecated: use SourceID instead. Use basic authentication to clone the Git repository.',
      ),
      'RepositoryPassword?': type('string').describe(
        'Deprecated: use SourceID instead. Password used in basic authentication.',
      ),
      'RepositoryReferenceName?': type('string').describe(
        'Reference name of a Git repository hosting the Stack file',
      ),
      'RepositoryURL?': type('string').describe(
        'Deprecated: use SourceID instead. URL of a Git repository hosting the Stack file.',
      ),
      'RepositoryUsername?': type('string').describe(
        'Deprecated: use SourceID instead. Username used in basic authentication.',
      ),
      'SourceID?': type('number.integer').describe(
        'SourceID references an existing Source for git credentials/URL.\nWhen set, the inline URL and authentication fields are ignored.',
      ),
      'TLSSkipVerify?': type('boolean').describe(
        'Deprecated: use SourceID instead. TLSSkipVerify skips SSL verification when cloning the Git repository.',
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
    type({
      endpointId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'Env?': type(PortainerPairSchema)
        .array()
        .describe('A list of environment variables used during stack deployment'),
      'FromAppTemplate?': type('boolean').describe('Whether the stack is from a app template'),
      Name: type('string').describe('Name of the stack'),
      StackFileContent: type('string').describe('Content of the Stack file'),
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
    type({
      endpointId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      endpointId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'AdditionalFiles?': type('string[]').describe(
        'Applicable when deploying with multiple stack files',
      ),
      'AutoUpdate?': PortainerAutoUpdateSettingsSchema.describe(
        'Optional GitOps update configuration',
      ),
      'ComposeFile?': type('string').describe('Path to the Stack file inside the Git repository'),
      'Env?': type(PortainerPairSchema)
        .array()
        .describe('A list of environment variables used during stack deployment'),
      'FromAppTemplate?': type('boolean').describe('Whether the stack is from a app template'),
      Name: type('string').describe('Name of the stack'),
      'RepositoryAuthentication?': type('boolean').describe(
        'Deprecated: use SourceID instead. Use basic authentication to clone the Git repository.',
      ),
      'RepositoryPassword?': type('string').describe(
        'Deprecated: use SourceID instead. Password used in basic authentication.',
      ),
      'RepositoryReferenceName?': type('string').describe(
        'Reference name of a Git repository hosting the Stack file',
      ),
      'RepositoryURL?': type('string').describe(
        'Deprecated: use SourceID instead. URL of a Git repository hosting the Stack file.',
      ),
      'RepositoryUsername?': type('string').describe(
        'Deprecated: use SourceID instead. Username used in basic authentication.',
      ),
      'SourceID?': type('number.integer').describe(
        'SourceID references an existing Source for git credentials/URL.\nWhen set, the inline URL and authentication fields are ignored.',
      ),
      SwarmID: type('string').describe('Swarm cluster identifier'),
      'TLSSkipVerify?': type('boolean').describe(
        'Deprecated: use SourceID instead. TLSSkipVerify skips SSL verification when cloning the Git repository.',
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
    type({
      endpointId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'Env?': type(PortainerPairSchema)
        .array()
        .describe('A list of environment variables used during stack deployment'),
      'FromAppTemplate?': type('boolean').describe('Whether the stack is from a app template'),
      Name: type('string').describe('Name of the stack'),
      StackFileContent: type('string').describe('Content of the Stack file'),
      SwarmID: type('string').describe('Swarm cluster identifier'),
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
    type({
      name: type('string'),
      'external?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      endpointId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
  .input(type({ webhookID: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
