import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  PortainerAutoUpdateSettingsSchema,
  PortainerPairSchema,
  PortainerStackSchema,
  StacksCreateKubernetesStackResponseSchema,
  StacksStackFileResponseSchema,
  StacksStackResponseSchema,
} from '../components'

const t = initTRPC.create()

export const stacksRouter = t.router({
  getStacks: t.procedure.input(v.partial(v.object({ filters: v.string() }))).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getStacksId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(StacksStackResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStacksId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        endpointId: v.optional(v.pipe(v.number(), v.integer())),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStacksId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        external: v.optional(v.boolean()),
        endpointId: v.pipe(v.number(), v.integer()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStacksIdAssociate: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        endpointId: v.pipe(v.number(), v.integer()),
        swarmId: v.pipe(v.number(), v.integer()),
        orphanedRunning: v.boolean(),
      }),
    )
    .output(PortainerStackSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStacksIdFile: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(StacksStackFileResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStacksIdGit: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        endpointId: v.optional(v.pipe(v.number(), v.integer())),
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
            v.description(
              'Deprecated: use SourceID instead. Password used in basic authentication.',
            ),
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
            v.description(
              'Deprecated: use SourceID instead. Username used in basic authentication.',
            ),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStacksIdGitRedeploy: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        endpointId: v.optional(v.pipe(v.number(), v.integer())),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStacksIdMigrate: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStacksIdStart: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        endpointId: v.pipe(v.number(), v.integer()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStacksIdStop: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        endpointId: v.pipe(v.number(), v.integer()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStacksCreateKubernetesRepository: t.procedure
    .input(
      v.object({
        endpointId: v.pipe(v.number(), v.integer()),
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
            v.description(
              'Deprecated: use SourceID instead. Password used in basic authentication.',
            ),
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
            v.description(
              'Deprecated: use SourceID instead. Username used in basic authentication.',
            ),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStacksCreateKubernetesString: t.procedure
    .input(
      v.object({
        endpointId: v.pipe(v.number(), v.integer()),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStacksCreateKubernetesUrl: t.procedure
    .input(
      v.object({
        endpointId: v.pipe(v.number(), v.integer()),
        ComposeFormat: v.optional(v.boolean()),
        ManifestURL: v.optional(v.string()),
        Namespace: v.optional(v.string()),
        StackName: v.optional(v.string()),
      }),
    )
    .output(StacksCreateKubernetesStackResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStacksCreateStandaloneFile: t.procedure
    .input(v.object({ endpointId: v.pipe(v.number(), v.integer()) }))
    .output(PortainerStackSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStacksCreateStandaloneRepository: t.procedure
    .input(
      v.object({
        endpointId: v.pipe(v.number(), v.integer()),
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
        ComposeFile: v.pipe(
          v.optional(v.string(), 'docker-compose.yml'),
          v.description('Path to the Stack file inside the Git repository'),
          v.metadata({ examples: ['docker-compose.yml'] }),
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
            v.description(
              'Deprecated: use SourceID instead. Password used in basic authentication.',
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
              'Deprecated: use SourceID instead. Username used in basic authentication.',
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
      }),
    )
    .output(PortainerStackSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStacksCreateStandaloneString: t.procedure
    .input(
      v.object({
        endpointId: v.pipe(v.number(), v.integer()),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStacksCreateSwarmFile: t.procedure
    .input(v.object({ endpointId: v.pipe(v.number(), v.integer()) }))
    .output(PortainerStackSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStacksCreateSwarmRepository: t.procedure
    .input(
      v.object({
        endpointId: v.pipe(v.number(), v.integer()),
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
        ComposeFile: v.pipe(
          v.optional(v.string(), 'docker-compose.yml'),
          v.description('Path to the Stack file inside the Git repository'),
          v.metadata({ examples: ['docker-compose.yml'] }),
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
            v.description(
              'Deprecated: use SourceID instead. Password used in basic authentication.',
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
              'Deprecated: use SourceID instead. Username used in basic authentication.',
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStacksCreateSwarmString: t.procedure
    .input(
      v.object({
        endpointId: v.pipe(v.number(), v.integer()),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStacksNameName: t.procedure
    .input(
      v.object({
        name: v.string(),
        external: v.optional(v.boolean()),
        endpointId: v.pipe(v.number(), v.integer()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStacksWebhooksWebhookID: t.procedure
    .input(v.object({ webhookID: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
