import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'apiConnectors',
                'b2xUserFlows',
                'identityProviders',
                'userFlowAttributes',
                'conditionalAccess',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'apiConnectors',
                'b2xUserFlows',
                'identityProviders',
                'userFlowAttributes',
                'conditionalAccess',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphIdentityContainerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIdentity: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphIdentityContainerSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphIdentityContainerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityApiConnectors: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'id desc',
                'authenticationConfiguration',
                'authenticationConfiguration desc',
                'displayName',
                'displayName desc',
                'targetUrl',
                'targetUrl desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['id', 'authenticationConfiguration', 'displayName', 'targetUrl']),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphIdentityApiConnectorCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityApiConnectors: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphIdentityApiConnectorSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphIdentityApiConnectorSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityApiConnectorsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityApiConnectorsIdentityApiConnectorId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'identityApiConnector-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['id', 'authenticationConfiguration', 'displayName', 'targetUrl']),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphIdentityApiConnectorSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityApiConnectorsIdentityApiConnectorId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'identityApiConnector-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIdentityApiConnectorsIdentityApiConnectorId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'identityApiConnector-id': Schema.String,
          body: MicrosoftGraphIdentityApiConnectorSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphIdentityApiConnectorSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityApiConnectorsIdentityApiConnectorIdMicrosoftGraphUploadClientCertificate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'identityApiConnector-id': Schema.String,
          password: Schema.optionalKey(Schema.NullOr(Schema.String)),
          pkcs12Value: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([MicrosoftGraphIdentityApiConnectorSchema, Schema.NullOr(Schema.Struct({}))]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityB2xUserFlows: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'id desc',
                'userFlowType',
                'userFlowType desc',
                'userFlowTypeVersion',
                'userFlowTypeVersion desc',
                'apiConnectorConfiguration',
                'apiConnectorConfiguration desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'userFlowType',
                'userFlowTypeVersion',
                'apiConnectorConfiguration',
                'identityProviders',
                'languages',
                'userAttributeAssignments',
                'userFlowIdentityProviders',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'identityProviders',
                'languages',
                'userAttributeAssignments',
                'userFlowIdentityProviders',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphB2xIdentityUserFlowCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityB2xUserFlows: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphB2xIdentityUserFlowSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphB2xIdentityUserFlowSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityB2xUserFlowsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityB2xUserFlowsB2xIdentityUserFlowId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'b2xIdentityUserFlow-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'userFlowType',
                'userFlowTypeVersion',
                'apiConnectorConfiguration',
                'identityProviders',
                'languages',
                'userAttributeAssignments',
                'userFlowIdentityProviders',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'identityProviders',
                'languages',
                'userAttributeAssignments',
                'userFlowIdentityProviders',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphB2xIdentityUserFlowSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityB2xUserFlowsB2xIdentityUserFlowId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'b2xIdentityUserFlow-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIdentityB2xUserFlowsB2xIdentityUserFlowId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'b2xIdentityUserFlow-id': Schema.String,
          body: MicrosoftGraphB2xIdentityUserFlowSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphB2xIdentityUserFlowSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityB2xUserFlowsB2xIdentityUserFlowIdIdentityProviders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'b2xIdentityUserFlow-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'clientId', 'clientSecret', 'name', 'type'])).check(
              Schema.isUnique(),
            ),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphIdentityProviderCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityB2xUserFlowsB2xIdentityUserFlowIdIdentityProvidersCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'b2xIdentityUserFlow-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityB2xUserFlowsB2xIdentityUserFlowIdIdentityProvidersIdentityProviderId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'b2xIdentityUserFlow-id': Schema.String,
          'identityProvider-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'clientId', 'clientSecret', 'name', 'type'])).check(
              Schema.isUnique(),
            ),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphIdentityProviderSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'b2xIdentityUserFlow-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'id desc',
                'displayName',
                'displayName desc',
                'isEnabled',
                'isEnabled desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['id', 'displayName', 'isEnabled', 'defaultPages', 'overridesPages']),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'defaultPages', 'overridesPages'])).check(
              Schema.isUnique(),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        MicrosoftGraphUserFlowLanguageConfigurationCollectionResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'b2xIdentityUserFlow-id': Schema.String,
          body: MicrosoftGraphUserFlowLanguageConfigurationSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphUserFlowLanguageConfigurationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'b2xIdentityUserFlow-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'b2xIdentityUserFlow-id': Schema.String,
          'userFlowLanguageConfiguration-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['id', 'displayName', 'isEnabled', 'defaultPages', 'overridesPages']),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'defaultPages', 'overridesPages'])).check(
              Schema.isUnique(),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphUserFlowLanguageConfigurationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'b2xIdentityUserFlow-id': Schema.String,
            'userFlowLanguageConfiguration-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'b2xIdentityUserFlow-id': Schema.String,
            'userFlowLanguageConfiguration-id': Schema.String,
            body: MicrosoftGraphUserFlowLanguageConfigurationSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphUserFlowLanguageConfigurationSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdDefaultPages:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'b2xIdentityUserFlow-id': Schema.String,
            'userFlowLanguageConfiguration-id': Schema.String,
            $top: Schema.optionalKey(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            ),
            $skip: Schema.optionalKey(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            ),
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
            $count: Schema.optionalKey(Schema.Boolean),
            $orderby: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'id desc'])).check(Schema.isUnique()),
            ),
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literal('id')).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphUserFlowLanguagePageCollectionResponseSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdDefaultPages:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'b2xIdentityUserFlow-id': Schema.String,
            'userFlowLanguageConfiguration-id': Schema.String,
            body: MicrosoftGraphUserFlowLanguagePageSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphUserFlowLanguagePageSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdDefaultPagesCount:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'b2xIdentityUserFlow-id': Schema.String,
            'userFlowLanguageConfiguration-id': Schema.String,
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdDefaultPagesUserFlowLanguagePageId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'b2xIdentityUserFlow-id': Schema.String,
            'userFlowLanguageConfiguration-id': Schema.String,
            'userFlowLanguagePage-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literal('id')).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphUserFlowLanguagePageSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdDefaultPagesUserFlowLanguagePageId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'b2xIdentityUserFlow-id': Schema.String,
            'userFlowLanguageConfiguration-id': Schema.String,
            'userFlowLanguagePage-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdDefaultPagesUserFlowLanguagePageId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'b2xIdentityUserFlow-id': Schema.String,
            'userFlowLanguageConfiguration-id': Schema.String,
            'userFlowLanguagePage-id': Schema.String,
            body: MicrosoftGraphUserFlowLanguagePageSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphUserFlowLanguagePageSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdDefaultPagesUserFlowLanguagePageIdValue:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'b2xIdentityUserFlow-id': Schema.String,
            'userFlowLanguageConfiguration-id': Schema.String,
            'userFlowLanguagePage-id': Schema.String,
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdDefaultPagesUserFlowLanguagePageIdValue:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'b2xIdentityUserFlow-id': Schema.String,
            'userFlowLanguageConfiguration-id': Schema.String,
            'userFlowLanguagePage-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdOverridesPages:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'b2xIdentityUserFlow-id': Schema.String,
            'userFlowLanguageConfiguration-id': Schema.String,
            $top: Schema.optionalKey(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            ),
            $skip: Schema.optionalKey(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            ),
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
            $count: Schema.optionalKey(Schema.Boolean),
            $orderby: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'id desc'])).check(Schema.isUnique()),
            ),
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literal('id')).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphUserFlowLanguagePageCollectionResponseSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdOverridesPages:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'b2xIdentityUserFlow-id': Schema.String,
            'userFlowLanguageConfiguration-id': Schema.String,
            body: MicrosoftGraphUserFlowLanguagePageSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphUserFlowLanguagePageSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdOverridesPagesCount:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'b2xIdentityUserFlow-id': Schema.String,
            'userFlowLanguageConfiguration-id': Schema.String,
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdOverridesPagesUserFlowLanguagePageId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'b2xIdentityUserFlow-id': Schema.String,
            'userFlowLanguageConfiguration-id': Schema.String,
            'userFlowLanguagePage-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literal('id')).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphUserFlowLanguagePageSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdOverridesPagesUserFlowLanguagePageId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'b2xIdentityUserFlow-id': Schema.String,
            'userFlowLanguageConfiguration-id': Schema.String,
            'userFlowLanguagePage-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdOverridesPagesUserFlowLanguagePageId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'b2xIdentityUserFlow-id': Schema.String,
            'userFlowLanguageConfiguration-id': Schema.String,
            'userFlowLanguagePage-id': Schema.String,
            body: MicrosoftGraphUserFlowLanguagePageSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphUserFlowLanguagePageSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdOverridesPagesUserFlowLanguagePageIdValue:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'b2xIdentityUserFlow-id': Schema.String,
            'userFlowLanguageConfiguration-id': Schema.String,
            'userFlowLanguagePage-id': Schema.String,
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdOverridesPagesUserFlowLanguagePageIdValue:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'b2xIdentityUserFlow-id': Schema.String,
            'userFlowLanguageConfiguration-id': Schema.String,
            'userFlowLanguagePage-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityB2xUserFlowsB2xIdentityUserFlowIdUserAttributeAssignments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'b2xIdentityUserFlow-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'displayName',
                'isOptional',
                'requiresVerification',
                'userAttributeValues',
                'userInputType',
                'userAttribute',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'userAttribute'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        MicrosoftGraphIdentityUserFlowAttributeAssignmentCollectionResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityB2xUserFlowsB2xIdentityUserFlowIdUserAttributeAssignments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'b2xIdentityUserFlow-id': Schema.String,
          body: MicrosoftGraphIdentityUserFlowAttributeAssignmentSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphIdentityUserFlowAttributeAssignmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityB2xUserFlowsB2xIdentityUserFlowIdUserAttributeAssignmentsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'b2xIdentityUserFlow-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityB2xUserFlowsB2xIdentityUserFlowIdUserAttributeAssignmentsMicrosoftGraphGetOrder:
    t.procedure
      .input(Schema.toStandardSchemaV1(Schema.Struct({ 'b2xIdentityUserFlow-id': Schema.String })))
      .output(
        Schema.toStandardSchemaV1(
          Schema.Union([MicrosoftGraphAssignmentOrderSchema, Schema.NullOr(Schema.Struct({}))]),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityB2xUserFlowsB2xIdentityUserFlowIdUserAttributeAssignmentsMicrosoftGraphSetOrder:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'b2xIdentityUserFlow-id': Schema.String,
            newAssignmentOrder: Schema.optionalKey(
              Schema.Union([MicrosoftGraphAssignmentOrderSchema, Schema.NullOr(Schema.Struct({}))]),
            ),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityB2xUserFlowsB2xIdentityUserFlowIdUserAttributeAssignmentsIdentityUserFlowAttributeAssignmentId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'b2xIdentityUserFlow-id': Schema.String,
            'identityUserFlowAttributeAssignment-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'displayName',
                  'isOptional',
                  'requiresVerification',
                  'userAttributeValues',
                  'userInputType',
                  'userAttribute',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(Schema.Literals(['*', 'userAttribute'])).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphIdentityUserFlowAttributeAssignmentSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityB2xUserFlowsB2xIdentityUserFlowIdUserAttributeAssignmentsIdentityUserFlowAttributeAssignmentId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'b2xIdentityUserFlow-id': Schema.String,
            'identityUserFlowAttributeAssignment-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityB2xUserFlowsB2xIdentityUserFlowIdUserAttributeAssignmentsIdentityUserFlowAttributeAssignmentId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'b2xIdentityUserFlow-id': Schema.String,
            'identityUserFlowAttributeAssignment-id': Schema.String,
            body: MicrosoftGraphIdentityUserFlowAttributeAssignmentSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphIdentityUserFlowAttributeAssignmentSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityB2xUserFlowsB2xIdentityUserFlowIdUserAttributeAssignmentsIdentityUserFlowAttributeAssignmentIdUserAttribute:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'b2xIdentityUserFlow-id': Schema.String,
            'identityUserFlowAttributeAssignment-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'dataType',
                  'description',
                  'displayName',
                  'userFlowAttributeType',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphIdentityUserFlowAttributeSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityB2xUserFlowsB2xIdentityUserFlowIdUserFlowIdentityProviders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'b2xIdentityUserFlow-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['id', 'id desc', 'displayName', 'displayName desc']),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'displayName'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphIdentityProviderBaseCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityB2xUserFlowsB2xIdentityUserFlowIdUserFlowIdentityProvidersCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'b2xIdentityUserFlow-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityB2xUserFlowsB2xIdentityUserFlowIdUserFlowIdentityProvidersRef: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'b2xIdentityUserFlow-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['id', 'id desc', 'displayName', 'displayName desc']),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StringCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityB2xUserFlowsB2xIdentityUserFlowIdUserFlowIdentityProvidersRef: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'b2xIdentityUserFlow-id': Schema.String,
          '@odata.id': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityB2xUserFlowsB2xIdentityUserFlowIdUserFlowIdentityProvidersIdentityProviderBaseIdRef:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'b2xIdentityUserFlow-id': Schema.String,
            'identityProviderBase-id': Schema.String,
            '@id': Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityConditionalAccess: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'authenticationContextClassReferences',
                'namedLocations',
                'policies',
                'templates',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'authenticationContextClassReferences',
                'namedLocations',
                'policies',
                'templates',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphConditionalAccessRootSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityConditionalAccess: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchIdentityConditionalAccess: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphConditionalAccessRootSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphConditionalAccessRootSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityConditionalAccessAuthenticationContextClassReferences: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'id desc',
                'description',
                'description desc',
                'displayName',
                'displayName desc',
                'isAvailable',
                'isAvailable desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['id', 'description', 'displayName', 'isAvailable']),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        MicrosoftGraphAuthenticationContextClassReferenceCollectionResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityConditionalAccessAuthenticationContextClassReferences: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphAuthenticationContextClassReferenceSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAuthenticationContextClassReferenceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityConditionalAccessAuthenticationContextClassReferencesCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityConditionalAccessAuthenticationContextClassReferencesAuthenticationContextClassReferenceId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'authenticationContextClassReference-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals(['id', 'description', 'displayName', 'isAvailable']),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphAuthenticationContextClassReferenceSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityConditionalAccessAuthenticationContextClassReferencesAuthenticationContextClassReferenceId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({ 'authenticationContextClassReference-id': Schema.String }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityConditionalAccessAuthenticationContextClassReferencesAuthenticationContextClassReferenceId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'authenticationContextClassReference-id': Schema.String,
            body: MicrosoftGraphAuthenticationContextClassReferenceSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphAuthenticationContextClassReferenceSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityConditionalAccessNamedLocations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'id desc',
                'createdDateTime',
                'createdDateTime desc',
                'displayName',
                'displayName desc',
                'modifiedDateTime',
                'modifiedDateTime desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['id', 'createdDateTime', 'displayName', 'modifiedDateTime']),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphNamedLocationCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityConditionalAccessNamedLocations: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphNamedLocationSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphNamedLocationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityConditionalAccessNamedLocationsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityConditionalAccessNamedLocationsNamedLocationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'namedLocation-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['id', 'createdDateTime', 'displayName', 'modifiedDateTime']),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphNamedLocationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityConditionalAccessNamedLocationsNamedLocationId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'namedLocation-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIdentityConditionalAccessNamedLocationsNamedLocationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'namedLocation-id': Schema.String,
          body: MicrosoftGraphNamedLocationSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphNamedLocationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityConditionalAccessPolicies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(MicrosoftGraphConditionalAccessPolicyCollectionResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityConditionalAccessPolicies: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphConditionalAccessPolicySchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphConditionalAccessPolicySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityConditionalAccessPoliciesCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityConditionalAccessPoliciesConditionalAccessPolicyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'conditionalAccessPolicy-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphConditionalAccessPolicySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityConditionalAccessPoliciesConditionalAccessPolicyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ 'conditionalAccessPolicy-id': Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIdentityConditionalAccessPoliciesConditionalAccessPolicyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'conditionalAccessPolicy-id': Schema.String,
          body: MicrosoftGraphConditionalAccessPolicySchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphConditionalAccessPolicySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityConditionalAccessTemplates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['id', 'description', 'details', 'name', 'scenarios']),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(MicrosoftGraphConditionalAccessTemplateCollectionResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityConditionalAccessTemplatesCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityConditionalAccessTemplatesConditionalAccessTemplateId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'conditionalAccessTemplate-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['id', 'description', 'details', 'name', 'scenarios']),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphConditionalAccessTemplateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityIdentityProviders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['id', 'id desc', 'displayName', 'displayName desc']),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'displayName'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphIdentityProviderBaseCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityIdentityProviders: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphIdentityProviderBaseSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphIdentityProviderBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityIdentityProvidersCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityIdentityProvidersMicrosoftGraphAvailableProviderTypes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = BaseCollectionPaginationCountResponseSchema
          const M1 = Schema.Struct({
            value: Schema.optionalKey(Schema.Array(Schema.NullOr(Schema.String))),
          })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityIdentityProvidersIdentityProviderBaseId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'identityProviderBase-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'displayName'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphIdentityProviderBaseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityIdentityProvidersIdentityProviderBaseId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'identityProviderBase-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIdentityIdentityProvidersIdentityProviderBaseId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'identityProviderBase-id': Schema.String,
          body: MicrosoftGraphIdentityProviderBaseSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphIdentityProviderBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityUserFlowAttributes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'dataType',
                'description',
                'displayName',
                'userFlowAttributeType',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(MicrosoftGraphIdentityUserFlowAttributeCollectionResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityUserFlowAttributes: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphIdentityUserFlowAttributeSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphIdentityUserFlowAttributeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityUserFlowAttributesCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityUserFlowAttributesIdentityUserFlowAttributeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'identityUserFlowAttribute-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'dataType',
                'description',
                'displayName',
                'userFlowAttributeType',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphIdentityUserFlowAttributeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityUserFlowAttributesIdentityUserFlowAttributeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ 'identityUserFlowAttribute-id': Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIdentityUserFlowAttributesIdentityUserFlowAttributeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'identityUserFlowAttribute-id': Schema.String,
          body: MicrosoftGraphIdentityUserFlowAttributeSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphIdentityUserFlowAttributeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
