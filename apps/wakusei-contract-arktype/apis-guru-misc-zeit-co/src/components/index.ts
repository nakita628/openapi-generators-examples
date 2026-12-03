import { type } from 'arktype'

export const DeploymentSchema = type({
  id: type('string').describe('Unique identifier of the deployment'),
  meta: type({
    'BK_JOB_ID?': 'string',
    'BUILD_NUMBER?': 'string',
    'CIRCLE_BUILD_URL?': 'string',
    'CIRCLE_COMPARE_URL?': 'string',
    'COMMIT?': 'string',
    'GITHUB_SHA?': 'string',
    'TRAVIS_BUILD_WEB_URL?': 'string',
    'created-by?': 'string',
    'created_by?': 'string',
    'deploymentPrefix?': 'string',
    'gitSha?': 'string',
    'githubCommitAuthorLogin?': 'string',
    'githubCommitAuthorName?': 'string',
    'githubCommitMessage?': 'string',
    'githubCommitOrg?': 'string',
    'githubCommitRef?': 'string',
    'githubCommitRepo?': 'string',
    'githubCommitSha?': 'string',
    'githubDeployment?': 'string',
    'githubDeploymentAuthorizedBy?': 'string',
    'githubOrg?': 'string',
    'githubPrId?': 'string',
    'githubRepo?': 'string',
    'gitlabCommitAuthorAvatar?': 'string',
    'gitlabCommitAuthorLogin?': 'string',
    'gitlabCommitAuthorName?': 'string',
    'gitlabCommitMessage?': 'string',
    'gitlabCommitRef?': 'string',
    'gitlabCommitSha?': 'string',
    'gitlabDeployment?': 'string',
    'gitlabProjectId?': 'string',
    'gitlabProjectName?': 'string',
    'gitlabProjectNamespace?': 'string',
    'gitlabProjectPath?': 'string',
    'gl?': 'string',
    'targetDomain?': 'string',
    'useOldPipeline?': 'string',
  }),
  name: 'string',
  url: 'string',
})

export type DeploymentSchema = typeof DeploymentSchema.infer

export const EventSchema = type({
  created: 'number.integer',
  'createdAt?': 'number.integer',
  id: 'string',
  ownerId: 'string',
  'region?': 'string',
  'teamId?': 'string',
  userId: 'string',
  type: 'unknown',
})

export type EventSchema = typeof EventSchema.infer

export const WebhookSchema = type({
  configurationId: type('string').describe(
    'An id that corresponds to the configuration that generated the token that was used to create the webhook',
  ),
  createdAt: type('number.integer').describe('Timestamp that tells when was the webhook created'),
  events: type('string[]').describe(
    'An array with the event identifiers that the webhook can receive',
  ),
  id: type('string').describe('Id of the webhook'),
  name: type('string').describe('A name for the webhook that serves as a canonical description'),
  'ownerId?': type('string').describe('Id of the owner which can be a user or a team'),
  url: type('string').describe('The URL where the POST request will be sent'),
  onwerId: 'unknown',
}).describe('A webhook subscription with an URL where ZEIT will POST events.')

export type WebhookSchema = typeof WebhookSchema.infer
