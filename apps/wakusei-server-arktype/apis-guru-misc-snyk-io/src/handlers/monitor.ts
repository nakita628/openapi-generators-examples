import { os } from '@orpc/server'
import { type } from 'arktype'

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
    type({
      'org?': type('string'),
      depGraph: type({
        graph: type({
          nodes: type('unknown[]').describe('Array of node objects.'),
          rootNodeId: type('string').describe(
            'Root node id. Note the root node name is used as your project name.',
          ),
        }).describe(
          'Graph object references each pkg and how they depend on each other through the deps property.',
        ),
        pkgManager: type({
          name: type('string').describe('Package manager name.'),
          'repositories?': type('unknown[]').describe(
            'A list of package repositories (i.e. maven-central, or npm) that defaults to the canonical package registry for the given package manager.',
          ),
        }).describe('Package manager information.'),
        pkgs: type('unknown[]').describe('Array of package dependencies.'),
        schemaVersion: type('string').describe('Snyk DepGraph library schema version.'),
      }).describe(
        'A [DepGraph data object](https://github.com/snyk/dep-graph#depgraphdata) defining all packages and their relationships.',
      ),
      'meta?': type({
        'targetFramework?': type('string').describe(
          'Required for a NuGet or Paket DepGraph only. Specify the target framework in your project file using Target Framework Monikers (TFMs). For example, netstandard1.0, netcoreapp1.0 or net452. Test each framework separately if you have multiple defined.',
        ),
      }).describe('Project metadata'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
