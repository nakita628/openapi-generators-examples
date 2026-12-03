import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const selfRouter = t.router({
  getSelf: t.procedure.output(UserSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putSelf: t.procedure.input(WannabeUserSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteSelf: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSelfAddons: t.procedure.output(z.array(AddonSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSelfAddons: t.procedure.input(WannabeAddonSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSelfAddonsPreorders: t.procedure.input(WannabeAddonSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSelfAddonsAddonId: t.procedure
    .input(z.object({ addonId: z.string() }))
    .output(AddonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSelfAddonsAddonId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSelfAddonsAddonId: t.procedure.input(z.object({ addonId: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSelfAddonsAddonIdApplications: t.procedure
    .input(z.object({ addonId: z.string() }))
    .output(z.array(ApplicationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfAddonsAddonIdEnv: t.procedure
    .input(z.object({ addonId: z.string() }))
    .output(z.array(ListEnvSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSelfAddonsAddonIdPlan: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfAddonsAddonIdSso: t.procedure
    .input(z.object({ addonId: z.string() }))
    .output(SsoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfAddonsAddonIdTags: t.procedure.input(z.object({ addonId: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putSelfAddonsAddonIdTagsTag: t.procedure
    .input(z.object({ tag: z.string(), addonId: z.string(), body: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSelfAddonsAddonIdTagsTag: t.procedure
    .input(z.object({ tag: z.string(), addonId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfApplications: t.procedure.output(z.array(ApplicationSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSelfApplications: t.procedure.input(WannabeApplicationSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSelfApplicationsAppId: t.procedure
    .input(z.object({ appId: z.string() }))
    .output(ApplicationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSelfApplicationsAppId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSelfApplicationsAppId: t.procedure.input(z.object({ appId: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSelfApplicationsAppIdAddons: t.procedure
    .input(z.object({ appId: z.string() }))
    .output(z.array(AddonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSelfApplicationsAppIdAddons: t.procedure
    .input(z.object({ appId: z.string(), body: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfApplicationsAppIdAddonsEnv: t.procedure
    .input(z.object({ appId: z.string() }))
    .output(z.array(EnvSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSelfApplicationsAppIdAddonsAddonId: t.procedure
    .input(z.object({ appId: z.string(), addonId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSelfApplicationsAppIdBranch: t.procedure
    .input(z.object({ appId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfApplicationsAppIdBranches: t.procedure.input(z.object({ appId: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putSelfApplicationsAppIdBuildflavor: t.procedure
    .input(z.object({ appId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfApplicationsAppIdDependencies: t.procedure
    .input(z.object({ appId: z.string() }))
    .output(z.array(ApplicationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfApplicationsAppIdDependenciesEnv: t.procedure
    .input(z.object({ appId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSelfApplicationsAppIdDependenciesDependencyId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSelfApplicationsAppIdDependenciesDependencyId: t.procedure
    .input(z.object({ dependencyId: z.string(), appId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfApplicationsAppIdDependents: t.procedure
    .input(z.object({ appId: z.string() }))
    .output(z.array(ApplicationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfApplicationsAppIdDeployments: t.procedure
    .input(
      z.object({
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
  getSelfApplicationsAppIdDeploymentsDeploymentId: t.procedure
    .input(z.object({ appId: z.string(), deploymentId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSelfApplicationsAppIdDeploymentsDeploymentIdInstances: t.procedure
    .input(z.object({ appId: z.string(), deploymentId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfApplicationsAppIdEnv: t.procedure
    .input(z.object({ appId: z.string() }))
    .output(z.array(ListEnvSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSelfApplicationsAppIdEnv: t.procedure
    .input(z.object({ appId: z.string(), name: z.string(), value: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSelfApplicationsAppIdEnvEnvName: t.procedure
    .input(
      z.object({ appId: z.string(), envName: z.string(), name: z.string(), value: z.string() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSelfApplicationsAppIdEnvEnvName: t.procedure
    .input(z.object({ appId: z.string(), envName: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfApplicationsAppIdExposedEnv: t.procedure
    .input(z.object({ appId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSelfApplicationsAppIdExposedEnv: t.procedure
    .input(z.object({ appId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfApplicationsAppIdInstances: t.procedure
    .input(z.object({ appId: z.string() }))
    .output(z.array(InstanceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSelfApplicationsAppIdInstances: t.procedure
    .input(z.object({ appId: z.string(), commit: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSelfApplicationsAppIdInstances: t.procedure
    .input(z.object({ appId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfApplicationsAppIdInstancesInstanceId: t.procedure
    .input(z.object({ instanceId: z.string(), appId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfApplicationsAppIdTags: t.procedure.input(z.object({ appId: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putSelfApplicationsAppIdTagsTag: t.procedure
    .input(z.object({ appId: z.string(), tag: z.string(), body: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSelfApplicationsAppIdTagsTag: t.procedure
    .input(z.object({ appId: z.string(), tag: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfApplicationsAppIdVhosts: t.procedure
    .input(z.object({ appId: z.string() }))
    .output(z.array(VhostSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfApplicationsAppIdVhostsFavourite: t.procedure
    .input(z.object({ appId: z.string() }))
    .output(VhostSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSelfApplicationsAppIdVhostsFavourite: t.procedure
    .input(z.object({ appId: z.string(), fqdn: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSelfApplicationsAppIdVhostsFavourite: t.procedure
    .input(z.object({ appId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSelfApplicationsAppIdVhostsDomain: t.procedure
    .input(z.object({ appId: z.string(), domain: z.string(), fqdn: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSelfApplicationsAppIdVhostsDomain: t.procedure
    .input(z.object({ appId: z.string(), domain: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSelfAvatar: t.procedure.input(AvatarSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putSelfChangePassword: t.procedure.output(ChangePasswordSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSelfCliTokens: t.procedure
    .input(z.object({ cli_token: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfConfirmationEmail: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSelfConsumers: t.procedure.output(z.array(ConsumerSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSelfConsumers: t.procedure.input(WannabeConsumerSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSelfConsumersKey: t.procedure
    .input(z.object({ key: z.string() }))
    .output(ConsumerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSelfConsumersKey: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSelfConsumersKey: t.procedure.input(z.object({ key: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSelfConsumersKeySecret: t.procedure
    .input(z.object({ key: z.string() }))
    .output(SecretSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfConsumptions: t.procedure
    .input(
      z.object({
        appId: z.string().exactOptional(),
        from: z.string().exactOptional(),
        to: z.string().exactOptional(),
      }),
    )
    .output(ConsoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfCredits: t.procedure.output(CreditsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSelfEmails: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putSelfEmailsEmail: t.procedure
    .input(z.object({ email: z.string(), body: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSelfEmailsEmail: t.procedure.input(z.object({ email: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSelfId: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSelfInstances: t.procedure.output(z.array(InstanceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSelfKeys: t.procedure.output(z.array(KeySchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putSelfKeysKey: t.procedure
    .input(z.object({ key: z.string(), body: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSelfKeysKey: t.procedure.input(z.object({ key: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putSelfMfaKind: t.procedure.input(z.object({ kind: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSelfMfaKind: t.procedure.input(z.object({ kind: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteSelfMfaKind: t.procedure.input(z.object({ kind: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSelfMfaKindBackupcodes: t.procedure.input(z.object({ kind: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSelfMfaKindConfirmation: t.procedure.input(z.object({ kind: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSelfPaymentInfo: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSelfPaymentsBillings: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSelfPaymentsBillings: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSelfPaymentsBillingsBid: t.procedure.input(z.object({ bid: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putSelfPaymentsBillingsBid: t.procedure.input(z.object({ bid: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteSelfPaymentsBillingsBid: t.procedure.input(z.object({ bid: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSelfPaymentsBillingsBidPdf: t.procedure
    .input(z.object({ bid: z.string(), token: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfPaymentsFullpricePrice: t.procedure.input(z.object({ price: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSelfPaymentsMethods: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSelfPaymentsMethods: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSelfPaymentsMethodsDefault: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putSelfPaymentsMethodsDefault: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteSelfPaymentsMethodsMId: t.procedure.input(z.object({ mId: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSelfPaymentsMonthlyinvoice: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putSelfPaymentsMonthlyinvoiceMaxcredit: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSelfPaymentsRecurring: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteSelfPaymentsRecurring: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSelfPaymentsTokensStripe: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSelfTokens: t.procedure.output(z.array(TokenSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteSelfTokens: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteSelfTokensToken: t.procedure.input(z.object({ token: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSelfValidateEmail: t.procedure
    .input(z.object({ validationKey: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
