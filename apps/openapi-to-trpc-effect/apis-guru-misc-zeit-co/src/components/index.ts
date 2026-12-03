import { Schema } from 'effect'

export const DeploymentSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'Unique identifier of the deployment' }),
  meta: Schema.Struct({
    BK_JOB_ID: Schema.optionalKey(Schema.String),
    BUILD_NUMBER: Schema.optionalKey(Schema.String),
    CIRCLE_BUILD_URL: Schema.optionalKey(Schema.String),
    CIRCLE_COMPARE_URL: Schema.optionalKey(Schema.String),
    COMMIT: Schema.optionalKey(Schema.String),
    GITHUB_SHA: Schema.optionalKey(Schema.String),
    TRAVIS_BUILD_WEB_URL: Schema.optionalKey(Schema.String),
    'created-by': Schema.optionalKey(Schema.String),
    created_by: Schema.optionalKey(Schema.String),
    deploymentPrefix: Schema.optionalKey(Schema.String),
    gitSha: Schema.optionalKey(Schema.String),
    githubCommitAuthorLogin: Schema.optionalKey(Schema.String),
    githubCommitAuthorName: Schema.optionalKey(Schema.String),
    githubCommitMessage: Schema.optionalKey(Schema.String),
    githubCommitOrg: Schema.optionalKey(Schema.String),
    githubCommitRef: Schema.optionalKey(Schema.String),
    githubCommitRepo: Schema.optionalKey(Schema.String),
    githubCommitSha: Schema.optionalKey(Schema.String),
    githubDeployment: Schema.optionalKey(Schema.String),
    githubDeploymentAuthorizedBy: Schema.optionalKey(Schema.String),
    githubOrg: Schema.optionalKey(Schema.String),
    githubPrId: Schema.optionalKey(Schema.String),
    githubRepo: Schema.optionalKey(Schema.String),
    gitlabCommitAuthorAvatar: Schema.optionalKey(Schema.String),
    gitlabCommitAuthorLogin: Schema.optionalKey(Schema.String),
    gitlabCommitAuthorName: Schema.optionalKey(Schema.String),
    gitlabCommitMessage: Schema.optionalKey(Schema.String),
    gitlabCommitRef: Schema.optionalKey(Schema.String),
    gitlabCommitSha: Schema.optionalKey(Schema.String),
    gitlabDeployment: Schema.optionalKey(Schema.String),
    gitlabProjectId: Schema.optionalKey(Schema.String),
    gitlabProjectName: Schema.optionalKey(Schema.String),
    gitlabProjectNamespace: Schema.optionalKey(Schema.String),
    gitlabProjectPath: Schema.optionalKey(Schema.String),
    gl: Schema.optionalKey(Schema.String),
    targetDomain: Schema.optionalKey(Schema.String),
    useOldPipeline: Schema.optionalKey(Schema.String),
  }),
  name: Schema.String,
  url: Schema.String,
})

export type DeploymentSchema = Schema.Schema.Type<typeof DeploymentSchema>

export const EventSchema = Schema.StructWithRest(
  Schema.Struct({
    created: Schema.Number.check(Schema.isInt()),
    createdAt: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    id: Schema.String,
    ownerId: Schema.String,
    region: Schema.optionalKey(Schema.String),
    teamId: Schema.optionalKey(Schema.String),
    userId: Schema.String,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => ['type'].every((key) => key in input)))

export type EventSchema = Schema.Schema.Type<typeof EventSchema>

export const WebhookSchema = Schema.StructWithRest(
  Schema.Struct({
    configurationId: Schema.String.annotate({
      description:
        'An id that corresponds to the configuration that generated the token that was used to create the webhook',
    }),
    createdAt: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Timestamp that tells when was the webhook created',
    }),
    events: Schema.Array(Schema.String).annotate({
      description: 'An array with the event identifiers that the webhook can receive',
    }),
    id: Schema.String.annotate({ description: 'Id of the webhook' }),
    name: Schema.String.annotate({
      description: 'A name for the webhook that serves as a canonical description',
    }),
    ownerId: Schema.optionalKey(
      Schema.String.annotate({ description: 'Id of the owner which can be a user or a team' }),
    ),
    url: Schema.String.annotate({ description: 'The URL where the POST request will be sent' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => ['onwerId'].every((key) => key in input)))
  .annotate({ description: 'A webhook subscription with an URL where ZEIT will POST events.' })

export type WebhookSchema = Schema.Schema.Type<typeof WebhookSchema>
