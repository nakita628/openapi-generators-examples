import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const organisationsRouter = t.router({
  getOrganisations: t.procedure
    .input(v.partial(v.object({ user: v.string() })))
    .output(v.array(OrganisationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganisations: t.procedure.input(WannabeOrganisationSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOrganisationsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(OrganisationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganisationsId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOrganisationsIdAddonproviders: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.array(ProviderSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganisationsIdAddonproviders: t.procedure
    .input(v.object({ id: v.string(), api: WannabeAddonProviderAPISchema, name: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdAddonprovidersProviderId: t.procedure
    .input(v.object({ id: v.string(), providerId: v.string() }))
    .output(ProviderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsIdAddonprovidersProviderId: t.procedure
    .input(
      v.object({
        id: v.string(),
        providerId: v.string(),
        api: WannabeAddonProviderAPISchema,
        name: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganisationsIdAddonprovidersProviderId: t.procedure
    .input(v.object({ id: v.string(), providerId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdAddonprovidersProviderIdFeatures: t.procedure
    .input(v.object({ id: v.string(), providerId: v.string() }))
    .output(v.array(FeatureSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganisationsIdAddonprovidersProviderIdFeatures: t.procedure
    .input(
      v.object({
        id: v.string(),
        providerId: v.string(),
        name: v.string(),
        type: v.pipe(v.string(), v.description('BOOLEAN, INTERVAL, FILESIZE, NUMBER, PERCENTAGE')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganisationsIdAddonprovidersProviderIdFeaturesFeatureId: t.procedure
    .input(v.object({ id: v.string(), featureId: v.string(), providerId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdAddonprovidersProviderIdPlans: t.procedure
    .input(v.object({ id: v.string(), providerId: v.string() }))
    .output(v.array(PlanSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganisationsIdAddonprovidersProviderIdPlans: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdAddonprovidersProviderIdPlansPlanId: t.procedure
    .input(v.object({ id: v.string(), providerId: v.string(), planId: v.string() }))
    .output(PlanSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsIdAddonprovidersProviderIdPlansPlanId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganisationsIdAddonprovidersProviderIdPlansPlanId: t.procedure
    .input(v.object({ id: v.string(), providerId: v.string(), planId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsIdAddonprovidersProviderIdPlansPlanIdFeaturesFeatureName: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganisationsIdAddonprovidersProviderIdPlansPlanIdFeaturesFeatureName: t.procedure
    .input(
      v.object({
        id: v.string(),
        featureName: v.string(),
        providerId: v.string(),
        planId: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdAddonprovidersProviderIdSso: t.procedure
    .input(v.object({ providerId: v.string(), id: v.string() }))
    .output(AddonProviderSsoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdAddonprovidersProviderIdTags: t.procedure
    .input(v.object({ id: v.string(), providerId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganisationsIdAddonprovidersProviderIdTesters: t.procedure
    .input(v.object({ id: v.string(), providerId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdAddons: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.array(AddonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganisationsIdAddons: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganisationsIdAddonsPreorders: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdAddonsAddonId: t.procedure
    .input(v.object({ id: v.string(), addonId: v.string() }))
    .output(AddonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsIdAddonsAddonId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganisationsIdAddonsAddonId: t.procedure
    .input(v.object({ id: v.string(), addonId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdAddonsAddonIdApplications: t.procedure
    .input(v.object({ id: v.string(), addonId: v.string() }))
    .output(v.array(ApplicationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdAddonsAddonIdEnv: t.procedure
    .input(v.object({ id: v.string(), addonId: v.string() }))
    .output(v.array(ListEnvSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdAddonsAddonIdInstances: t.procedure
    .input(
      v.object({
        id: v.string(),
        addonId: v.string(),
        deploymentId: v.optional(v.string()),
        withDeleted: v.optional(v.string()),
      }),
    )
    .output(v.pipe(v.array(SupernovaInstanceViewSchema), v.description('List of instances.')))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdAddonsAddonIdInstancesInstanceId: t.procedure
    .input(v.object({ instanceId: v.string(), id: v.string(), addonId: v.string() }))
    .output(SupernovaInstanceViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdAddonsAddonIdMigrations: t.procedure
    .input(v.object({ id: v.string(), addonId: v.string() }))
    .output(v.array(AddonMigrationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganisationsIdAddonsAddonIdMigrations: t.procedure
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
        region: v.optional(
          v.pipe(v.string(), v.description('New region. E.g. "EU", "US", "Par2"')),
        ),
      }),
    )
    .output(v.pipe(v.object({}), v.description('The output of the POST to the add-on API.')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdAddonsAddonIdMigrationsMigrationId: t.procedure
    .input(v.object({ migrationId: v.string(), id: v.string(), addonId: v.string() }))
    .output(AddonMigrationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdAddonsAddonIdSso: t.procedure
    .input(v.object({ id: v.string(), addonId: v.string() }))
    .output(SsoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdAddonsAddonIdTags: t.procedure
    .input(v.object({ id: v.string(), addonId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsIdAddonsAddonIdTagsTag: t.procedure
    .input(v.object({ id: v.string(), tag: v.string(), addonId: v.string(), body: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganisationsIdAddonsAddonIdTagsTag: t.procedure
    .input(v.object({ id: v.string(), tag: v.string(), addonId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdApplications: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.array(ApplicationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganisationsIdApplications: t.procedure
    .input(
      v.object({
        id: v.string(),
        archived: v.optional(v.boolean(), false),
        cancelOnPush: v.optional(v.boolean(), false),
        deploy: v.string(),
        description: v.optional(v.string()),
        enabled: v.optional(v.boolean(), false),
        favourite: v.optional(v.boolean(), false),
        homogeneous: v.optional(v.boolean(), false),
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
        separateBuild: v.optional(v.boolean(), false),
        shutdownable: v.optional(v.boolean(), false),
        stickySessions: v.optional(v.boolean(), false),
        tags: v.optional(v.array(v.string())),
        zone: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdApplicationsAppId: t.procedure
    .input(v.object({ id: v.string(), appId: v.string() }))
    .output(ApplicationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsIdApplicationsAppId: t.procedure
    .input(
      v.object({
        id: v.string(),
        appId: v.string(),
        archived: v.optional(v.boolean(), false),
        cancelOnPush: v.optional(v.boolean(), false),
        deploy: v.string(),
        description: v.optional(v.string()),
        enabled: v.optional(v.boolean(), false),
        favourite: v.optional(v.boolean(), false),
        homogeneous: v.optional(v.boolean(), false),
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
        separateBuild: v.optional(v.boolean(), false),
        shutdownable: v.optional(v.boolean(), false),
        stickySessions: v.optional(v.boolean(), false),
        tags: v.optional(v.array(v.string())),
        zone: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganisationsIdApplicationsAppId: t.procedure
    .input(v.object({ id: v.string(), appId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdApplicationsAppIdAddons: t.procedure
    .input(v.object({ id: v.string(), appId: v.string() }))
    .output(v.array(AddonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganisationsIdApplicationsAppIdAddons: t.procedure
    .input(v.object({ id: v.string(), appId: v.string(), body: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdApplicationsAppIdAddonsEnv: t.procedure
    .input(v.object({ id: v.string(), appId: v.string() }))
    .output(v.array(EnvSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganisationsIdApplicationsAppIdAddonsAddonId: t.procedure
    .input(v.object({ id: v.string(), appId: v.string(), addonId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsIdApplicationsAppIdBranch: t.procedure
    .input(v.object({ appId: v.string(), id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdApplicationsAppIdBranches: t.procedure
    .input(v.object({ appId: v.string(), id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsIdApplicationsAppIdBuildflavor: t.procedure
    .input(v.object({ appId: v.string(), id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdApplicationsAppIdDependencies: t.procedure
    .input(v.object({ appId: v.string(), id: v.string() }))
    .output(v.array(ApplicationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdApplicationsAppIdDependenciesEnv: t.procedure
    .input(v.object({ appId: v.string(), id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsIdApplicationsAppIdDependenciesDependencyId: t.procedure
    .input(
      v.object({ dependencyId: v.string(), appId: v.string(), id: v.string(), body: v.string() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganisationsIdApplicationsAppIdDependenciesDependencyId: t.procedure
    .input(v.object({ dependencyId: v.string(), appId: v.string(), id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdApplicationsAppIdDependents: t.procedure
    .input(v.object({ appId: v.string(), id: v.string() }))
    .output(v.array(ApplicationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdApplicationsAppIdDeployments: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdApplicationsAppIdDeploymentsDeploymentId: t.procedure
    .input(v.object({ appId: v.string(), deploymentId: v.string(), id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganisationsIdApplicationsAppIdDeploymentsDeploymentIdInstances: t.procedure
    .input(v.object({ id: v.string(), appId: v.string(), deploymentId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdApplicationsAppIdEnv: t.procedure
    .input(v.object({ id: v.string(), appId: v.string() }))
    .output(v.array(ListEnvSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsIdApplicationsAppIdEnv: t.procedure
    .input(v.object({ id: v.string(), appId: v.string(), name: v.string(), value: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsIdApplicationsAppIdEnvEnvName: t.procedure
    .input(
      v.object({
        id: v.string(),
        appId: v.string(),
        envName: v.string(),
        name: v.string(),
        value: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganisationsIdApplicationsAppIdEnvEnvName: t.procedure
    .input(v.object({ id: v.string(), appId: v.string(), envName: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdApplicationsAppIdExposedEnv: t.procedure
    .input(v.object({ appId: v.string(), id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsIdApplicationsAppIdExposedEnv: t.procedure
    .input(v.object({ appId: v.string(), id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdApplicationsAppIdInstances: t.procedure
    .input(v.object({ id: v.string(), appId: v.string() }))
    .output(v.array(AppInstanceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganisationsIdApplicationsAppIdInstances: t.procedure
    .input(v.object({ id: v.string(), appId: v.string(), commit: v.optional(v.string()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganisationsIdApplicationsAppIdInstances: t.procedure
    .input(v.object({ id: v.string(), appId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdApplicationsAppIdInstancesInstanceId: t.procedure
    .input(v.object({ instanceId: v.string(), appId: v.string(), id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdApplicationsAppIdTags: t.procedure
    .input(v.object({ id: v.string(), appId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsIdApplicationsAppIdTagsTag: t.procedure
    .input(v.object({ id: v.string(), appId: v.string(), tag: v.string(), body: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganisationsIdApplicationsAppIdTagsTag: t.procedure
    .input(v.object({ id: v.string(), appId: v.string(), tag: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdApplicationsAppIdVhosts: t.procedure
    .input(v.object({ id: v.string(), appId: v.string() }))
    .output(v.array(VhostSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdApplicationsAppIdVhostsFavourite: t.procedure
    .input(v.object({ id: v.string(), appId: v.string() }))
    .output(VhostSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsIdApplicationsAppIdVhostsFavourite: t.procedure
    .input(v.object({ id: v.string(), appId: v.string(), fqdn: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganisationsIdApplicationsAppIdVhostsFavourite: t.procedure
    .input(v.object({ id: v.string(), appId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsIdApplicationsAppIdVhostsDomain: t.procedure
    .input(v.object({ id: v.string(), appId: v.string(), domain: v.string(), fqdn: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganisationsIdApplicationsAppIdVhostsDomain: t.procedure
    .input(v.object({ id: v.string(), appId: v.string(), domain: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsIdAvatar: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOrganisationsIdConsumers: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.array(ConsumerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganisationsIdConsumers: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdConsumersKey: t.procedure
    .input(v.object({ id: v.string(), key: v.string() }))
    .output(ConsumerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsIdConsumersKey: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganisationsIdConsumersKey: t.procedure
    .input(v.object({ id: v.string(), key: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdConsumersKeySecret: t.procedure
    .input(v.object({ id: v.string(), key: v.string() }))
    .output(SecretSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdConsumptions: t.procedure
    .input(
      v.object({
        id: v.string(),
        appId: v.optional(v.string()),
        from: v.optional(v.string()),
        to: v.optional(v.string()),
      }),
    )
    .output(ConsoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdCredits: t.procedure
    .input(v.object({ id: v.string() }))
    .output(CreditsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdDeployments: t.procedure
    .input(v.object({ id: v.string() }))
    .output(DeploymentSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdInstances: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdMembers: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.array(Schema1Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganisationsIdMembers: t.procedure
    .input(
      v.object({
        id: v.string(),
        invitationKey: v.optional(v.string()),
        email: v.string(),
        job: v.optional(v.string()),
        role: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsIdMembersUserId: t.procedure
    .input(
      v.object({
        id: v.string(),
        userId: v.string(),
        email: v.string(),
        job: v.optional(v.string()),
        role: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganisationsIdMembersUserId: t.procedure
    .input(v.object({ id: v.string(), userId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdPaymentInfo: t.procedure.input(v.object({ id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOrganisationsIdPaymentsBillings: t.procedure.input(v.object({ id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postOrganisationsIdPaymentsBillings: t.procedure
    .input(v.object({ id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdPaymentsBillingsUnpaid: t.procedure
    .input(v.object({ id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdPaymentsBillingsBid: t.procedure
    .input(v.object({ id: v.string(), bid: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsIdPaymentsBillingsBid: t.procedure
    .input(v.object({ id: v.string(), bid: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganisationsIdPaymentsBillingsBid: t.procedure
    .input(v.object({ id: v.string(), bid: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdPaymentsBillingsBidPdf: t.procedure
    .input(v.object({ id: v.string(), bid: v.string(), token: v.optional(v.string()) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdPaymentsFullpricePrice: t.procedure
    .input(v.object({ id: v.string(), price: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdPaymentsMethods: t.procedure.input(v.object({ id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postOrganisationsIdPaymentsMethods: t.procedure
    .input(v.object({ id: v.string(), body: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdPaymentsMethodsDefault: t.procedure
    .input(v.object({ id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsIdPaymentsMethodsDefault: t.procedure
    .input(
      v.object({
        id: v.string(),
        deviceData: v.optional(v.string()),
        token: v.string(),
        type: v.picklist(['NEW_CARD', 'EXISTING_CARD']),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganisationsIdPaymentsMethodsMId: t.procedure
    .input(v.object({ mId: v.string(), id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdPaymentsMonthlyinvoice: t.procedure
    .input(v.object({ id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsIdPaymentsMonthlyinvoiceMaxcredit: t.procedure
    .input(v.object({ id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdPaymentsRecurring: t.procedure.input(v.object({ id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteOrganisationsIdPaymentsRecurring: t.procedure
    .input(v.object({ id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
