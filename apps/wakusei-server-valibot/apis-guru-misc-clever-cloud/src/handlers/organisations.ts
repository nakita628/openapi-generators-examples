import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ user: v.optional(v.string()) }))
  .output(v.array(OrganisationSchema))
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
  .input(v.object({ id: v.string() }))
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
    v.object({
      id: v.string(),
      VAT: v.optional(v.string()),
      address: v.optional(v.pipe(v.string(), v.description('The address of the organisation.'))),
      city: v.optional(v.pipe(v.string(), v.description('The city of the organisation.'))),
      company: v.optional(
        v.pipe(v.string(), v.description("The company's name of the organisation.")),
      ),
      country: v.optional(v.pipe(v.string(), v.description('The country of the organisation.'))),
      description: v.pipe(v.string(), v.description('The description of the organisation.')),
      name: v.pipe(v.string(), v.description('The name of the organisation.')),
      zipcode: v.optional(
        v.pipe(v.string(), v.description("The zipcode of the city's organisation.")),
      ),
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
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdAddonproviders = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/addonproviders',
    tags: ['all', 'organisations'],
    successDescription: 'Get all informations about all providers.',
  })
  .input(v.object({ id: v.string() }))
  .output(v.array(ProviderSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganisationsIdAddonproviders = os
  .route({
    method: 'POST',
    path: '/organisations/{id}/addonproviders',
    tags: ['all', 'organisations'],
    successDescription: 'createProvider',
  })
  .input(v.object({ id: v.string(), api: WannabeAddonProviderAPISchema, name: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdAddonprovidersProviderId = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/addonproviders/{providerId}',
    tags: ['all', 'organisations'],
    successDescription: 'Get all informations about given provider.',
  })
  .input(v.object({ id: v.string(), providerId: v.string() }))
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
    v.object({
      id: v.string(),
      providerId: v.string(),
      api: WannabeAddonProviderAPISchema,
      name: v.string(),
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
  .input(v.object({ id: v.string(), providerId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdAddonprovidersProviderIdFeatures = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/addonproviders/{providerId}/features',
    tags: ['all', 'organisations'],
    successDescription: 'getProviderFeatures',
  })
  .input(v.object({ id: v.string(), providerId: v.string() }))
  .output(v.array(FeatureSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganisationsIdAddonprovidersProviderIdFeatures = os
  .route({
    method: 'POST',
    path: '/organisations/{id}/addonproviders/{providerId}/features',
    tags: ['all', 'organisations'],
    successDescription: 'addProviderFeature',
  })
  .input(
    v.object({
      id: v.string(),
      providerId: v.string(),
      name: v.string(),
      type: v.pipe(v.string(), v.description('BOOLEAN, INTERVAL, FILESIZE, NUMBER, PERCENTAGE')),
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
  .input(v.object({ id: v.string(), featureId: v.string(), providerId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdAddonprovidersProviderIdPlans = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/addonproviders/{providerId}/plans',
    tags: ['all', 'organisations'],
    successDescription: 'getProviderPlans',
  })
  .input(v.object({ id: v.string(), providerId: v.string() }))
  .output(v.array(PlanSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganisationsIdAddonprovidersProviderIdPlans = os
  .route({
    method: 'POST',
    path: '/organisations/{id}/addonproviders/{providerId}/plans',
    tags: ['all', 'organisations'],
    successDescription: 'addProviderPlan',
  })
  .input(
    v.object({
      id: v.string(),
      providerId: v.string(),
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

export const getOrganisationsIdAddonprovidersProviderIdPlansPlanId = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/addonproviders/{providerId}/plans/{planId}',
    tags: ['all', 'organisations'],
    successDescription: 'getProviderPlan',
  })
  .input(v.object({ id: v.string(), providerId: v.string(), planId: v.string() }))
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
    v.object({
      id: v.string(),
      providerId: v.string(),
      planId: v.string(),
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

export const deleteOrganisationsIdAddonprovidersProviderIdPlansPlanId = os
  .route({
    method: 'DELETE',
    path: '/organisations/{id}/addonproviders/{providerId}/plans/{planId}',
    tags: ['all', 'organisations'],
    successDescription: 'deleteProviderPlan',
  })
  .input(v.object({ id: v.string(), providerId: v.string(), planId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganisationsIdAddonprovidersProviderIdPlansPlanIdFeaturesFeatureName = os
  .route({
    method: 'PUT',
    path: '/organisations/{id}/addonproviders/{providerId}/plans/{planId}/features/{featureName}',
    tags: ['all', 'organisations'],
    successDescription: 'editProviderPlanFeature',
  })
  .input(
    v.object({
      id: v.string(),
      featureName: v.string(),
      providerId: v.string(),
      planId: v.string(),
      name: v.string(),
      type: v.string(),
      value: v.string(),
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
    v.object({
      id: v.string(),
      featureName: v.string(),
      providerId: v.string(),
      planId: v.string(),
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
  .input(v.object({ providerId: v.string(), id: v.string() }))
  .output(AddonProviderSsoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdAddonprovidersProviderIdTags = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/addonproviders/{providerId}/tags',
    tags: ['all', 'organisations'],
    successDescription: 'getProviderTags',
  })
  .input(v.object({ id: v.string(), providerId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganisationsIdAddonprovidersProviderIdTesters = os
  .route({
    method: 'POST',
    path: '/organisations/{id}/addonproviders/{providerId}/testers',
    tags: ['all', 'organisations'],
    successDescription: 'addBetaTester',
  })
  .input(v.object({ id: v.string(), providerId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdAddons = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/addons',
    tags: ['all', 'addons', 'organisations'],
    successDescription: 'getAddons',
  })
  .input(v.object({ id: v.string() }))
  .output(v.array(AddonSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganisationsIdAddons = os
  .route({
    method: 'POST',
    path: '/organisations/{id}/addons',
    tags: ['all', 'addons', 'organisations'],
    successDescription: 'provisionAddon',
  })
  .input(
    v.object({
      id: v.string(),
      name: v.string(),
      payment: PaymentDataSchema,
      plan: v.string(),
      providerId: v.pipe(v.string(), v.description('')),
      region: v.string(),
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
    v.object({
      id: v.string(),
      name: v.string(),
      payment: PaymentDataSchema,
      plan: v.string(),
      providerId: v.pipe(v.string(), v.description('')),
      region: v.string(),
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
  .input(v.object({ id: v.string(), addonId: v.string() }))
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
    v.object({
      id: v.string(),
      addonId: v.string(),
      name: v.string(),
      payment: PaymentDataSchema,
      plan: v.string(),
      providerId: v.pipe(v.string(), v.description('')),
      region: v.string(),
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
  .input(v.object({ id: v.string(), addonId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdAddonsAddonIdApplications = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/addons/{addonId}/applications',
    tags: ['all', 'addons', 'applications', 'organisations'],
    successDescription: 'getApplicationsLinkedToAddon',
  })
  .input(v.object({ id: v.string(), addonId: v.string() }))
  .output(v.array(ApplicationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdAddonsAddonIdEnv = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/addons/{addonId}/env',
    tags: ['all', 'addons', 'organisations'],
    successDescription: 'getAddonEnv',
  })
  .input(v.object({ id: v.string(), addonId: v.string() }))
  .output(v.array(ListEnvSchema))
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
    v.object({
      id: v.string(),
      addonId: v.string(),
      deploymentId: v.optional(v.string()),
      withDeleted: v.optional(v.string()),
    }),
  )
  .output(v.pipe(v.array(SupernovaInstanceViewSchema), v.description('List of instances.')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdAddonsAddonIdInstancesInstanceId = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/addons/{addonId}/instances/{instanceId}',
    tags: ['all', 'addons', 'organisations'],
    summary: 'Get a specific instance for {addonId}',
    successDescription: 'An instance',
  })
  .input(v.object({ instanceId: v.string(), id: v.string(), addonId: v.string() }))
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
  .input(v.object({ id: v.string(), addonId: v.string() }))
  .output(v.array(AddonMigrationSchema))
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
    v.object({
      id: v.string(),
      addonId: v.string(),
      planId: v.optional(
        v.pipe(
          v.string(),
          v.description('Id of the new plan. E.g. "plan_acddc485-79c2-4c6b-a617-c92a06c0cb0b"'),
        ),
      ),
      region: v.optional(v.pipe(v.string(), v.description('New region. E.g. "EU", "US", "Par2"'))),
    }),
  )
  .output(v.pipe(v.object({}), v.description('The output of the POST to the add-on API.')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdAddonsAddonIdMigrationsMigrationId = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/addons/{addonId}/migrations/{migrationId}',
    tags: ['all', 'addons', 'organisations'],
    summary: 'Get a given migration',
    successDescription: 'The migration object',
  })
  .input(v.object({ migrationId: v.string(), id: v.string(), addonId: v.string() }))
  .output(AddonMigrationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdAddonsAddonIdSso = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/addons/{addonId}/sso',
    tags: ['all', 'addons', 'organisations'],
    successDescription: 'getSSOData',
  })
  .input(v.object({ id: v.string(), addonId: v.string() }))
  .output(SsoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdAddonsAddonIdTags = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/addons/{addonId}/tags',
    tags: ['all', 'addons', 'organisations'],
    successDescription: 'getAddonTags',
  })
  .input(v.object({ id: v.string(), addonId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganisationsIdAddonsAddonIdTagsTag = os
  .route({
    method: 'PUT',
    path: '/organisations/{id}/addons/{addonId}/tags/{tag}',
    tags: ['all', 'addons', 'organisations'],
    successDescription: 'addAddonTag',
  })
  .input(v.object({ id: v.string(), tag: v.string(), addonId: v.string(), body: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganisationsIdAddonsAddonIdTagsTag = os
  .route({
    method: 'DELETE',
    path: '/organisations/{id}/addons/{addonId}/tags/{tag}',
    tags: ['all', 'addons', 'organisations'],
    successDescription: 'deleteAddonTag',
  })
  .input(v.object({ id: v.string(), tag: v.string(), addonId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdApplications = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/applications',
    tags: ['all', 'applications', 'organisations'],
    successDescription: 'getAllApplications',
  })
  .input(v.object({ id: v.string() }))
  .output(v.array(ApplicationSchema))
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
    v.object({
      id: v.string(),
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

export const getOrganisationsIdApplicationsAppId = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/applications/{appId}',
    tags: ['all', 'applications', 'organisations'],
    successDescription: 'getApplication',
  })
  .input(v.object({ id: v.string(), appId: v.string() }))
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
    v.object({
      id: v.string(),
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

export const deleteOrganisationsIdApplicationsAppId = os
  .route({
    method: 'DELETE',
    path: '/organisations/{id}/applications/{appId}',
    tags: ['all', 'applications', 'organisations'],
    successDescription: 'deleteApplication',
  })
  .input(v.object({ id: v.string(), appId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdApplicationsAppIdAddons = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/applications/{appId}/addons',
    tags: ['all', 'addons', 'applications', 'organisations'],
    successDescription: 'getAddonsLinkedToApplication',
  })
  .input(v.object({ id: v.string(), appId: v.string() }))
  .output(v.array(AddonSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganisationsIdApplicationsAppIdAddons = os
  .route({
    method: 'POST',
    path: '/organisations/{id}/applications/{appId}/addons',
    tags: ['all', 'addons', 'applications', 'organisations'],
    successDescription: 'linkAddonToApplication',
  })
  .input(v.object({ id: v.string(), appId: v.string(), body: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdApplicationsAppIdAddonsEnv = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/applications/{appId}/addons/env',
    tags: ['all', 'addons', 'applications', 'organisations'],
    successDescription: 'getEnvOfAddonsLinkedToApplication',
  })
  .input(v.object({ id: v.string(), appId: v.string() }))
  .output(v.array(EnvSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganisationsIdApplicationsAppIdAddonsAddonId = os
  .route({
    method: 'DELETE',
    path: '/organisations/{id}/applications/{appId}/addons/{addonId}',
    tags: ['all', 'addons', 'applications', 'organisations'],
    successDescription: 'unlinkAddonFromApplication',
  })
  .input(v.object({ id: v.string(), appId: v.string(), addonId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganisationsIdApplicationsAppIdBranch = os
  .route({
    method: 'PUT',
    path: '/organisations/{id}/applications/{appId}/branch',
    tags: ['all', 'applications', 'organisations'],
    successDescription: 'Status 200',
  })
  .input(v.object({ appId: v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdApplicationsAppIdBranches = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/applications/{appId}/branches',
    tags: ['all', 'applications', 'organisations'],
    successDescription: 'Status 200',
  })
  .input(v.object({ appId: v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganisationsIdApplicationsAppIdBuildflavor = os
  .route({
    method: 'PUT',
    path: '/organisations/{id}/applications/{appId}/buildflavor',
    tags: ['all', 'applications', 'organisations'],
    successDescription: 'Status 200',
  })
  .input(v.object({ appId: v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdApplicationsAppIdDependencies = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/applications/{appId}/dependencies',
    tags: ['all', 'applications', 'organisations'],
    successDescription: 'getApplicationDependencies',
  })
  .input(v.object({ appId: v.string(), id: v.string() }))
  .output(v.array(ApplicationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdApplicationsAppIdDependenciesEnv = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/applications/{appId}/dependencies/env',
    tags: ['all', 'applications', 'organisations'],
    successDescription: 'Get env variables defined by application dependencies',
  })
  .input(v.object({ appId: v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganisationsIdApplicationsAppIdDependenciesDependencyId = os
  .route({
    method: 'PUT',
    path: '/organisations/{id}/applications/{appId}/dependencies/{dependencyId}',
    tags: ['all', 'applications', 'organisations'],
    successDescription: 'addApplicationDependency',
  })
  .input(
    v.object({ dependencyId: v.string(), appId: v.string(), id: v.string(), body: v.string() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganisationsIdApplicationsAppIdDependenciesDependencyId = os
  .route({
    method: 'DELETE',
    path: '/organisations/{id}/applications/{appId}/dependencies/{dependencyId}',
    tags: ['all', 'applications', 'organisations'],
    successDescription: 'deleteApplicationDependency',
  })
  .input(v.object({ dependencyId: v.string(), appId: v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdApplicationsAppIdDependents = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/applications/{appId}/dependents',
    tags: ['all', 'applications', 'organisations'],
    successDescription: 'getApplicationDependents',
  })
  .input(v.object({ appId: v.string(), id: v.string() }))
  .output(v.array(ApplicationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdApplicationsAppIdDeployments = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/applications/{appId}/deployments',
    tags: ['all', 'applications', 'organisations'],
    successDescription: 'getApplicationDeploymentsForOrga',
  })
  .input(
    v.object({
      id: v.string(),
      appId: v.string(),
      limit: v.optional(v.string()),
      offset: v.optional(v.string()),
      action: v.optional(v.string()),
    }),
  )
  .output(v.array(DeploymentSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdApplicationsAppIdDeploymentsDeploymentId = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/applications/{appId}/deployments/{deploymentId}',
    tags: ['all', 'applications', 'organisations'],
    successDescription: 'Status 200',
  })
  .input(v.object({ appId: v.string(), deploymentId: v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganisationsIdApplicationsAppIdDeploymentsDeploymentIdInstances = os
  .route({
    method: 'DELETE',
    path: '/organisations/{id}/applications/{appId}/deployments/{deploymentId}/instances',
    tags: ['all', 'applications', 'organisations'],
    successDescription: 'getApplicationDeploymentsForOrga',
  })
  .input(v.object({ id: v.string(), appId: v.string(), deploymentId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdApplicationsAppIdEnv = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/applications/{appId}/env',
    tags: ['all', 'applications', 'organisations'],
    successDescription: 'getApplicationEnv',
  })
  .input(v.object({ id: v.string(), appId: v.string() }))
  .output(v.array(ListEnvSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganisationsIdApplicationsAppIdEnv = os
  .route({
    method: 'PUT',
    path: '/organisations/{id}/applications/{appId}/env',
    tags: ['all', 'applications', 'organisations'],
    successDescription: 'editApplicationEnvironment',
  })
  .input(v.object({ id: v.string(), appId: v.string(), name: v.string(), value: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganisationsIdApplicationsAppIdEnvEnvName = os
  .route({
    method: 'PUT',
    path: '/organisations/{id}/applications/{appId}/env/{envName}',
    tags: ['all', 'applications', 'organisations'],
    successDescription: 'editApplicationEnv',
  })
  .input(
    v.object({
      id: v.string(),
      appId: v.string(),
      envName: v.string(),
      name: v.string(),
      value: v.string(),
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
  .input(v.object({ id: v.string(), appId: v.string(), envName: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdApplicationsAppIdExposedEnv = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/applications/{appId}/exposed_env',
    tags: ['all', 'applications', 'organisations'],
    successDescription: 'Status 200',
  })
  .input(v.object({ appId: v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganisationsIdApplicationsAppIdExposedEnv = os
  .route({
    method: 'PUT',
    path: '/organisations/{id}/applications/{appId}/exposed_env',
    tags: ['all', 'applications', 'organisations'],
    successDescription: 'Status 200',
  })
  .input(v.object({ appId: v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdApplicationsAppIdInstances = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/applications/{appId}/instances',
    tags: ['all', 'applications', 'organisations'],
    successDescription: 'getApplicationInstances',
  })
  .input(v.object({ id: v.string(), appId: v.string() }))
  .output(v.array(AppInstanceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganisationsIdApplicationsAppIdInstances = os
  .route({
    method: 'POST',
    path: '/organisations/{id}/applications/{appId}/instances',
    tags: ['all', 'applications', 'organisations'],
    successDescription: 'redeployApplication',
  })
  .input(v.object({ id: v.string(), appId: v.string(), commit: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganisationsIdApplicationsAppIdInstances = os
  .route({
    method: 'DELETE',
    path: '/organisations/{id}/applications/{appId}/instances',
    tags: ['all', 'applications', 'organisations'],
    successDescription: 'undeployApplication',
  })
  .input(v.object({ id: v.string(), appId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdApplicationsAppIdInstancesInstanceId = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/applications/{appId}/instances/{instanceId}',
    tags: ['all', 'applications', 'organisations'],
    successDescription: 'Status 200',
  })
  .input(v.object({ instanceId: v.string(), appId: v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdApplicationsAppIdTags = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/applications/{appId}/tags',
    tags: ['all', 'applications', 'organisations'],
    successDescription: 'getApplicationTags',
  })
  .input(v.object({ id: v.string(), appId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganisationsIdApplicationsAppIdTagsTag = os
  .route({
    method: 'PUT',
    path: '/organisations/{id}/applications/{appId}/tags/{tag}',
    tags: ['all', 'applications', 'organisations'],
    successDescription: 'addApplicationTag',
  })
  .input(v.object({ id: v.string(), appId: v.string(), tag: v.string(), body: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganisationsIdApplicationsAppIdTagsTag = os
  .route({
    method: 'DELETE',
    path: '/organisations/{id}/applications/{appId}/tags/{tag}',
    tags: ['all', 'applications', 'organisations'],
    successDescription: 'deleteApplicationTag',
  })
  .input(v.object({ id: v.string(), appId: v.string(), tag: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdApplicationsAppIdVhosts = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/applications/{appId}/vhosts',
    tags: ['all', 'applications', 'organisations'],
    successDescription: 'getVhosts',
  })
  .input(v.object({ id: v.string(), appId: v.string() }))
  .output(v.array(VhostSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdApplicationsAppIdVhostsFavourite = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/applications/{appId}/vhosts/favourite',
    tags: ['all', 'applications', 'organisations'],
    successDescription: 'getFavouriteVhost',
  })
  .input(v.object({ id: v.string(), appId: v.string() }))
  .output(VhostSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganisationsIdApplicationsAppIdVhostsFavourite = os
  .route({
    method: 'PUT',
    path: '/organisations/{id}/applications/{appId}/vhosts/favourite',
    tags: ['all', 'applications', 'organisations'],
    successDescription: 'markFavouriteVhost',
  })
  .input(v.object({ id: v.string(), appId: v.string(), fqdn: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganisationsIdApplicationsAppIdVhostsFavourite = os
  .route({
    method: 'DELETE',
    path: '/organisations/{id}/applications/{appId}/vhosts/favourite',
    tags: ['all', 'applications', 'organisations'],
    successDescription: 'unmarkFavouriteVhost',
  })
  .input(v.object({ id: v.string(), appId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganisationsIdApplicationsAppIdVhostsDomain = os
  .route({
    method: 'PUT',
    path: '/organisations/{id}/applications/{appId}/vhosts/{domain}',
    tags: ['all', 'applications', 'organisations'],
    successDescription: 'addVhost',
  })
  .input(v.object({ id: v.string(), appId: v.string(), domain: v.string(), fqdn: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganisationsIdApplicationsAppIdVhostsDomain = os
  .route({
    method: 'DELETE',
    path: '/organisations/{id}/applications/{appId}/vhosts/{domain}',
    tags: ['all', 'applications', 'organisations'],
    successDescription: 'removeVhost',
  })
  .input(v.object({ id: v.string(), appId: v.string(), domain: v.string() }))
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
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdConsumers = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/consumers',
    tags: ['all', 'organisations'],
    successDescription: 'getConsumers',
  })
  .input(v.object({ id: v.string() }))
  .output(v.array(ConsumerSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganisationsIdConsumers = os
  .route({
    method: 'POST',
    path: '/organisations/{id}/consumers',
    tags: ['all', 'organisations'],
    successDescription: 'createConsumer',
  })
  .input(
    v.object({
      id: v.string(),
      baseUrl: URLSchema,
      description: v.optional(v.string()),
      name: v.string(),
      picture: v.optional(v.pipe(v.string(), v.description(''))),
      rights: v.object({ activated: v.optional(v.boolean(), false), right: v.string() }),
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
  .input(v.object({ id: v.string(), key: v.string() }))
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
    v.object({
      id: v.string(),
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

export const deleteOrganisationsIdConsumersKey = os
  .route({
    method: 'DELETE',
    path: '/organisations/{id}/consumers/{key}',
    tags: ['all', 'organisations'],
    successDescription: 'deleteConsumer',
  })
  .input(v.object({ id: v.string(), key: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdConsumersKeySecret = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/consumers/{key}/secret',
    tags: ['all', 'organisations'],
    successDescription: 'getConsumerSecret',
  })
  .input(v.object({ id: v.string(), key: v.string() }))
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
    v.object({
      id: v.string(),
      appId: v.optional(v.string()),
      from: v.optional(v.string()),
      to: v.optional(v.string()),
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
  .input(v.object({ id: v.string() }))
  .output(CreditsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdDeployments = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/deployments',
    tags: ['all', 'organisations'],
    successDescription: 'getDeploymentsForAllApps',
  })
  .input(v.object({ id: v.string() }))
  .output(DeploymentSummarySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdInstances = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/instances',
    tags: ['all', 'organisations'],
    successDescription: 'getInstancesForAllApps',
  })
  .input(v.object({ id: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdMembers = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/members',
    tags: ['all', 'organisations'],
    successDescription: 'getOrganisationMembers',
  })
  .input(v.object({ id: v.string() }))
  .output(v.array(Schema1Schema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganisationsIdMembers = os
  .route({
    method: 'POST',
    path: '/organisations/{id}/members',
    tags: ['all', 'organisations'],
    successDescription: 'addOrganisationMember',
  })
  .input(
    v.object({
      id: v.string(),
      invitationKey: v.optional(v.string()),
      email: v.string(),
      job: v.optional(v.string()),
      role: v.string(),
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
    v.object({
      id: v.string(),
      userId: v.string(),
      email: v.string(),
      job: v.optional(v.string()),
      role: v.string(),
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
  .input(v.object({ id: v.string(), userId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdPaymentInfo = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/payment-info',
    tags: ['all', 'organisations'],
    successDescription: 'getPaymentInfo',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdPaymentsBillings = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/payments/billings',
    tags: ['all', 'organisations', 'payments'],
    successDescription: 'getInvoices',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganisationsIdPaymentsBillings = os
  .route({
    method: 'POST',
    path: '/organisations/{id}/payments/billings',
    tags: ['all', 'organisations', 'payments'],
    successDescription: 'buyDrops',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdPaymentsBillingsUnpaid = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/payments/billings/unpaid',
    tags: ['all', 'organisations', 'payments'],
    successDescription: 'Status 200',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdPaymentsBillingsBid = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/payments/billings/{bid}',
    tags: ['all', 'organisations', 'payments'],
    successDescription: 'getInvoice',
  })
  .input(v.object({ id: v.string(), bid: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganisationsIdPaymentsBillingsBid = os
  .route({
    method: 'PUT',
    path: '/organisations/{id}/payments/billings/{bid}',
    tags: ['all', 'organisations', 'payments'],
    successDescription: 'choosePaymentProvider',
  })
  .input(v.object({ id: v.string(), bid: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganisationsIdPaymentsBillingsBid = os
  .route({
    method: 'DELETE',
    path: '/organisations/{id}/payments/billings/{bid}',
    tags: ['all', 'organisations', 'payments'],
    successDescription: 'deletePurchaseOrder',
  })
  .input(v.object({ id: v.string(), bid: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdPaymentsBillingsBidPdf = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/payments/billings/{bid}.pdf',
    tags: ['all', 'organisations', 'payments'],
    successDescription: 'getPdfInvoice',
  })
  .input(v.object({ id: v.string(), bid: v.string(), token: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdPaymentsFullpricePrice = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/payments/fullprice/{price}',
    tags: ['all', 'organisations', 'payments'],
    successDescription: 'priceWithTax',
  })
  .input(v.object({ id: v.string(), price: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdPaymentsMethods = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/payments/methods',
    tags: ['all', 'organisations', 'payments'],
    successDescription: 'Status 200',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganisationsIdPaymentsMethods = os
  .route({
    method: 'POST',
    path: '/organisations/{id}/payments/methods',
    tags: ['all', 'organisations', 'payments'],
    successDescription: 'Status 200',
  })
  .input(v.object({ id: v.string(), body: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdPaymentsMethodsDefault = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/payments/methods/default',
    tags: ['all', 'organisations', 'payments'],
    successDescription: 'Status 200',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganisationsIdPaymentsMethodsDefault = os
  .route({
    method: 'PUT',
    path: '/organisations/{id}/payments/methods/default',
    tags: ['all', 'organisations', 'payments'],
    successDescription: 'Status 200',
  })
  .input(
    v.object({
      id: v.string(),
      deviceData: v.optional(v.string()),
      token: v.string(),
      type: v.picklist(['NEW_CARD', 'EXISTING_CARD']),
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
  .input(v.object({ mId: v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdPaymentsMonthlyinvoice = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/payments/monthlyinvoice',
    tags: ['all', 'organisations', 'payments'],
    successDescription: 'Status 200',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganisationsIdPaymentsMonthlyinvoiceMaxcredit = os
  .route({
    method: 'PUT',
    path: '/organisations/{id}/payments/monthlyinvoice/maxcredit',
    tags: ['all', 'organisations', 'payments'],
    successDescription: 'Status 200',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdPaymentsRecurring = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/payments/recurring',
    tags: ['all', 'organisations', 'payments'],
    successDescription: 'Status 200',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganisationsIdPaymentsRecurring = os
  .route({
    method: 'DELETE',
    path: '/organisations/{id}/payments/recurring',
    tags: ['all', 'organisations', 'payments'],
    successDescription: 'deleteRecurrentPayment',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
