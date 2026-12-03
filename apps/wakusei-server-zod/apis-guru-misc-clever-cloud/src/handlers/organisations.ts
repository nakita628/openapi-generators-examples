import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ user: z.string().exactOptional() }))
  .output(z.array(OrganisationSchema))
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
  .input(z.object({ id: z.string() }))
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
    z.object({
      id: z.string(),
      VAT: z.string().exactOptional(),
      address: z.string().meta({ description: 'The address of the organisation.' }).exactOptional(),
      city: z.string().meta({ description: 'The city of the organisation.' }).exactOptional(),
      company: z
        .string()
        .meta({ description: "The company's name of the organisation." })
        .exactOptional(),
      country: z.string().meta({ description: 'The country of the organisation.' }).exactOptional(),
      description: z.string().meta({ description: 'The description of the organisation.' }),
      name: z.string().meta({ description: 'The name of the organisation.' }),
      zipcode: z
        .string()
        .meta({ description: "The zipcode of the city's organisation." })
        .exactOptional(),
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
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdAddonproviders = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/addonproviders',
    tags: ['all', 'organisations'],
    successDescription: 'Get all informations about all providers.',
  })
  .input(z.object({ id: z.string() }))
  .output(z.array(ProviderSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganisationsIdAddonproviders = os
  .route({
    method: 'POST',
    path: '/organisations/{id}/addonproviders',
    tags: ['all', 'organisations'],
    successDescription: 'createProvider',
  })
  .input(z.object({ id: z.string(), api: WannabeAddonProviderAPISchema, name: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdAddonprovidersProviderId = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/addonproviders/{providerId}',
    tags: ['all', 'organisations'],
    successDescription: 'Get all informations about given provider.',
  })
  .input(z.object({ id: z.string(), providerId: z.string() }))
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
    z.object({
      id: z.string(),
      providerId: z.string(),
      api: WannabeAddonProviderAPISchema,
      name: z.string(),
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
  .input(z.object({ id: z.string(), providerId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdAddonprovidersProviderIdFeatures = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/addonproviders/{providerId}/features',
    tags: ['all', 'organisations'],
    successDescription: 'getProviderFeatures',
  })
  .input(z.object({ id: z.string(), providerId: z.string() }))
  .output(z.array(FeatureSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganisationsIdAddonprovidersProviderIdFeatures = os
  .route({
    method: 'POST',
    path: '/organisations/{id}/addonproviders/{providerId}/features',
    tags: ['all', 'organisations'],
    successDescription: 'addProviderFeature',
  })
  .input(
    z.object({
      id: z.string(),
      providerId: z.string(),
      name: z.string(),
      type: z.string().meta({ description: 'BOOLEAN, INTERVAL, FILESIZE, NUMBER, PERCENTAGE' }),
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
  .input(z.object({ id: z.string(), featureId: z.string(), providerId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdAddonprovidersProviderIdPlans = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/addonproviders/{providerId}/plans',
    tags: ['all', 'organisations'],
    successDescription: 'getProviderPlans',
  })
  .input(z.object({ id: z.string(), providerId: z.string() }))
  .output(z.array(PlanSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganisationsIdAddonprovidersProviderIdPlans = os
  .route({
    method: 'POST',
    path: '/organisations/{id}/addonproviders/{providerId}/plans',
    tags: ['all', 'organisations'],
    successDescription: 'addProviderPlan',
  })
  .input(
    z.object({
      id: z.string(),
      providerId: z.string(),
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

export const getOrganisationsIdAddonprovidersProviderIdPlansPlanId = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/addonproviders/{providerId}/plans/{planId}',
    tags: ['all', 'organisations'],
    successDescription: 'getProviderPlan',
  })
  .input(z.object({ id: z.string(), providerId: z.string(), planId: z.string() }))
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
    z.object({
      id: z.string(),
      providerId: z.string(),
      planId: z.string(),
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

export const deleteOrganisationsIdAddonprovidersProviderIdPlansPlanId = os
  .route({
    method: 'DELETE',
    path: '/organisations/{id}/addonproviders/{providerId}/plans/{planId}',
    tags: ['all', 'organisations'],
    successDescription: 'deleteProviderPlan',
  })
  .input(z.object({ id: z.string(), providerId: z.string(), planId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganisationsIdAddonprovidersProviderIdPlansPlanIdFeaturesFeatureName = os
  .route({
    method: 'PUT',
    path: '/organisations/{id}/addonproviders/{providerId}/plans/{planId}/features/{featureName}',
    tags: ['all', 'organisations'],
    successDescription: 'editProviderPlanFeature',
  })
  .input(
    z.object({
      id: z.string(),
      featureName: z.string(),
      providerId: z.string(),
      planId: z.string(),
      name: z.string(),
      type: z.string(),
      value: z.string(),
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
    z.object({
      id: z.string(),
      featureName: z.string(),
      providerId: z.string(),
      planId: z.string(),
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
  .input(z.object({ providerId: z.string(), id: z.string() }))
  .output(AddonProviderSsoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdAddonprovidersProviderIdTags = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/addonproviders/{providerId}/tags',
    tags: ['all', 'organisations'],
    successDescription: 'getProviderTags',
  })
  .input(z.object({ id: z.string(), providerId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganisationsIdAddonprovidersProviderIdTesters = os
  .route({
    method: 'POST',
    path: '/organisations/{id}/addonproviders/{providerId}/testers',
    tags: ['all', 'organisations'],
    successDescription: 'addBetaTester',
  })
  .input(z.object({ id: z.string(), providerId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdAddons = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/addons',
    tags: ['all', 'addons', 'organisations'],
    successDescription: 'getAddons',
  })
  .input(z.object({ id: z.string() }))
  .output(z.array(AddonSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganisationsIdAddons = os
  .route({
    method: 'POST',
    path: '/organisations/{id}/addons',
    tags: ['all', 'addons', 'organisations'],
    successDescription: 'provisionAddon',
  })
  .input(
    z.object({
      id: z.string(),
      name: z.string(),
      payment: PaymentDataSchema,
      plan: z.string(),
      providerId: z.string().meta({ description: '' }),
      region: z.string(),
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
    z.object({
      id: z.string(),
      name: z.string(),
      payment: PaymentDataSchema,
      plan: z.string(),
      providerId: z.string().meta({ description: '' }),
      region: z.string(),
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
  .input(z.object({ id: z.string(), addonId: z.string() }))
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
    z.object({
      id: z.string(),
      addonId: z.string(),
      name: z.string(),
      payment: PaymentDataSchema,
      plan: z.string(),
      providerId: z.string().meta({ description: '' }),
      region: z.string(),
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
  .input(z.object({ id: z.string(), addonId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdAddonsAddonIdApplications = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/addons/{addonId}/applications',
    tags: ['all', 'addons', 'applications', 'organisations'],
    successDescription: 'getApplicationsLinkedToAddon',
  })
  .input(z.object({ id: z.string(), addonId: z.string() }))
  .output(z.array(ApplicationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdAddonsAddonIdEnv = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/addons/{addonId}/env',
    tags: ['all', 'addons', 'organisations'],
    successDescription: 'getAddonEnv',
  })
  .input(z.object({ id: z.string(), addonId: z.string() }))
  .output(z.array(ListEnvSchema))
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
    z.object({
      id: z.string(),
      addonId: z.string(),
      deploymentId: z.string().exactOptional(),
      withDeleted: z.string().exactOptional(),
    }),
  )
  .output(z.array(SupernovaInstanceViewSchema).meta({ description: 'List of instances.' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdAddonsAddonIdInstancesInstanceId = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/addons/{addonId}/instances/{instanceId}',
    tags: ['all', 'addons', 'organisations'],
    summary: 'Get a specific instance for {addonId}',
    successDescription: 'An instance',
  })
  .input(z.object({ instanceId: z.string(), id: z.string(), addonId: z.string() }))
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
  .input(z.object({ id: z.string(), addonId: z.string() }))
  .output(z.array(AddonMigrationSchema))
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
    z.object({
      id: z.string(),
      addonId: z.string(),
      planId: z
        .string()
        .meta({
          description: 'Id of the new plan. E.g. "plan_acddc485-79c2-4c6b-a617-c92a06c0cb0b"',
        })
        .exactOptional(),
      region: z
        .string()
        .meta({ description: 'New region. E.g. "EU", "US", "Par2"' })
        .exactOptional(),
    }),
  )
  .output(z.object({}).meta({ description: 'The output of the POST to the add-on API.' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdAddonsAddonIdMigrationsMigrationId = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/addons/{addonId}/migrations/{migrationId}',
    tags: ['all', 'addons', 'organisations'],
    summary: 'Get a given migration',
    successDescription: 'The migration object',
  })
  .input(z.object({ migrationId: z.string(), id: z.string(), addonId: z.string() }))
  .output(AddonMigrationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdAddonsAddonIdSso = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/addons/{addonId}/sso',
    tags: ['all', 'addons', 'organisations'],
    successDescription: 'getSSOData',
  })
  .input(z.object({ id: z.string(), addonId: z.string() }))
  .output(SsoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdAddonsAddonIdTags = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/addons/{addonId}/tags',
    tags: ['all', 'addons', 'organisations'],
    successDescription: 'getAddonTags',
  })
  .input(z.object({ id: z.string(), addonId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganisationsIdAddonsAddonIdTagsTag = os
  .route({
    method: 'PUT',
    path: '/organisations/{id}/addons/{addonId}/tags/{tag}',
    tags: ['all', 'addons', 'organisations'],
    successDescription: 'addAddonTag',
  })
  .input(z.object({ id: z.string(), tag: z.string(), addonId: z.string(), body: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganisationsIdAddonsAddonIdTagsTag = os
  .route({
    method: 'DELETE',
    path: '/organisations/{id}/addons/{addonId}/tags/{tag}',
    tags: ['all', 'addons', 'organisations'],
    successDescription: 'deleteAddonTag',
  })
  .input(z.object({ id: z.string(), tag: z.string(), addonId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdApplications = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/applications',
    tags: ['all', 'applications', 'organisations'],
    successDescription: 'getAllApplications',
  })
  .input(z.object({ id: z.string() }))
  .output(z.array(ApplicationSchema))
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
    z.object({
      id: z.string(),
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

export const getOrganisationsIdApplicationsAppId = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/applications/{appId}',
    tags: ['all', 'applications', 'organisations'],
    successDescription: 'getApplication',
  })
  .input(z.object({ id: z.string(), appId: z.string() }))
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
    z.object({
      id: z.string(),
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

export const deleteOrganisationsIdApplicationsAppId = os
  .route({
    method: 'DELETE',
    path: '/organisations/{id}/applications/{appId}',
    tags: ['all', 'applications', 'organisations'],
    successDescription: 'deleteApplication',
  })
  .input(z.object({ id: z.string(), appId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdApplicationsAppIdAddons = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/applications/{appId}/addons',
    tags: ['all', 'addons', 'applications', 'organisations'],
    successDescription: 'getAddonsLinkedToApplication',
  })
  .input(z.object({ id: z.string(), appId: z.string() }))
  .output(z.array(AddonSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganisationsIdApplicationsAppIdAddons = os
  .route({
    method: 'POST',
    path: '/organisations/{id}/applications/{appId}/addons',
    tags: ['all', 'addons', 'applications', 'organisations'],
    successDescription: 'linkAddonToApplication',
  })
  .input(z.object({ id: z.string(), appId: z.string(), body: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdApplicationsAppIdAddonsEnv = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/applications/{appId}/addons/env',
    tags: ['all', 'addons', 'applications', 'organisations'],
    successDescription: 'getEnvOfAddonsLinkedToApplication',
  })
  .input(z.object({ id: z.string(), appId: z.string() }))
  .output(z.array(EnvSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganisationsIdApplicationsAppIdAddonsAddonId = os
  .route({
    method: 'DELETE',
    path: '/organisations/{id}/applications/{appId}/addons/{addonId}',
    tags: ['all', 'addons', 'applications', 'organisations'],
    successDescription: 'unlinkAddonFromApplication',
  })
  .input(z.object({ id: z.string(), appId: z.string(), addonId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganisationsIdApplicationsAppIdBranch = os
  .route({
    method: 'PUT',
    path: '/organisations/{id}/applications/{appId}/branch',
    tags: ['all', 'applications', 'organisations'],
    successDescription: 'Status 200',
  })
  .input(z.object({ appId: z.string(), id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdApplicationsAppIdBranches = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/applications/{appId}/branches',
    tags: ['all', 'applications', 'organisations'],
    successDescription: 'Status 200',
  })
  .input(z.object({ appId: z.string(), id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganisationsIdApplicationsAppIdBuildflavor = os
  .route({
    method: 'PUT',
    path: '/organisations/{id}/applications/{appId}/buildflavor',
    tags: ['all', 'applications', 'organisations'],
    successDescription: 'Status 200',
  })
  .input(z.object({ appId: z.string(), id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdApplicationsAppIdDependencies = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/applications/{appId}/dependencies',
    tags: ['all', 'applications', 'organisations'],
    successDescription: 'getApplicationDependencies',
  })
  .input(z.object({ appId: z.string(), id: z.string() }))
  .output(z.array(ApplicationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdApplicationsAppIdDependenciesEnv = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/applications/{appId}/dependencies/env',
    tags: ['all', 'applications', 'organisations'],
    successDescription: 'Get env variables defined by application dependencies',
  })
  .input(z.object({ appId: z.string(), id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganisationsIdApplicationsAppIdDependenciesDependencyId = os
  .route({
    method: 'PUT',
    path: '/organisations/{id}/applications/{appId}/dependencies/{dependencyId}',
    tags: ['all', 'applications', 'organisations'],
    successDescription: 'addApplicationDependency',
  })
  .input(
    z.object({ dependencyId: z.string(), appId: z.string(), id: z.string(), body: z.string() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganisationsIdApplicationsAppIdDependenciesDependencyId = os
  .route({
    method: 'DELETE',
    path: '/organisations/{id}/applications/{appId}/dependencies/{dependencyId}',
    tags: ['all', 'applications', 'organisations'],
    successDescription: 'deleteApplicationDependency',
  })
  .input(z.object({ dependencyId: z.string(), appId: z.string(), id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdApplicationsAppIdDependents = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/applications/{appId}/dependents',
    tags: ['all', 'applications', 'organisations'],
    successDescription: 'getApplicationDependents',
  })
  .input(z.object({ appId: z.string(), id: z.string() }))
  .output(z.array(ApplicationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdApplicationsAppIdDeployments = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/applications/{appId}/deployments',
    tags: ['all', 'applications', 'organisations'],
    successDescription: 'getApplicationDeploymentsForOrga',
  })
  .input(
    z.object({
      id: z.string(),
      appId: z.string(),
      limit: z.string().exactOptional(),
      offset: z.string().exactOptional(),
      action: z.string().exactOptional(),
    }),
  )
  .output(z.array(DeploymentSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdApplicationsAppIdDeploymentsDeploymentId = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/applications/{appId}/deployments/{deploymentId}',
    tags: ['all', 'applications', 'organisations'],
    successDescription: 'Status 200',
  })
  .input(z.object({ appId: z.string(), deploymentId: z.string(), id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganisationsIdApplicationsAppIdDeploymentsDeploymentIdInstances = os
  .route({
    method: 'DELETE',
    path: '/organisations/{id}/applications/{appId}/deployments/{deploymentId}/instances',
    tags: ['all', 'applications', 'organisations'],
    successDescription: 'getApplicationDeploymentsForOrga',
  })
  .input(z.object({ id: z.string(), appId: z.string(), deploymentId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdApplicationsAppIdEnv = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/applications/{appId}/env',
    tags: ['all', 'applications', 'organisations'],
    successDescription: 'getApplicationEnv',
  })
  .input(z.object({ id: z.string(), appId: z.string() }))
  .output(z.array(ListEnvSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganisationsIdApplicationsAppIdEnv = os
  .route({
    method: 'PUT',
    path: '/organisations/{id}/applications/{appId}/env',
    tags: ['all', 'applications', 'organisations'],
    successDescription: 'editApplicationEnvironment',
  })
  .input(z.object({ id: z.string(), appId: z.string(), name: z.string(), value: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganisationsIdApplicationsAppIdEnvEnvName = os
  .route({
    method: 'PUT',
    path: '/organisations/{id}/applications/{appId}/env/{envName}',
    tags: ['all', 'applications', 'organisations'],
    successDescription: 'editApplicationEnv',
  })
  .input(
    z.object({
      id: z.string(),
      appId: z.string(),
      envName: z.string(),
      name: z.string(),
      value: z.string(),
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
  .input(z.object({ id: z.string(), appId: z.string(), envName: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdApplicationsAppIdExposedEnv = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/applications/{appId}/exposed_env',
    tags: ['all', 'applications', 'organisations'],
    successDescription: 'Status 200',
  })
  .input(z.object({ appId: z.string(), id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganisationsIdApplicationsAppIdExposedEnv = os
  .route({
    method: 'PUT',
    path: '/organisations/{id}/applications/{appId}/exposed_env',
    tags: ['all', 'applications', 'organisations'],
    successDescription: 'Status 200',
  })
  .input(z.object({ appId: z.string(), id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdApplicationsAppIdInstances = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/applications/{appId}/instances',
    tags: ['all', 'applications', 'organisations'],
    successDescription: 'getApplicationInstances',
  })
  .input(z.object({ id: z.string(), appId: z.string() }))
  .output(z.array(AppInstanceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganisationsIdApplicationsAppIdInstances = os
  .route({
    method: 'POST',
    path: '/organisations/{id}/applications/{appId}/instances',
    tags: ['all', 'applications', 'organisations'],
    successDescription: 'redeployApplication',
  })
  .input(z.object({ id: z.string(), appId: z.string(), commit: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganisationsIdApplicationsAppIdInstances = os
  .route({
    method: 'DELETE',
    path: '/organisations/{id}/applications/{appId}/instances',
    tags: ['all', 'applications', 'organisations'],
    successDescription: 'undeployApplication',
  })
  .input(z.object({ id: z.string(), appId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdApplicationsAppIdInstancesInstanceId = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/applications/{appId}/instances/{instanceId}',
    tags: ['all', 'applications', 'organisations'],
    successDescription: 'Status 200',
  })
  .input(z.object({ instanceId: z.string(), appId: z.string(), id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdApplicationsAppIdTags = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/applications/{appId}/tags',
    tags: ['all', 'applications', 'organisations'],
    successDescription: 'getApplicationTags',
  })
  .input(z.object({ id: z.string(), appId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganisationsIdApplicationsAppIdTagsTag = os
  .route({
    method: 'PUT',
    path: '/organisations/{id}/applications/{appId}/tags/{tag}',
    tags: ['all', 'applications', 'organisations'],
    successDescription: 'addApplicationTag',
  })
  .input(z.object({ id: z.string(), appId: z.string(), tag: z.string(), body: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganisationsIdApplicationsAppIdTagsTag = os
  .route({
    method: 'DELETE',
    path: '/organisations/{id}/applications/{appId}/tags/{tag}',
    tags: ['all', 'applications', 'organisations'],
    successDescription: 'deleteApplicationTag',
  })
  .input(z.object({ id: z.string(), appId: z.string(), tag: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdApplicationsAppIdVhosts = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/applications/{appId}/vhosts',
    tags: ['all', 'applications', 'organisations'],
    successDescription: 'getVhosts',
  })
  .input(z.object({ id: z.string(), appId: z.string() }))
  .output(z.array(VhostSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdApplicationsAppIdVhostsFavourite = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/applications/{appId}/vhosts/favourite',
    tags: ['all', 'applications', 'organisations'],
    successDescription: 'getFavouriteVhost',
  })
  .input(z.object({ id: z.string(), appId: z.string() }))
  .output(VhostSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganisationsIdApplicationsAppIdVhostsFavourite = os
  .route({
    method: 'PUT',
    path: '/organisations/{id}/applications/{appId}/vhosts/favourite',
    tags: ['all', 'applications', 'organisations'],
    successDescription: 'markFavouriteVhost',
  })
  .input(z.object({ id: z.string(), appId: z.string(), fqdn: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganisationsIdApplicationsAppIdVhostsFavourite = os
  .route({
    method: 'DELETE',
    path: '/organisations/{id}/applications/{appId}/vhosts/favourite',
    tags: ['all', 'applications', 'organisations'],
    successDescription: 'unmarkFavouriteVhost',
  })
  .input(z.object({ id: z.string(), appId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganisationsIdApplicationsAppIdVhostsDomain = os
  .route({
    method: 'PUT',
    path: '/organisations/{id}/applications/{appId}/vhosts/{domain}',
    tags: ['all', 'applications', 'organisations'],
    successDescription: 'addVhost',
  })
  .input(z.object({ id: z.string(), appId: z.string(), domain: z.string(), fqdn: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganisationsIdApplicationsAppIdVhostsDomain = os
  .route({
    method: 'DELETE',
    path: '/organisations/{id}/applications/{appId}/vhosts/{domain}',
    tags: ['all', 'applications', 'organisations'],
    successDescription: 'removeVhost',
  })
  .input(z.object({ id: z.string(), appId: z.string(), domain: z.string() }))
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
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdConsumers = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/consumers',
    tags: ['all', 'organisations'],
    successDescription: 'getConsumers',
  })
  .input(z.object({ id: z.string() }))
  .output(z.array(ConsumerSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganisationsIdConsumers = os
  .route({
    method: 'POST',
    path: '/organisations/{id}/consumers',
    tags: ['all', 'organisations'],
    successDescription: 'createConsumer',
  })
  .input(
    z.object({
      id: z.string(),
      baseUrl: URLSchema,
      description: z.string().exactOptional(),
      name: z.string(),
      picture: z.string().meta({ description: '' }).exactOptional(),
      rights: z.object({ activated: z.boolean().default(false), right: z.string() }),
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
  .input(z.object({ id: z.string(), key: z.string() }))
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
    z.object({
      id: z.string(),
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

export const deleteOrganisationsIdConsumersKey = os
  .route({
    method: 'DELETE',
    path: '/organisations/{id}/consumers/{key}',
    tags: ['all', 'organisations'],
    successDescription: 'deleteConsumer',
  })
  .input(z.object({ id: z.string(), key: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdConsumersKeySecret = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/consumers/{key}/secret',
    tags: ['all', 'organisations'],
    successDescription: 'getConsumerSecret',
  })
  .input(z.object({ id: z.string(), key: z.string() }))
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
    z.object({
      id: z.string(),
      appId: z.string().exactOptional(),
      from: z.string().exactOptional(),
      to: z.string().exactOptional(),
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
  .input(z.object({ id: z.string() }))
  .output(CreditsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdDeployments = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/deployments',
    tags: ['all', 'organisations'],
    successDescription: 'getDeploymentsForAllApps',
  })
  .input(z.object({ id: z.string() }))
  .output(DeploymentSummarySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdInstances = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/instances',
    tags: ['all', 'organisations'],
    successDescription: 'getInstancesForAllApps',
  })
  .input(z.object({ id: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdMembers = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/members',
    tags: ['all', 'organisations'],
    successDescription: 'getOrganisationMembers',
  })
  .input(z.object({ id: z.string() }))
  .output(z.array(Schema1Schema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganisationsIdMembers = os
  .route({
    method: 'POST',
    path: '/organisations/{id}/members',
    tags: ['all', 'organisations'],
    successDescription: 'addOrganisationMember',
  })
  .input(
    z.object({
      id: z.string(),
      invitationKey: z.string().exactOptional(),
      email: z.string(),
      job: z.string().exactOptional(),
      role: z.string(),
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
    z.object({
      id: z.string(),
      userId: z.string(),
      email: z.string(),
      job: z.string().exactOptional(),
      role: z.string(),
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
  .input(z.object({ id: z.string(), userId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdPaymentInfo = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/payment-info',
    tags: ['all', 'organisations'],
    successDescription: 'getPaymentInfo',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdPaymentsBillings = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/payments/billings',
    tags: ['all', 'organisations', 'payments'],
    successDescription: 'getInvoices',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganisationsIdPaymentsBillings = os
  .route({
    method: 'POST',
    path: '/organisations/{id}/payments/billings',
    tags: ['all', 'organisations', 'payments'],
    successDescription: 'buyDrops',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdPaymentsBillingsUnpaid = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/payments/billings/unpaid',
    tags: ['all', 'organisations', 'payments'],
    successDescription: 'Status 200',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdPaymentsBillingsBid = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/payments/billings/{bid}',
    tags: ['all', 'organisations', 'payments'],
    successDescription: 'getInvoice',
  })
  .input(z.object({ id: z.string(), bid: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganisationsIdPaymentsBillingsBid = os
  .route({
    method: 'PUT',
    path: '/organisations/{id}/payments/billings/{bid}',
    tags: ['all', 'organisations', 'payments'],
    successDescription: 'choosePaymentProvider',
  })
  .input(z.object({ id: z.string(), bid: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganisationsIdPaymentsBillingsBid = os
  .route({
    method: 'DELETE',
    path: '/organisations/{id}/payments/billings/{bid}',
    tags: ['all', 'organisations', 'payments'],
    successDescription: 'deletePurchaseOrder',
  })
  .input(z.object({ id: z.string(), bid: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdPaymentsBillingsBidPdf = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/payments/billings/{bid}.pdf',
    tags: ['all', 'organisations', 'payments'],
    successDescription: 'getPdfInvoice',
  })
  .input(z.object({ id: z.string(), bid: z.string(), token: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdPaymentsFullpricePrice = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/payments/fullprice/{price}',
    tags: ['all', 'organisations', 'payments'],
    successDescription: 'priceWithTax',
  })
  .input(z.object({ id: z.string(), price: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdPaymentsMethods = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/payments/methods',
    tags: ['all', 'organisations', 'payments'],
    successDescription: 'Status 200',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganisationsIdPaymentsMethods = os
  .route({
    method: 'POST',
    path: '/organisations/{id}/payments/methods',
    tags: ['all', 'organisations', 'payments'],
    successDescription: 'Status 200',
  })
  .input(z.object({ id: z.string(), body: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdPaymentsMethodsDefault = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/payments/methods/default',
    tags: ['all', 'organisations', 'payments'],
    successDescription: 'Status 200',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganisationsIdPaymentsMethodsDefault = os
  .route({
    method: 'PUT',
    path: '/organisations/{id}/payments/methods/default',
    tags: ['all', 'organisations', 'payments'],
    successDescription: 'Status 200',
  })
  .input(
    z.object({
      id: z.string(),
      deviceData: z.string().exactOptional(),
      token: z.string(),
      type: z.enum(['NEW_CARD', 'EXISTING_CARD']),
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
  .input(z.object({ mId: z.string(), id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdPaymentsMonthlyinvoice = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/payments/monthlyinvoice',
    tags: ['all', 'organisations', 'payments'],
    successDescription: 'Status 200',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganisationsIdPaymentsMonthlyinvoiceMaxcredit = os
  .route({
    method: 'PUT',
    path: '/organisations/{id}/payments/monthlyinvoice/maxcredit',
    tags: ['all', 'organisations', 'payments'],
    successDescription: 'Status 200',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsIdPaymentsRecurring = os
  .route({
    method: 'GET',
    path: '/organisations/{id}/payments/recurring',
    tags: ['all', 'organisations', 'payments'],
    successDescription: 'Status 200',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganisationsIdPaymentsRecurring = os
  .route({
    method: 'DELETE',
    path: '/organisations/{id}/payments/recurring',
    tags: ['all', 'organisations', 'payments'],
    successDescription: 'deleteRecurrentPayment',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
