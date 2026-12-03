import * as v from 'valibot'

export const DeploymentSchema = v.object({
  id: v.pipe(v.string(), v.description('Unique identifier of the deployment')),
  meta: v.partial(
    v.object({
      BK_JOB_ID: v.string(),
      BUILD_NUMBER: v.string(),
      CIRCLE_BUILD_URL: v.string(),
      CIRCLE_COMPARE_URL: v.string(),
      COMMIT: v.string(),
      GITHUB_SHA: v.string(),
      TRAVIS_BUILD_WEB_URL: v.string(),
      'created-by': v.string(),
      created_by: v.string(),
      deploymentPrefix: v.string(),
      gitSha: v.string(),
      githubCommitAuthorLogin: v.string(),
      githubCommitAuthorName: v.string(),
      githubCommitMessage: v.string(),
      githubCommitOrg: v.string(),
      githubCommitRef: v.string(),
      githubCommitRepo: v.string(),
      githubCommitSha: v.string(),
      githubDeployment: v.string(),
      githubDeploymentAuthorizedBy: v.string(),
      githubOrg: v.string(),
      githubPrId: v.string(),
      githubRepo: v.string(),
      gitlabCommitAuthorAvatar: v.string(),
      gitlabCommitAuthorLogin: v.string(),
      gitlabCommitAuthorName: v.string(),
      gitlabCommitMessage: v.string(),
      gitlabCommitRef: v.string(),
      gitlabCommitSha: v.string(),
      gitlabDeployment: v.string(),
      gitlabProjectId: v.string(),
      gitlabProjectName: v.string(),
      gitlabProjectNamespace: v.string(),
      gitlabProjectPath: v.string(),
      gl: v.string(),
      targetDomain: v.string(),
      useOldPipeline: v.string(),
    }),
  ),
  name: v.string(),
  url: v.string(),
})

export type DeploymentSchema = v.InferOutput<typeof DeploymentSchema>

export const EventSchema = v.pipe(
  v.looseObject({
    created: v.pipe(v.number(), v.integer()),
    createdAt: v.optional(v.pipe(v.number(), v.integer())),
    id: v.string(),
    ownerId: v.string(),
    region: v.optional(v.string()),
    teamId: v.optional(v.string()),
    userId: v.string(),
  }),
  v.check((input) => ['type'].every((key) => key in input)),
)

export type EventSchema = v.InferOutput<typeof EventSchema>

export const WebhookSchema = v.pipe(
  v.pipe(
    v.looseObject({
      configurationId: v.pipe(
        v.string(),
        v.description(
          'An id that corresponds to the configuration that generated the token that was used to create the webhook',
        ),
      ),
      createdAt: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Timestamp that tells when was the webhook created'),
      ),
      events: v.pipe(
        v.array(v.string()),
        v.description('An array with the event identifiers that the webhook can receive'),
      ),
      id: v.pipe(v.string(), v.description('Id of the webhook')),
      name: v.pipe(
        v.string(),
        v.description('A name for the webhook that serves as a canonical description'),
      ),
      ownerId: v.optional(
        v.pipe(v.string(), v.description('Id of the owner which can be a user or a team')),
      ),
      url: v.pipe(v.string(), v.description('The URL where the POST request will be sent')),
    }),
    v.check((input) => ['onwerId'].every((key) => key in input)),
  ),
  v.description('A webhook subscription with an URL where ZEIT will POST events.'),
)

export type WebhookSchema = v.InferOutput<typeof WebhookSchema>
