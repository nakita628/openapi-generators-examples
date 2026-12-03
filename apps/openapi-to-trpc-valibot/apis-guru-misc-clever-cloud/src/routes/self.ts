import { initTRPC, TRPCError } from '@trpc/server'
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
  getSelfAddons: t.procedure.output(v.array(AddonSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSelfAddons: t.procedure.input(WannabeAddonSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSelfAddonsPreorders: t.procedure.input(WannabeAddonSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSelfAddonsAddonId: t.procedure
    .input(v.object({ addonId: v.string() }))
    .output(AddonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSelfAddonsAddonId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSelfAddonsAddonId: t.procedure.input(v.object({ addonId: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSelfAddonsAddonIdApplications: t.procedure
    .input(v.object({ addonId: v.string() }))
    .output(v.array(ApplicationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfAddonsAddonIdEnv: t.procedure
    .input(v.object({ addonId: v.string() }))
    .output(v.array(ListEnvSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSelfAddonsAddonIdPlan: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfAddonsAddonIdSso: t.procedure
    .input(v.object({ addonId: v.string() }))
    .output(SsoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfAddonsAddonIdTags: t.procedure.input(v.object({ addonId: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putSelfAddonsAddonIdTagsTag: t.procedure
    .input(v.object({ tag: v.string(), addonId: v.string(), body: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSelfAddonsAddonIdTagsTag: t.procedure
    .input(v.object({ tag: v.string(), addonId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfApplications: t.procedure.output(v.array(ApplicationSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSelfApplications: t.procedure.input(WannabeApplicationSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSelfApplicationsAppId: t.procedure
    .input(v.object({ appId: v.string() }))
    .output(ApplicationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSelfApplicationsAppId: t.procedure
    .input(
      v.object({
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
  deleteSelfApplicationsAppId: t.procedure.input(v.object({ appId: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSelfApplicationsAppIdAddons: t.procedure
    .input(v.object({ appId: v.string() }))
    .output(v.array(AddonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSelfApplicationsAppIdAddons: t.procedure
    .input(v.object({ appId: v.string(), body: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfApplicationsAppIdAddonsEnv: t.procedure
    .input(v.object({ appId: v.string() }))
    .output(v.array(EnvSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSelfApplicationsAppIdAddonsAddonId: t.procedure
    .input(v.object({ appId: v.string(), addonId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSelfApplicationsAppIdBranch: t.procedure
    .input(v.object({ appId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfApplicationsAppIdBranches: t.procedure.input(v.object({ appId: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putSelfApplicationsAppIdBuildflavor: t.procedure
    .input(v.object({ appId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfApplicationsAppIdDependencies: t.procedure
    .input(v.object({ appId: v.string() }))
    .output(v.array(ApplicationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfApplicationsAppIdDependenciesEnv: t.procedure
    .input(v.object({ appId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSelfApplicationsAppIdDependenciesDependencyId: t.procedure
    .input(
      v.object({
        dependencyId: v.string(),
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
  deleteSelfApplicationsAppIdDependenciesDependencyId: t.procedure
    .input(v.object({ dependencyId: v.string(), appId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfApplicationsAppIdDependents: t.procedure
    .input(v.object({ appId: v.string() }))
    .output(v.array(ApplicationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfApplicationsAppIdDeployments: t.procedure
    .input(
      v.object({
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
  getSelfApplicationsAppIdDeploymentsDeploymentId: t.procedure
    .input(v.object({ appId: v.string(), deploymentId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSelfApplicationsAppIdDeploymentsDeploymentIdInstances: t.procedure
    .input(v.object({ appId: v.string(), deploymentId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfApplicationsAppIdEnv: t.procedure
    .input(v.object({ appId: v.string() }))
    .output(v.array(ListEnvSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSelfApplicationsAppIdEnv: t.procedure
    .input(v.object({ appId: v.string(), name: v.string(), value: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSelfApplicationsAppIdEnvEnvName: t.procedure
    .input(
      v.object({ appId: v.string(), envName: v.string(), name: v.string(), value: v.string() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSelfApplicationsAppIdEnvEnvName: t.procedure
    .input(v.object({ appId: v.string(), envName: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfApplicationsAppIdExposedEnv: t.procedure
    .input(v.object({ appId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSelfApplicationsAppIdExposedEnv: t.procedure
    .input(v.object({ appId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfApplicationsAppIdInstances: t.procedure
    .input(v.object({ appId: v.string() }))
    .output(v.array(InstanceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSelfApplicationsAppIdInstances: t.procedure
    .input(v.object({ appId: v.string(), commit: v.optional(v.string()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSelfApplicationsAppIdInstances: t.procedure
    .input(v.object({ appId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfApplicationsAppIdInstancesInstanceId: t.procedure
    .input(v.object({ instanceId: v.string(), appId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfApplicationsAppIdTags: t.procedure.input(v.object({ appId: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putSelfApplicationsAppIdTagsTag: t.procedure
    .input(v.object({ appId: v.string(), tag: v.string(), body: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSelfApplicationsAppIdTagsTag: t.procedure
    .input(v.object({ appId: v.string(), tag: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfApplicationsAppIdVhosts: t.procedure
    .input(v.object({ appId: v.string() }))
    .output(v.array(VhostSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfApplicationsAppIdVhostsFavourite: t.procedure
    .input(v.object({ appId: v.string() }))
    .output(VhostSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSelfApplicationsAppIdVhostsFavourite: t.procedure
    .input(v.object({ appId: v.string(), fqdn: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSelfApplicationsAppIdVhostsFavourite: t.procedure
    .input(v.object({ appId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSelfApplicationsAppIdVhostsDomain: t.procedure
    .input(v.object({ appId: v.string(), domain: v.string(), fqdn: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSelfApplicationsAppIdVhostsDomain: t.procedure
    .input(v.object({ appId: v.string(), domain: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSelfAvatar: t.procedure.input(AvatarSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putSelfChangePassword: t.procedure.output(ChangePasswordSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSelfCliTokens: t.procedure.input(v.partial(v.object({ cli_token: v.string() }))).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSelfConfirmationEmail: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSelfConsumers: t.procedure.output(v.array(ConsumerSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSelfConsumers: t.procedure.input(WannabeConsumerSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSelfConsumersKey: t.procedure
    .input(v.object({ key: v.string() }))
    .output(ConsumerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSelfConsumersKey: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSelfConsumersKey: t.procedure.input(v.object({ key: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSelfConsumersKeySecret: t.procedure
    .input(v.object({ key: v.string() }))
    .output(SecretSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfConsumptions: t.procedure
    .input(v.partial(v.object({ appId: v.string(), from: v.string(), to: v.string() })))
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
    .input(v.object({ email: v.string(), body: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSelfEmailsEmail: t.procedure.input(v.object({ email: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSelfId: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSelfInstances: t.procedure.output(v.array(InstanceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSelfKeys: t.procedure.output(v.array(KeySchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putSelfKeysKey: t.procedure
    .input(v.object({ key: v.string(), body: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSelfKeysKey: t.procedure.input(v.object({ key: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putSelfMfaKind: t.procedure.input(v.object({ kind: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSelfMfaKind: t.procedure.input(v.object({ kind: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteSelfMfaKind: t.procedure.input(v.object({ kind: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSelfMfaKindBackupcodes: t.procedure.input(v.object({ kind: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSelfMfaKindConfirmation: t.procedure.input(v.object({ kind: v.string() })).mutation(() => {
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
  getSelfPaymentsBillingsBid: t.procedure.input(v.object({ bid: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putSelfPaymentsBillingsBid: t.procedure.input(v.object({ bid: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteSelfPaymentsBillingsBid: t.procedure.input(v.object({ bid: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSelfPaymentsBillingsBidPdf: t.procedure
    .input(v.object({ bid: v.string(), token: v.optional(v.string()) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfPaymentsFullpricePrice: t.procedure.input(v.object({ price: v.string() })).query(() => {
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
  deleteSelfPaymentsMethodsMId: t.procedure.input(v.object({ mId: v.string() })).mutation(() => {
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
  getSelfTokens: t.procedure.output(v.array(TokenSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteSelfTokens: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteSelfTokensToken: t.procedure.input(v.object({ token: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSelfValidateEmail: t.procedure
    .input(v.partial(v.object({ validationKey: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
