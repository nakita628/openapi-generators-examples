import * as z from 'zod'

export const DeploymentSchema = z.object({
  id: z.string().meta({ description: 'Unique identifier of the deployment' }),
  meta: z.object({
    BK_JOB_ID: z.string().exactOptional(),
    BUILD_NUMBER: z.string().exactOptional(),
    CIRCLE_BUILD_URL: z.string().exactOptional(),
    CIRCLE_COMPARE_URL: z.string().exactOptional(),
    COMMIT: z.string().exactOptional(),
    GITHUB_SHA: z.string().exactOptional(),
    TRAVIS_BUILD_WEB_URL: z.string().exactOptional(),
    'created-by': z.string().exactOptional(),
    created_by: z.string().exactOptional(),
    deploymentPrefix: z.string().exactOptional(),
    gitSha: z.string().exactOptional(),
    githubCommitAuthorLogin: z.string().exactOptional(),
    githubCommitAuthorName: z.string().exactOptional(),
    githubCommitMessage: z.string().exactOptional(),
    githubCommitOrg: z.string().exactOptional(),
    githubCommitRef: z.string().exactOptional(),
    githubCommitRepo: z.string().exactOptional(),
    githubCommitSha: z.string().exactOptional(),
    githubDeployment: z.string().exactOptional(),
    githubDeploymentAuthorizedBy: z.string().exactOptional(),
    githubOrg: z.string().exactOptional(),
    githubPrId: z.string().exactOptional(),
    githubRepo: z.string().exactOptional(),
    gitlabCommitAuthorAvatar: z.string().exactOptional(),
    gitlabCommitAuthorLogin: z.string().exactOptional(),
    gitlabCommitAuthorName: z.string().exactOptional(),
    gitlabCommitMessage: z.string().exactOptional(),
    gitlabCommitRef: z.string().exactOptional(),
    gitlabCommitSha: z.string().exactOptional(),
    gitlabDeployment: z.string().exactOptional(),
    gitlabProjectId: z.string().exactOptional(),
    gitlabProjectName: z.string().exactOptional(),
    gitlabProjectNamespace: z.string().exactOptional(),
    gitlabProjectPath: z.string().exactOptional(),
    gl: z.string().exactOptional(),
    targetDomain: z.string().exactOptional(),
    useOldPipeline: z.string().exactOptional(),
  }),
  name: z.string(),
  url: z.string(),
})

export type DeploymentSchema = z.infer<typeof DeploymentSchema>

export const EventSchema = z
  .looseObject({
    created: z.int(),
    createdAt: z.int().exactOptional(),
    id: z.string(),
    ownerId: z.string(),
    region: z.string().exactOptional(),
    teamId: z.string().exactOptional(),
    userId: z.string(),
  })
  .refine((val) => ['type'].every((key) => key in val))

export type EventSchema = z.infer<typeof EventSchema>

export const WebhookSchema = z
  .looseObject({
    configurationId: z
      .string()
      .meta({
        description:
          'An id that corresponds to the configuration that generated the token that was used to create the webhook',
      }),
    createdAt: z.int().meta({ description: 'Timestamp that tells when was the webhook created' }),
    events: z
      .array(z.string())
      .meta({ description: 'An array with the event identifiers that the webhook can receive' }),
    id: z.string().meta({ description: 'Id of the webhook' }),
    name: z
      .string()
      .meta({ description: 'A name for the webhook that serves as a canonical description' }),
    ownerId: z
      .string()
      .meta({ description: 'Id of the owner which can be a user or a team' })
      .exactOptional(),
    url: z.string().meta({ description: 'The URL where the POST request will be sent' }),
  })
  .refine((val) => ['onwerId'].every((key) => key in val))
  .meta({ description: 'A webhook subscription with an URL where ZEIT will POST events.' })

export type WebhookSchema = z.infer<typeof WebhookSchema>
