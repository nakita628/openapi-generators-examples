import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .output(type(AddonSchema).array())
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
  .input(type({ addonId: type('string') }))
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
    type({
      addonId: type('string'),
      name: type('string'),
      payment: PaymentDataSchema,
      plan: type('string'),
      providerId: type('string').describe(''),
      region: type('string'),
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
  .input(type({ addonId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfAddonsAddonIdApplications = os
  .route({
    method: 'GET',
    path: '/self/addons/{addonId}/applications',
    tags: ['all', 'addons', 'applications', 'self'],
    successDescription: 'getApplicationsLinkedToAddon',
  })
  .input(type({ addonId: type('string') }))
  .output(type(ApplicationSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfAddonsAddonIdEnv = os
  .route({
    method: 'GET',
    path: '/self/addons/{addonId}/env',
    tags: ['all', 'addons', 'self'],
    successDescription: 'getAddonEnv',
  })
  .input(type({ addonId: type('string') }))
  .output(type(ListEnvSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSelfAddonsAddonIdPlan = os
  .route({
    method: 'PUT',
    path: '/self/addons/{addonId}/plan',
    tags: ['all', 'addons', 'self'],
    successDescription: 'Update plan of an add-on.',
  })
  .input(
    type({
      addonId: type('string'),
      features: type(WannabePlanFeatureSchema).array(),
      name: type('string'),
      price: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      slug: type('string'),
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
  .input(type({ addonId: type('string') }))
  .output(SsoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfAddonsAddonIdTags = os
  .route({
    method: 'GET',
    path: '/self/addons/{addonId}/tags',
    tags: ['all', 'addons', 'self'],
    successDescription: 'getAddonTags',
  })
  .input(type({ addonId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSelfAddonsAddonIdTagsTag = os
  .route({
    method: 'PUT',
    path: '/self/addons/{addonId}/tags/{tag}',
    tags: ['all', 'addons', 'self'],
    successDescription: 'addAddonTag',
  })
  .input(type({ tag: type('string'), addonId: type('string'), body: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSelfAddonsAddonIdTagsTag = os
  .route({
    method: 'DELETE',
    path: '/self/addons/{addonId}/tags/{tag}',
    tags: ['all', 'addons', 'self'],
    successDescription: 'deleteAddonTag',
  })
  .input(type({ tag: type('string'), addonId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfApplications = os
  .route({
    method: 'GET',
    path: '/self/applications',
    tags: ['all', 'applications', 'self'],
    successDescription: 'getApplications',
  })
  .output(type(ApplicationSchema).array())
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
  .input(type({ appId: type('string') }))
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
    type({
      appId: type('string'),
      'archived?': type('boolean'),
      'cancelOnPush?': type('boolean'),
      deploy: type('string'),
      'description?': type('string'),
      enabled: type('boolean'),
      'favourite?': type('boolean'),
      'homogeneous?': type('boolean'),
      'instanceType?': type('string'),
      'instanceVariant?': type('string'),
      'instanceVersion?': type('string'),
      'maxFlavor?': type('string'),
      maxInstances: type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'minFlavor?': type('string'),
      minInstances: type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      name: type('string'),
      'oauthApp?': WannabeOauthAppSchema,
      'oauthAppId?': type('string'),
      'oauthService?': type('string'),
      'separateBuild?': type('boolean'),
      'shutdownable?': type('boolean'),
      'stickySessions?': type('boolean'),
      'tags?': type('string[]'),
      zone: type('string'),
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
  .input(type({ appId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfApplicationsAppIdAddons = os
  .route({
    method: 'GET',
    path: '/self/applications/{appId}/addons',
    tags: ['all', 'addons', 'applications', 'self'],
    successDescription: 'getAddonsLinkedToApplication',
  })
  .input(type({ appId: type('string') }))
  .output(type(AddonSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSelfApplicationsAppIdAddons = os
  .route({
    method: 'POST',
    path: '/self/applications/{appId}/addons',
    tags: ['all', 'addons', 'applications', 'self'],
    successDescription: 'linkAddonToApplication',
  })
  .input(type({ appId: type('string'), body: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfApplicationsAppIdAddonsEnv = os
  .route({
    method: 'GET',
    path: '/self/applications/{appId}/addons/env',
    tags: ['all', 'addons', 'applications', 'self'],
    successDescription: 'getEnvOfAddonsLinkedToApplication',
  })
  .input(type({ appId: type('string') }))
  .output(type(EnvSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSelfApplicationsAppIdAddonsAddonId = os
  .route({
    method: 'DELETE',
    path: '/self/applications/{appId}/addons/{addonId}',
    tags: ['all', 'addons', 'applications', 'self'],
    successDescription: 'unlinkAddonFromApplication',
  })
  .input(type({ appId: type('string'), addonId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSelfApplicationsAppIdBranch = os
  .route({
    method: 'PUT',
    path: '/self/applications/{appId}/branch',
    tags: ['all', 'applications', 'self'],
    successDescription: 'Status 200',
  })
  .input(type({ appId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfApplicationsAppIdBranches = os
  .route({
    method: 'GET',
    path: '/self/applications/{appId}/branches',
    tags: ['all', 'applications', 'self'],
    successDescription: 'Status 200',
  })
  .input(type({ appId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSelfApplicationsAppIdBuildflavor = os
  .route({
    method: 'PUT',
    path: '/self/applications/{appId}/buildflavor',
    tags: ['all', 'applications', 'self'],
    successDescription: 'Status 200',
  })
  .input(type({ appId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfApplicationsAppIdDependencies = os
  .route({
    method: 'GET',
    path: '/self/applications/{appId}/dependencies',
    tags: ['all', 'applications', 'self'],
    successDescription: 'getApplicationDependencies',
  })
  .input(type({ appId: type('string') }))
  .output(type(ApplicationSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfApplicationsAppIdDependenciesEnv = os
  .route({
    method: 'GET',
    path: '/self/applications/{appId}/dependencies/env',
    tags: ['all', 'applications', 'self'],
    successDescription: 'Get env variables defined by application dependencies',
  })
  .input(type({ appId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSelfApplicationsAppIdDependenciesDependencyId = os
  .route({
    method: 'PUT',
    path: '/self/applications/{appId}/dependencies/{dependencyId}',
    tags: ['all', 'applications', 'self'],
    successDescription: 'addApplicationDependency',
  })
  .input(
    type({
      dependencyId: type('string'),
      appId: type('string'),
      'archived?': type('boolean'),
      'cancelOnPush?': type('boolean'),
      deploy: type('string'),
      'description?': type('string'),
      enabled: type('boolean'),
      'favourite?': type('boolean'),
      'homogeneous?': type('boolean'),
      'instanceType?': type('string'),
      'instanceVariant?': type('string'),
      'instanceVersion?': type('string'),
      'maxFlavor?': type('string'),
      maxInstances: type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'minFlavor?': type('string'),
      minInstances: type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      name: type('string'),
      'oauthApp?': WannabeOauthAppSchema,
      'oauthAppId?': type('string'),
      'oauthService?': type('string'),
      'separateBuild?': type('boolean'),
      'shutdownable?': type('boolean'),
      'stickySessions?': type('boolean'),
      'tags?': type('string[]'),
      zone: type('string'),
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
  .input(type({ dependencyId: type('string'), appId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfApplicationsAppIdDependents = os
  .route({
    method: 'GET',
    path: '/self/applications/{appId}/dependents',
    tags: ['all', 'applications', 'self'],
    successDescription: 'getApplicationDependents',
  })
  .input(type({ appId: type('string') }))
  .output(type(ApplicationSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfApplicationsAppIdDeployments = os
  .route({
    method: 'GET',
    path: '/self/applications/{appId}/deployments',
    tags: ['all', 'applications', 'self'],
    successDescription: 'getApplicationDeployments',
  })
  .input(
    type({
      appId: type('string'),
      'limit?': type('string'),
      'offset?': type('string'),
      'action?': type('string'),
    }),
  )
  .output(type(DeploymentSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfApplicationsAppIdDeploymentsDeploymentId = os
  .route({
    method: 'GET',
    path: '/self/applications/{appId}/deployments/{deploymentId}',
    tags: ['all', 'applications', 'self'],
    successDescription: 'Status 200',
  })
  .input(type({ appId: type('string'), deploymentId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSelfApplicationsAppIdDeploymentsDeploymentIdInstances = os
  .route({
    method: 'DELETE',
    path: '/self/applications/{appId}/deployments/{deploymentId}/instances',
    tags: ['all', 'applications', 'self'],
    successDescription: 'cancelDeploy',
  })
  .input(type({ appId: type('string'), deploymentId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfApplicationsAppIdEnv = os
  .route({
    method: 'GET',
    path: '/self/applications/{appId}/env',
    tags: ['all', 'applications', 'self'],
    successDescription: 'editApplicationEnv',
  })
  .input(type({ appId: type('string') }))
  .output(type(ListEnvSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSelfApplicationsAppIdEnv = os
  .route({
    method: 'PUT',
    path: '/self/applications/{appId}/env',
    tags: ['all', 'applications', 'self'],
    successDescription: 'editApplicationEnvironment',
  })
  .input(type({ appId: type('string'), name: type('string'), value: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSelfApplicationsAppIdEnvEnvName = os
  .route({
    method: 'PUT',
    path: '/self/applications/{appId}/env/{envName}',
    tags: ['all', 'applications', 'self'],
    successDescription: 'editApplicationEnv',
  })
  .input(
    type({
      appId: type('string'),
      envName: type('string'),
      name: type('string'),
      value: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSelfApplicationsAppIdEnvEnvName = os
  .route({
    method: 'DELETE',
    path: '/self/applications/{appId}/env/{envName}',
    tags: ['all', 'applications', 'self'],
    successDescription: 'removeApplicationEnv',
  })
  .input(type({ appId: type('string'), envName: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfApplicationsAppIdExposedEnv = os
  .route({
    method: 'GET',
    path: '/self/applications/{appId}/exposed_env',
    tags: ['all', 'applications', 'self'],
    successDescription: 'Status 200',
  })
  .input(type({ appId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSelfApplicationsAppIdExposedEnv = os
  .route({
    method: 'PUT',
    path: '/self/applications/{appId}/exposed_env',
    tags: ['all', 'applications', 'self'],
    successDescription: 'Status 200',
  })
  .input(type({ appId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfApplicationsAppIdInstances = os
  .route({
    method: 'GET',
    path: '/self/applications/{appId}/instances',
    tags: ['all', 'applications', 'self'],
    successDescription: 'getApplicationInstances',
  })
  .input(type({ appId: type('string') }))
  .output(type(InstanceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSelfApplicationsAppIdInstances = os
  .route({
    method: 'POST',
    path: '/self/applications/{appId}/instances',
    tags: ['all', 'applications', 'self'],
    successDescription: 'redeployApplication',
  })
  .input(type({ appId: type('string'), 'commit?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSelfApplicationsAppIdInstances = os
  .route({
    method: 'DELETE',
    path: '/self/applications/{appId}/instances',
    tags: ['all', 'applications', 'self'],
    successDescription: 'undeployApplication',
  })
  .input(type({ appId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfApplicationsAppIdInstancesInstanceId = os
  .route({
    method: 'GET',
    path: '/self/applications/{appId}/instances/{instanceId}',
    tags: ['all', 'applications', 'self'],
    successDescription: 'Status 200',
  })
  .input(type({ instanceId: type('string'), appId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfApplicationsAppIdTags = os
  .route({
    method: 'GET',
    path: '/self/applications/{appId}/tags',
    tags: ['all', 'applications', 'self'],
    successDescription: 'getApplicationTags',
  })
  .input(type({ appId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSelfApplicationsAppIdTagsTag = os
  .route({
    method: 'PUT',
    path: '/self/applications/{appId}/tags/{tag}',
    tags: ['all', 'applications', 'self'],
    successDescription: 'addApplicationTag',
  })
  .input(type({ appId: type('string'), tag: type('string'), body: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSelfApplicationsAppIdTagsTag = os
  .route({
    method: 'DELETE',
    path: '/self/applications/{appId}/tags/{tag}',
    tags: ['all', 'applications', 'self'],
    successDescription: 'deleteApplicationTag',
  })
  .input(type({ appId: type('string'), tag: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfApplicationsAppIdVhosts = os
  .route({
    method: 'GET',
    path: '/self/applications/{appId}/vhosts',
    tags: ['all', 'applications', 'self'],
    successDescription: 'getVhosts',
  })
  .input(type({ appId: type('string') }))
  .output(type(VhostSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfApplicationsAppIdVhostsFavourite = os
  .route({
    method: 'GET',
    path: '/self/applications/{appId}/vhosts/favourite',
    tags: ['all', 'applications', 'self'],
    successDescription: 'getFavouriteVhost',
  })
  .input(type({ appId: type('string') }))
  .output(VhostSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSelfApplicationsAppIdVhostsFavourite = os
  .route({
    method: 'PUT',
    path: '/self/applications/{appId}/vhosts/favourite',
    tags: ['all', 'applications', 'self'],
    successDescription: 'markFavouriteVhost',
  })
  .input(type({ appId: type('string'), fqdn: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSelfApplicationsAppIdVhostsFavourite = os
  .route({
    method: 'DELETE',
    path: '/self/applications/{appId}/vhosts/favourite',
    tags: ['all', 'applications', 'self'],
    successDescription: 'unmarkFavouriteVhost',
  })
  .input(type({ appId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSelfApplicationsAppIdVhostsDomain = os
  .route({
    method: 'PUT',
    path: '/self/applications/{appId}/vhosts/{domain}',
    tags: ['all', 'applications', 'self'],
    successDescription: 'addVhost',
  })
  .input(type({ appId: type('string'), domain: type('string'), fqdn: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSelfApplicationsAppIdVhostsDomain = os
  .route({
    method: 'DELETE',
    path: '/self/applications/{appId}/vhosts/{domain}',
    tags: ['all', 'applications', 'self'],
    successDescription: 'removeVhost',
  })
  .input(type({ appId: type('string'), domain: type('string') }))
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
  .input(type({ 'cli_token?': type('string') }))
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
  .output(type(ConsumerSchema).array())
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
  .input(type({ key: type('string') }))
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
    type({
      key: type('string'),
      baseUrl: URLSchema,
      'description?': type('string'),
      name: type('string'),
      'picture?': type('string').describe(''),
      rights: type({ activated: 'boolean', right: 'string' }),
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
  .input(type({ key: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfConsumersKeySecret = os
  .route({
    method: 'GET',
    path: '/self/consumers/{key}/secret',
    tags: ['all', 'self'],
    successDescription: 'getConsumerSecret',
  })
  .input(type({ key: type('string') }))
  .output(SecretSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfConsumptions = os
  .route({
    method: 'GET',
    path: '/self/consumptions',
    tags: ['all', 'self'],
    successDescription: 'getConsumptions',
  })
  .input(type({ 'appId?': type('string'), 'from?': type('string'), 'to?': type('string') }))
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
  .input(type({ email: type('string'), body: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSelfEmailsEmail = os
  .route({
    method: 'DELETE',
    path: '/self/emails/{email}',
    tags: ['all', 'self'],
    successDescription: 'removeEmailAddress',
  })
  .input(type({ email: type('string') }))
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
  .output(type(InstanceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfKeys = os
  .route({
    method: 'GET',
    path: '/self/keys',
    tags: ['all', 'self'],
    successDescription: 'getSshKeys',
  })
  .output(type(KeySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSelfKeysKey = os
  .route({
    method: 'PUT',
    path: '/self/keys/{key}',
    tags: ['all', 'self'],
    successDescription: 'addSshKey',
  })
  .input(type({ key: type('string'), body: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSelfKeysKey = os
  .route({
    method: 'DELETE',
    path: '/self/keys/{key}',
    tags: ['all', 'self'],
    successDescription: 'removeSshKey',
  })
  .input(type({ key: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSelfMfaKind = os
  .route({
    method: 'POST',
    path: '/self/mfa/{kind}',
    tags: ['all', 'self'],
    successDescription: 'Status 200',
  })
  .input(type({ kind: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSelfMfaKind = os
  .route({
    method: 'PUT',
    path: '/self/mfa/{kind}',
    tags: ['all', 'self'],
    successDescription: 'Status 200',
  })
  .input(type({ kind: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSelfMfaKind = os
  .route({
    method: 'DELETE',
    path: '/self/mfa/{kind}',
    tags: ['all', 'self'],
    successDescription: 'Status 200',
  })
  .input(type({ kind: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfMfaKindBackupcodes = os
  .route({
    method: 'GET',
    path: '/self/mfa/{kind}/backupcodes',
    tags: ['all', 'self'],
    successDescription: 'Status 200',
  })
  .input(type({ kind: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSelfMfaKindConfirmation = os
  .route({
    method: 'POST',
    path: '/self/mfa/{kind}/confirmation',
    tags: ['all', 'self'],
    successDescription: 'Status 200',
  })
  .input(type({ kind: type('string') }))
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
  .input(type({ bid: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSelfPaymentsBillingsBid = os
  .route({
    method: 'PUT',
    path: '/self/payments/billings/{bid}',
    tags: ['all', 'payments', 'self'],
    successDescription: 'choosePaymentProvider',
  })
  .input(type({ bid: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSelfPaymentsBillingsBid = os
  .route({
    method: 'DELETE',
    path: '/self/payments/billings/{bid}',
    tags: ['all', 'payments', 'self'],
    successDescription: 'deletePurchaseOrder',
  })
  .input(type({ bid: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfPaymentsBillingsBidPdf = os
  .route({
    method: 'GET',
    path: '/self/payments/billings/{bid}.pdf',
    tags: ['all', 'payments', 'self'],
    successDescription: 'getPdfInvoice',
  })
  .input(type({ bid: type('string'), 'token?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfPaymentsFullpricePrice = os
  .route({
    method: 'GET',
    path: '/self/payments/fullprice/{price}',
    tags: ['all', 'payments', 'self'],
    successDescription: 'priceWithTax',
  })
  .input(type({ price: type('string') }))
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
  .input(type({ mId: type('string') }))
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
  .output(type(TokenSchema).array())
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
  .input(type({ token: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfValidateEmail = os
  .route({
    method: 'GET',
    path: '/self/validate_email',
    tags: ['all', 'self'],
    successDescription: 'validateEmail',
  })
  .input(type({ 'validationKey?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
