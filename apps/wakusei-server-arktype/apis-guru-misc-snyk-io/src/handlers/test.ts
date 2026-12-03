import { os } from '@orpc/server'
import { type } from 'arktype'

export const postTestComposer = os
  .route({
    method: 'POST',
    path: '/test/composer',
    tags: ['Test'],
    summary: 'Test composer.json & composer.lock file',
    description:
      'You can test your Composer packages for issues according to their manifest file & lockfile using this action. It takes a JSON object containing a "target" `composer.json` and a `composer.lock`.',
  })
  .input(
    type({
      'encoding?': type("'plain' | 'base64'").describe('the encoding for the manifest files sent.'),
      files: type({
        additional: type('unknown[]').describe(
          'a lockfile encoded according the the "encoding" field.',
        ),
        target: type({ 'contents?': 'string' }).describe(
          'the `composer.json` file, encoded according the the "encoding" field.',
        ),
      }).describe('The manifest files:'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTestDepGraph = os
  .route({
    method: 'POST',
    path: '/test/dep-graph',
    tags: ['Test'],
    summary: 'Test Dep Graph',
    description:
      'Use this endpoint to find issues in a [DepGraph data object](https://github.com/snyk/dep-graph#depgraphdata).',
  })
  .input(
    type({
      'org?': type('string'),
      depGraph: type({
        graph: type({
          nodes: type('unknown[]').describe('Array of node objects.'),
          rootNodeId: type('string').describe('Root node id.'),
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
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTestGolangdep = os
  .route({
    method: 'POST',
    path: '/test/golangdep',
    tags: ['Test'],
    summary: 'Test Gopkg.toml & Gopkg.lock File',
    description:
      'You can test your Go dep packages for issues according to their manifest file & lockfile using this action. It takes a JSON object containing a "target" `Gopkg.toml` and a `Gopkg.lock`.',
  })
  .input(
    type({
      'org?': type('string'),
      'encoding?': type("'plain' | 'base64'").describe('the encoding for the manifest files sent.'),
      files: type({
        additional: type('unknown[]').describe(
          'a lockfile encoded according the the "encoding" field.',
        ),
        target: type({ 'contents?': 'string' }).describe(
          'the `Gopkg.toml` file, encoded according the the "encoding" field.',
        ),
      }).describe('The manifest files:'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTestGovendor = os
  .route({
    method: 'POST',
    path: '/test/govendor',
    tags: ['Test'],
    summary: 'Test vendor.json File',
    description:
      'You can test your Go vendor packages for issues according to their manifest file using this action. It takes a JSON object containing a "target" `vendor.json`.',
  })
  .input(
    type({
      'encoding?': type("'plain' | 'base64'").describe('the encoding for the manifest files sent.'),
      files: type({
        target: type({ 'contents?': 'string' }).describe(
          'the `vendor.json` file, encoded according the the "encoding" field.',
        ),
      }).describe('The manifest files:'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTestGradle = os
  .route({
    method: 'POST',
    path: '/test/gradle',
    tags: ['Test'],
    summary: 'Test gradle file',
    description:
      'You can test your Gradle packages for issues according to their manifest file using this action. It takes a JSON object containing the "target" `build.gradle`.',
  })
  .input(
    type({
      'encoding?': type("'plain' | 'base64'").describe('the encoding for the manifest files sent.'),
      files: type({
        target: type({
          contents: type('string').describe(
            'The contents of the file, encoded according to the `encoding` field.',
          ),
        }).describe('the manifest file, encoded according the the "encoding" field.'),
      }).describe('The manifest files:'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTestGradleGroupNameVersion = os
  .route({
    method: 'GET',
    path: '/test/gradle/{group}/{name}/{version}',
    tags: ['Test'],
    summary: 'Test for issues in a public package by group, name and version',
    description:
      'You can test `gradle` packages for issues according to their group, name and version. This is done via the maven endpoint (for Java), since the packages are hosted on maven central or a compatible repository. See "Maven" above for details.',
  })
  .input(
    type({
      group: type('string'),
      name: type('string'),
      version: type('string'),
      'org?': type('string'),
      'repository?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTestMaven = os
  .route({
    method: 'POST',
    path: '/test/maven',
    tags: ['Test'],
    summary: 'Test maven file',
    description:
      'You can test your Maven packages for issues according to their manifest file using this action. It takes a JSON object containing a the "target" `pom.xml`.\n\nAdditional manifest files, if they are needed, like parent `pom.xml` files, child poms, etc., according the the definitions in the target `pom.xml` file, should be supplied in the `additional` body parameter.',
  })
  .input(
    type({
      'org?': type('string'),
      'repository?': type('string'),
      'encoding?': type("'plain' | 'base64'").describe('the encoding for the manifest files sent.'),
      files: type({
        'additional?': type('unknown[]').describe(
          'additional manifest files (if needed), encoded according the the "encoding" field.',
        ),
        target: type({
          contents: type('string').describe(
            'The contents of the file, encoded according to the `encoding` field.',
          ),
        }).describe('the main/root manifest file, encoded according the the "encoding" field.'),
      }).describe('The manifest files:'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTestMavenGroupIdArtifactIdVersion = os
  .route({
    method: 'GET',
    path: '/test/maven/{groupId}/{artifactId}/{version}',
    tags: ['Test'],
    summary: 'Test for issues in a public package by group id, artifact id and version',
    description:
      'You can test `maven` packages for issues according to their [coordinates](https://maven.apache.org/pom.html#Maven_Coordinates): group ID, artifact ID and version. The repository hosting the package may also be customized (see the `repository` query parameter).',
  })
  .input(
    type({
      groupId: type('string'),
      artifactId: type('string'),
      version: type('string'),
      'org?': type('string'),
      'repository?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTestNpm = os
  .route({
    method: 'POST',
    path: '/test/npm',
    tags: ['Test'],
    summary: 'Test package.json & package-lock.json File',
    description:
      'You can test your npm packages for issues according to their manifest file & optional lockfile using this action. It takes a JSON object containing a "target" `package.json` and optionally a `package-lock.json`.',
  })
  .input(
    type({
      'encoding?': type("'plain' | 'base64'").describe('the encoding for the manifest files sent.'),
      files: type({
        'additional?': type('unknown[]').describe(
          'a lockfile can be sent (if needed), encoded according the the "encoding" field.',
        ),
        target: type({
          contents: type('string').describe('the contents of `package.json` as a string.'),
        }).describe('the `package.json` file, encoded according the the "encoding" field.'),
      }).describe('The manifest files:'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTestNpmPackageNameVersion = os
  .route({
    method: 'GET',
    path: '/test/npm/{packageName}/{version}',
    tags: ['Test'],
    summary: 'Test for issues in a public package by name and version',
    description: 'You can test `npm` packages for issues according to their name and version.',
  })
  .input(type({ packageName: type('string'), version: type('string'), 'org?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTestPip = os
  .route({
    method: 'POST',
    path: '/test/pip',
    tags: ['Test'],
    summary: 'Test requirements.txt file',
    description:
      'You can test your pip packages for issues according to their manifest file using this action. It takes a JSON object containing a the "target" `requirements.txt`.',
  })
  .input(
    type({
      'encoding?': type("'plain' | 'base64'").describe('the encoding for the manifest files sent.'),
      files: type({
        target: type({
          contents: type('string').describe(
            'the contents of `requirements.txt` as a string, encoded according to `encoding` above.',
          ),
        }).describe('the `requirements.txt` file, encoded according the the "encoding" field.'),
      }).describe('The manifest files:'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTestPipPackageNameVersion = os
  .route({
    method: 'GET',
    path: '/test/pip/{packageName}/{version}',
    tags: ['Test'],
    summary: 'Test for issues in a public package by name and version',
    description: 'You can test `pip` packages for issues according to their name and version.',
  })
  .input(type({ packageName: type('string'), version: type('string'), 'org?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTestRubygems = os
  .route({
    method: 'POST',
    path: '/test/rubygems',
    tags: ['Test'],
    summary: 'Test gemfile.lock file',
    description:
      'You can test your rubygems applications for issues according to their lockfile using this action. It takes a JSON object containing a the "target" `Gemfile.lock`.',
  })
  .input(
    type({
      'encoding?': type("'plain' | 'base64'").describe('the encoding for the manifest files sent.'),
      files: type({
        target: type({
          contents: type('string').describe('the contents of `Gemfile.lock` as a string.'),
        }).describe('the `Gemfile.lock` file, encoded according the the "encoding" field.'),
      }).describe('The manifest files:'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTestRubygemsGemNameVersion = os
  .route({
    method: 'GET',
    path: '/test/rubygems/{gemName}/{version}',
    tags: ['Test'],
    summary: 'Test for issues in a public gem by name and version',
    description: 'You can test `rubygems` packages for issues according to their name and version.',
  })
  .input(type({ gemName: type('string'), version: type('string'), 'org?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTestSbt = os
  .route({
    method: 'POST',
    path: '/test/sbt',
    tags: ['Test'],
    summary: 'Test sbt file',
    description:
      'You can test your `sbt` packages for issues according to their manifest file using this action. It takes a JSON object containing a the "target" `build.sbt`.',
  })
  .input(
    type({
      'encoding?': type("'plain' | 'base64'").describe('the encoding for the manifest files sent.'),
      files: type({
        target: type({
          contents: type('string').describe(
            'The contents of the file, encoded according to the `encoding` field.',
          ),
        }).describe('the manifest file, encoded according the the "encoding" field.'),
      }).describe('The manifest files:'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTestSbtGroupIdArtifactIdVersion = os
  .route({
    method: 'GET',
    path: '/test/sbt/{groupId}/{artifactId}/{version}',
    tags: ['Test'],
    summary: 'Test for issues in a public package by group id, artifact id and version',
    description:
      'You can test `sbt` packages for issues according to their group ID, artifact ID and version. This is done via the maven endpoint (for Java), since the packages are hosted on maven central or a compatible repository. See "Maven" above for details.',
  })
  .input(
    type({
      groupId: type('string'),
      artifactId: type('string'),
      version: type('string'),
      'org?': type('string'),
      'repository?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTestYarn = os
  .route({
    method: 'POST',
    path: '/test/yarn',
    tags: ['Test'],
    summary: 'Test package.json & yarn.lock File',
    description:
      'You can test your yarn packages for issues according to their manifest file & lockfile using this action. It takes a JSON object containing a "target" `package.json` and a `yarn.lock`.',
  })
  .input(
    type({
      'encoding?': type("'plain' | 'base64'").describe('the encoding for the manifest files sent.'),
      files: type({
        'additional?': type('unknown[]').describe(
          'a lockfile can be sent (if needed), encoded according the the "encoding" field.',
        ),
        target: type({
          contents: type('string').describe('the contents of `package.json` as a string.'),
        }).describe('the `package.json` file, encoded according the the "encoding" field.'),
      }).describe('The manifest files:'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
