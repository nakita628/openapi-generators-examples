import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  EdgestacksStackFileResponseSchema,
  PortainerEdgeStackDeploymentTypeSchema,
  PortainerEdgeStackSchema,
  PortainerEdgeStackStatusTypeSchema,
} from '../components'

const t = initTRPC.create()

export const edgeStacksRouter = t.router({
  getEdgeStacks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ summarizeStatuses: Schema.optionalKey(Schema.Boolean) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PortainerEdgeStackSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEdgeStacksId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(PortainerEdgeStackSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEdgeStacksId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          DeploymentType: Schema.optionalKey(PortainerEdgeStackDeploymentTypeSchema),
          EdgeGroups: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
          StackFileContent: Schema.optionalKey(Schema.String),
          UpdateVersion: Schema.optionalKey(Schema.Boolean),
          UseManifestNamespaces: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: "Uses the manifest's namespaces instead of the default one",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PortainerEdgeStackSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEdgeStacksId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEdgeStacksIdFile: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(EdgestacksStackFileResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEdgeStacksIdStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          EndpointID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          Error: Schema.optionalKey(Schema.String),
          Status: Schema.optionalKey(PortainerEdgeStackStatusTypeSchema),
          Time: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          Version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PortainerEdgeStackSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEdgeStacksCreateFile: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ dryrun: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(PortainerEdgeStackSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEdgeStacksCreateRepository: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dryrun: Schema.optionalKey(Schema.String),
          DeploymentType: Schema.optionalKey(
            PortainerEdgeStackDeploymentTypeSchema.annotate({
              description:
                "Deployment type to deploy this stack\nValid values are: 0 - 'compose', 1 - 'kubernetes'\ncompose is enabled only for docker environments\nkubernetes is enabled only for kubernetes environments",
              jsonSchemaExamples: [0],
            }),
          ),
          EdgeGroups: Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
            description: 'List of identifiers of EdgeGroups',
            jsonSchemaExamples: [[1]],
          }),
          FilePathInRepository: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('docker-compose.yml')),
          ).annotate({
            description: 'Path to the Stack file inside the Git repository',
            jsonSchemaExamples: ['docker-compose.yml'],
          }),
          Name: Schema.String.annotate({
            description:
              'Name of the stack\nMax length: 255\nName must only contains lowercase characters, numbers, hyphens, or underscores\nName must start with a lowercase character or number\nExample: stack-name or stack_123 or stackName',
            jsonSchemaExamples: ['stack-name'],
          }),
          Registries: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
              description: 'List of Registries to use for this stack',
            }),
          ),
          RepositoryAuthentication: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Deprecated: Use SourceID instead. Use basic authentication to clone the Git repository.',
              jsonSchemaExamples: [true],
            }),
          ),
          RepositoryPassword: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Deprecated: Use SourceID instead. Password used in basic authentication.',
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
                'Deprecated: Use SourceID instead. URL of a Git repository hosting the Stack file.',
              jsonSchemaExamples: ['https://github.com/openfaas/faas'],
            }),
          ),
          RepositoryUsername: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Deprecated: Use SourceID instead. Username used in basic authentication.',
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
                'Deprecated: Use SourceID instead. TLSSkipVerify skips SSL verification when cloning the Git repository.',
              jsonSchemaExamples: [false],
            }),
          ),
          UseManifestNamespaces: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: "Uses the manifest's namespaces instead of the default one",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PortainerEdgeStackSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEdgeStacksCreateString: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dryrun: Schema.optionalKey(Schema.String),
          DeploymentType: Schema.optionalKey(
            PortainerEdgeStackDeploymentTypeSchema.annotate({
              description:
                "Deployment type to deploy this stack\nValid values are: 0 - 'compose', 1 - 'kubernetes'\ncompose is enabled only for docker environments\nkubernetes is enabled only for kubernetes environments",
              jsonSchemaExamples: [0],
            }),
          ),
          EdgeGroups: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
              description: 'List of identifiers of EdgeGroups',
              jsonSchemaExamples: [[1]],
            }),
          ),
          Name: Schema.String.annotate({
            description:
              'Name of the stack\nMax length: 255\nName must only contains lowercase characters, numbers, hyphens, or underscores\nName must start with a lowercase character or number\nExample: stack-name or stack_123 or stackName',
            jsonSchemaExamples: ['stack-name'],
          }),
          Registries: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
              description: 'List of Registries to use for this stack',
            }),
          ),
          StackFileContent: Schema.String.annotate({
            description: 'Content of the Stack file',
            jsonSchemaExamples: ['version: 3\n services:\n web:\n image:nginx'],
          }),
          UseManifestNamespaces: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: "Uses the manifest's namespaces instead of the default one",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PortainerEdgeStackSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
