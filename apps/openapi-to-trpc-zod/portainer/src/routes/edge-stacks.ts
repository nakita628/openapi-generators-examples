import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  EdgestacksStackFileResponseSchema,
  PortainerEdgeStackDeploymentTypeSchema,
  PortainerEdgeStackSchema,
  PortainerEdgeStackStatusTypeSchema,
} from '../components'

const t = initTRPC.create()

export const edgeStacksRouter = t.router({
  getEdgeStacks: t.procedure
    .input(z.object({ summarizeStatuses: z.boolean().exactOptional() }))
    .output(z.array(PortainerEdgeStackSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEdgeStacksId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(PortainerEdgeStackSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEdgeStacksId: t.procedure
    .input(
      z.object({
        id: z.int(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEdgeStacksId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getEdgeStacksIdFile: t.procedure
    .input(z.object({ id: z.int() }))
    .output(EdgestacksStackFileResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEdgeStacksIdStatus: t.procedure
    .input(
      z.object({
        id: z.int(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEdgeStacksCreateFile: t.procedure
    .input(z.object({ dryrun: z.string().exactOptional() }))
    .output(PortainerEdgeStackSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEdgeStacksCreateRepository: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEdgeStacksCreateString: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
