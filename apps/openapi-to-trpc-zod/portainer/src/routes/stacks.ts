import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
  getStacks: t.procedure.input(z.object({ filters: z.string().exactOptional() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getStacksId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(StacksStackResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStacksId: t.procedure
    .input(
      z.object({
        id: z.int(),
        endpointId: z.int().exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStacksId: t.procedure
    .input(z.object({ id: z.int(), external: z.boolean().exactOptional(), endpointId: z.int() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStacksIdAssociate: t.procedure
    .input(
      z.object({
        id: z.int(),
        endpointId: z.int(),
        swarmId: z.int(),
        orphanedRunning: z.boolean(),
      }),
    )
    .output(PortainerStackSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStacksIdFile: t.procedure
    .input(z.object({ id: z.int() }))
    .output(StacksStackFileResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStacksIdGit: t.procedure
    .input(
      z.object({
        id: z.int(),
        endpointId: z.int().exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStacksIdGitRedeploy: t.procedure
    .input(
      z.object({
        id: z.int(),
        endpointId: z.int().exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStacksIdMigrate: t.procedure
    .input(
      z.object({
        id: z.int(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStacksIdStart: t.procedure
    .input(z.object({ id: z.int(), endpointId: z.int() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStacksIdStop: t.procedure
    .input(z.object({ id: z.int(), endpointId: z.int() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStacksCreateKubernetesRepository: t.procedure
    .input(
      z.object({
        endpointId: z.int(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStacksCreateKubernetesString: t.procedure
    .input(
      z.object({
        endpointId: z.int(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStacksCreateKubernetesUrl: t.procedure
    .input(
      z.object({
        endpointId: z.int(),
        ComposeFormat: z.boolean().exactOptional(),
        ManifestURL: z.string().exactOptional(),
        Namespace: z.string().exactOptional(),
        StackName: z.string().exactOptional(),
      }),
    )
    .output(StacksCreateKubernetesStackResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStacksCreateStandaloneFile: t.procedure
    .input(z.object({ endpointId: z.int() }))
    .output(PortainerStackSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStacksCreateStandaloneRepository: t.procedure
    .input(
      z.object({
        endpointId: z.int(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStacksCreateStandaloneString: t.procedure
    .input(
      z.object({
        endpointId: z.int(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStacksCreateSwarmFile: t.procedure
    .input(z.object({ endpointId: z.int() }))
    .output(PortainerStackSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStacksCreateSwarmRepository: t.procedure
    .input(
      z.object({
        endpointId: z.int(),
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
          .meta({
            description: 'Swarm cluster identifier',
            examples: ['jpofkc0i9uo9wtx1zesuk649w'],
          }),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStacksCreateSwarmString: t.procedure
    .input(
      z.object({
        endpointId: z.int(),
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
          .meta({
            description: 'Swarm cluster identifier',
            examples: ['jpofkc0i9uo9wtx1zesuk649w'],
          }),
      }),
    )
    .output(PortainerStackSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStacksNameName: t.procedure
    .input(
      z.object({ name: z.string(), external: z.boolean().exactOptional(), endpointId: z.int() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStacksWebhooksWebhookID: t.procedure
    .input(z.object({ webhookID: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
