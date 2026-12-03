import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
  getStacks: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ filters: Schema.optionalKey(Schema.String) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStacksId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(StacksStackResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStacksId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          endpointId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          Env: Schema.optionalKey(
            Schema.Array(PortainerPairSchema).annotate({
              description: 'A list of environment(endpoint) variables used during stack deployment',
            }),
          ),
          Prune: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Prune services that are no longer referenced',
              jsonSchemaExamples: [true],
            }),
          ),
          PullImage: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Deprecated(2.36): use RepullImageAndRedeploy instead for cleaner responsibility\nForce a pulling to current image with the original tag though the image is already the latest',
              jsonSchemaExamples: [false],
            }),
          ),
          RepullImageAndRedeploy: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'RepullImageAndRedeploy indicates whether to force repulling images and redeploying the stack',
            }),
          ),
          StackFileContent: Schema.optionalKey(
            Schema.String.annotate({
              description: 'New content of the Stack file',
              jsonSchemaExamples: ['version: 3\n services:\n web:\n image:nginx'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PortainerStackSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStacksId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          external: Schema.optionalKey(Schema.Boolean),
          endpointId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStacksIdAssociate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          endpointId: Schema.Number.check(Schema.isInt()),
          swarmId: Schema.Number.check(Schema.isInt()),
          orphanedRunning: Schema.Boolean,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PortainerStackSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStacksIdFile: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(StacksStackFileResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStacksIdGit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          endpointId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          AdditionalFiles: Schema.optionalKey(Schema.Array(Schema.String)),
          AutoUpdate: Schema.optionalKey(PortainerAutoUpdateSettingsSchema),
          ConfigFilePath: Schema.optionalKey(Schema.String),
          Env: Schema.optionalKey(Schema.Array(PortainerPairSchema)),
          Prune: Schema.optionalKey(Schema.Boolean),
          RepositoryAuthentication: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Deprecated: use SourceID instead. Use basic authentication to clone the Git repository.',
            }),
          ),
          RepositoryPassword: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Deprecated: use SourceID instead. Password used in basic authentication.',
            }),
          ),
          RepositoryReferenceName: Schema.optionalKey(Schema.String),
          RepositoryURL: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Deprecated: use SourceID instead. URL of a Git repository hosting the Stack file.',
            }),
          ),
          RepositoryUsername: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Deprecated: use SourceID instead. Username used in basic authentication.',
            }),
          ),
          SourceID: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'SourceID references an existing Source for git credentials/URL.\nWhen set, the inline URL and authentication fields are ignored.',
            }),
          ),
          TLSSkipVerify: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Deprecated: use SourceID instead. Skip TLS verification when cloning the Git repository.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StacksStackResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStacksIdGitRedeploy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          endpointId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          Env: Schema.optionalKey(Schema.Array(PortainerPairSchema)),
          Prune: Schema.optionalKey(Schema.Boolean),
          PullImage: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Deprecated(2.36): use RepullImageAndRedeploy instead for cleaner responsibility\nForce a pulling to current image with the original tag though the image is already the latest',
              jsonSchemaExamples: [false],
            }),
          ),
          RepositoryAuthentication: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When true and RepositoryPassword is non-empty, stored credentials are replaced.',
            }),
          ),
          RepositoryPassword: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Non-empty value (with RepositoryAuthentication=true) replaces stored credentials; leave blank to keep them.',
            }),
          ),
          RepositoryReferenceName: Schema.optionalKey(Schema.String),
          RepositoryUsername: Schema.optionalKey(Schema.String),
          RepullImageAndRedeploy: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'RepullImageAndRedeploy indicates whether to force repulling images and redeploying the stack',
            }),
          ),
          StackName: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PortainerStackSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStacksIdMigrate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          EndpointID: Schema.Number.check(Schema.isInt()).annotate({
            description:
              'Environment(Endpoint) identifier of the target environment(endpoint) where the stack will be relocated',
            jsonSchemaExamples: [2],
          }),
          Name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'If provided will rename the migrated stack',
              jsonSchemaExamples: ['new-stack'],
            }),
          ),
          SwarmID: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Swarm cluster identifier, must match the identifier of the cluster where the stack will be relocated',
              jsonSchemaExamples: ['jpofkc0i9uo9wtx1zesuk649w'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PortainerStackSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStacksIdStart: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          endpointId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStacksIdStop: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          endpointId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStacksCreateKubernetesRepository: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          endpointId: Schema.Number.check(Schema.isInt()),
          AdditionalFiles: Schema.optionalKey(Schema.Array(Schema.String)),
          AutoUpdate: Schema.optionalKey(PortainerAutoUpdateSettingsSchema),
          ComposeFormat: Schema.optionalKey(Schema.Boolean),
          ManifestFile: Schema.optionalKey(Schema.String),
          Namespace: Schema.optionalKey(Schema.String),
          RepositoryAuthentication: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Deprecated: use SourceID instead. Use basic authentication to clone the Git repository.',
            }),
          ),
          RepositoryPassword: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Deprecated: use SourceID instead. Password used in basic authentication.',
            }),
          ),
          RepositoryReferenceName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Deprecated: use SourceID instead. Reference name of a Git repository hosting the Stack file.',
            }),
          ),
          RepositoryURL: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Deprecated: use SourceID instead. URL of a Git repository hosting the Stack file.',
            }),
          ),
          RepositoryUsername: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Deprecated: use SourceID instead. Username used in basic authentication.',
            }),
          ),
          SourceID: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'SourceID references an existing Source for git credentials/URL.\nWhen set, the inline URL and authentication fields are ignored.',
              jsonSchemaExamples: [1],
            }),
          ),
          StackName: Schema.optionalKey(Schema.String),
          TLSSkipVerify: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Deprecated: use SourceID instead. TLSSkipVerify skips SSL verification when cloning the Git repository.',
              jsonSchemaExamples: [false],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StacksCreateKubernetesStackResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStacksCreateKubernetesString: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          endpointId: Schema.Number.check(Schema.isInt()),
          ComposeFormat: Schema.optionalKey(Schema.Boolean),
          FromAppTemplate: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the stack is from a app template',
              jsonSchemaExamples: [false],
            }),
          ),
          Namespace: Schema.optionalKey(Schema.String),
          StackFileContent: Schema.optionalKey(Schema.String),
          StackName: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StacksCreateKubernetesStackResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStacksCreateKubernetesUrl: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          endpointId: Schema.Number.check(Schema.isInt()),
          ComposeFormat: Schema.optionalKey(Schema.Boolean),
          ManifestURL: Schema.optionalKey(Schema.String),
          Namespace: Schema.optionalKey(Schema.String),
          StackName: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StacksCreateKubernetesStackResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStacksCreateStandaloneFile: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ endpointId: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(PortainerStackSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStacksCreateStandaloneRepository: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          endpointId: Schema.Number.check(Schema.isInt()),
          AdditionalFiles: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Applicable when deploying with multiple stack files',
              jsonSchemaExamples: [['[nz.compose.yml', ' uat.compose.yml]']],
            }),
          ),
          AutoUpdate: Schema.optionalKey(
            PortainerAutoUpdateSettingsSchema.annotate({
              description: 'Optional GitOps update configuration',
            }),
          ),
          ComposeFile: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('docker-compose.yml')),
          ).annotate({
            description: 'Path to the Stack file inside the Git repository',
            jsonSchemaExamples: ['docker-compose.yml'],
          }),
          Env: Schema.optionalKey(
            Schema.Array(PortainerPairSchema).annotate({
              description: 'A list of environment variables used during stack deployment',
            }),
          ),
          FromAppTemplate: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the stack is from a app template',
              jsonSchemaExamples: [false],
            }),
          ),
          Name: Schema.String.annotate({
            description: 'Name of the stack',
            jsonSchemaExamples: ['myStack'],
          }),
          RepositoryAuthentication: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Deprecated: use SourceID instead. Use basic authentication to clone the Git repository.',
              jsonSchemaExamples: [true],
            }),
          ),
          RepositoryPassword: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Deprecated: use SourceID instead. Password used in basic authentication.',
              jsonSchemaExamples: ['myGitPassword'],
            }),
          ),
          RepositoryReferenceName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Reference name of a Git repository hosting the Stack file',
              jsonSchemaExamples: ['refs/heads/master'],
            }),
          ),
          RepositoryURL: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Deprecated: use SourceID instead. URL of a Git repository hosting the Stack file.',
              jsonSchemaExamples: ['https://github.com/openfaas/faas'],
            }),
          ),
          RepositoryUsername: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Deprecated: use SourceID instead. Username used in basic authentication.',
              jsonSchemaExamples: ['myGitUsername'],
            }),
          ),
          SourceID: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'SourceID references an existing Source for git credentials/URL.\nWhen set, the inline URL and authentication fields are ignored.',
              jsonSchemaExamples: [1],
            }),
          ),
          TLSSkipVerify: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Deprecated: use SourceID instead. TLSSkipVerify skips SSL verification when cloning the Git repository.',
              jsonSchemaExamples: [false],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PortainerStackSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStacksCreateStandaloneString: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          endpointId: Schema.Number.check(Schema.isInt()),
          Env: Schema.optionalKey(
            Schema.Array(PortainerPairSchema).annotate({
              description: 'A list of environment variables used during stack deployment',
            }),
          ),
          FromAppTemplate: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the stack is from a app template',
              jsonSchemaExamples: [false],
            }),
          ),
          Name: Schema.String.annotate({
            description: 'Name of the stack',
            jsonSchemaExamples: ['myStack'],
          }),
          StackFileContent: Schema.String.annotate({
            description: 'Content of the Stack file',
            jsonSchemaExamples: ['version: 3\n services:\n web:\n image:nginx'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PortainerStackSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStacksCreateSwarmFile: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ endpointId: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(PortainerStackSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStacksCreateSwarmRepository: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          endpointId: Schema.Number.check(Schema.isInt()),
          AdditionalFiles: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Applicable when deploying with multiple stack files',
              jsonSchemaExamples: [['[nz.compose.yml', ' uat.compose.yml]']],
            }),
          ),
          AutoUpdate: Schema.optionalKey(
            PortainerAutoUpdateSettingsSchema.annotate({
              description: 'Optional GitOps update configuration',
            }),
          ),
          ComposeFile: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('docker-compose.yml')),
          ).annotate({
            description: 'Path to the Stack file inside the Git repository',
            jsonSchemaExamples: ['docker-compose.yml'],
          }),
          Env: Schema.optionalKey(
            Schema.Array(PortainerPairSchema).annotate({
              description: 'A list of environment variables used during stack deployment',
            }),
          ),
          FromAppTemplate: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the stack is from a app template',
              jsonSchemaExamples: [false],
            }),
          ),
          Name: Schema.String.annotate({
            description: 'Name of the stack',
            jsonSchemaExamples: ['myStack'],
          }),
          RepositoryAuthentication: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Deprecated: use SourceID instead. Use basic authentication to clone the Git repository.',
              jsonSchemaExamples: [true],
            }),
          ),
          RepositoryPassword: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Deprecated: use SourceID instead. Password used in basic authentication.',
              jsonSchemaExamples: ['myGitPassword'],
            }),
          ),
          RepositoryReferenceName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Reference name of a Git repository hosting the Stack file',
              jsonSchemaExamples: ['refs/heads/master'],
            }),
          ),
          RepositoryURL: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Deprecated: use SourceID instead. URL of a Git repository hosting the Stack file.',
              jsonSchemaExamples: ['https://github.com/openfaas/faas'],
            }),
          ),
          RepositoryUsername: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Deprecated: use SourceID instead. Username used in basic authentication.',
              jsonSchemaExamples: ['myGitUsername'],
            }),
          ),
          SourceID: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'SourceID references an existing Source for git credentials/URL.\nWhen set, the inline URL and authentication fields are ignored.',
              jsonSchemaExamples: [1],
            }),
          ),
          SwarmID: Schema.String.annotate({
            description: 'Swarm cluster identifier',
            jsonSchemaExamples: ['jpofkc0i9uo9wtx1zesuk649w'],
          }),
          TLSSkipVerify: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Deprecated: use SourceID instead. TLSSkipVerify skips SSL verification when cloning the Git repository.',
              jsonSchemaExamples: [false],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PortainerStackSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStacksCreateSwarmString: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          endpointId: Schema.Number.check(Schema.isInt()),
          Env: Schema.optionalKey(
            Schema.Array(PortainerPairSchema).annotate({
              description: 'A list of environment variables used during stack deployment',
            }),
          ),
          FromAppTemplate: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the stack is from a app template',
              jsonSchemaExamples: [false],
            }),
          ),
          Name: Schema.String.annotate({
            description: 'Name of the stack',
            jsonSchemaExamples: ['myStack'],
          }),
          StackFileContent: Schema.String.annotate({
            description: 'Content of the Stack file',
            jsonSchemaExamples: ['version: 3\n services:\n web:\n image:nginx'],
          }),
          SwarmID: Schema.String.annotate({
            description: 'Swarm cluster identifier',
            jsonSchemaExamples: ['jpofkc0i9uo9wtx1zesuk649w'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PortainerStackSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStacksNameName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          external: Schema.optionalKey(Schema.Boolean),
          endpointId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStacksWebhooksWebhookID: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ webhookID: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
