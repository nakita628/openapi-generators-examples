import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BaseCollectionPaginationCountResponseSchema,
  MicrosoftGraphAssignmentOrderSchema,
  MicrosoftGraphAuthenticationContextClassReferenceCollectionResponseSchema,
  MicrosoftGraphAuthenticationContextClassReferenceSchema,
  MicrosoftGraphB2xIdentityUserFlowCollectionResponseSchema,
  MicrosoftGraphB2xIdentityUserFlowSchema,
  MicrosoftGraphConditionalAccessPolicyCollectionResponseSchema,
  MicrosoftGraphConditionalAccessPolicySchema,
  MicrosoftGraphConditionalAccessRootSchema,
  MicrosoftGraphConditionalAccessTemplateCollectionResponseSchema,
  MicrosoftGraphConditionalAccessTemplateSchema,
  MicrosoftGraphIdentityApiConnectorCollectionResponseSchema,
  MicrosoftGraphIdentityApiConnectorSchema,
  MicrosoftGraphIdentityContainerSchema,
  MicrosoftGraphIdentityProviderBaseCollectionResponseSchema,
  MicrosoftGraphIdentityProviderBaseSchema,
  MicrosoftGraphIdentityProviderCollectionResponseSchema,
  MicrosoftGraphIdentityProviderSchema,
  MicrosoftGraphIdentityUserFlowAttributeAssignmentCollectionResponseSchema,
  MicrosoftGraphIdentityUserFlowAttributeAssignmentSchema,
  MicrosoftGraphIdentityUserFlowAttributeCollectionResponseSchema,
  MicrosoftGraphIdentityUserFlowAttributeSchema,
  MicrosoftGraphNamedLocationCollectionResponseSchema,
  MicrosoftGraphNamedLocationSchema,
  MicrosoftGraphUserFlowLanguageConfigurationCollectionResponseSchema,
  MicrosoftGraphUserFlowLanguageConfigurationSchema,
  MicrosoftGraphUserFlowLanguagePageCollectionResponseSchema,
  MicrosoftGraphUserFlowLanguagePageSchema,
  StringCollectionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const identityRouter = t.router({
  getIdentity: t.procedure
    .input(
      z.object({
        $select: z
          .array(
            z.enum([
              'id',
              'apiConnectors',
              'b2xUserFlows',
              'identityProviders',
              'userFlowAttributes',
              'conditionalAccess',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
              '*',
              'apiConnectors',
              'b2xUserFlows',
              'identityProviders',
              'userFlowAttributes',
              'conditionalAccess',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphIdentityContainerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIdentity: t.procedure
    .input(MicrosoftGraphIdentityContainerSchema)
    .output(MicrosoftGraphIdentityContainerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityApiConnectors: t.procedure
    .input(
      z.object({
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'authenticationConfiguration',
              'authenticationConfiguration desc',
              'displayName',
              'displayName desc',
              'targetUrl',
              'targetUrl desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'authenticationConfiguration', 'displayName', 'targetUrl']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphIdentityApiConnectorCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityApiConnectors: t.procedure
    .input(MicrosoftGraphIdentityApiConnectorSchema)
    .output(MicrosoftGraphIdentityApiConnectorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityApiConnectorsCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityApiConnectorsIdentityApiConnectorId: t.procedure
    .input(
      z.object({
        'identityApiConnector-id': z.string(),
        $select: z
          .array(z.enum(['id', 'authenticationConfiguration', 'displayName', 'targetUrl']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphIdentityApiConnectorSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityApiConnectorsIdentityApiConnectorId: t.procedure
    .input(z.object({ 'identityApiConnector-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIdentityApiConnectorsIdentityApiConnectorId: t.procedure
    .input(
      z.object({
        'identityApiConnector-id': z.string(),
        body: MicrosoftGraphIdentityApiConnectorSchema,
      }),
    )
    .output(MicrosoftGraphIdentityApiConnectorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityApiConnectorsIdentityApiConnectorIdMicrosoftGraphUploadClientCertificate: t.procedure
    .input(
      z.object({
        'identityApiConnector-id': z.string(),
        password: z.string().nullable().exactOptional(),
        pkcs12Value: z.string().nullable().exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphIdentityApiConnectorSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityB2xUserFlows: t.procedure
    .input(
      z.object({
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'userFlowType',
              'userFlowType desc',
              'userFlowTypeVersion',
              'userFlowTypeVersion desc',
              'apiConnectorConfiguration',
              'apiConnectorConfiguration desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'userFlowType',
              'userFlowTypeVersion',
              'apiConnectorConfiguration',
              'identityProviders',
              'languages',
              'userAttributeAssignments',
              'userFlowIdentityProviders',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
              '*',
              'identityProviders',
              'languages',
              'userAttributeAssignments',
              'userFlowIdentityProviders',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphB2xIdentityUserFlowCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityB2xUserFlows: t.procedure
    .input(MicrosoftGraphB2xIdentityUserFlowSchema)
    .output(MicrosoftGraphB2xIdentityUserFlowSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityB2xUserFlowsCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityB2xUserFlowsB2xIdentityUserFlowId: t.procedure
    .input(
      z.object({
        'b2xIdentityUserFlow-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'userFlowType',
              'userFlowTypeVersion',
              'apiConnectorConfiguration',
              'identityProviders',
              'languages',
              'userAttributeAssignments',
              'userFlowIdentityProviders',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
              '*',
              'identityProviders',
              'languages',
              'userAttributeAssignments',
              'userFlowIdentityProviders',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphB2xIdentityUserFlowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityB2xUserFlowsB2xIdentityUserFlowId: t.procedure
    .input(z.object({ 'b2xIdentityUserFlow-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIdentityB2xUserFlowsB2xIdentityUserFlowId: t.procedure
    .input(
      z.object({
        'b2xIdentityUserFlow-id': z.string(),
        body: MicrosoftGraphB2xIdentityUserFlowSchema,
      }),
    )
    .output(MicrosoftGraphB2xIdentityUserFlowSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityB2xUserFlowsB2xIdentityUserFlowIdIdentityProviders: t.procedure
    .input(
      z.object({
        'b2xIdentityUserFlow-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'clientId',
              'clientId desc',
              'clientSecret',
              'clientSecret desc',
              'name',
              'name desc',
              'type',
              'type desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'clientId', 'clientSecret', 'name', 'type']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphIdentityProviderCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityB2xUserFlowsB2xIdentityUserFlowIdIdentityProvidersCount: t.procedure
    .input(
      z.object({
        'b2xIdentityUserFlow-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityB2xUserFlowsB2xIdentityUserFlowIdIdentityProvidersIdentityProviderId: t.procedure
    .input(
      z.object({
        'b2xIdentityUserFlow-id': z.string(),
        'identityProvider-id': z.string(),
        $select: z
          .array(z.enum(['id', 'clientId', 'clientSecret', 'name', 'type']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphIdentityProviderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguages: t.procedure
    .input(
      z.object({
        'b2xIdentityUserFlow-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'displayName',
              'displayName desc',
              'isEnabled',
              'isEnabled desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'displayName', 'isEnabled', 'defaultPages', 'overridesPages']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'defaultPages', 'overridesPages']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphUserFlowLanguageConfigurationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguages: t.procedure
    .input(
      z.object({
        'b2xIdentityUserFlow-id': z.string(),
        body: MicrosoftGraphUserFlowLanguageConfigurationSchema,
      }),
    )
    .output(MicrosoftGraphUserFlowLanguageConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesCount: t.procedure
    .input(
      z.object({
        'b2xIdentityUserFlow-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationId: t.procedure
    .input(
      z.object({
        'b2xIdentityUserFlow-id': z.string(),
        'userFlowLanguageConfiguration-id': z.string(),
        $select: z
          .array(z.enum(['id', 'displayName', 'isEnabled', 'defaultPages', 'overridesPages']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'defaultPages', 'overridesPages']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphUserFlowLanguageConfigurationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationId:
    t.procedure
      .input(
        z.object({
          'b2xIdentityUserFlow-id': z.string(),
          'userFlowLanguageConfiguration-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationId:
    t.procedure
      .input(
        z.object({
          'b2xIdentityUserFlow-id': z.string(),
          'userFlowLanguageConfiguration-id': z.string(),
          body: MicrosoftGraphUserFlowLanguageConfigurationSchema,
        }),
      )
      .output(MicrosoftGraphUserFlowLanguageConfigurationSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdDefaultPages:
    t.procedure
      .input(
        z.object({
          'b2xIdentityUserFlow-id': z.string(),
          'userFlowLanguageConfiguration-id': z.string(),
          $top: z.int().min(0).exactOptional(),
          $skip: z.int().min(0).exactOptional(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
          $count: z.boolean().exactOptional(),
          $orderby: z
            .array(z.enum(['id', 'id desc']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $select: z
            .array(z.literal('id'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphUserFlowLanguagePageCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdDefaultPages:
    t.procedure
      .input(
        z.object({
          'b2xIdentityUserFlow-id': z.string(),
          'userFlowLanguageConfiguration-id': z.string(),
          body: MicrosoftGraphUserFlowLanguagePageSchema,
        }),
      )
      .output(MicrosoftGraphUserFlowLanguagePageSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdDefaultPagesCount:
    t.procedure
      .input(
        z.object({
          'b2xIdentityUserFlow-id': z.string(),
          'userFlowLanguageConfiguration-id': z.string(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdDefaultPagesUserFlowLanguagePageId:
    t.procedure
      .input(
        z.object({
          'b2xIdentityUserFlow-id': z.string(),
          'userFlowLanguageConfiguration-id': z.string(),
          'userFlowLanguagePage-id': z.string(),
          $select: z
            .array(z.literal('id'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphUserFlowLanguagePageSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdDefaultPagesUserFlowLanguagePageId:
    t.procedure
      .input(
        z.object({
          'b2xIdentityUserFlow-id': z.string(),
          'userFlowLanguageConfiguration-id': z.string(),
          'userFlowLanguagePage-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdDefaultPagesUserFlowLanguagePageId:
    t.procedure
      .input(
        z.object({
          'b2xIdentityUserFlow-id': z.string(),
          'userFlowLanguageConfiguration-id': z.string(),
          'userFlowLanguagePage-id': z.string(),
          body: MicrosoftGraphUserFlowLanguagePageSchema,
        }),
      )
      .output(MicrosoftGraphUserFlowLanguagePageSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdDefaultPagesUserFlowLanguagePageIdValue:
    t.procedure
      .input(
        z.object({
          'b2xIdentityUserFlow-id': z.string(),
          'userFlowLanguageConfiguration-id': z.string(),
          'userFlowLanguagePage-id': z.string(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdDefaultPagesUserFlowLanguagePageIdValue:
    t.procedure
      .input(
        z.object({
          'b2xIdentityUserFlow-id': z.string(),
          'userFlowLanguageConfiguration-id': z.string(),
          'userFlowLanguagePage-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdOverridesPages:
    t.procedure
      .input(
        z.object({
          'b2xIdentityUserFlow-id': z.string(),
          'userFlowLanguageConfiguration-id': z.string(),
          $top: z.int().min(0).exactOptional(),
          $skip: z.int().min(0).exactOptional(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
          $count: z.boolean().exactOptional(),
          $orderby: z
            .array(z.enum(['id', 'id desc']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $select: z
            .array(z.literal('id'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphUserFlowLanguagePageCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdOverridesPages:
    t.procedure
      .input(
        z.object({
          'b2xIdentityUserFlow-id': z.string(),
          'userFlowLanguageConfiguration-id': z.string(),
          body: MicrosoftGraphUserFlowLanguagePageSchema,
        }),
      )
      .output(MicrosoftGraphUserFlowLanguagePageSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdOverridesPagesCount:
    t.procedure
      .input(
        z.object({
          'b2xIdentityUserFlow-id': z.string(),
          'userFlowLanguageConfiguration-id': z.string(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdOverridesPagesUserFlowLanguagePageId:
    t.procedure
      .input(
        z.object({
          'b2xIdentityUserFlow-id': z.string(),
          'userFlowLanguageConfiguration-id': z.string(),
          'userFlowLanguagePage-id': z.string(),
          $select: z
            .array(z.literal('id'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphUserFlowLanguagePageSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdOverridesPagesUserFlowLanguagePageId:
    t.procedure
      .input(
        z.object({
          'b2xIdentityUserFlow-id': z.string(),
          'userFlowLanguageConfiguration-id': z.string(),
          'userFlowLanguagePage-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdOverridesPagesUserFlowLanguagePageId:
    t.procedure
      .input(
        z.object({
          'b2xIdentityUserFlow-id': z.string(),
          'userFlowLanguageConfiguration-id': z.string(),
          'userFlowLanguagePage-id': z.string(),
          body: MicrosoftGraphUserFlowLanguagePageSchema,
        }),
      )
      .output(MicrosoftGraphUserFlowLanguagePageSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdOverridesPagesUserFlowLanguagePageIdValue:
    t.procedure
      .input(
        z.object({
          'b2xIdentityUserFlow-id': z.string(),
          'userFlowLanguageConfiguration-id': z.string(),
          'userFlowLanguagePage-id': z.string(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdOverridesPagesUserFlowLanguagePageIdValue:
    t.procedure
      .input(
        z.object({
          'b2xIdentityUserFlow-id': z.string(),
          'userFlowLanguageConfiguration-id': z.string(),
          'userFlowLanguagePage-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityB2xUserFlowsB2xIdentityUserFlowIdUserAttributeAssignments: t.procedure
    .input(
      z.object({
        'b2xIdentityUserFlow-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'displayName',
              'displayName desc',
              'isOptional',
              'isOptional desc',
              'requiresVerification',
              'requiresVerification desc',
              'userAttributeValues',
              'userAttributeValues desc',
              'userInputType',
              'userInputType desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'displayName',
              'isOptional',
              'requiresVerification',
              'userAttributeValues',
              'userInputType',
              'userAttribute',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'userAttribute']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphIdentityUserFlowAttributeAssignmentCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityB2xUserFlowsB2xIdentityUserFlowIdUserAttributeAssignments: t.procedure
    .input(
      z.object({
        'b2xIdentityUserFlow-id': z.string(),
        body: MicrosoftGraphIdentityUserFlowAttributeAssignmentSchema,
      }),
    )
    .output(MicrosoftGraphIdentityUserFlowAttributeAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityB2xUserFlowsB2xIdentityUserFlowIdUserAttributeAssignmentsCount: t.procedure
    .input(
      z.object({
        'b2xIdentityUserFlow-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityB2xUserFlowsB2xIdentityUserFlowIdUserAttributeAssignmentsMicrosoftGraphGetOrder:
    t.procedure
      .input(z.object({ 'b2xIdentityUserFlow-id': z.string() }))
      .output(z.union([MicrosoftGraphAssignmentOrderSchema, z.object({}).nullable()]))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityB2xUserFlowsB2xIdentityUserFlowIdUserAttributeAssignmentsMicrosoftGraphSetOrder:
    t.procedure
      .input(
        z.object({
          'b2xIdentityUserFlow-id': z.string(),
          newAssignmentOrder: z
            .union([MicrosoftGraphAssignmentOrderSchema, z.object({}).nullable()])
            .exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityB2xUserFlowsB2xIdentityUserFlowIdUserAttributeAssignmentsIdentityUserFlowAttributeAssignmentId:
    t.procedure
      .input(
        z.object({
          'b2xIdentityUserFlow-id': z.string(),
          'identityUserFlowAttributeAssignment-id': z.string(),
          $select: z
            .array(
              z.enum([
                'id',
                'displayName',
                'isOptional',
                'requiresVerification',
                'userAttributeValues',
                'userInputType',
                'userAttribute',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'userAttribute']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphIdentityUserFlowAttributeAssignmentSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityB2xUserFlowsB2xIdentityUserFlowIdUserAttributeAssignmentsIdentityUserFlowAttributeAssignmentId:
    t.procedure
      .input(
        z.object({
          'b2xIdentityUserFlow-id': z.string(),
          'identityUserFlowAttributeAssignment-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityB2xUserFlowsB2xIdentityUserFlowIdUserAttributeAssignmentsIdentityUserFlowAttributeAssignmentId:
    t.procedure
      .input(
        z.object({
          'b2xIdentityUserFlow-id': z.string(),
          'identityUserFlowAttributeAssignment-id': z.string(),
          body: MicrosoftGraphIdentityUserFlowAttributeAssignmentSchema,
        }),
      )
      .output(MicrosoftGraphIdentityUserFlowAttributeAssignmentSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityB2xUserFlowsB2xIdentityUserFlowIdUserAttributeAssignmentsIdentityUserFlowAttributeAssignmentIdUserAttribute:
    t.procedure
      .input(
        z.object({
          'b2xIdentityUserFlow-id': z.string(),
          'identityUserFlowAttributeAssignment-id': z.string(),
          $select: z
            .array(
              z.enum(['id', 'dataType', 'description', 'displayName', 'userFlowAttributeType']),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphIdentityUserFlowAttributeSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityB2xUserFlowsB2xIdentityUserFlowIdUserFlowIdentityProviders: t.procedure
    .input(
      z.object({
        'b2xIdentityUserFlow-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(z.enum(['id', 'id desc', 'displayName', 'displayName desc']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'displayName']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphIdentityProviderBaseCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityB2xUserFlowsB2xIdentityUserFlowIdUserFlowIdentityProvidersCount: t.procedure
    .input(
      z.object({
        'b2xIdentityUserFlow-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityB2xUserFlowsB2xIdentityUserFlowIdUserFlowIdentityProvidersRef: t.procedure
    .input(
      z.object({
        'b2xIdentityUserFlow-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(z.enum(['id', 'id desc', 'displayName', 'displayName desc']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(StringCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityB2xUserFlowsB2xIdentityUserFlowIdUserFlowIdentityProvidersRef: t.procedure
    .input(
      z.object({ 'b2xIdentityUserFlow-id': z.string(), '@odata.id': z.string().exactOptional() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityB2xUserFlowsB2xIdentityUserFlowIdUserFlowIdentityProvidersIdentityProviderBaseIdRef:
    t.procedure
      .input(
        z.object({
          'b2xIdentityUserFlow-id': z.string(),
          'identityProviderBase-id': z.string(),
          '@id': z.string().exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityConditionalAccess: t.procedure
    .input(
      z.object({
        $select: z
          .array(
            z.enum([
              'id',
              'authenticationContextClassReferences',
              'namedLocations',
              'policies',
              'templates',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
              '*',
              'authenticationContextClassReferences',
              'namedLocations',
              'policies',
              'templates',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphConditionalAccessRootSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityConditionalAccess: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchIdentityConditionalAccess: t.procedure
    .input(MicrosoftGraphConditionalAccessRootSchema)
    .output(MicrosoftGraphConditionalAccessRootSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityConditionalAccessAuthenticationContextClassReferences: t.procedure
    .input(
      z.object({
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'description',
              'description desc',
              'displayName',
              'displayName desc',
              'isAvailable',
              'isAvailable desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'description', 'displayName', 'isAvailable']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphAuthenticationContextClassReferenceCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityConditionalAccessAuthenticationContextClassReferences: t.procedure
    .input(MicrosoftGraphAuthenticationContextClassReferenceSchema)
    .output(MicrosoftGraphAuthenticationContextClassReferenceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityConditionalAccessAuthenticationContextClassReferencesCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityConditionalAccessAuthenticationContextClassReferencesAuthenticationContextClassReferenceId:
    t.procedure
      .input(
        z.object({
          'authenticationContextClassReference-id': z.string(),
          $select: z
            .array(z.enum(['id', 'description', 'displayName', 'isAvailable']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphAuthenticationContextClassReferenceSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityConditionalAccessAuthenticationContextClassReferencesAuthenticationContextClassReferenceId:
    t.procedure
      .input(z.object({ 'authenticationContextClassReference-id': z.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityConditionalAccessAuthenticationContextClassReferencesAuthenticationContextClassReferenceId:
    t.procedure
      .input(
        z.object({
          'authenticationContextClassReference-id': z.string(),
          body: MicrosoftGraphAuthenticationContextClassReferenceSchema,
        }),
      )
      .output(MicrosoftGraphAuthenticationContextClassReferenceSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityConditionalAccessNamedLocations: t.procedure
    .input(
      z.object({
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'createdDateTime',
              'createdDateTime desc',
              'displayName',
              'displayName desc',
              'modifiedDateTime',
              'modifiedDateTime desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'createdDateTime', 'displayName', 'modifiedDateTime']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphNamedLocationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityConditionalAccessNamedLocations: t.procedure
    .input(MicrosoftGraphNamedLocationSchema)
    .output(MicrosoftGraphNamedLocationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityConditionalAccessNamedLocationsCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityConditionalAccessNamedLocationsNamedLocationId: t.procedure
    .input(
      z.object({
        'namedLocation-id': z.string(),
        $select: z
          .array(z.enum(['id', 'createdDateTime', 'displayName', 'modifiedDateTime']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphNamedLocationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityConditionalAccessNamedLocationsNamedLocationId: t.procedure
    .input(z.object({ 'namedLocation-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIdentityConditionalAccessNamedLocationsNamedLocationId: t.procedure
    .input(z.object({ 'namedLocation-id': z.string(), body: MicrosoftGraphNamedLocationSchema }))
    .output(MicrosoftGraphNamedLocationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityConditionalAccessPolicies: t.procedure
    .input(
      z.object({
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'conditions',
              'conditions desc',
              'createdDateTime',
              'createdDateTime desc',
              'description',
              'description desc',
              'displayName',
              'displayName desc',
              'grantControls',
              'grantControls desc',
              'modifiedDateTime',
              'modifiedDateTime desc',
              'sessionControls',
              'sessionControls desc',
              'state',
              'state desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'conditions',
              'createdDateTime',
              'description',
              'displayName',
              'grantControls',
              'modifiedDateTime',
              'sessionControls',
              'state',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphConditionalAccessPolicyCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityConditionalAccessPolicies: t.procedure
    .input(MicrosoftGraphConditionalAccessPolicySchema)
    .output(MicrosoftGraphConditionalAccessPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityConditionalAccessPoliciesCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityConditionalAccessPoliciesConditionalAccessPolicyId: t.procedure
    .input(
      z.object({
        'conditionalAccessPolicy-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'conditions',
              'createdDateTime',
              'description',
              'displayName',
              'grantControls',
              'modifiedDateTime',
              'sessionControls',
              'state',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphConditionalAccessPolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityConditionalAccessPoliciesConditionalAccessPolicyId: t.procedure
    .input(z.object({ 'conditionalAccessPolicy-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIdentityConditionalAccessPoliciesConditionalAccessPolicyId: t.procedure
    .input(
      z.object({
        'conditionalAccessPolicy-id': z.string(),
        body: MicrosoftGraphConditionalAccessPolicySchema,
      }),
    )
    .output(MicrosoftGraphConditionalAccessPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityConditionalAccessTemplates: t.procedure
    .input(
      z.object({
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'description',
              'description desc',
              'details',
              'details desc',
              'name',
              'name desc',
              'scenarios',
              'scenarios desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'description', 'details', 'name', 'scenarios']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphConditionalAccessTemplateCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityConditionalAccessTemplatesCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityConditionalAccessTemplatesConditionalAccessTemplateId: t.procedure
    .input(
      z.object({
        'conditionalAccessTemplate-id': z.string(),
        $select: z
          .array(z.enum(['id', 'description', 'details', 'name', 'scenarios']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphConditionalAccessTemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityIdentityProviders: t.procedure
    .input(
      z.object({
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(z.enum(['id', 'id desc', 'displayName', 'displayName desc']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'displayName']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphIdentityProviderBaseCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityIdentityProviders: t.procedure
    .input(MicrosoftGraphIdentityProviderBaseSchema)
    .output(MicrosoftGraphIdentityProviderBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityIdentityProvidersCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityIdentityProvidersMicrosoftGraphAvailableProviderTypes: t.procedure
    .input(
      z.object({
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
      }),
    )
    .output(
      z.intersection(
        BaseCollectionPaginationCountResponseSchema,
        z.object({ value: z.array(z.string().nullable()).exactOptional() }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityIdentityProvidersIdentityProviderBaseId: t.procedure
    .input(
      z.object({
        'identityProviderBase-id': z.string(),
        $select: z
          .array(z.enum(['id', 'displayName']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphIdentityProviderBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityIdentityProvidersIdentityProviderBaseId: t.procedure
    .input(z.object({ 'identityProviderBase-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIdentityIdentityProvidersIdentityProviderBaseId: t.procedure
    .input(
      z.object({
        'identityProviderBase-id': z.string(),
        body: MicrosoftGraphIdentityProviderBaseSchema,
      }),
    )
    .output(MicrosoftGraphIdentityProviderBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityUserFlowAttributes: t.procedure
    .input(
      z.object({
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'dataType',
              'dataType desc',
              'description',
              'description desc',
              'displayName',
              'displayName desc',
              'userFlowAttributeType',
              'userFlowAttributeType desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'dataType', 'description', 'displayName', 'userFlowAttributeType']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphIdentityUserFlowAttributeCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityUserFlowAttributes: t.procedure
    .input(MicrosoftGraphIdentityUserFlowAttributeSchema)
    .output(MicrosoftGraphIdentityUserFlowAttributeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityUserFlowAttributesCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityUserFlowAttributesIdentityUserFlowAttributeId: t.procedure
    .input(
      z.object({
        'identityUserFlowAttribute-id': z.string(),
        $select: z
          .array(z.enum(['id', 'dataType', 'description', 'displayName', 'userFlowAttributeType']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphIdentityUserFlowAttributeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityUserFlowAttributesIdentityUserFlowAttributeId: t.procedure
    .input(z.object({ 'identityUserFlowAttribute-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIdentityUserFlowAttributesIdentityUserFlowAttributeId: t.procedure
    .input(
      z.object({
        'identityUserFlowAttribute-id': z.string(),
        body: MicrosoftGraphIdentityUserFlowAttributeSchema,
      }),
    )
    .output(MicrosoftGraphIdentityUserFlowAttributeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
