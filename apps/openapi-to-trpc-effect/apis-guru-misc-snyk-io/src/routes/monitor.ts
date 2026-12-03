import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const monitorRouter = t.router({
  postMonitorDepGraph: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.optionalKey(Schema.String),
          depGraph: Schema.Struct({
            graph: Schema.Struct({
              nodes: Schema.Array(Schema.Unknown).annotate({
                description: 'Array of node objects.',
              }),
              rootNodeId: Schema.String.annotate({
                description: 'Root node id. Note the root node name is used as your project name.',
              }),
            }).annotate({
              description:
                'Graph object references each pkg and how they depend on each other through the deps property.',
            }),
            pkgManager: Schema.Struct({
              name: Schema.String.annotate({ description: 'Package manager name.' }),
              repositories: Schema.optionalKey(
                Schema.Array(Schema.Unknown).annotate({
                  description:
                    'A list of package repositories (i.e. maven-central, or npm) that defaults to the canonical package registry for the given package manager.',
                }),
              ),
            }).annotate({ description: 'Package manager information.' }),
            pkgs: Schema.Array(Schema.Unknown).annotate({
              description: 'Array of package dependencies.',
            }),
            schemaVersion: Schema.String.annotate({
              description: 'Snyk DepGraph library schema version.',
            }),
          }).annotate({
            description:
              'A [DepGraph data object](https://github.com/snyk/dep-graph#depgraphdata) defining all packages and their relationships.',
          }),
          meta: Schema.optionalKey(
            Schema.Struct({
              targetFramework: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Required for a NuGet or Paket DepGraph only. Specify the target framework in your project file using Target Framework Monikers (TFMs). For example, netstandard1.0, netcoreapp1.0 or net452. Test each framework separately if you have multiple defined.',
                }),
              ),
            }).annotate({ description: 'Project metadata' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
