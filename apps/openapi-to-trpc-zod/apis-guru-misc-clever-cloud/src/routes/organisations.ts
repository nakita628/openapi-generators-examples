import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const organisationsRouter = t.router({
  getOrganisations: t.procedure
    .input(z.object({ user: z.string().exactOptional() }))
    .output(z.array(OrganisationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganisations: t.procedure.input(WannabeOrganisationSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOrganisationsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(OrganisationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        VAT: z.string().exactOptional(),
        address: z
          .string()
          .meta({ description: 'The address of the organisation.' })
          .exactOptional(),
        city: z.string().meta({ description: 'The city of the organisation.' }).exactOptional(),
        company: z
          .string()
          .meta({ description: "The company's name of the organisation." })
          .exactOptional(),
        country: z
          .string()
          .meta({ description: 'The country of the organisation.' })
          .exactOptional(),
        description: z.string().meta({ description: 'The description of the organisation.' }),
        name: z.string().meta({ description: 'The name of the organisation.' }),
        zipcode: z
          .string()
          .meta({ description: "The zipcode of the city's organisation." })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganisationsId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOrganisationsIdAddonproviders: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.array(ProviderSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganisationsIdAddonproviders: t.procedure
    .input(z.object({ id: z.string(), api: WannabeAddonProviderAPISchema, name: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdAddonprovidersProviderId: t.procedure
    .input(z.object({ id: z.string(), providerId: z.string() }))
    .output(ProviderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsIdAddonprovidersProviderId: t.procedure
    .input(
      z.object({
        id: z.string(),
        providerId: z.string(),
        api: WannabeAddonProviderAPISchema,
        name: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganisationsIdAddonprovidersProviderId: t.procedure
    .input(z.object({ id: z.string(), providerId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdAddonprovidersProviderIdFeatures: t.procedure
    .input(z.object({ id: z.string(), providerId: z.string() }))
    .output(z.array(FeatureSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganisationsIdAddonprovidersProviderIdFeatures: t.procedure
    .input(
      z.object({
        id: z.string(),
        providerId: z.string(),
        name: z.string(),
        type: z.string().meta({ description: 'BOOLEAN, INTERVAL, FILESIZE, NUMBER, PERCENTAGE' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganisationsIdAddonprovidersProviderIdFeaturesFeatureId: t.procedure
    .input(z.object({ id: z.string(), featureId: z.string(), providerId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdAddonprovidersProviderIdPlans: t.procedure
    .input(z.object({ id: z.string(), providerId: z.string() }))
    .output(z.array(PlanSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganisationsIdAddonprovidersProviderIdPlans: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdAddonprovidersProviderIdPlansPlanId: t.procedure
    .input(z.object({ id: z.string(), providerId: z.string(), planId: z.string() }))
    .output(PlanSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsIdAddonprovidersProviderIdPlansPlanId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganisationsIdAddonprovidersProviderIdPlansPlanId: t.procedure
    .input(z.object({ id: z.string(), providerId: z.string(), planId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsIdAddonprovidersProviderIdPlansPlanIdFeaturesFeatureName: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganisationsIdAddonprovidersProviderIdPlansPlanIdFeaturesFeatureName: t.procedure
    .input(
      z.object({
        id: z.string(),
        featureName: z.string(),
        providerId: z.string(),
        planId: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdAddonprovidersProviderIdSso: t.procedure
    .input(z.object({ providerId: z.string(), id: z.string() }))
    .output(AddonProviderSsoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdAddonprovidersProviderIdTags: t.procedure
    .input(z.object({ id: z.string(), providerId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganisationsIdAddonprovidersProviderIdTesters: t.procedure
    .input(z.object({ id: z.string(), providerId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdAddons: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.array(AddonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganisationsIdAddons: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganisationsIdAddonsPreorders: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdAddonsAddonId: t.procedure
    .input(z.object({ id: z.string(), addonId: z.string() }))
    .output(AddonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsIdAddonsAddonId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganisationsIdAddonsAddonId: t.procedure
    .input(z.object({ id: z.string(), addonId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdAddonsAddonIdApplications: t.procedure
    .input(z.object({ id: z.string(), addonId: z.string() }))
    .output(z.array(ApplicationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdAddonsAddonIdEnv: t.procedure
    .input(z.object({ id: z.string(), addonId: z.string() }))
    .output(z.array(ListEnvSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdAddonsAddonIdInstances: t.procedure
    .input(
      z.object({
        id: z.string(),
        addonId: z.string(),
        deploymentId: z.string().exactOptional(),
        withDeleted: z.string().exactOptional(),
      }),
    )
    .output(z.array(SupernovaInstanceViewSchema).meta({ description: 'List of instances.' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdAddonsAddonIdInstancesInstanceId: t.procedure
    .input(z.object({ instanceId: z.string(), id: z.string(), addonId: z.string() }))
    .output(SupernovaInstanceViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdAddonsAddonIdMigrations: t.procedure
    .input(z.object({ id: z.string(), addonId: z.string() }))
    .output(z.array(AddonMigrationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganisationsIdAddonsAddonIdMigrations: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdAddonsAddonIdMigrationsMigrationId: t.procedure
    .input(z.object({ migrationId: z.string(), id: z.string(), addonId: z.string() }))
    .output(AddonMigrationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdAddonsAddonIdSso: t.procedure
    .input(z.object({ id: z.string(), addonId: z.string() }))
    .output(SsoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdAddonsAddonIdTags: t.procedure
    .input(z.object({ id: z.string(), addonId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsIdAddonsAddonIdTagsTag: t.procedure
    .input(z.object({ id: z.string(), tag: z.string(), addonId: z.string(), body: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganisationsIdAddonsAddonIdTagsTag: t.procedure
    .input(z.object({ id: z.string(), tag: z.string(), addonId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdApplications: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.array(ApplicationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganisationsIdApplications: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdApplicationsAppId: t.procedure
    .input(z.object({ id: z.string(), appId: z.string() }))
    .output(ApplicationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsIdApplicationsAppId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganisationsIdApplicationsAppId: t.procedure
    .input(z.object({ id: z.string(), appId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdApplicationsAppIdAddons: t.procedure
    .input(z.object({ id: z.string(), appId: z.string() }))
    .output(z.array(AddonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganisationsIdApplicationsAppIdAddons: t.procedure
    .input(z.object({ id: z.string(), appId: z.string(), body: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdApplicationsAppIdAddonsEnv: t.procedure
    .input(z.object({ id: z.string(), appId: z.string() }))
    .output(z.array(EnvSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganisationsIdApplicationsAppIdAddonsAddonId: t.procedure
    .input(z.object({ id: z.string(), appId: z.string(), addonId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsIdApplicationsAppIdBranch: t.procedure
    .input(z.object({ appId: z.string(), id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdApplicationsAppIdBranches: t.procedure
    .input(z.object({ appId: z.string(), id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsIdApplicationsAppIdBuildflavor: t.procedure
    .input(z.object({ appId: z.string(), id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdApplicationsAppIdDependencies: t.procedure
    .input(z.object({ appId: z.string(), id: z.string() }))
    .output(z.array(ApplicationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdApplicationsAppIdDependenciesEnv: t.procedure
    .input(z.object({ appId: z.string(), id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsIdApplicationsAppIdDependenciesDependencyId: t.procedure
    .input(
      z.object({ dependencyId: z.string(), appId: z.string(), id: z.string(), body: z.string() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganisationsIdApplicationsAppIdDependenciesDependencyId: t.procedure
    .input(z.object({ dependencyId: z.string(), appId: z.string(), id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdApplicationsAppIdDependents: t.procedure
    .input(z.object({ appId: z.string(), id: z.string() }))
    .output(z.array(ApplicationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdApplicationsAppIdDeployments: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdApplicationsAppIdDeploymentsDeploymentId: t.procedure
    .input(z.object({ appId: z.string(), deploymentId: z.string(), id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganisationsIdApplicationsAppIdDeploymentsDeploymentIdInstances: t.procedure
    .input(z.object({ id: z.string(), appId: z.string(), deploymentId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdApplicationsAppIdEnv: t.procedure
    .input(z.object({ id: z.string(), appId: z.string() }))
    .output(z.array(ListEnvSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsIdApplicationsAppIdEnv: t.procedure
    .input(z.object({ id: z.string(), appId: z.string(), name: z.string(), value: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsIdApplicationsAppIdEnvEnvName: t.procedure
    .input(
      z.object({
        id: z.string(),
        appId: z.string(),
        envName: z.string(),
        name: z.string(),
        value: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganisationsIdApplicationsAppIdEnvEnvName: t.procedure
    .input(z.object({ id: z.string(), appId: z.string(), envName: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdApplicationsAppIdExposedEnv: t.procedure
    .input(z.object({ appId: z.string(), id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsIdApplicationsAppIdExposedEnv: t.procedure
    .input(z.object({ appId: z.string(), id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdApplicationsAppIdInstances: t.procedure
    .input(z.object({ id: z.string(), appId: z.string() }))
    .output(z.array(AppInstanceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganisationsIdApplicationsAppIdInstances: t.procedure
    .input(z.object({ id: z.string(), appId: z.string(), commit: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganisationsIdApplicationsAppIdInstances: t.procedure
    .input(z.object({ id: z.string(), appId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdApplicationsAppIdInstancesInstanceId: t.procedure
    .input(z.object({ instanceId: z.string(), appId: z.string(), id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdApplicationsAppIdTags: t.procedure
    .input(z.object({ id: z.string(), appId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsIdApplicationsAppIdTagsTag: t.procedure
    .input(z.object({ id: z.string(), appId: z.string(), tag: z.string(), body: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganisationsIdApplicationsAppIdTagsTag: t.procedure
    .input(z.object({ id: z.string(), appId: z.string(), tag: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdApplicationsAppIdVhosts: t.procedure
    .input(z.object({ id: z.string(), appId: z.string() }))
    .output(z.array(VhostSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdApplicationsAppIdVhostsFavourite: t.procedure
    .input(z.object({ id: z.string(), appId: z.string() }))
    .output(VhostSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsIdApplicationsAppIdVhostsFavourite: t.procedure
    .input(z.object({ id: z.string(), appId: z.string(), fqdn: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganisationsIdApplicationsAppIdVhostsFavourite: t.procedure
    .input(z.object({ id: z.string(), appId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsIdApplicationsAppIdVhostsDomain: t.procedure
    .input(z.object({ id: z.string(), appId: z.string(), domain: z.string(), fqdn: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganisationsIdApplicationsAppIdVhostsDomain: t.procedure
    .input(z.object({ id: z.string(), appId: z.string(), domain: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsIdAvatar: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOrganisationsIdConsumers: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.array(ConsumerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganisationsIdConsumers: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdConsumersKey: t.procedure
    .input(z.object({ id: z.string(), key: z.string() }))
    .output(ConsumerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsIdConsumersKey: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganisationsIdConsumersKey: t.procedure
    .input(z.object({ id: z.string(), key: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdConsumersKeySecret: t.procedure
    .input(z.object({ id: z.string(), key: z.string() }))
    .output(SecretSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdConsumptions: t.procedure
    .input(
      z.object({
        id: z.string(),
        appId: z.string().exactOptional(),
        from: z.string().exactOptional(),
        to: z.string().exactOptional(),
      }),
    )
    .output(ConsoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdCredits: t.procedure
    .input(z.object({ id: z.string() }))
    .output(CreditsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdDeployments: t.procedure
    .input(z.object({ id: z.string() }))
    .output(DeploymentSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdInstances: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdMembers: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.array(Schema1Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganisationsIdMembers: t.procedure
    .input(
      z.object({
        id: z.string(),
        invitationKey: z.string().exactOptional(),
        email: z.string(),
        job: z.string().exactOptional(),
        role: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsIdMembersUserId: t.procedure
    .input(
      z.object({
        id: z.string(),
        userId: z.string(),
        email: z.string(),
        job: z.string().exactOptional(),
        role: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganisationsIdMembersUserId: t.procedure
    .input(z.object({ id: z.string(), userId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdPaymentInfo: t.procedure.input(z.object({ id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOrganisationsIdPaymentsBillings: t.procedure.input(z.object({ id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postOrganisationsIdPaymentsBillings: t.procedure
    .input(z.object({ id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdPaymentsBillingsUnpaid: t.procedure
    .input(z.object({ id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdPaymentsBillingsBid: t.procedure
    .input(z.object({ id: z.string(), bid: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsIdPaymentsBillingsBid: t.procedure
    .input(z.object({ id: z.string(), bid: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganisationsIdPaymentsBillingsBid: t.procedure
    .input(z.object({ id: z.string(), bid: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdPaymentsBillingsBidPdf: t.procedure
    .input(z.object({ id: z.string(), bid: z.string(), token: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdPaymentsFullpricePrice: t.procedure
    .input(z.object({ id: z.string(), price: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdPaymentsMethods: t.procedure.input(z.object({ id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postOrganisationsIdPaymentsMethods: t.procedure
    .input(z.object({ id: z.string(), body: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdPaymentsMethodsDefault: t.procedure
    .input(z.object({ id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsIdPaymentsMethodsDefault: t.procedure
    .input(
      z.object({
        id: z.string(),
        deviceData: z.string().exactOptional(),
        token: z.string(),
        type: z.enum(['NEW_CARD', 'EXISTING_CARD']),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganisationsIdPaymentsMethodsMId: t.procedure
    .input(z.object({ mId: z.string(), id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdPaymentsMonthlyinvoice: t.procedure
    .input(z.object({ id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsIdPaymentsMonthlyinvoiceMaxcredit: t.procedure
    .input(z.object({ id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdPaymentsRecurring: t.procedure.input(z.object({ id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteOrganisationsIdPaymentsRecurring: t.procedure
    .input(z.object({ id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
