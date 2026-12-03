import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .output(v.array(AddonSchema))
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
  .input(v.object({ addonId: v.string() }))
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
    v.object({
      addonId: v.string(),
      name: v.string(),
      payment: PaymentDataSchema,
      plan: v.string(),
      providerId: v.pipe(v.string(), v.description('')),
      region: v.string(),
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
  .input(v.object({ addonId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfAddonsAddonIdApplications = os
  .route({
    method: 'GET',
    path: '/self/addons/{addonId}/applications',
    tags: ['all', 'addons', 'applications', 'self'],
    successDescription: 'getApplicationsLinkedToAddon',
  })
  .input(v.object({ addonId: v.string() }))
  .output(v.array(ApplicationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfAddonsAddonIdEnv = os
  .route({
    method: 'GET',
    path: '/self/addons/{addonId}/env',
    tags: ['all', 'addons', 'self'],
    successDescription: 'getAddonEnv',
  })
  .input(v.object({ addonId: v.string() }))
  .output(v.array(ListEnvSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSelfAddonsAddonIdPlan = os
  .route({
    method: 'PUT',
    path: '/self/addons/{addonId}/plan',
    tags: ['all', 'addons', 'self'],
    successDescription: 'Update plan of an add-on.',
  })
  .input(
    v.object({
      addonId: v.string(),
      features: v.array(WannabePlanFeatureSchema),
      name: v.string(),
      price: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      slug: v.string(),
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
  .input(v.object({ addonId: v.string() }))
  .output(SsoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfAddonsAddonIdTags = os
  .route({
    method: 'GET',
    path: '/self/addons/{addonId}/tags',
    tags: ['all', 'addons', 'self'],
    successDescription: 'getAddonTags',
  })
  .input(v.object({ addonId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSelfAddonsAddonIdTagsTag = os
  .route({
    method: 'PUT',
    path: '/self/addons/{addonId}/tags/{tag}',
    tags: ['all', 'addons', 'self'],
    successDescription: 'addAddonTag',
  })
  .input(v.object({ tag: v.string(), addonId: v.string(), body: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSelfAddonsAddonIdTagsTag = os
  .route({
    method: 'DELETE',
    path: '/self/addons/{addonId}/tags/{tag}',
    tags: ['all', 'addons', 'self'],
    successDescription: 'deleteAddonTag',
  })
  .input(v.object({ tag: v.string(), addonId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfApplications = os
  .route({
    method: 'GET',
    path: '/self/applications',
    tags: ['all', 'applications', 'self'],
    successDescription: 'getApplications',
  })
  .output(v.array(ApplicationSchema))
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
  .input(v.object({ appId: v.string() }))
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
    v.object({
      appId: v.string(),
      archived: v.optional(v.optional(v.boolean(), false)),
      cancelOnPush: v.optional(v.optional(v.boolean(), false)),
      deploy: v.string(),
      description: v.optional(v.string()),
      enabled: v.optional(v.boolean(), false),
      favourite: v.optional(v.optional(v.boolean(), false)),
      homogeneous: v.optional(v.optional(v.boolean(), false)),
      instanceType: v.optional(v.string()),
      instanceVariant: v.optional(v.string()),
      instanceVersion: v.optional(v.string()),
      maxFlavor: v.optional(v.string()),
      maxInstances: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      minFlavor: v.optional(v.string()),
      minInstances: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      name: v.string(),
      oauthApp: v.optional(WannabeOauthAppSchema),
      oauthAppId: v.optional(v.string()),
      oauthService: v.optional(v.string()),
      separateBuild: v.optional(v.optional(v.boolean(), false)),
      shutdownable: v.optional(v.optional(v.boolean(), false)),
      stickySessions: v.optional(v.optional(v.boolean(), false)),
      tags: v.optional(v.array(v.string())),
      zone: v.string(),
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
  .input(v.object({ appId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfApplicationsAppIdAddons = os
  .route({
    method: 'GET',
    path: '/self/applications/{appId}/addons',
    tags: ['all', 'addons', 'applications', 'self'],
    successDescription: 'getAddonsLinkedToApplication',
  })
  .input(v.object({ appId: v.string() }))
  .output(v.array(AddonSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSelfApplicationsAppIdAddons = os
  .route({
    method: 'POST',
    path: '/self/applications/{appId}/addons',
    tags: ['all', 'addons', 'applications', 'self'],
    successDescription: 'linkAddonToApplication',
  })
  .input(v.object({ appId: v.string(), body: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfApplicationsAppIdAddonsEnv = os
  .route({
    method: 'GET',
    path: '/self/applications/{appId}/addons/env',
    tags: ['all', 'addons', 'applications', 'self'],
    successDescription: 'getEnvOfAddonsLinkedToApplication',
  })
  .input(v.object({ appId: v.string() }))
  .output(v.array(EnvSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSelfApplicationsAppIdAddonsAddonId = os
  .route({
    method: 'DELETE',
    path: '/self/applications/{appId}/addons/{addonId}',
    tags: ['all', 'addons', 'applications', 'self'],
    successDescription: 'unlinkAddonFromApplication',
  })
  .input(v.object({ appId: v.string(), addonId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSelfApplicationsAppIdBranch = os
  .route({
    method: 'PUT',
    path: '/self/applications/{appId}/branch',
    tags: ['all', 'applications', 'self'],
    successDescription: 'Status 200',
  })
  .input(v.object({ appId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfApplicationsAppIdBranches = os
  .route({
    method: 'GET',
    path: '/self/applications/{appId}/branches',
    tags: ['all', 'applications', 'self'],
    successDescription: 'Status 200',
  })
  .input(v.object({ appId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSelfApplicationsAppIdBuildflavor = os
  .route({
    method: 'PUT',
    path: '/self/applications/{appId}/buildflavor',
    tags: ['all', 'applications', 'self'],
    successDescription: 'Status 200',
  })
  .input(v.object({ appId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfApplicationsAppIdDependencies = os
  .route({
    method: 'GET',
    path: '/self/applications/{appId}/dependencies',
    tags: ['all', 'applications', 'self'],
    successDescription: 'getApplicationDependencies',
  })
  .input(v.object({ appId: v.string() }))
  .output(v.array(ApplicationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfApplicationsAppIdDependenciesEnv = os
  .route({
    method: 'GET',
    path: '/self/applications/{appId}/dependencies/env',
    tags: ['all', 'applications', 'self'],
    successDescription: 'Get env variables defined by application dependencies',
  })
  .input(v.object({ appId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSelfApplicationsAppIdDependenciesDependencyId = os
  .route({
    method: 'PUT',
    path: '/self/applications/{appId}/dependencies/{dependencyId}',
    tags: ['all', 'applications', 'self'],
    successDescription: 'addApplicationDependency',
  })
  .input(
    v.object({
      dependencyId: v.string(),
      appId: v.string(),
      archived: v.optional(v.optional(v.boolean(), false)),
      cancelOnPush: v.optional(v.optional(v.boolean(), false)),
      deploy: v.string(),
      description: v.optional(v.string()),
      enabled: v.optional(v.boolean(), false),
      favourite: v.optional(v.optional(v.boolean(), false)),
      homogeneous: v.optional(v.optional(v.boolean(), false)),
      instanceType: v.optional(v.string()),
      instanceVariant: v.optional(v.string()),
      instanceVersion: v.optional(v.string()),
      maxFlavor: v.optional(v.string()),
      maxInstances: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      minFlavor: v.optional(v.string()),
      minInstances: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      name: v.string(),
      oauthApp: v.optional(WannabeOauthAppSchema),
      oauthAppId: v.optional(v.string()),
      oauthService: v.optional(v.string()),
      separateBuild: v.optional(v.optional(v.boolean(), false)),
      shutdownable: v.optional(v.optional(v.boolean(), false)),
      stickySessions: v.optional(v.optional(v.boolean(), false)),
      tags: v.optional(v.array(v.string())),
      zone: v.string(),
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
  .input(v.object({ dependencyId: v.string(), appId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfApplicationsAppIdDependents = os
  .route({
    method: 'GET',
    path: '/self/applications/{appId}/dependents',
    tags: ['all', 'applications', 'self'],
    successDescription: 'getApplicationDependents',
  })
  .input(v.object({ appId: v.string() }))
  .output(v.array(ApplicationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfApplicationsAppIdDeployments = os
  .route({
    method: 'GET',
    path: '/self/applications/{appId}/deployments',
    tags: ['all', 'applications', 'self'],
    successDescription: 'getApplicationDeployments',
  })
  .input(
    v.object({
      appId: v.string(),
      limit: v.optional(v.string()),
      offset: v.optional(v.string()),
      action: v.optional(v.string()),
    }),
  )
  .output(v.array(DeploymentSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfApplicationsAppIdDeploymentsDeploymentId = os
  .route({
    method: 'GET',
    path: '/self/applications/{appId}/deployments/{deploymentId}',
    tags: ['all', 'applications', 'self'],
    successDescription: 'Status 200',
  })
  .input(v.object({ appId: v.string(), deploymentId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSelfApplicationsAppIdDeploymentsDeploymentIdInstances = os
  .route({
    method: 'DELETE',
    path: '/self/applications/{appId}/deployments/{deploymentId}/instances',
    tags: ['all', 'applications', 'self'],
    successDescription: 'cancelDeploy',
  })
  .input(v.object({ appId: v.string(), deploymentId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfApplicationsAppIdEnv = os
  .route({
    method: 'GET',
    path: '/self/applications/{appId}/env',
    tags: ['all', 'applications', 'self'],
    successDescription: 'editApplicationEnv',
  })
  .input(v.object({ appId: v.string() }))
  .output(v.array(ListEnvSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSelfApplicationsAppIdEnv = os
  .route({
    method: 'PUT',
    path: '/self/applications/{appId}/env',
    tags: ['all', 'applications', 'self'],
    successDescription: 'editApplicationEnvironment',
  })
  .input(v.object({ appId: v.string(), name: v.string(), value: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSelfApplicationsAppIdEnvEnvName = os
  .route({
    method: 'PUT',
    path: '/self/applications/{appId}/env/{envName}',
    tags: ['all', 'applications', 'self'],
    successDescription: 'editApplicationEnv',
  })
  .input(v.object({ appId: v.string(), envName: v.string(), name: v.string(), value: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSelfApplicationsAppIdEnvEnvName = os
  .route({
    method: 'DELETE',
    path: '/self/applications/{appId}/env/{envName}',
    tags: ['all', 'applications', 'self'],
    successDescription: 'removeApplicationEnv',
  })
  .input(v.object({ appId: v.string(), envName: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfApplicationsAppIdExposedEnv = os
  .route({
    method: 'GET',
    path: '/self/applications/{appId}/exposed_env',
    tags: ['all', 'applications', 'self'],
    successDescription: 'Status 200',
  })
  .input(v.object({ appId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSelfApplicationsAppIdExposedEnv = os
  .route({
    method: 'PUT',
    path: '/self/applications/{appId}/exposed_env',
    tags: ['all', 'applications', 'self'],
    successDescription: 'Status 200',
  })
  .input(v.object({ appId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfApplicationsAppIdInstances = os
  .route({
    method: 'GET',
    path: '/self/applications/{appId}/instances',
    tags: ['all', 'applications', 'self'],
    successDescription: 'getApplicationInstances',
  })
  .input(v.object({ appId: v.string() }))
  .output(v.array(InstanceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSelfApplicationsAppIdInstances = os
  .route({
    method: 'POST',
    path: '/self/applications/{appId}/instances',
    tags: ['all', 'applications', 'self'],
    successDescription: 'redeployApplication',
  })
  .input(v.object({ appId: v.string(), commit: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSelfApplicationsAppIdInstances = os
  .route({
    method: 'DELETE',
    path: '/self/applications/{appId}/instances',
    tags: ['all', 'applications', 'self'],
    successDescription: 'undeployApplication',
  })
  .input(v.object({ appId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfApplicationsAppIdInstancesInstanceId = os
  .route({
    method: 'GET',
    path: '/self/applications/{appId}/instances/{instanceId}',
    tags: ['all', 'applications', 'self'],
    successDescription: 'Status 200',
  })
  .input(v.object({ instanceId: v.string(), appId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfApplicationsAppIdTags = os
  .route({
    method: 'GET',
    path: '/self/applications/{appId}/tags',
    tags: ['all', 'applications', 'self'],
    successDescription: 'getApplicationTags',
  })
  .input(v.object({ appId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSelfApplicationsAppIdTagsTag = os
  .route({
    method: 'PUT',
    path: '/self/applications/{appId}/tags/{tag}',
    tags: ['all', 'applications', 'self'],
    successDescription: 'addApplicationTag',
  })
  .input(v.object({ appId: v.string(), tag: v.string(), body: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSelfApplicationsAppIdTagsTag = os
  .route({
    method: 'DELETE',
    path: '/self/applications/{appId}/tags/{tag}',
    tags: ['all', 'applications', 'self'],
    successDescription: 'deleteApplicationTag',
  })
  .input(v.object({ appId: v.string(), tag: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfApplicationsAppIdVhosts = os
  .route({
    method: 'GET',
    path: '/self/applications/{appId}/vhosts',
    tags: ['all', 'applications', 'self'],
    successDescription: 'getVhosts',
  })
  .input(v.object({ appId: v.string() }))
  .output(v.array(VhostSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfApplicationsAppIdVhostsFavourite = os
  .route({
    method: 'GET',
    path: '/self/applications/{appId}/vhosts/favourite',
    tags: ['all', 'applications', 'self'],
    successDescription: 'getFavouriteVhost',
  })
  .input(v.object({ appId: v.string() }))
  .output(VhostSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSelfApplicationsAppIdVhostsFavourite = os
  .route({
    method: 'PUT',
    path: '/self/applications/{appId}/vhosts/favourite',
    tags: ['all', 'applications', 'self'],
    successDescription: 'markFavouriteVhost',
  })
  .input(v.object({ appId: v.string(), fqdn: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSelfApplicationsAppIdVhostsFavourite = os
  .route({
    method: 'DELETE',
    path: '/self/applications/{appId}/vhosts/favourite',
    tags: ['all', 'applications', 'self'],
    successDescription: 'unmarkFavouriteVhost',
  })
  .input(v.object({ appId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSelfApplicationsAppIdVhostsDomain = os
  .route({
    method: 'PUT',
    path: '/self/applications/{appId}/vhosts/{domain}',
    tags: ['all', 'applications', 'self'],
    successDescription: 'addVhost',
  })
  .input(v.object({ appId: v.string(), domain: v.string(), fqdn: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSelfApplicationsAppIdVhostsDomain = os
  .route({
    method: 'DELETE',
    path: '/self/applications/{appId}/vhosts/{domain}',
    tags: ['all', 'applications', 'self'],
    successDescription: 'removeVhost',
  })
  .input(v.object({ appId: v.string(), domain: v.string() }))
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
  .input(v.object({ cli_token: v.optional(v.string()) }))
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
  .output(v.array(ConsumerSchema))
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
  .input(v.object({ key: v.string() }))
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
    v.object({
      key: v.string(),
      baseUrl: URLSchema,
      description: v.optional(v.string()),
      name: v.string(),
      picture: v.optional(v.pipe(v.string(), v.description(''))),
      rights: v.object({ activated: v.optional(v.boolean(), false), right: v.string() }),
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
  .input(v.object({ key: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfConsumersKeySecret = os
  .route({
    method: 'GET',
    path: '/self/consumers/{key}/secret',
    tags: ['all', 'self'],
    successDescription: 'getConsumerSecret',
  })
  .input(v.object({ key: v.string() }))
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
    v.object({
      appId: v.optional(v.string()),
      from: v.optional(v.string()),
      to: v.optional(v.string()),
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
  .input(v.object({ email: v.string(), body: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSelfEmailsEmail = os
  .route({
    method: 'DELETE',
    path: '/self/emails/{email}',
    tags: ['all', 'self'],
    successDescription: 'removeEmailAddress',
  })
  .input(v.object({ email: v.string() }))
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
  .output(v.array(InstanceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfKeys = os
  .route({
    method: 'GET',
    path: '/self/keys',
    tags: ['all', 'self'],
    successDescription: 'getSshKeys',
  })
  .output(v.array(KeySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSelfKeysKey = os
  .route({
    method: 'PUT',
    path: '/self/keys/{key}',
    tags: ['all', 'self'],
    successDescription: 'addSshKey',
  })
  .input(v.object({ key: v.string(), body: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSelfKeysKey = os
  .route({
    method: 'DELETE',
    path: '/self/keys/{key}',
    tags: ['all', 'self'],
    successDescription: 'removeSshKey',
  })
  .input(v.object({ key: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSelfMfaKind = os
  .route({
    method: 'POST',
    path: '/self/mfa/{kind}',
    tags: ['all', 'self'],
    successDescription: 'Status 200',
  })
  .input(v.object({ kind: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSelfMfaKind = os
  .route({
    method: 'PUT',
    path: '/self/mfa/{kind}',
    tags: ['all', 'self'],
    successDescription: 'Status 200',
  })
  .input(v.object({ kind: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSelfMfaKind = os
  .route({
    method: 'DELETE',
    path: '/self/mfa/{kind}',
    tags: ['all', 'self'],
    successDescription: 'Status 200',
  })
  .input(v.object({ kind: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfMfaKindBackupcodes = os
  .route({
    method: 'GET',
    path: '/self/mfa/{kind}/backupcodes',
    tags: ['all', 'self'],
    successDescription: 'Status 200',
  })
  .input(v.object({ kind: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSelfMfaKindConfirmation = os
  .route({
    method: 'POST',
    path: '/self/mfa/{kind}/confirmation',
    tags: ['all', 'self'],
    successDescription: 'Status 200',
  })
  .input(v.object({ kind: v.string() }))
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
  .input(v.object({ bid: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSelfPaymentsBillingsBid = os
  .route({
    method: 'PUT',
    path: '/self/payments/billings/{bid}',
    tags: ['all', 'payments', 'self'],
    successDescription: 'choosePaymentProvider',
  })
  .input(v.object({ bid: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSelfPaymentsBillingsBid = os
  .route({
    method: 'DELETE',
    path: '/self/payments/billings/{bid}',
    tags: ['all', 'payments', 'self'],
    successDescription: 'deletePurchaseOrder',
  })
  .input(v.object({ bid: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfPaymentsBillingsBidPdf = os
  .route({
    method: 'GET',
    path: '/self/payments/billings/{bid}.pdf',
    tags: ['all', 'payments', 'self'],
    successDescription: 'getPdfInvoice',
  })
  .input(v.object({ bid: v.string(), token: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfPaymentsFullpricePrice = os
  .route({
    method: 'GET',
    path: '/self/payments/fullprice/{price}',
    tags: ['all', 'payments', 'self'],
    successDescription: 'priceWithTax',
  })
  .input(v.object({ price: v.string() }))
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
  .input(v.object({ mId: v.string() }))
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
  .output(v.array(TokenSchema))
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
  .input(v.object({ token: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfValidateEmail = os
  .route({
    method: 'GET',
    path: '/self/validate_email',
    tags: ['all', 'self'],
    successDescription: 'validateEmail',
  })
  .input(v.object({ validationKey: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
