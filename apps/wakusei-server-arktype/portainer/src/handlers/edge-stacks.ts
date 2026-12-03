import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'summarizeStatuses?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type(PortainerEdgeStackSchema).array())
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'DeploymentType?': PortainerEdgeStackDeploymentTypeSchema,
      'EdgeGroups?': type('number.integer[]'),
      'StackFileContent?': type('string'),
      'UpdateVersion?': type('boolean'),
      'UseManifestNamespaces?': type('boolean').describe(
        "Uses the manifest's namespaces instead of the default one",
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'EndpointID?': type('number.integer'),
      'Error?': type('string'),
      'Status?': PortainerEdgeStackStatusTypeSchema,
      'Time?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'Version?': type('number.integer'),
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
  .input(type({ 'dryrun?': type('string') }))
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
    type({
      'dryrun?': type('string'),
      'DeploymentType?': PortainerEdgeStackDeploymentTypeSchema.describe(
        "Deployment type to deploy this stack\nValid values are: 0 - 'compose', 1 - 'kubernetes'\ncompose is enabled only for docker environments\nkubernetes is enabled only for kubernetes environments",
      ),
      EdgeGroups: type('number.integer[]').describe('List of identifiers of EdgeGroups'),
      'FilePathInRepository?': type('string').describe(
        'Path to the Stack file inside the Git repository',
      ),
      Name: type('string').describe(
        'Name of the stack\nMax length: 255\nName must only contains lowercase characters, numbers, hyphens, or underscores\nName must start with a lowercase character or number\nExample: stack-name or stack_123 or stackName',
      ),
      'Registries?': type('number.integer[]').describe('List of Registries to use for this stack'),
      'RepositoryAuthentication?': type('boolean').describe(
        'Deprecated: Use SourceID instead. Use basic authentication to clone the Git repository.',
      ),
      'RepositoryPassword?': type('string').describe(
        'Deprecated: Use SourceID instead. Password used in basic authentication.',
      ),
      'RepositoryReferenceName?': type('string').describe(
        'Reference name of a Git repository hosting the Stack file',
      ),
      'RepositoryURL?': type('string').describe(
        'Deprecated: Use SourceID instead. URL of a Git repository hosting the Stack file.',
      ),
      'RepositoryUsername?': type('string').describe(
        'Deprecated: Use SourceID instead. Username used in basic authentication.',
      ),
      'SourceID?': type('number.integer').describe(
        'SourceID references an existing Source for git credentials/URL.\nWhen set, the inline URL and authentication fields are ignored.',
      ),
      'TLSSkipVerify?': type('boolean').describe(
        'Deprecated: Use SourceID instead. TLSSkipVerify skips SSL verification when cloning the Git repository.',
      ),
      'UseManifestNamespaces?': type('boolean').describe(
        "Uses the manifest's namespaces instead of the default one",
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
    type({
      'dryrun?': type('string'),
      'DeploymentType?': PortainerEdgeStackDeploymentTypeSchema.describe(
        "Deployment type to deploy this stack\nValid values are: 0 - 'compose', 1 - 'kubernetes'\ncompose is enabled only for docker environments\nkubernetes is enabled only for kubernetes environments",
      ),
      'EdgeGroups?': type('number.integer[]').describe('List of identifiers of EdgeGroups'),
      Name: type('string').describe(
        'Name of the stack\nMax length: 255\nName must only contains lowercase characters, numbers, hyphens, or underscores\nName must start with a lowercase character or number\nExample: stack-name or stack_123 or stackName',
      ),
      'Registries?': type('number.integer[]').describe('List of Registries to use for this stack'),
      StackFileContent: type('string').describe('Content of the Stack file'),
      'UseManifestNamespaces?': type('boolean').describe(
        "Uses the manifest's namespaces instead of the default one",
      ),
    }),
  )
  .output(PortainerEdgeStackSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
