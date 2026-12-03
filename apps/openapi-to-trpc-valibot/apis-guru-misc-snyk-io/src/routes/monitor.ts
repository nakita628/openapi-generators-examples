import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const monitorRouter = t.router({
  postMonitorDepGraph: t.procedure
    .input(
      v.object({
        org: v.optional(v.string()),
        depGraph: v.pipe(
          v.object({
            graph: v.pipe(
              v.object({
                nodes: v.pipe(v.array(v.any()), v.description('Array of node objects.')),
                rootNodeId: v.pipe(
                  v.string(),
                  v.description(
                    'Root node id. Note the root node name is used as your project name.',
                  ),
                ),
              }),
              v.description(
                'Graph object references each pkg and how they depend on each other through the deps property.',
              ),
            ),
            pkgManager: v.pipe(
              v.object({
                name: v.pipe(v.string(), v.description('Package manager name.')),
                repositories: v.optional(
                  v.pipe(
                    v.array(v.any()),
                    v.description(
                      'A list of package repositories (i.e. maven-central, or npm) that defaults to the canonical package registry for the given package manager.',
                    ),
                  ),
                ),
              }),
              v.description('Package manager information.'),
            ),
            pkgs: v.pipe(v.array(v.any()), v.description('Array of package dependencies.')),
            schemaVersion: v.pipe(
              v.string(),
              v.description('Snyk DepGraph library schema version.'),
            ),
          }),
          v.description(
            'A [DepGraph data object](https://github.com/snyk/dep-graph#depgraphdata) defining all packages and their relationships.',
          ),
        ),
        meta: v.optional(
          v.pipe(
            v.partial(
              v.object({
                targetFramework: v.pipe(
                  v.string(),
                  v.description(
                    'Required for a NuGet or Paket DepGraph only. Specify the target framework in your project file using Target Framework Monikers (TFMs). For example, netstandard1.0, netcoreapp1.0 or net452. Test each framework separately if you have multiple defined.',
                  ),
                ),
              }),
            ),
            v.description('Project metadata'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
