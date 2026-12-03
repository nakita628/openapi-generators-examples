import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AddonSchema,
  ApplicationSchema,
  AvatarSchema,
  ChangePasswordSchema,
  ConsoSchema,
  ConsumerSchema,
  CreditsSchema,
  DeploymentSchema,
  EnvSchema,
  InstanceSchema,
  KeySchema,
  ListEnvSchema,
  PaymentDataSchema,
  SecretSchema,
  SsoSchema,
  TokenSchema,
  URLSchema,
  UserSchema,
  VhostSchema,
  WannabeAddonSchema,
  WannabeApplicationSchema,
  WannabeConsumerSchema,
  WannabeOauthAppSchema,
  WannabePlanFeatureSchema,
  WannabeUserSchema,
} from '../components'

export const getSelf = os
  .route({
    method: 'GET',
    path: '/self',
    tags: ['all', 'self'],
    description: 'Get information about yourself',
    successDescription: 'getUser',
  })
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSelf = os
  .route({ method: 'PUT', path: '/self', tags: ['all', 'self'], successDescription: 'editUser' })
  .input(WannabeUserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSelf = os
  .route({
    method: 'DELETE',
    path: '/self',
    tags: ['all', 'self'],
    successDescription: 'deleteUser',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfAddons = os
  .route({
    method: 'GET',
    path: '/self/addons',
    tags: ['all', 'addons', 'self'],
    summary: 'Addon',
    description: 'Get all the addons',
    successDescription: 'getAddons',
  })
  .output(z.array(AddonSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSelfAddons = os
  .route({
    method: 'POST',
    path: '/self/addons',
    tags: ['all', 'addons', 'self'],
    successDescription: 'provisionAddon',
  })
  .input(WannabeAddonSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSelfAddonsPreorders = os
  .route({
    method: 'POST',
    path: '/self/addons/preorders',
    tags: ['all', 'addons', 'self'],
    successDescription: 'Status 200',
  })
  .input(WannabeAddonSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfAddonsAddonId = os
  .route({
    method: 'GET',
    path: '/self/addons/{addonId}',
    tags: ['all', 'addons', 'self'],
    summary: 'Specific addon',
    description: 'Get a specific addon',
    successDescription: 'getAddon',
  })
  .input(z.object({ addonId: z.string() }))
  .output(AddonSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSelfAddonsAddonId = os
  .route({
    method: 'PUT',
    path: '/self/addons/{addonId}',
    tags: ['all', 'addons', 'self'],
    successDescription: 'Update addon informations',
  })
  .input(
    z.object({
      addonId: z.string(),
      name: z.string(),
      payment: PaymentDataSchema,
      plan: z.string(),
      providerId: z.string().meta({ description: '' }),
      region: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSelfAddonsAddonId = os
  .route({
    method: 'DELETE',
    path: '/self/addons/{addonId}',
    tags: ['all', 'addons', 'self'],
    successDescription: 'deprovisionAddon',
  })
  .input(z.object({ addonId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfAddonsAddonIdApplications = os
  .route({
    method: 'GET',
    path: '/self/addons/{addonId}/applications',
    tags: ['all', 'addons', 'applications', 'self'],
    successDescription: 'getApplicationsLinkedToAddon',
  })
  .input(z.object({ addonId: z.string() }))
  .output(z.array(ApplicationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfAddonsAddonIdEnv = os
  .route({
    method: 'GET',
    path: '/self/addons/{addonId}/env',
    tags: ['all', 'addons', 'self'],
    successDescription: 'getAddonEnv',
  })
  .input(z.object({ addonId: z.string() }))
  .output(z.array(ListEnvSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSelfAddonsAddonIdPlan = os
  .route({
    method: 'PUT',
    path: '/self/addons/{addonId}/plan',
    tags: ['all', 'addons', 'self'],
    successDescription: 'Update plan of an add-on.',
  })
  .input(
    z.object({
      addonId: z.string(),
      features: z.array(WannabePlanFeatureSchema),
      name: z.string(),
      price: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      slug: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfAddonsAddonIdSso = os
  .route({
    method: 'GET',
    path: '/self/addons/{addonId}/sso',
    tags: ['all', 'addons', 'self'],
    successDescription: 'getSSOData',
  })
  .input(z.object({ addonId: z.string() }))
  .output(SsoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfAddonsAddonIdTags = os
  .route({
    method: 'GET',
    path: '/self/addons/{addonId}/tags',
    tags: ['all', 'addons', 'self'],
    successDescription: 'getAddonTags',
  })
  .input(z.object({ addonId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSelfAddonsAddonIdTagsTag = os
  .route({
    method: 'PUT',
    path: '/self/addons/{addonId}/tags/{tag}',
    tags: ['all', 'addons', 'self'],
    successDescription: 'addAddonTag',
  })
  .input(z.object({ tag: z.string(), addonId: z.string(), body: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSelfAddonsAddonIdTagsTag = os
  .route({
    method: 'DELETE',
    path: '/self/addons/{addonId}/tags/{tag}',
    tags: ['all', 'addons', 'self'],
    successDescription: 'deleteAddonTag',
  })
  .input(z.object({ tag: z.string(), addonId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfApplications = os
  .route({
    method: 'GET',
    path: '/self/applications',
    tags: ['all', 'applications', 'self'],
    successDescription: 'getApplications',
  })
  .output(z.array(ApplicationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSelfApplications = os
  .route({
    method: 'POST',
    path: '/self/applications',
    tags: ['all', 'applications', 'self'],
    description:
      'Creates an application. If you want to create a Github app, you need to replace the oauthApp field with what you will find here: https://github.com/CleverCloud/doc.clever-cloud.com/issues/179',
    successDescription: 'addApplication',
  })
  .input(WannabeApplicationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfApplicationsAppId = os
  .route({
    method: 'GET',
    path: '/self/applications/{appId}',
    tags: ['all', 'applications', 'self'],
    successDescription: 'getApplication',
  })
  .input(z.object({ appId: z.string() }))
  .output(ApplicationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSelfApplicationsAppId = os
  .route({
    method: 'PUT',
    path: '/self/applications/{appId}',
    tags: ['all', 'applications', 'self'],
    successDescription: 'editApplication',
  })
  .input(
    z.object({
      appId: z.string(),
      archived: z.boolean().default(false).exactOptional(),
      cancelOnPush: z.boolean().default(false).exactOptional(),
      deploy: z.string(),
      description: z.string().exactOptional(),
      enabled: z.boolean().default(false),
      favourite: z.boolean().default(false).exactOptional(),
      homogeneous: z.boolean().default(false).exactOptional(),
      instanceType: z.string().exactOptional(),
      instanceVariant: z.string().exactOptional(),
      instanceVersion: z.string().exactOptional(),
      maxFlavor: z.string().exactOptional(),
      maxInstances: z.int32(),
      minFlavor: z.string().exactOptional(),
      minInstances: z.int32(),
      name: z.string(),
      oauthApp: WannabeOauthAppSchema.exactOptional(),
      oauthAppId: z.string().exactOptional(),
      oauthService: z.string().exactOptional(),
      separateBuild: z.boolean().default(false).exactOptional(),
      shutdownable: z.boolean().default(false).exactOptional(),
      stickySessions: z.boolean().default(false).exactOptional(),
      tags: z.array(z.string()).exactOptional(),
      zone: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSelfApplicationsAppId = os
  .route({
    method: 'DELETE',
    path: '/self/applications/{appId}',
    tags: ['all', 'applications', 'self'],
    successDescription: 'deleteApplication',
  })
  .input(z.object({ appId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfApplicationsAppIdAddons = os
  .route({
    method: 'GET',
    path: '/self/applications/{appId}/addons',
    tags: ['all', 'addons', 'applications', 'self'],
    successDescription: 'getAddonsLinkedToApplication',
  })
  .input(z.object({ appId: z.string() }))
  .output(z.array(AddonSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSelfApplicationsAppIdAddons = os
  .route({
    method: 'POST',
    path: '/self/applications/{appId}/addons',
    tags: ['all', 'addons', 'applications', 'self'],
    successDescription: 'linkAddonToApplication',
  })
  .input(z.object({ appId: z.string(), body: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfApplicationsAppIdAddonsEnv = os
  .route({
    method: 'GET',
    path: '/self/applications/{appId}/addons/env',
    tags: ['all', 'addons', 'applications', 'self'],
    successDescription: 'getEnvOfAddonsLinkedToApplication',
  })
  .input(z.object({ appId: z.string() }))
  .output(z.array(EnvSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSelfApplicationsAppIdAddonsAddonId = os
  .route({
    method: 'DELETE',
    path: '/self/applications/{appId}/addons/{addonId}',
    tags: ['all', 'addons', 'applications', 'self'],
    successDescription: 'unlinkAddonFromApplication',
  })
  .input(z.object({ appId: z.string(), addonId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSelfApplicationsAppIdBranch = os
  .route({
    method: 'PUT',
    path: '/self/applications/{appId}/branch',
    tags: ['all', 'applications', 'self'],
    successDescription: 'Status 200',
  })
  .input(z.object({ appId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfApplicationsAppIdBranches = os
  .route({
    method: 'GET',
    path: '/self/applications/{appId}/branches',
    tags: ['all', 'applications', 'self'],
    successDescription: 'Status 200',
  })
  .input(z.object({ appId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSelfApplicationsAppIdBuildflavor = os
  .route({
    method: 'PUT',
    path: '/self/applications/{appId}/buildflavor',
    tags: ['all', 'applications', 'self'],
    successDescription: 'Status 200',
  })
  .input(z.object({ appId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfApplicationsAppIdDependencies = os
  .route({
    method: 'GET',
    path: '/self/applications/{appId}/dependencies',
    tags: ['all', 'applications', 'self'],
    successDescription: 'getApplicationDependencies',
  })
  .input(z.object({ appId: z.string() }))
  .output(z.array(ApplicationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfApplicationsAppIdDependenciesEnv = os
  .route({
    method: 'GET',
    path: '/self/applications/{appId}/dependencies/env',
    tags: ['all', 'applications', 'self'],
    successDescription: 'Get env variables defined by application dependencies',
  })
  .input(z.object({ appId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSelfApplicationsAppIdDependenciesDependencyId = os
  .route({
    method: 'PUT',
    path: '/self/applications/{appId}/dependencies/{dependencyId}',
    tags: ['all', 'applications', 'self'],
    successDescription: 'addApplicationDependency',
  })
  .input(
    z.object({
      dependencyId: z.string(),
      appId: z.string(),
      archived: z.boolean().default(false).exactOptional(),
      cancelOnPush: z.boolean().default(false).exactOptional(),
      deploy: z.string(),
      description: z.string().exactOptional(),
      enabled: z.boolean().default(false),
      favourite: z.boolean().default(false).exactOptional(),
      homogeneous: z.boolean().default(false).exactOptional(),
      instanceType: z.string().exactOptional(),
      instanceVariant: z.string().exactOptional(),
      instanceVersion: z.string().exactOptional(),
      maxFlavor: z.string().exactOptional(),
      maxInstances: z.int32(),
      minFlavor: z.string().exactOptional(),
      minInstances: z.int32(),
      name: z.string(),
      oauthApp: WannabeOauthAppSchema.exactOptional(),
      oauthAppId: z.string().exactOptional(),
      oauthService: z.string().exactOptional(),
      separateBuild: z.boolean().default(false).exactOptional(),
      shutdownable: z.boolean().default(false).exactOptional(),
      stickySessions: z.boolean().default(false).exactOptional(),
      tags: z.array(z.string()).exactOptional(),
      zone: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSelfApplicationsAppIdDependenciesDependencyId = os
  .route({
    method: 'DELETE',
    path: '/self/applications/{appId}/dependencies/{dependencyId}',
    tags: ['all', 'applications', 'self'],
    successDescription: 'deleteApplicationDependency',
  })
  .input(z.object({ dependencyId: z.string(), appId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfApplicationsAppIdDependents = os
  .route({
    method: 'GET',
    path: '/self/applications/{appId}/dependents',
    tags: ['all', 'applications', 'self'],
    successDescription: 'getApplicationDependents',
  })
  .input(z.object({ appId: z.string() }))
  .output(z.array(ApplicationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfApplicationsAppIdDeployments = os
  .route({
    method: 'GET',
    path: '/self/applications/{appId}/deployments',
    tags: ['all', 'applications', 'self'],
    successDescription: 'getApplicationDeployments',
  })
  .input(
    z.object({
      appId: z.string(),
      limit: z.string().exactOptional(),
      offset: z.string().exactOptional(),
      action: z.string().exactOptional(),
    }),
  )
  .output(z.array(DeploymentSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfApplicationsAppIdDeploymentsDeploymentId = os
  .route({
    method: 'GET',
    path: '/self/applications/{appId}/deployments/{deploymentId}',
    tags: ['all', 'applications', 'self'],
    successDescription: 'Status 200',
  })
  .input(z.object({ appId: z.string(), deploymentId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSelfApplicationsAppIdDeploymentsDeploymentIdInstances = os
  .route({
    method: 'DELETE',
    path: '/self/applications/{appId}/deployments/{deploymentId}/instances',
    tags: ['all', 'applications', 'self'],
    successDescription: 'cancelDeploy',
  })
  .input(z.object({ appId: z.string(), deploymentId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfApplicationsAppIdEnv = os
  .route({
    method: 'GET',
    path: '/self/applications/{appId}/env',
    tags: ['all', 'applications', 'self'],
    successDescription: 'editApplicationEnv',
  })
  .input(z.object({ appId: z.string() }))
  .output(z.array(ListEnvSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSelfApplicationsAppIdEnv = os
  .route({
    method: 'PUT',
    path: '/self/applications/{appId}/env',
    tags: ['all', 'applications', 'self'],
    successDescription: 'editApplicationEnvironment',
  })
  .input(z.object({ appId: z.string(), name: z.string(), value: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSelfApplicationsAppIdEnvEnvName = os
  .route({
    method: 'PUT',
    path: '/self/applications/{appId}/env/{envName}',
    tags: ['all', 'applications', 'self'],
    successDescription: 'editApplicationEnv',
  })
  .input(z.object({ appId: z.string(), envName: z.string(), name: z.string(), value: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSelfApplicationsAppIdEnvEnvName = os
  .route({
    method: 'DELETE',
    path: '/self/applications/{appId}/env/{envName}',
    tags: ['all', 'applications', 'self'],
    successDescription: 'removeApplicationEnv',
  })
  .input(z.object({ appId: z.string(), envName: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfApplicationsAppIdExposedEnv = os
  .route({
    method: 'GET',
    path: '/self/applications/{appId}/exposed_env',
    tags: ['all', 'applications', 'self'],
    successDescription: 'Status 200',
  })
  .input(z.object({ appId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSelfApplicationsAppIdExposedEnv = os
  .route({
    method: 'PUT',
    path: '/self/applications/{appId}/exposed_env',
    tags: ['all', 'applications', 'self'],
    successDescription: 'Status 200',
  })
  .input(z.object({ appId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfApplicationsAppIdInstances = os
  .route({
    method: 'GET',
    path: '/self/applications/{appId}/instances',
    tags: ['all', 'applications', 'self'],
    successDescription: 'getApplicationInstances',
  })
  .input(z.object({ appId: z.string() }))
  .output(z.array(InstanceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSelfApplicationsAppIdInstances = os
  .route({
    method: 'POST',
    path: '/self/applications/{appId}/instances',
    tags: ['all', 'applications', 'self'],
    successDescription: 'redeployApplication',
  })
  .input(z.object({ appId: z.string(), commit: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSelfApplicationsAppIdInstances = os
  .route({
    method: 'DELETE',
    path: '/self/applications/{appId}/instances',
    tags: ['all', 'applications', 'self'],
    successDescription: 'undeployApplication',
  })
  .input(z.object({ appId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfApplicationsAppIdInstancesInstanceId = os
  .route({
    method: 'GET',
    path: '/self/applications/{appId}/instances/{instanceId}',
    tags: ['all', 'applications', 'self'],
    successDescription: 'Status 200',
  })
  .input(z.object({ instanceId: z.string(), appId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfApplicationsAppIdTags = os
  .route({
    method: 'GET',
    path: '/self/applications/{appId}/tags',
    tags: ['all', 'applications', 'self'],
    successDescription: 'getApplicationTags',
  })
  .input(z.object({ appId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSelfApplicationsAppIdTagsTag = os
  .route({
    method: 'PUT',
    path: '/self/applications/{appId}/tags/{tag}',
    tags: ['all', 'applications', 'self'],
    successDescription: 'addApplicationTag',
  })
  .input(z.object({ appId: z.string(), tag: z.string(), body: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSelfApplicationsAppIdTagsTag = os
  .route({
    method: 'DELETE',
    path: '/self/applications/{appId}/tags/{tag}',
    tags: ['all', 'applications', 'self'],
    successDescription: 'deleteApplicationTag',
  })
  .input(z.object({ appId: z.string(), tag: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfApplicationsAppIdVhosts = os
  .route({
    method: 'GET',
    path: '/self/applications/{appId}/vhosts',
    tags: ['all', 'applications', 'self'],
    successDescription: 'getVhosts',
  })
  .input(z.object({ appId: z.string() }))
  .output(z.array(VhostSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfApplicationsAppIdVhostsFavourite = os
  .route({
    method: 'GET',
    path: '/self/applications/{appId}/vhosts/favourite',
    tags: ['all', 'applications', 'self'],
    successDescription: 'getFavouriteVhost',
  })
  .input(z.object({ appId: z.string() }))
  .output(VhostSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSelfApplicationsAppIdVhostsFavourite = os
  .route({
    method: 'PUT',
    path: '/self/applications/{appId}/vhosts/favourite',
    tags: ['all', 'applications', 'self'],
    successDescription: 'markFavouriteVhost',
  })
  .input(z.object({ appId: z.string(), fqdn: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSelfApplicationsAppIdVhostsFavourite = os
  .route({
    method: 'DELETE',
    path: '/self/applications/{appId}/vhosts/favourite',
    tags: ['all', 'applications', 'self'],
    successDescription: 'unmarkFavouriteVhost',
  })
  .input(z.object({ appId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSelfApplicationsAppIdVhostsDomain = os
  .route({
    method: 'PUT',
    path: '/self/applications/{appId}/vhosts/{domain}',
    tags: ['all', 'applications', 'self'],
    successDescription: 'addVhost',
  })
  .input(z.object({ appId: z.string(), domain: z.string(), fqdn: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSelfApplicationsAppIdVhostsDomain = os
  .route({
    method: 'DELETE',
    path: '/self/applications/{appId}/vhosts/{domain}',
    tags: ['all', 'applications', 'self'],
    successDescription: 'removeVhost',
  })
  .input(z.object({ appId: z.string(), domain: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSelfAvatar = os
  .route({
    method: 'PUT',
    path: '/self/avatar',
    tags: ['all', 'self'],
    successDescription: 'setUserAvatar\nsetUserAvatarFromSource',
  })
  .input(AvatarSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSelfChangePassword = os
  .route({
    method: 'PUT',
    path: '/self/change_password',
    tags: ['all', 'self'],
    successDescription: 'changeUserPassword',
  })
  .output(ChangePasswordSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfCliTokens = os
  .route({
    method: 'GET',
    path: '/self/cli_tokens',
    tags: ['all', 'self'],
    successDescription: 'Status 200',
  })
  .input(z.object({ cli_token: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfConfirmationEmail = os
  .route({
    method: 'GET',
    path: '/self/confirmation_email',
    tags: ['all', 'self'],
    successDescription: 'getConfirmationEmail',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfConsumers = os
  .route({
    method: 'GET',
    path: '/self/consumers',
    tags: ['all', 'self'],
    successDescription: 'getConsumers',
  })
  .output(z.array(ConsumerSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSelfConsumers = os
  .route({
    method: 'POST',
    path: '/self/consumers',
    tags: ['all', 'self'],
    successDescription: 'createConsumer',
  })
  .input(WannabeConsumerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfConsumersKey = os
  .route({
    method: 'GET',
    path: '/self/consumers/{key}',
    tags: ['all', 'self'],
    successDescription: 'getConsumer',
  })
  .input(z.object({ key: z.string() }))
  .output(ConsumerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSelfConsumersKey = os
  .route({
    method: 'PUT',
    path: '/self/consumers/{key}',
    tags: ['all', 'self'],
    successDescription: 'PUT same consumer data as in POST.',
  })
  .input(
    z.object({
      key: z.string(),
      baseUrl: URLSchema,
      description: z.string().exactOptional(),
      name: z.string(),
      picture: z.string().meta({ description: '' }).exactOptional(),
      rights: z.object({ activated: z.boolean().default(false), right: z.string() }),
      url: URLSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSelfConsumersKey = os
  .route({
    method: 'DELETE',
    path: '/self/consumers/{key}',
    tags: ['all', 'self'],
    successDescription: 'deleteConsumer',
  })
  .input(z.object({ key: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfConsumersKeySecret = os
  .route({
    method: 'GET',
    path: '/self/consumers/{key}/secret',
    tags: ['all', 'self'],
    successDescription: 'getConsumerSecret',
  })
  .input(z.object({ key: z.string() }))
  .output(SecretSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfConsumptions = os
  .route({
    method: 'GET',
    path: '/self/consumptions',
    tags: ['all', 'self'],
    successDescription: 'getConsumptions',
  })
  .input(
    z.object({
      appId: z.string().exactOptional(),
      from: z.string().exactOptional(),
      to: z.string().exactOptional(),
    }),
  )
  .output(ConsoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfCredits = os
  .route({
    method: 'GET',
    path: '/self/credits',
    tags: ['all', 'self'],
    successDescription: 'getAmount',
  })
  .output(CreditsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfEmails = os
  .route({
    method: 'GET',
    path: '/self/emails',
    tags: ['all', 'self'],
    successDescription: 'getEmailAddresses',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSelfEmailsEmail = os
  .route({
    method: 'PUT',
    path: '/self/emails/{email}',
    tags: ['all', 'self'],
    successDescription: 'addEmailAddress',
  })
  .input(z.object({ email: z.string(), body: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSelfEmailsEmail = os
  .route({
    method: 'DELETE',
    path: '/self/emails/{email}',
    tags: ['all', 'self'],
    successDescription: 'removeEmailAddress',
  })
  .input(z.object({ email: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfId = os
  .route({ method: 'GET', path: '/self/id', tags: ['all', 'self'], successDescription: 'getId' })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfInstances = os
  .route({
    method: 'GET',
    path: '/self/instances',
    tags: ['all', 'self'],
    successDescription: 'getInstancesForAllApps',
  })
  .output(z.array(InstanceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfKeys = os
  .route({
    method: 'GET',
    path: '/self/keys',
    tags: ['all', 'self'],
    successDescription: 'getSshKeys',
  })
  .output(z.array(KeySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSelfKeysKey = os
  .route({
    method: 'PUT',
    path: '/self/keys/{key}',
    tags: ['all', 'self'],
    successDescription: 'addSshKey',
  })
  .input(z.object({ key: z.string(), body: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSelfKeysKey = os
  .route({
    method: 'DELETE',
    path: '/self/keys/{key}',
    tags: ['all', 'self'],
    successDescription: 'removeSshKey',
  })
  .input(z.object({ key: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSelfMfaKind = os
  .route({
    method: 'POST',
    path: '/self/mfa/{kind}',
    tags: ['all', 'self'],
    successDescription: 'Status 200',
  })
  .input(z.object({ kind: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSelfMfaKind = os
  .route({
    method: 'PUT',
    path: '/self/mfa/{kind}',
    tags: ['all', 'self'],
    successDescription: 'Status 200',
  })
  .input(z.object({ kind: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSelfMfaKind = os
  .route({
    method: 'DELETE',
    path: '/self/mfa/{kind}',
    tags: ['all', 'self'],
    successDescription: 'Status 200',
  })
  .input(z.object({ kind: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfMfaKindBackupcodes = os
  .route({
    method: 'GET',
    path: '/self/mfa/{kind}/backupcodes',
    tags: ['all', 'self'],
    successDescription: 'Status 200',
  })
  .input(z.object({ kind: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSelfMfaKindConfirmation = os
  .route({
    method: 'POST',
    path: '/self/mfa/{kind}/confirmation',
    tags: ['all', 'self'],
    successDescription: 'Status 200',
  })
  .input(z.object({ kind: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfPaymentInfo = os
  .route({
    method: 'GET',
    path: '/self/payment-info',
    tags: ['all', 'self'],
    successDescription: 'getPaymentInfo',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfPaymentsBillings = os
  .route({
    method: 'GET',
    path: '/self/payments/billings',
    tags: ['all', 'payments', 'self'],
    successDescription: 'getInvoices',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSelfPaymentsBillings = os
  .route({
    method: 'POST',
    path: '/self/payments/billings',
    tags: ['all', 'payments', 'self'],
    successDescription: 'buyDrops',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfPaymentsBillingsBid = os
  .route({
    method: 'GET',
    path: '/self/payments/billings/{bid}',
    tags: ['all', 'payments', 'self'],
    successDescription: 'getInvoice',
  })
  .input(z.object({ bid: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSelfPaymentsBillingsBid = os
  .route({
    method: 'PUT',
    path: '/self/payments/billings/{bid}',
    tags: ['all', 'payments', 'self'],
    successDescription: 'choosePaymentProvider',
  })
  .input(z.object({ bid: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSelfPaymentsBillingsBid = os
  .route({
    method: 'DELETE',
    path: '/self/payments/billings/{bid}',
    tags: ['all', 'payments', 'self'],
    successDescription: 'deletePurchaseOrder',
  })
  .input(z.object({ bid: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfPaymentsBillingsBidPdf = os
  .route({
    method: 'GET',
    path: '/self/payments/billings/{bid}.pdf',
    tags: ['all', 'payments', 'self'],
    successDescription: 'getPdfInvoice',
  })
  .input(z.object({ bid: z.string(), token: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfPaymentsFullpricePrice = os
  .route({
    method: 'GET',
    path: '/self/payments/fullprice/{price}',
    tags: ['all', 'payments', 'self'],
    successDescription: 'priceWithTax',
  })
  .input(z.object({ price: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfPaymentsMethods = os
  .route({
    method: 'GET',
    path: '/self/payments/methods',
    tags: ['all', 'payments', 'self'],
    successDescription: 'getUserPaymentMethods',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSelfPaymentsMethods = os
  .route({
    method: 'POST',
    path: '/self/payments/methods',
    tags: ['all', 'payments', 'self'],
    successDescription: 'addUserMethod',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfPaymentsMethodsDefault = os
  .route({
    method: 'GET',
    path: '/self/payments/methods/default',
    tags: ['all', 'payments', 'self'],
    successDescription: 'Status 200',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSelfPaymentsMethodsDefault = os
  .route({
    method: 'PUT',
    path: '/self/payments/methods/default',
    tags: ['all', 'payments', 'self'],
    successDescription: 'Status 200',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSelfPaymentsMethodsMId = os
  .route({
    method: 'DELETE',
    path: '/self/payments/methods/{mId}',
    tags: ['all', 'payments', 'self'],
    successDescription: 'deleteUserCard',
  })
  .input(z.object({ mId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfPaymentsMonthlyinvoice = os
  .route({
    method: 'GET',
    path: '/self/payments/monthlyinvoice',
    tags: ['all', 'payments', 'self'],
    successDescription: 'Status 200',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSelfPaymentsMonthlyinvoiceMaxcredit = os
  .route({
    method: 'PUT',
    path: '/self/payments/monthlyinvoice/maxcredit',
    tags: ['all', 'payments', 'self'],
    successDescription: 'Status 200',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfPaymentsRecurring = os
  .route({
    method: 'GET',
    path: '/self/payments/recurring',
    tags: ['all', 'payments', 'self'],
    successDescription: 'Status 200',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSelfPaymentsRecurring = os
  .route({
    method: 'DELETE',
    path: '/self/payments/recurring',
    tags: ['all', 'payments', 'self'],
    successDescription: 'deleteRecurrentPayment',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfPaymentsTokensStripe = os
  .route({
    method: 'GET',
    path: '/self/payments/tokens/stripe',
    tags: ['all', 'payments', 'self'],
    successDescription: 'Status 200',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfTokens = os
  .route({
    method: 'GET',
    path: '/self/tokens',
    tags: ['all', 'self'],
    successDescription: 'getSelfTokens',
  })
  .output(z.array(TokenSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSelfTokens = os
  .route({
    method: 'DELETE',
    path: '/self/tokens',
    tags: ['all', 'self'],
    successDescription: 'revokeAllTokens',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSelfTokensToken = os
  .route({
    method: 'DELETE',
    path: '/self/tokens/{token}',
    tags: ['all', 'self'],
    successDescription: 'revokeToken',
  })
  .input(z.object({ token: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfValidateEmail = os
  .route({
    method: 'GET',
    path: '/self/validate_email',
    tags: ['all', 'self'],
    successDescription: 'validateEmail',
  })
  .input(z.object({ validationKey: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
