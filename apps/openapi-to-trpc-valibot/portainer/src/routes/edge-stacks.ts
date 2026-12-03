import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  EdgestacksStackFileResponseSchema,
  PortainerEdgeStackDeploymentTypeSchema,
  PortainerEdgeStackSchema,
  PortainerEdgeStackStatusTypeSchema,
} from '../components'

const t = initTRPC.create()

export const edgeStacksRouter = t.router({
  getEdgeStacks: t.procedure
    .input(v.partial(v.object({ summarizeStatuses: v.boolean() })))
    .output(v.array(PortainerEdgeStackSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEdgeStacksId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(PortainerEdgeStackSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEdgeStacksId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEdgeStacksId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEdgeStacksIdFile: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(EdgestacksStackFileResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEdgeStacksIdStatus: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEdgeStacksCreateFile: t.procedure
    .input(v.partial(v.object({ dryrun: v.string() })))
    .output(PortainerEdgeStackSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEdgeStacksCreateRepository: t.procedure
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
        FilePathInRepository: v.pipe(
          v.optional(v.string(), 'docker-compose.yml'),
          v.description('Path to the Stack file inside the Git repository'),
          v.metadata({ examples: ['docker-compose.yml'] }),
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
            v.description(
              'Deprecated: Use SourceID instead. Password used in basic authentication.',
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
              'Deprecated: Use SourceID instead. URL of a Git repository hosting the Stack file.',
            ),
            v.metadata({ examples: ['https://github.com/openfaas/faas'] }),
          ),
        ),
        RepositoryUsername: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Deprecated: Use SourceID instead. Username used in basic authentication.',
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEdgeStacksCreateString: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
