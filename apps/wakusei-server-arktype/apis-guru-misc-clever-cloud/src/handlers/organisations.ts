import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AddonMigrationSchema,
  AddonProviderSsoSchema,
  AddonSchema,
  AppInstanceSchema,
  ApplicationSchema,
  ConsoSchema,
  ConsumerSchema,
  CreditsSchema,
  DeploymentSchema,
  DeploymentSummarySchema,
  EnvSchema,
  FeatureSchema,
  ListEnvSchema,
  OrganisationSchema,
  PaymentDataSchema,
  PlanSchema,
  ProviderSchema,
  Schema1Schema,
  SecretSchema,
  SsoSchema,
  SupernovaInstanceViewSchema,
  URLSchema,
  VhostSchema,
  WannabeAddonProviderAPISchema,
  WannabeOauthAppSchema,
  WannabeOrganisationSchema,
  WannabePlanFeatureSchema,
} from '../components'

export const getOrganisations = os
  .route({
    method: 'GET',
    path: '/organisations',
    tags: ['all', 'organisations'],
    successDescription: 'getUserOrganisations',
  })
  .input(type({ 'user?': type('string') }))
  .output(type(OrganisationSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganisations = os
  .route({
    method: 'POST',
    path: '/organisations',
    tags: ['all', 'organisations'],
    successDescription: 'createOrganisation',
  })
  .input(WannabeOrganisationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsId = os
  .route({
    method: 'GET',
    path: '/organisations/{id}',
    tags: ['all', 'organisations'],
    successDescription: 'getOrganisation',
  })
  .input(type({ id: type('string') }))
  .output(OrganisationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganisationsId = os
  .route({
    method: 'PUT',
    path: '/organisations/{id}',
    tags: ['all', 'organisations'],
    successDescription: 'editOrganisation',
  })
  .input(
    type({
      id: type('string'),
      'VAT?': type('string'),
      'address?': type('string').describe('The address of the organisation.'),
      'city?': type('string').describe('The city of the organisation.'),
      'company?': type('string').describe("The company's name of the organisation."),
      'country?': type('string').describe('The country of the organisation.'),
      description: type('string').describe('The description of the organisation.'),
      name: type('string').describe('The name of the organisation.'),
      'zipcode?': type('string').describe("The zipcode of the city's organisation."),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganisationsId = os
  .route({
    method: 'DELETE',
    path: '/organisations/{id}',
    tags: ['all', 'organisations'],
    successDescription: 'deleteOrganisation',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdAddonproviders = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/addonproviders',
    tags: ['all', 'organisations'],
    successDescription: 'Get all informations about all providers.',
  })
  .input(type({ id: type('string') }))
  .output(type(ProviderSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganisationsIdAddonproviders = os
  .route({
    method: 'POST',
    path: '/organisations/{id}/addonproviders',
    tags: ['all', 'organisations'],
    successDescription: 'createProvider',
  })
  .input(type({ id: type('string'), api: WannabeAddonProviderAPISchema, name: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdAddonprovidersProviderId = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/addonproviders/{providerId}',
    tags: ['all', 'organisations'],
    successDescription: 'Get all informations about given provider.',
  })
  .input(type({ id: type('string'), providerId: type('string') }))
  .output(ProviderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganisationsIdAddonprovidersProviderId = os
  .route({
    method: 'PUT',
    path: '/organisations/{id}/addonproviders/{providerId}',
    tags: ['all', 'organisations'],
    successDescription: 'updateProviderInfos',
  })
  .input(
    type({
      id: type('string'),
      providerId: type('string'),
      api: WannabeAddonProviderAPISchema,
      name: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganisationsIdAddonprovidersProviderId = os
  .route({
    method: 'DELETE',
    path: '/organisations/{id}/addonproviders/{providerId}',
    tags: ['all', 'organisations'],
    summary: 'Remove an add-on provider',
    description: 'Remove a given add-on provider. providerId must be owned by organisation {id}.',
    successStatus: 204,
    successDescription: 'If the deletion was successful.',
  })
  .input(type({ id: type('string'), providerId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdAddonprovidersProviderIdFeatures = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/addonproviders/{providerId}/features',
    tags: ['all', 'organisations'],
    successDescription: 'getProviderFeatures',
  })
  .input(type({ id: type('string'), providerId: type('string') }))
  .output(type(FeatureSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganisationsIdAddonprovidersProviderIdFeatures = os
  .route({
    method: 'POST',
    path: '/organisations/{id}/addonproviders/{providerId}/features',
    tags: ['all', 'organisations'],
    successDescription: 'addProviderFeature',
  })
  .input(
    type({
      id: type('string'),
      providerId: type('string'),
      name: type('string'),
      type: type('string').describe('BOOLEAN, INTERVAL, FILESIZE, NUMBER, PERCENTAGE'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganisationsIdAddonprovidersProviderIdFeaturesFeatureId = os
  .route({
    method: 'DELETE',
    path: '/organisations/{id}/addonproviders/{providerId}/features/{featureId}',
    tags: ['all', 'organisations'],
    successDescription: 'deleteProviderFeature',
  })
  .input(type({ id: type('string'), featureId: type('string'), providerId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdAddonprovidersProviderIdPlans = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/addonproviders/{providerId}/plans',
    tags: ['all', 'organisations'],
    successDescription: 'getProviderPlans',
  })
  .input(type({ id: type('string'), providerId: type('string') }))
  .output(type(PlanSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganisationsIdAddonprovidersProviderIdPlans = os
  .route({
    method: 'POST',
    path: '/organisations/{id}/addonproviders/{providerId}/plans',
    tags: ['all', 'organisations'],
    successDescription: 'addProviderPlan',
  })
  .input(
    type({
      id: type('string'),
      providerId: type('string'),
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

export const getOrganisationsIdAddonprovidersProviderIdPlansPlanId = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/addonproviders/{providerId}/plans/{planId}',
    tags: ['all', 'organisations'],
    successDescription: 'getProviderPlan',
  })
  .input(type({ id: type('string'), providerId: type('string'), planId: type('string') }))
  .output(PlanSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganisationsIdAddonprovidersProviderIdPlansPlanId = os
  .route({
    method: 'PUT',
    path: '/organisations/{id}/addonproviders/{providerId}/plans/{planId}',
    tags: ['all', 'organisations'],
    successDescription: 'editProviderPlan',
  })
  .input(
    type({
      id: type('string'),
      providerId: type('string'),
      planId: type('string'),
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

export const deleteOrganisationsIdAddonprovidersProviderIdPlansPlanId = os
  .route({
    method: 'DELETE',
    path: '/organisations/{id}/addonproviders/{providerId}/plans/{planId}',
    tags: ['all', 'organisations'],
    successDescription: 'deleteProviderPlan',
  })
  .input(type({ id: type('string'), providerId: type('string'), planId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganisationsIdAddonprovidersProviderIdPlansPlanIdFeaturesFeatureName = os
  .route({
    method: 'PUT',
    path: '/organisations/{id}/addonproviders/{providerId}/plans/{planId}/features/{featureName}',
    tags: ['all', 'organisations'],
    successDescription: 'editProviderPlanFeature',
  })
  .input(
    type({
      id: type('string'),
      featureName: type('string'),
      providerId: type('string'),
      planId: type('string'),
      name: type('string'),
      type: type('string'),
      value: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganisationsIdAddonprovidersProviderIdPlansPlanIdFeaturesFeatureName = os
  .route({
    method: 'DELETE',
    path: '/organisations/{id}/addonproviders/{providerId}/plans/{planId}/features/{featureName}',
    tags: ['all', 'organisations'],
    successDescription: 'deleteProviderPlanFeature',
  })
  .input(
    type({
      id: type('string'),
      featureName: type('string'),
      providerId: type('string'),
      planId: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdAddonprovidersProviderIdSso = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/addonproviders/{providerId}/sso',
    tags: ['all', 'organisations'],
    successDescription: 'getSSOData',
  })
  .input(type({ providerId: type('string'), id: type('string') }))
  .output(AddonProviderSsoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdAddonprovidersProviderIdTags = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/addonproviders/{providerId}/tags',
    tags: ['all', 'organisations'],
    successDescription: 'getProviderTags',
  })
  .input(type({ id: type('string'), providerId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganisationsIdAddonprovidersProviderIdTesters = os
  .route({
    method: 'POST',
    path: '/organisations/{id}/addonproviders/{providerId}/testers',
    tags: ['all', 'organisations'],
    successDescription: 'addBetaTester',
  })
  .input(type({ id: type('string'), providerId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdAddons = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/addons',
    tags: ['all', 'addons', 'organisations'],
    successDescription: 'getAddons',
  })
  .input(type({ id: type('string') }))
  .output(type(AddonSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganisationsIdAddons = os
  .route({
    method: 'POST',
    path: '/organisations/{id}/addons',
    tags: ['all', 'addons', 'organisations'],
    successDescription: 'provisionAddon',
  })
  .input(
    type({
      id: type('string'),
      name: type('string'),
      payment: PaymentDataSchema,
      plan: type('string'),
      providerId: type('string').describe(''),
      region: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganisationsIdAddonsPreorders = os
  .route({
    method: 'POST',
    path: '/organisations/{id}/addons/preorders',
    tags: ['all', 'addons', 'organisations'],
    successDescription: 'Status 200',
  })
  .input(
    type({
      id: type('string'),
      name: type('string'),
      payment: PaymentDataSchema,
      plan: type('string'),
      providerId: type('string').describe(''),
      region: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdAddonsAddonId = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/addons/{addonId}',
    tags: ['all', 'addons', 'organisations'],
    successDescription: 'getAddon',
  })
  .input(type({ id: type('string'), addonId: type('string') }))
  .output(AddonSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganisationsIdAddonsAddonId = os
  .route({
    method: 'PUT',
    path: '/organisations/{id}/addons/{addonId}',
    tags: ['all', 'addons', 'organisations'],
    successDescription: 'Update addon information',
  })
  .input(
    type({
      id: type('string'),
      addonId: type('string'),
      name: type('string'),
      payment: PaymentDataSchema,
      plan: type('string'),
      providerId: type('string').describe(''),
      region: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganisationsIdAddonsAddonId = os
  .route({
    method: 'DELETE',
    path: '/organisations/{id}/addons/{addonId}',
    tags: ['all', 'addons', 'organisations'],
    successDescription: 'deprovisionAddon',
  })
  .input(type({ id: type('string'), addonId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdAddonsAddonIdApplications = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/addons/{addonId}/applications',
    tags: ['all', 'addons', 'applications', 'organisations'],
    successDescription: 'getApplicationsLinkedToAddon',
  })
  .input(type({ id: type('string'), addonId: type('string') }))
  .output(type(ApplicationSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdAddonsAddonIdEnv = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/addons/{addonId}/env',
    tags: ['all', 'addons', 'organisations'],
    successDescription: 'getAddonEnv',
  })
  .input(type({ id: type('string'), addonId: type('string') }))
  .output(type(ListEnvSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdAddonsAddonIdInstances = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/addons/{addonId}/instances',
    tags: ['all', 'addons', 'organisations'],
    summary: 'List instances for this add-on.',
    successDescription: 'The instance list',
  })
  .input(
    type({
      id: type('string'),
      addonId: type('string'),
      'deploymentId?': type('string'),
      'withDeleted?': type('string'),
    }),
  )
  .output(type(SupernovaInstanceViewSchema).array().describe('List of instances.'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdAddonsAddonIdInstancesInstanceId = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/addons/{addonId}/instances/{instanceId}',
    tags: ['all', 'addons', 'organisations'],
    summary: 'Get a specific instance for {addonId}',
    successDescription: 'An instance',
  })
  .input(type({ instanceId: type('string'), id: type('string'), addonId: type('string') }))
  .output(SupernovaInstanceViewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdAddonsAddonIdMigrations = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/addons/{addonId}/migrations',
    tags: ['all', 'addons', 'organisations'],
    summary: 'Get past migrations from add-on.',
    successDescription: 'List of migrations',
  })
  .input(type({ id: type('string'), addonId: type('string') }))
  .output(type(AddonMigrationSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganisationsIdAddonsAddonIdMigrations = os
  .route({
    method: 'POST',
    path: '/organisations/{id}/addons/{addonId}/migrations',
    tags: ['all', 'addons', 'organisations'],
    summary: 'Start a new add-on migration',
    successDescription: 'Migration has started.',
  })
  .input(
    type({
      id: type('string'),
      addonId: type('string'),
      'planId?': type('string').describe(
        'Id of the new plan. E.g. "plan_acddc485-79c2-4c6b-a617-c92a06c0cb0b"',
      ),
      'region?': type('string').describe('New region. E.g. "EU", "US", "Par2"'),
    }),
  )
  .output(type({}).describe('The output of the POST to the add-on API.'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdAddonsAddonIdMigrationsMigrationId = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/addons/{addonId}/migrations/{migrationId}',
    tags: ['all', 'addons', 'organisations'],
    summary: 'Get a given migration',
    successDescription: 'The migration object',
  })
  .input(type({ migrationId: type('string'), id: type('string'), addonId: type('string') }))
  .output(AddonMigrationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdAddonsAddonIdSso = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/addons/{addonId}/sso',
    tags: ['all', 'addons', 'organisations'],
    successDescription: 'getSSOData',
  })
  .input(type({ id: type('string'), addonId: type('string') }))
  .output(SsoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdAddonsAddonIdTags = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/addons/{addonId}/tags',
    tags: ['all', 'addons', 'organisations'],
    successDescription: 'getAddonTags',
  })
  .input(type({ id: type('string'), addonId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganisationsIdAddonsAddonIdTagsTag = os
  .route({
    method: 'PUT',
    path: '/organisations/{id}/addons/{addonId}/tags/{tag}',
    tags: ['all', 'addons', 'organisations'],
    successDescription: 'addAddonTag',
  })
  .input(
    type({
      id: type('string'),
      tag: type('string'),
      addonId: type('string'),
      body: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganisationsIdAddonsAddonIdTagsTag = os
  .route({
    method: 'DELETE',
    path: '/organisations/{id}/addons/{addonId}/tags/{tag}',
    tags: ['all', 'addons', 'organisations'],
    successDescription: 'deleteAddonTag',
  })
  .input(type({ id: type('string'), tag: type('string'), addonId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdApplications = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/applications',
    tags: ['all', 'applications', 'organisations'],
    successDescription: 'getAllApplications',
  })
  .input(type({ id: type('string') }))
  .output(type(ApplicationSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganisationsIdApplications = os
  .route({
    method: 'POST',
    path: '/organisations/{id}/applications',
    tags: ['all', 'applications', 'organisations'],
    description:
      'Creates an application. If you want to create a Github app, you need to replace the oauthApp field with what you will find here: https://github.com/CleverCloud/doc.clever-cloud.com/issues/179',
    successDescription: 'addApplication',
  })
  .input(
    type({
      id: type('string'),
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

export const getOrganisationsIdApplicationsAppId = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/applications/{appId}',
    tags: ['all', 'applications', 'organisations'],
    successDescription: 'getApplication',
  })
  .input(type({ id: type('string'), appId: type('string') }))
  .output(ApplicationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganisationsIdApplicationsAppId = os
  .route({
    method: 'PUT',
    path: '/organisations/{id}/applications/{appId}',
    tags: ['all', 'applications', 'organisations'],
    successDescription: 'editApplication',
  })
  .input(
    type({
      id: type('string'),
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

export const deleteOrganisationsIdApplicationsAppId = os
  .route({
    method: 'DELETE',
    path: '/organisations/{id}/applications/{appId}',
    tags: ['all', 'applications', 'organisations'],
    successDescription: 'deleteApplication',
  })
  .input(type({ id: type('string'), appId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdApplicationsAppIdAddons = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/applications/{appId}/addons',
    tags: ['all', 'addons', 'applications', 'organisations'],
    successDescription: 'getAddonsLinkedToApplication',
  })
  .input(type({ id: type('string'), appId: type('string') }))
  .output(type(AddonSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganisationsIdApplicationsAppIdAddons = os
  .route({
    method: 'POST',
    path: '/organisations/{id}/applications/{appId}/addons',
    tags: ['all', 'addons', 'applications', 'organisations'],
    successDescription: 'linkAddonToApplication',
  })
  .input(type({ id: type('string'), appId: type('string'), body: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdApplicationsAppIdAddonsEnv = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/applications/{appId}/addons/env',
    tags: ['all', 'addons', 'applications', 'organisations'],
    successDescription: 'getEnvOfAddonsLinkedToApplication',
  })
  .input(type({ id: type('string'), appId: type('string') }))
  .output(type(EnvSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganisationsIdApplicationsAppIdAddonsAddonId = os
  .route({
    method: 'DELETE',
    path: '/organisations/{id}/applications/{appId}/addons/{addonId}',
    tags: ['all', 'addons', 'applications', 'organisations'],
    successDescription: 'unlinkAddonFromApplication',
  })
  .input(type({ id: type('string'), appId: type('string'), addonId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganisationsIdApplicationsAppIdBranch = os
  .route({
    method: 'PUT',
    path: '/organisations/{id}/applications/{appId}/branch',
    tags: ['all', 'applications', 'organisations'],
    successDescription: 'Status 200',
  })
  .input(type({ appId: type('string'), id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdApplicationsAppIdBranches = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/applications/{appId}/branches',
    tags: ['all', 'applications', 'organisations'],
    successDescription: 'Status 200',
  })
  .input(type({ appId: type('string'), id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganisationsIdApplicationsAppIdBuildflavor = os
  .route({
    method: 'PUT',
    path: '/organisations/{id}/applications/{appId}/buildflavor',
    tags: ['all', 'applications', 'organisations'],
    successDescription: 'Status 200',
  })
  .input(type({ appId: type('string'), id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdApplicationsAppIdDependencies = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/applications/{appId}/dependencies',
    tags: ['all', 'applications', 'organisations'],
    successDescription: 'getApplicationDependencies',
  })
  .input(type({ appId: type('string'), id: type('string') }))
  .output(type(ApplicationSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdApplicationsAppIdDependenciesEnv = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/applications/{appId}/dependencies/env',
    tags: ['all', 'applications', 'organisations'],
    successDescription: 'Get env variables defined by application dependencies',
  })
  .input(type({ appId: type('string'), id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganisationsIdApplicationsAppIdDependenciesDependencyId = os
  .route({
    method: 'PUT',
    path: '/organisations/{id}/applications/{appId}/dependencies/{dependencyId}',
    tags: ['all', 'applications', 'organisations'],
    successDescription: 'addApplicationDependency',
  })
  .input(
    type({
      dependencyId: type('string'),
      appId: type('string'),
      id: type('string'),
      body: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganisationsIdApplicationsAppIdDependenciesDependencyId = os
  .route({
    method: 'DELETE',
    path: '/organisations/{id}/applications/{appId}/dependencies/{dependencyId}',
    tags: ['all', 'applications', 'organisations'],
    successDescription: 'deleteApplicationDependency',
  })
  .input(type({ dependencyId: type('string'), appId: type('string'), id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdApplicationsAppIdDependents = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/applications/{appId}/dependents',
    tags: ['all', 'applications', 'organisations'],
    successDescription: 'getApplicationDependents',
  })
  .input(type({ appId: type('string'), id: type('string') }))
  .output(type(ApplicationSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdApplicationsAppIdDeployments = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/applications/{appId}/deployments',
    tags: ['all', 'applications', 'organisations'],
    successDescription: 'getApplicationDeploymentsForOrga',
  })
  .input(
    type({
      id: type('string'),
      appId: type('string'),
      'limit?': type('string'),
      'offset?': type('string'),
      'action?': type('string'),
    }),
  )
  .output(type(DeploymentSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdApplicationsAppIdDeploymentsDeploymentId = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/applications/{appId}/deployments/{deploymentId}',
    tags: ['all', 'applications', 'organisations'],
    successDescription: 'Status 200',
  })
  .input(type({ appId: type('string'), deploymentId: type('string'), id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganisationsIdApplicationsAppIdDeploymentsDeploymentIdInstances = os
  .route({
    method: 'DELETE',
    path: '/organisations/{id}/applications/{appId}/deployments/{deploymentId}/instances',
    tags: ['all', 'applications', 'organisations'],
    successDescription: 'getApplicationDeploymentsForOrga',
  })
  .input(type({ id: type('string'), appId: type('string'), deploymentId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdApplicationsAppIdEnv = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/applications/{appId}/env',
    tags: ['all', 'applications', 'organisations'],
    successDescription: 'getApplicationEnv',
  })
  .input(type({ id: type('string'), appId: type('string') }))
  .output(type(ListEnvSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganisationsIdApplicationsAppIdEnv = os
  .route({
    method: 'PUT',
    path: '/organisations/{id}/applications/{appId}/env',
    tags: ['all', 'applications', 'organisations'],
    successDescription: 'editApplicationEnvironment',
  })
  .input(
    type({
      id: type('string'),
      appId: type('string'),
      name: type('string'),
      value: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganisationsIdApplicationsAppIdEnvEnvName = os
  .route({
    method: 'PUT',
    path: '/organisations/{id}/applications/{appId}/env/{envName}',
    tags: ['all', 'applications', 'organisations'],
    successDescription: 'editApplicationEnv',
  })
  .input(
    type({
      id: type('string'),
      appId: type('string'),
      envName: type('string'),
      name: type('string'),
      value: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganisationsIdApplicationsAppIdEnvEnvName = os
  .route({
    method: 'DELETE',
    path: '/organisations/{id}/applications/{appId}/env/{envName}',
    tags: ['all', 'applications', 'organisations'],
    successDescription: 'removeApplicationEnv',
  })
  .input(type({ id: type('string'), appId: type('string'), envName: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdApplicationsAppIdExposedEnv = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/applications/{appId}/exposed_env',
    tags: ['all', 'applications', 'organisations'],
    successDescription: 'Status 200',
  })
  .input(type({ appId: type('string'), id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganisationsIdApplicationsAppIdExposedEnv = os
  .route({
    method: 'PUT',
    path: '/organisations/{id}/applications/{appId}/exposed_env',
    tags: ['all', 'applications', 'organisations'],
    successDescription: 'Status 200',
  })
  .input(type({ appId: type('string'), id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdApplicationsAppIdInstances = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/applications/{appId}/instances',
    tags: ['all', 'applications', 'organisations'],
    successDescription: 'getApplicationInstances',
  })
  .input(type({ id: type('string'), appId: type('string') }))
  .output(type(AppInstanceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganisationsIdApplicationsAppIdInstances = os
  .route({
    method: 'POST',
    path: '/organisations/{id}/applications/{appId}/instances',
    tags: ['all', 'applications', 'organisations'],
    successDescription: 'redeployApplication',
  })
  .input(type({ id: type('string'), appId: type('string'), 'commit?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganisationsIdApplicationsAppIdInstances = os
  .route({
    method: 'DELETE',
    path: '/organisations/{id}/applications/{appId}/instances',
    tags: ['all', 'applications', 'organisations'],
    successDescription: 'undeployApplication',
  })
  .input(type({ id: type('string'), appId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdApplicationsAppIdInstancesInstanceId = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/applications/{appId}/instances/{instanceId}',
    tags: ['all', 'applications', 'organisations'],
    successDescription: 'Status 200',
  })
  .input(type({ instanceId: type('string'), appId: type('string'), id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdApplicationsAppIdTags = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/applications/{appId}/tags',
    tags: ['all', 'applications', 'organisations'],
    successDescription: 'getApplicationTags',
  })
  .input(type({ id: type('string'), appId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganisationsIdApplicationsAppIdTagsTag = os
  .route({
    method: 'PUT',
    path: '/organisations/{id}/applications/{appId}/tags/{tag}',
    tags: ['all', 'applications', 'organisations'],
    successDescription: 'addApplicationTag',
  })
  .input(
    type({ id: type('string'), appId: type('string'), tag: type('string'), body: type('string') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganisationsIdApplicationsAppIdTagsTag = os
  .route({
    method: 'DELETE',
    path: '/organisations/{id}/applications/{appId}/tags/{tag}',
    tags: ['all', 'applications', 'organisations'],
    successDescription: 'deleteApplicationTag',
  })
  .input(type({ id: type('string'), appId: type('string'), tag: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdApplicationsAppIdVhosts = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/applications/{appId}/vhosts',
    tags: ['all', 'applications', 'organisations'],
    successDescription: 'getVhosts',
  })
  .input(type({ id: type('string'), appId: type('string') }))
  .output(type(VhostSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdApplicationsAppIdVhostsFavourite = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/applications/{appId}/vhosts/favourite',
    tags: ['all', 'applications', 'organisations'],
    successDescription: 'getFavouriteVhost',
  })
  .input(type({ id: type('string'), appId: type('string') }))
  .output(VhostSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganisationsIdApplicationsAppIdVhostsFavourite = os
  .route({
    method: 'PUT',
    path: '/organisations/{id}/applications/{appId}/vhosts/favourite',
    tags: ['all', 'applications', 'organisations'],
    successDescription: 'markFavouriteVhost',
  })
  .input(type({ id: type('string'), appId: type('string'), fqdn: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganisationsIdApplicationsAppIdVhostsFavourite = os
  .route({
    method: 'DELETE',
    path: '/organisations/{id}/applications/{appId}/vhosts/favourite',
    tags: ['all', 'applications', 'organisations'],
    successDescription: 'unmarkFavouriteVhost',
  })
  .input(type({ id: type('string'), appId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganisationsIdApplicationsAppIdVhostsDomain = os
  .route({
    method: 'PUT',
    path: '/organisations/{id}/applications/{appId}/vhosts/{domain}',
    tags: ['all', 'applications', 'organisations'],
    successDescription: 'addVhost',
  })
  .input(
    type({
      id: type('string'),
      appId: type('string'),
      domain: type('string'),
      fqdn: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganisationsIdApplicationsAppIdVhostsDomain = os
  .route({
    method: 'DELETE',
    path: '/organisations/{id}/applications/{appId}/vhosts/{domain}',
    tags: ['all', 'applications', 'organisations'],
    successDescription: 'removeVhost',
  })
  .input(type({ id: type('string'), appId: type('string'), domain: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganisationsIdAvatar = os
  .route({
    method: 'PUT',
    path: '/organisations/{id}/avatar',
    tags: ['all', 'organisations'],
    description:
      'If you want to upload an image from your computer, send the image in the body of the request without anything else.',
    successDescription: 'setOrgaAvatar\nsetOrgaAvatarFromSource',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdConsumers = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/consumers',
    tags: ['all', 'organisations'],
    successDescription: 'getConsumers',
  })
  .input(type({ id: type('string') }))
  .output(type(ConsumerSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganisationsIdConsumers = os
  .route({
    method: 'POST',
    path: '/organisations/{id}/consumers',
    tags: ['all', 'organisations'],
    successDescription: 'createConsumer',
  })
  .input(
    type({
      id: type('string'),
      baseUrl: URLSchema,
      'description?': type('string'),
      name: type('string'),
      'picture?': type('string').describe(''),
      rights: type({ activated: 'boolean', right: 'string' }),
      url: URLSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdConsumersKey = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/consumers/{key}',
    tags: ['all', 'organisations'],
    successDescription: 'getConsumer',
  })
  .input(type({ id: type('string'), key: type('string') }))
  .output(ConsumerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganisationsIdConsumersKey = os
  .route({
    method: 'PUT',
    path: '/organisations/{id}/consumers/{key}',
    tags: ['all', 'organisations'],
    successDescription: 'PUT the same data as in POST.',
  })
  .input(
    type({
      id: type('string'),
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

export const deleteOrganisationsIdConsumersKey = os
  .route({
    method: 'DELETE',
    path: '/organisations/{id}/consumers/{key}',
    tags: ['all', 'organisations'],
    successDescription: 'deleteConsumer',
  })
  .input(type({ id: type('string'), key: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdConsumersKeySecret = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/consumers/{key}/secret',
    tags: ['all', 'organisations'],
    successDescription: 'getConsumerSecret',
  })
  .input(type({ id: type('string'), key: type('string') }))
  .output(SecretSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdConsumptions = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/consumptions',
    tags: ['all', 'organisations'],
    successDescription: 'getAmount',
  })
  .input(
    type({
      id: type('string'),
      'appId?': type('string'),
      'from?': type('string'),
      'to?': type('string'),
    }),
  )
  .output(ConsoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdCredits = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/credits',
    tags: ['all', 'organisations'],
    successDescription: 'getAmount',
  })
  .input(type({ id: type('string') }))
  .output(CreditsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdDeployments = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/deployments',
    tags: ['all', 'organisations'],
    successDescription: 'getDeploymentsForAllApps',
  })
  .input(type({ id: type('string') }))
  .output(DeploymentSummarySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdInstances = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/instances',
    tags: ['all', 'organisations'],
    successDescription: 'getInstancesForAllApps',
  })
  .input(type({ id: type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdMembers = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/members',
    tags: ['all', 'organisations'],
    successDescription: 'getOrganisationMembers',
  })
  .input(type({ id: type('string') }))
  .output(type(Schema1Schema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganisationsIdMembers = os
  .route({
    method: 'POST',
    path: '/organisations/{id}/members',
    tags: ['all', 'organisations'],
    successDescription: 'addOrganisationMember',
  })
  .input(
    type({
      id: type('string'),
      'invitationKey?': type('string'),
      email: type('string'),
      'job?': type('string'),
      role: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganisationsIdMembersUserId = os
  .route({
    method: 'PUT',
    path: '/organisations/{id}/members/{userId}',
    tags: ['all', 'organisations'],
    successDescription: 'editOrganisationMember',
  })
  .input(
    type({
      id: type('string'),
      userId: type('string'),
      email: type('string'),
      'job?': type('string'),
      role: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganisationsIdMembersUserId = os
  .route({
    method: 'DELETE',
    path: '/organisations/{id}/members/{userId}',
    tags: ['all', 'organisations'],
    successDescription: 'removeOrganisationMember',
  })
  .input(type({ id: type('string'), userId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdPaymentInfo = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/payment-info',
    tags: ['all', 'organisations'],
    successDescription: 'getPaymentInfo',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdPaymentsBillings = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/payments/billings',
    tags: ['all', 'organisations', 'payments'],
    successDescription: 'getInvoices',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganisationsIdPaymentsBillings = os
  .route({
    method: 'POST',
    path: '/organisations/{id}/payments/billings',
    tags: ['all', 'organisations', 'payments'],
    successDescription: 'buyDrops',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdPaymentsBillingsUnpaid = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/payments/billings/unpaid',
    tags: ['all', 'organisations', 'payments'],
    successDescription: 'Status 200',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdPaymentsBillingsBid = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/payments/billings/{bid}',
    tags: ['all', 'organisations', 'payments'],
    successDescription: 'getInvoice',
  })
  .input(type({ id: type('string'), bid: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganisationsIdPaymentsBillingsBid = os
  .route({
    method: 'PUT',
    path: '/organisations/{id}/payments/billings/{bid}',
    tags: ['all', 'organisations', 'payments'],
    successDescription: 'choosePaymentProvider',
  })
  .input(type({ id: type('string'), bid: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganisationsIdPaymentsBillingsBid = os
  .route({
    method: 'DELETE',
    path: '/organisations/{id}/payments/billings/{bid}',
    tags: ['all', 'organisations', 'payments'],
    successDescription: 'deletePurchaseOrder',
  })
  .input(type({ id: type('string'), bid: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdPaymentsBillingsBidPdf = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/payments/billings/{bid}.pdf',
    tags: ['all', 'organisations', 'payments'],
    successDescription: 'getPdfInvoice',
  })
  .input(type({ id: type('string'), bid: type('string'), 'token?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdPaymentsFullpricePrice = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/payments/fullprice/{price}',
    tags: ['all', 'organisations', 'payments'],
    successDescription: 'priceWithTax',
  })
  .input(type({ id: type('string'), price: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdPaymentsMethods = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/payments/methods',
    tags: ['all', 'organisations', 'payments'],
    successDescription: 'Status 200',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganisationsIdPaymentsMethods = os
  .route({
    method: 'POST',
    path: '/organisations/{id}/payments/methods',
    tags: ['all', 'organisations', 'payments'],
    successDescription: 'Status 200',
  })
  .input(type({ id: type('string'), body: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdPaymentsMethodsDefault = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/payments/methods/default',
    tags: ['all', 'organisations', 'payments'],
    successDescription: 'Status 200',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganisationsIdPaymentsMethodsDefault = os
  .route({
    method: 'PUT',
    path: '/organisations/{id}/payments/methods/default',
    tags: ['all', 'organisations', 'payments'],
    successDescription: 'Status 200',
  })
  .input(
    type({
      id: type('string'),
      'deviceData?': type('string'),
      token: type('string'),
      type: type("'NEW_CARD' | 'EXISTING_CARD'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganisationsIdPaymentsMethodsMId = os
  .route({
    method: 'DELETE',
    path: '/organisations/{id}/payments/methods/{mId}',
    tags: ['all', 'organisations', 'payments'],
    successDescription: 'Status 200',
  })
  .input(type({ mId: type('string'), id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdPaymentsMonthlyinvoice = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/payments/monthlyinvoice',
    tags: ['all', 'organisations', 'payments'],
    successDescription: 'Status 200',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganisationsIdPaymentsMonthlyinvoiceMaxcredit = os
  .route({
    method: 'PUT',
    path: '/organisations/{id}/payments/monthlyinvoice/maxcredit',
    tags: ['all', 'organisations', 'payments'],
    successDescription: 'Status 200',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdPaymentsRecurring = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/payments/recurring',
    tags: ['all', 'organisations', 'payments'],
    successDescription: 'Status 200',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganisationsIdPaymentsRecurring = os
  .route({
    method: 'DELETE',
    path: '/organisations/{id}/payments/recurring',
    tags: ['all', 'organisations', 'payments'],
    successDescription: 'deleteRecurrentPayment',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
