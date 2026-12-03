import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  ArtifactsSchema,
  BuildDetailSchema,
  BuildParametersSchema,
  BuildSchema,
  BuildSummarySchema,
  BuildsSchema,
  EnvvarSchema,
  EnvvarsSchema,
  KeySchema,
  KeysSchema,
  ParallelSchema,
  ProjectsSchema,
  RevisionSchema,
  TagSchema,
  TestsSchema,
  UserSchema,
} from './components'

export const contract = {
  getMe: oc
    .route({
      method: 'GET',
      path: '/me',
      description: 'Provides information about the signed in user.\n',
      successDescription: 'signed in user',
    })
    .output(UserSchema),
  getProjectUsernameProject: oc
    .route({
      method: 'GET',
      path: '/project/{username}/{project}',
      description: 'Build summary for each of the last 30 builds for a single git repo.\n',
      successDescription: 'Build summary for each of the last 30 builds',
    })
    .input(
      v.object({
        username: v.string(),
        project: v.string(),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(100),
              ),
              '30',
            ),
            v.metadata({ default: 30 }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        filter: v.optional(v.picklist(['completed', 'successful', 'failed', 'running'])),
      }),
    )
    .output(BuildsSchema),
  postProjectUsernameProject: oc
    .route({
      method: 'POST',
      path: '/project/{username}/{project}',
      description: 'Triggers a new build, returns a summary of the build.\n',
      successStatus: 201,
      successDescription: 'returns a summary of the build',
    })
    .input(
      v.object({
        username: v.string(),
        project: v.string(),
        build_parameters: v.optional(BuildParametersSchema),
        parallel: v.optional(ParallelSchema),
        revision: v.optional(RevisionSchema),
        tag: v.optional(TagSchema),
      }),
    )
    .output(BuildSummarySchema),
  deleteProjectUsernameProjectBuildCache: oc
    .route({
      method: 'DELETE',
      path: '/project/{username}/{project}/build-cache',
      description: 'Clears the cache for a project.\n',
      successDescription: 'status message',
    })
    .input(v.object({ username: v.string(), project: v.string() }))
    .output(v.partial(v.object({ status: v.string() }))),
  getProjectUsernameProjectCheckoutKey: oc
    .route({
      method: 'GET',
      path: '/project/{username}/{project}/checkout-key',
      description: 'Lists checkout keys.\n',
      successDescription: 'checkout keys',
    })
    .input(v.object({ username: v.string(), project: v.string() }))
    .output(KeysSchema),
  postProjectUsernameProjectCheckoutKey: oc
    .route({
      method: 'POST',
      path: '/project/{username}/{project}/checkout-key',
      description: 'Creates a new checkout key.\nOnly usable with a user API token.\n',
      successDescription: 'checkout key',
    })
    .input(v.object({ username: v.string(), project: v.string() }))
    .output(KeySchema),
  getProjectUsernameProjectCheckoutKeyFingerprint: oc
    .route({
      method: 'GET',
      path: '/project/{username}/{project}/checkout-key/{fingerprint}',
      description: 'Get a checkout key.\n',
      successDescription: 'checkout key',
    })
    .input(v.object({ username: v.string(), project: v.string(), fingerprint: v.string() }))
    .output(KeySchema),
  deleteProjectUsernameProjectCheckoutKeyFingerprint: oc
    .route({
      method: 'DELETE',
      path: '/project/{username}/{project}/checkout-key/{fingerprint}',
      description: 'Delete a checkout key.\n',
      successDescription: 'status message',
    })
    .input(v.object({ username: v.string(), project: v.string(), fingerprint: v.string() }))
    .output(v.partial(v.object({ message: v.literal('OK') }))),
  getProjectUsernameProjectEnvvar: oc
    .route({
      method: 'GET',
      path: '/project/{username}/{project}/envvar',
      description: 'Lists the environment variables for :project\n',
      successDescription: 'XXX',
    })
    .input(v.object({ username: v.string(), project: v.string() }))
    .output(EnvvarsSchema),
  postProjectUsernameProjectEnvvar: oc
    .route({
      method: 'POST',
      path: '/project/{username}/{project}/envvar',
      description: 'Creates a new environment variable\n',
      successDescription: 'XXX',
    })
    .input(v.object({ username: v.string(), project: v.string() }))
    .output(EnvvarSchema),
  getProjectUsernameProjectEnvvarName: oc
    .route({
      method: 'GET',
      path: '/project/{username}/{project}/envvar/{name}',
      description: 'Gets the hidden value of environment variable :name\n',
      successDescription: 'XXX',
    })
    .input(v.object({ username: v.string(), project: v.string(), name: v.string() }))
    .output(EnvvarSchema),
  deleteProjectUsernameProjectEnvvarName: oc
    .route({
      method: 'DELETE',
      path: '/project/{username}/{project}/envvar/{name}',
      description: "Deletes the environment variable named ':name'\n",
      successDescription: "Deletes the environment variable named ':name'\n",
    })
    .input(v.object({ username: v.string(), project: v.string(), name: v.string() }))
    .output(v.partial(v.object({ message: v.literal('OK') }))),
  postProjectUsernameProjectSshKey: oc
    .route({
      method: 'POST',
      path: '/project/{username}/{project}/ssh-key',
      description:
        'Create an ssh key used to access external systems that require SSH key-based authentication\n',
      successStatus: 201,
    })
    .input(
      v.object({
        username: v.string(),
        project: v.string(),
        hostname: v.optional(v.string()),
        private_key: v.optional(v.string()),
      }),
    ),
  postProjectUsernameProjectTreeBranch: oc
    .route({
      method: 'POST',
      path: '/project/{username}/{project}/tree/{branch}',
      description:
        'Triggers a new build, returns a summary of the build.\nOptional build parameters can be set using an experimental API.\n\nNote: For more about build parameters, read about [using parameterized builds](https://circleci.com/docs/parameterized-builds/)\n',
      successStatus: 201,
      successDescription: 'returns a summary of the build',
    })
    .input(
      v.object({
        username: v.string(),
        project: v.string(),
        branch: v.string(),
        build_parameters: v.optional(BuildParametersSchema),
        parallel: v.optional(ParallelSchema),
        revision: v.optional(RevisionSchema),
      }),
    )
    .output(BuildSchema),
  getProjectUsernameProjectBuildNum: oc
    .route({
      method: 'GET',
      path: '/project/{username}/{project}/{build_num}',
      description:
        "Full details for a single build. The response includes all of the fields from the build summary.\nThis is also the payload for the [notification webhooks](/docs/configuration/#notify), in which case this object is the value to a key named 'payload'.\n",
      successDescription: 'Full details for a single build',
    })
    .input(
      v.object({
        username: v.string(),
        project: v.string(),
        build_num: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(BuildDetailSchema),
  getProjectUsernameProjectBuildNumArtifacts: oc
    .route({
      method: 'GET',
      path: '/project/{username}/{project}/{build_num}/artifacts',
      description: 'List the artifacts produced by a given build.\n',
      successDescription: 'List the artifacts produced by a given build',
    })
    .input(
      v.object({
        username: v.string(),
        project: v.string(),
        build_num: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(ArtifactsSchema),
  postProjectUsernameProjectBuildNumCancel: oc
    .route({
      method: 'POST',
      path: '/project/{username}/{project}/{build_num}/cancel',
      description: 'Cancels the build, returns a summary of the build.\n',
      successDescription: 'returns a summary of the build',
    })
    .input(
      v.object({
        username: v.string(),
        project: v.string(),
        build_num: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(BuildSchema),
  postProjectUsernameProjectBuildNumRetry: oc
    .route({
      method: 'POST',
      path: '/project/{username}/{project}/{build_num}/retry',
      description: 'Retries the build, returns a summary of the new build.\n',
      successDescription: 'returns a summary of the new build',
    })
    .input(
      v.object({
        username: v.string(),
        project: v.string(),
        build_num: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(BuildSchema),
  getProjectUsernameProjectBuildNumTests: oc
    .route({
      method: 'GET',
      path: '/project/{username}/{project}/{build_num}/tests',
      description:
        'Provides test metadata for a build\nNote: [Learn how to set up your builds to collect test metadata](https://circleci.com/docs/test-metadata/)\n',
      successDescription: 'test metadata for a build\n',
    })
    .input(
      v.object({
        username: v.string(),
        project: v.string(),
        build_num: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(TestsSchema),
  getProjects: oc
    .route({
      method: 'GET',
      path: '/projects',
      description:
        "List of all the projects you're following on CircleCI, with build information organized by branch.\n",
      successDescription: "List of all the projects you're following on CircleCI\n",
    })
    .output(ProjectsSchema),
  getRecentBuilds: oc
    .route({
      method: 'GET',
      path: '/recent-builds',
      description: 'Build summary for each of the last 30 recent builds, ordered by build_num.\n',
      successDescription: 'Build summary for each of the last 30 recent builds',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(100),
              ),
              '30',
            ),
            v.metadata({ default: 30 }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
      }),
    )
    .output(BuildsSchema),
  postUserHerokuKey: oc.route({
    method: 'POST',
    path: '/user/heroku-key',
    description: 'Adds your Heroku API key to CircleCI, takes apikey as form param name.\n',
    successStatus: 201,
  }),
}
