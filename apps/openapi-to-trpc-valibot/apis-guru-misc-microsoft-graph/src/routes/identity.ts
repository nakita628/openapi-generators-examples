import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          $select: v.pipe(
            v.array(
              v.picklist([
                'id',
                'apiConnectors',
                'b2xUserFlows',
                'identityProviders',
                'userFlowAttributes',
                'conditionalAccess',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(
              v.picklist([
                '*',
                'apiConnectors',
                'b2xUserFlows',
                'identityProviders',
                'userFlowAttributes',
                'conditionalAccess',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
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
      v.partial(
        v.object({
          $top: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $skip: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $search: v.string(),
          $filter: v.string(),
          $count: v.boolean(),
          $orderby: v.pipe(
            v.array(
              v.picklist([
                'id',
                'id desc',
                'authenticationConfiguration',
                'authenticationConfiguration desc',
                'displayName',
                'displayName desc',
                'targetUrl',
                'targetUrl desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(v.picklist(['id', 'authenticationConfiguration', 'displayName', 'targetUrl'])),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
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
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityApiConnectorsIdentityApiConnectorId: t.procedure
    .input(
      v.object({
        'identityApiConnector-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'authenticationConfiguration', 'displayName', 'targetUrl'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphIdentityApiConnectorSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityApiConnectorsIdentityApiConnectorId: t.procedure
    .input(v.object({ 'identityApiConnector-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIdentityApiConnectorsIdentityApiConnectorId: t.procedure
    .input(
      v.object({
        'identityApiConnector-id': v.string(),
        body: MicrosoftGraphIdentityApiConnectorSchema,
      }),
    )
    .output(MicrosoftGraphIdentityApiConnectorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityApiConnectorsIdentityApiConnectorIdMicrosoftGraphUploadClientCertificate: t.procedure
    .input(
      v.object({
        'identityApiConnector-id': v.string(),
        password: v.optional(v.nullable(v.string())),
        pkcs12Value: v.optional(v.nullable(v.string())),
      }),
    )
    .output(v.union([MicrosoftGraphIdentityApiConnectorSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityB2xUserFlows: t.procedure
    .input(
      v.partial(
        v.object({
          $top: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $skip: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $search: v.string(),
          $filter: v.string(),
          $count: v.boolean(),
          $orderby: v.pipe(
            v.array(
              v.picklist([
                'id',
                'id desc',
                'userFlowType',
                'userFlowType desc',
                'userFlowTypeVersion',
                'userFlowTypeVersion desc',
                'apiConnectorConfiguration',
                'apiConnectorConfiguration desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
                'id',
                'userFlowType',
                'userFlowTypeVersion',
                'apiConnectorConfiguration',
                'identityProviders',
                'languages',
                'userAttributeAssignments',
                'userFlowIdentityProviders',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(
              v.picklist([
                '*',
                'identityProviders',
                'languages',
                'userAttributeAssignments',
                'userFlowIdentityProviders',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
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
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityB2xUserFlowsB2xIdentityUserFlowId: t.procedure
    .input(
      v.object({
        'b2xIdentityUserFlow-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'userFlowType',
                'userFlowTypeVersion',
                'apiConnectorConfiguration',
                'identityProviders',
                'languages',
                'userAttributeAssignments',
                'userFlowIdentityProviders',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                '*',
                'identityProviders',
                'languages',
                'userAttributeAssignments',
                'userFlowIdentityProviders',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphB2xIdentityUserFlowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityB2xUserFlowsB2xIdentityUserFlowId: t.procedure
    .input(v.object({ 'b2xIdentityUserFlow-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIdentityB2xUserFlowsB2xIdentityUserFlowId: t.procedure
    .input(
      v.object({
        'b2xIdentityUserFlow-id': v.string(),
        body: MicrosoftGraphB2xIdentityUserFlowSchema,
      }),
    )
    .output(MicrosoftGraphB2xIdentityUserFlowSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityB2xUserFlowsB2xIdentityUserFlowIdIdentityProviders: t.procedure
    .input(
      v.object({
        'b2xIdentityUserFlow-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'clientId', 'clientSecret', 'name', 'type'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphIdentityProviderCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityB2xUserFlowsB2xIdentityUserFlowIdIdentityProvidersCount: t.procedure
    .input(
      v.object({
        'b2xIdentityUserFlow-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityB2xUserFlowsB2xIdentityUserFlowIdIdentityProvidersIdentityProviderId: t.procedure
    .input(
      v.object({
        'b2xIdentityUserFlow-id': v.string(),
        'identityProvider-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'clientId', 'clientSecret', 'name', 'type'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphIdentityProviderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguages: t.procedure
    .input(
      v.object({
        'b2xIdentityUserFlow-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'id desc',
                'displayName',
                'displayName desc',
                'isEnabled',
                'isEnabled desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist(['id', 'displayName', 'isEnabled', 'defaultPages', 'overridesPages']),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'defaultPages', 'overridesPages'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphUserFlowLanguageConfigurationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguages: t.procedure
    .input(
      v.object({
        'b2xIdentityUserFlow-id': v.string(),
        body: MicrosoftGraphUserFlowLanguageConfigurationSchema,
      }),
    )
    .output(MicrosoftGraphUserFlowLanguageConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesCount: t.procedure
    .input(
      v.object({
        'b2xIdentityUserFlow-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationId: t.procedure
    .input(
      v.object({
        'b2xIdentityUserFlow-id': v.string(),
        'userFlowLanguageConfiguration-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist(['id', 'displayName', 'isEnabled', 'defaultPages', 'overridesPages']),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'defaultPages', 'overridesPages'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphUserFlowLanguageConfigurationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationId:
    t.procedure
      .input(
        v.object({
          'b2xIdentityUserFlow-id': v.string(),
          'userFlowLanguageConfiguration-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationId:
    t.procedure
      .input(
        v.object({
          'b2xIdentityUserFlow-id': v.string(),
          'userFlowLanguageConfiguration-id': v.string(),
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
        v.object({
          'b2xIdentityUserFlow-id': v.string(),
          'userFlowLanguageConfiguration-id': v.string(),
          $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
          $count: v.optional(v.boolean()),
          $orderby: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'id desc'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $select: v.optional(
            v.pipe(
              v.array(v.literal('id')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphUserFlowLanguagePageCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdDefaultPages:
    t.procedure
      .input(
        v.object({
          'b2xIdentityUserFlow-id': v.string(),
          'userFlowLanguageConfiguration-id': v.string(),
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
        v.object({
          'b2xIdentityUserFlow-id': v.string(),
          'userFlowLanguageConfiguration-id': v.string(),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdDefaultPagesUserFlowLanguagePageId:
    t.procedure
      .input(
        v.object({
          'b2xIdentityUserFlow-id': v.string(),
          'userFlowLanguageConfiguration-id': v.string(),
          'userFlowLanguagePage-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.literal('id')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphUserFlowLanguagePageSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdDefaultPagesUserFlowLanguagePageId:
    t.procedure
      .input(
        v.object({
          'b2xIdentityUserFlow-id': v.string(),
          'userFlowLanguageConfiguration-id': v.string(),
          'userFlowLanguagePage-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdDefaultPagesUserFlowLanguagePageId:
    t.procedure
      .input(
        v.object({
          'b2xIdentityUserFlow-id': v.string(),
          'userFlowLanguageConfiguration-id': v.string(),
          'userFlowLanguagePage-id': v.string(),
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
        v.object({
          'b2xIdentityUserFlow-id': v.string(),
          'userFlowLanguageConfiguration-id': v.string(),
          'userFlowLanguagePage-id': v.string(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdDefaultPagesUserFlowLanguagePageIdValue:
    t.procedure
      .input(
        v.object({
          'b2xIdentityUserFlow-id': v.string(),
          'userFlowLanguageConfiguration-id': v.string(),
          'userFlowLanguagePage-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdOverridesPages:
    t.procedure
      .input(
        v.object({
          'b2xIdentityUserFlow-id': v.string(),
          'userFlowLanguageConfiguration-id': v.string(),
          $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
          $count: v.optional(v.boolean()),
          $orderby: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'id desc'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $select: v.optional(
            v.pipe(
              v.array(v.literal('id')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphUserFlowLanguagePageCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdOverridesPages:
    t.procedure
      .input(
        v.object({
          'b2xIdentityUserFlow-id': v.string(),
          'userFlowLanguageConfiguration-id': v.string(),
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
        v.object({
          'b2xIdentityUserFlow-id': v.string(),
          'userFlowLanguageConfiguration-id': v.string(),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdOverridesPagesUserFlowLanguagePageId:
    t.procedure
      .input(
        v.object({
          'b2xIdentityUserFlow-id': v.string(),
          'userFlowLanguageConfiguration-id': v.string(),
          'userFlowLanguagePage-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.literal('id')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphUserFlowLanguagePageSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdOverridesPagesUserFlowLanguagePageId:
    t.procedure
      .input(
        v.object({
          'b2xIdentityUserFlow-id': v.string(),
          'userFlowLanguageConfiguration-id': v.string(),
          'userFlowLanguagePage-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdOverridesPagesUserFlowLanguagePageId:
    t.procedure
      .input(
        v.object({
          'b2xIdentityUserFlow-id': v.string(),
          'userFlowLanguageConfiguration-id': v.string(),
          'userFlowLanguagePage-id': v.string(),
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
        v.object({
          'b2xIdentityUserFlow-id': v.string(),
          'userFlowLanguageConfiguration-id': v.string(),
          'userFlowLanguagePage-id': v.string(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdOverridesPagesUserFlowLanguagePageIdValue:
    t.procedure
      .input(
        v.object({
          'b2xIdentityUserFlow-id': v.string(),
          'userFlowLanguageConfiguration-id': v.string(),
          'userFlowLanguagePage-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityB2xUserFlowsB2xIdentityUserFlowIdUserAttributeAssignments: t.procedure
    .input(
      v.object({
        'b2xIdentityUserFlow-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'displayName',
                'isOptional',
                'requiresVerification',
                'userAttributeValues',
                'userInputType',
                'userAttribute',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'userAttribute'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphIdentityUserFlowAttributeAssignmentCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityB2xUserFlowsB2xIdentityUserFlowIdUserAttributeAssignments: t.procedure
    .input(
      v.object({
        'b2xIdentityUserFlow-id': v.string(),
        body: MicrosoftGraphIdentityUserFlowAttributeAssignmentSchema,
      }),
    )
    .output(MicrosoftGraphIdentityUserFlowAttributeAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityB2xUserFlowsB2xIdentityUserFlowIdUserAttributeAssignmentsCount: t.procedure
    .input(
      v.object({
        'b2xIdentityUserFlow-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityB2xUserFlowsB2xIdentityUserFlowIdUserAttributeAssignmentsMicrosoftGraphGetOrder:
    t.procedure
      .input(v.object({ 'b2xIdentityUserFlow-id': v.string() }))
      .output(v.union([MicrosoftGraphAssignmentOrderSchema, v.nullable(v.object({}))]))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityB2xUserFlowsB2xIdentityUserFlowIdUserAttributeAssignmentsMicrosoftGraphSetOrder:
    t.procedure
      .input(
        v.object({
          'b2xIdentityUserFlow-id': v.string(),
          newAssignmentOrder: v.optional(
            v.union([MicrosoftGraphAssignmentOrderSchema, v.nullable(v.object({}))]),
          ),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityB2xUserFlowsB2xIdentityUserFlowIdUserAttributeAssignmentsIdentityUserFlowAttributeAssignmentId:
    t.procedure
      .input(
        v.object({
          'b2xIdentityUserFlow-id': v.string(),
          'identityUserFlowAttributeAssignment-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'displayName',
                  'isOptional',
                  'requiresVerification',
                  'userAttributeValues',
                  'userInputType',
                  'userAttribute',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'userAttribute'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphIdentityUserFlowAttributeAssignmentSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityB2xUserFlowsB2xIdentityUserFlowIdUserAttributeAssignmentsIdentityUserFlowAttributeAssignmentId:
    t.procedure
      .input(
        v.object({
          'b2xIdentityUserFlow-id': v.string(),
          'identityUserFlowAttributeAssignment-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityB2xUserFlowsB2xIdentityUserFlowIdUserAttributeAssignmentsIdentityUserFlowAttributeAssignmentId:
    t.procedure
      .input(
        v.object({
          'b2xIdentityUserFlow-id': v.string(),
          'identityUserFlowAttributeAssignment-id': v.string(),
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
        v.object({
          'b2xIdentityUserFlow-id': v.string(),
          'identityUserFlowAttributeAssignment-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'dataType',
                  'description',
                  'displayName',
                  'userFlowAttributeType',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphIdentityUserFlowAttributeSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityB2xUserFlowsB2xIdentityUserFlowIdUserFlowIdentityProviders: t.procedure
    .input(
      v.object({
        'b2xIdentityUserFlow-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'id desc', 'displayName', 'displayName desc'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'displayName'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphIdentityProviderBaseCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityB2xUserFlowsB2xIdentityUserFlowIdUserFlowIdentityProvidersCount: t.procedure
    .input(
      v.object({
        'b2xIdentityUserFlow-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityB2xUserFlowsB2xIdentityUserFlowIdUserFlowIdentityProvidersRef: t.procedure
    .input(
      v.object({
        'b2xIdentityUserFlow-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'id desc', 'displayName', 'displayName desc'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(StringCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityB2xUserFlowsB2xIdentityUserFlowIdUserFlowIdentityProvidersRef: t.procedure
    .input(v.object({ 'b2xIdentityUserFlow-id': v.string(), '@odata.id': v.optional(v.string()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityB2xUserFlowsB2xIdentityUserFlowIdUserFlowIdentityProvidersIdentityProviderBaseIdRef:
    t.procedure
      .input(
        v.object({
          'b2xIdentityUserFlow-id': v.string(),
          'identityProviderBase-id': v.string(),
          '@id': v.optional(v.string()),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityConditionalAccess: t.procedure
    .input(
      v.partial(
        v.object({
          $select: v.pipe(
            v.array(
              v.picklist([
                'id',
                'authenticationContextClassReferences',
                'namedLocations',
                'policies',
                'templates',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(
              v.picklist([
                '*',
                'authenticationContextClassReferences',
                'namedLocations',
                'policies',
                'templates',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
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
      v.partial(
        v.object({
          $top: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $skip: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $search: v.string(),
          $filter: v.string(),
          $count: v.boolean(),
          $orderby: v.pipe(
            v.array(
              v.picklist([
                'id',
                'id desc',
                'description',
                'description desc',
                'displayName',
                'displayName desc',
                'isAvailable',
                'isAvailable desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(v.picklist(['id', 'description', 'displayName', 'isAvailable'])),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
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
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityConditionalAccessAuthenticationContextClassReferencesAuthenticationContextClassReferenceId:
    t.procedure
      .input(
        v.object({
          'authenticationContextClassReference-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'description', 'displayName', 'isAvailable'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphAuthenticationContextClassReferenceSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityConditionalAccessAuthenticationContextClassReferencesAuthenticationContextClassReferenceId:
    t.procedure
      .input(v.object({ 'authenticationContextClassReference-id': v.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityConditionalAccessAuthenticationContextClassReferencesAuthenticationContextClassReferenceId:
    t.procedure
      .input(
        v.object({
          'authenticationContextClassReference-id': v.string(),
          body: MicrosoftGraphAuthenticationContextClassReferenceSchema,
        }),
      )
      .output(MicrosoftGraphAuthenticationContextClassReferenceSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityConditionalAccessNamedLocations: t.procedure
    .input(
      v.partial(
        v.object({
          $top: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $skip: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $search: v.string(),
          $filter: v.string(),
          $count: v.boolean(),
          $orderby: v.pipe(
            v.array(
              v.picklist([
                'id',
                'id desc',
                'createdDateTime',
                'createdDateTime desc',
                'displayName',
                'displayName desc',
                'modifiedDateTime',
                'modifiedDateTime desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(v.picklist(['id', 'createdDateTime', 'displayName', 'modifiedDateTime'])),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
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
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityConditionalAccessNamedLocationsNamedLocationId: t.procedure
    .input(
      v.object({
        'namedLocation-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'createdDateTime', 'displayName', 'modifiedDateTime'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphNamedLocationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityConditionalAccessNamedLocationsNamedLocationId: t.procedure
    .input(v.object({ 'namedLocation-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIdentityConditionalAccessNamedLocationsNamedLocationId: t.procedure
    .input(v.object({ 'namedLocation-id': v.string(), body: MicrosoftGraphNamedLocationSchema }))
    .output(MicrosoftGraphNamedLocationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityConditionalAccessPolicies: t.procedure
    .input(
      v.partial(
        v.object({
          $top: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $skip: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $search: v.string(),
          $filter: v.string(),
          $count: v.boolean(),
          $orderby: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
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
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityConditionalAccessPoliciesConditionalAccessPolicyId: t.procedure
    .input(
      v.object({
        'conditionalAccessPolicy-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphConditionalAccessPolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityConditionalAccessPoliciesConditionalAccessPolicyId: t.procedure
    .input(v.object({ 'conditionalAccessPolicy-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIdentityConditionalAccessPoliciesConditionalAccessPolicyId: t.procedure
    .input(
      v.object({
        'conditionalAccessPolicy-id': v.string(),
        body: MicrosoftGraphConditionalAccessPolicySchema,
      }),
    )
    .output(MicrosoftGraphConditionalAccessPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityConditionalAccessTemplates: t.procedure
    .input(
      v.partial(
        v.object({
          $top: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $skip: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $search: v.string(),
          $filter: v.string(),
          $count: v.boolean(),
          $orderby: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(v.picklist(['id', 'description', 'details', 'name', 'scenarios'])),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    )
    .output(MicrosoftGraphConditionalAccessTemplateCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityConditionalAccessTemplatesCount: t.procedure
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityConditionalAccessTemplatesConditionalAccessTemplateId: t.procedure
    .input(
      v.object({
        'conditionalAccessTemplate-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'description', 'details', 'name', 'scenarios'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphConditionalAccessTemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityIdentityProviders: t.procedure
    .input(
      v.partial(
        v.object({
          $top: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $skip: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $search: v.string(),
          $filter: v.string(),
          $count: v.boolean(),
          $orderby: v.pipe(
            v.array(v.picklist(['id', 'id desc', 'displayName', 'displayName desc'])),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(v.picklist(['id', 'displayName'])),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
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
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityIdentityProvidersMicrosoftGraphAvailableProviderTypes: t.procedure
    .input(
      v.partial(
        v.object({
          $top: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $skip: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $search: v.string(),
          $filter: v.string(),
          $count: v.boolean(),
        }),
      ),
    )
    .output(
      v.intersect([
        BaseCollectionPaginationCountResponseSchema,
        v.partial(v.object({ value: v.array(v.nullable(v.string())) })),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityIdentityProvidersIdentityProviderBaseId: t.procedure
    .input(
      v.object({
        'identityProviderBase-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'displayName'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphIdentityProviderBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityIdentityProvidersIdentityProviderBaseId: t.procedure
    .input(v.object({ 'identityProviderBase-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIdentityIdentityProvidersIdentityProviderBaseId: t.procedure
    .input(
      v.object({
        'identityProviderBase-id': v.string(),
        body: MicrosoftGraphIdentityProviderBaseSchema,
      }),
    )
    .output(MicrosoftGraphIdentityProviderBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityUserFlowAttributes: t.procedure
    .input(
      v.partial(
        v.object({
          $top: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $skip: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $search: v.string(),
          $filter: v.string(),
          $count: v.boolean(),
          $orderby: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist(['id', 'dataType', 'description', 'displayName', 'userFlowAttributeType']),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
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
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityUserFlowAttributesIdentityUserFlowAttributeId: t.procedure
    .input(
      v.object({
        'identityUserFlowAttribute-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist(['id', 'dataType', 'description', 'displayName', 'userFlowAttributeType']),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphIdentityUserFlowAttributeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityUserFlowAttributesIdentityUserFlowAttributeId: t.procedure
    .input(v.object({ 'identityUserFlowAttribute-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIdentityUserFlowAttributesIdentityUserFlowAttributeId: t.procedure
    .input(
      v.object({
        'identityUserFlowAttribute-id': v.string(),
        body: MicrosoftGraphIdentityUserFlowAttributeSchema,
      }),
    )
    .output(MicrosoftGraphIdentityUserFlowAttributeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
