import { os } from '@orpc/server'
import * as z from 'zod'

export const postMonitorDepGraph = os
  .route({
    method: 'POST',
    path: '/monitor/dep-graph',
    tags: ['Monitor'],
    summary: 'Monitor Dep Graph',
    description:
      'Use this endpoint to monitor a [DepGraph data object](https://github.com/snyk/dep-graph#depgraphdata).',
  })
  .input(
    z.object({
      org: z.string().exactOptional(),
      depGraph: z
        .object({
          graph: z
            .object({
              nodes: z.array(z.any()).meta({ description: 'Array of node objects.' }),
              rootNodeId: z
                .string()
                .meta({
                  description:
                    'Root node id. Note the root node name is used as your project name.',
                }),
            })
            .meta({
              description:
                'Graph object references each pkg and how they depend on each other through the deps property.',
            }),
          pkgManager: z
            .object({
              name: z.string().meta({ description: 'Package manager name.' }),
              repositories: z
                .array(z.any())
                .meta({
                  description:
                    'A list of package repositories (i.e. maven-central, or npm) that defaults to the canonical package registry for the given package manager.',
                })
                .exactOptional(),
            })
            .meta({ description: 'Package manager information.' }),
          pkgs: z.array(z.any()).meta({ description: 'Array of package dependencies.' }),
          schemaVersion: z.string().meta({ description: 'Snyk DepGraph library schema version.' }),
        })
        .meta({
          description:
            'A [DepGraph data object](https://github.com/snyk/dep-graph#depgraphdata) defining all packages and their relationships.',
        }),
      meta: z
        .object({
          targetFramework: z
            .string()
            .meta({
              description:
                'Required for a NuGet or Paket DepGraph only. Specify the target framework in your project file using Target Framework Monikers (TFMs). For example, netstandard1.0, netcoreapp1.0 or net452. Test each framework separately if you have multiple defined.',
            })
            .exactOptional(),
        })
        .meta({ description: 'Project metadata' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
