import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  BaseCollectionPaginationCountResponseSchema,
  BaseDeltaFunctionResponseSchema,
  MicrosoftGraphAppRoleAssignmentCollectionResponseSchema,
  MicrosoftGraphAppRoleAssignmentSchema,
  MicrosoftGraphApplicationCollectionResponseSchema,
  MicrosoftGraphApplicationSchema,
  MicrosoftGraphDirectoryObjectCollectionResponseSchema,
  MicrosoftGraphDirectoryObjectSchema,
  MicrosoftGraphEndpointCollectionResponseSchema,
  MicrosoftGraphEndpointSchema,
  MicrosoftGraphExtensionPropertyCollectionResponseSchema,
  MicrosoftGraphExtensionPropertySchema,
  MicrosoftGraphFederatedIdentityCredentialCollectionResponseSchema,
  MicrosoftGraphFederatedIdentityCredentialSchema,
  MicrosoftGraphHomeRealmDiscoveryPolicyCollectionResponseSchema,
  MicrosoftGraphHomeRealmDiscoveryPolicySchema,
  MicrosoftGraphKeyCredentialSchema,
  MicrosoftGraphPasswordCredentialSchema,
  MicrosoftGraphServicePrincipalCollectionResponseSchema,
  MicrosoftGraphServicePrincipalSchema,
  MicrosoftGraphTokenIssuancePolicyCollectionResponseSchema,
  MicrosoftGraphTokenLifetimePolicyCollectionResponseSchema,
  MicrosoftGraphUserCollectionResponseSchema,
  MicrosoftGraphUserSchema,
  StringCollectionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const applicationsRouter = t.router({
  getApplications: t.procedure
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
                'deletedDateTime',
                'deletedDateTime desc',
                'addIns',
                'addIns desc',
                'api',
                'api desc',
                'appId',
                'appId desc',
                'applicationTemplateId',
                'applicationTemplateId desc',
                'appRoles',
                'appRoles desc',
                'certification',
                'certification desc',
                'createdDateTime',
                'createdDateTime desc',
                'defaultRedirectUri',
                'defaultRedirectUri desc',
                'description',
                'description desc',
                'disabledByMicrosoftStatus',
                'disabledByMicrosoftStatus desc',
                'displayName',
                'displayName desc',
                'groupMembershipClaims',
                'groupMembershipClaims desc',
                'identifierUris',
                'identifierUris desc',
                'info',
                'info desc',
                'isDeviceOnlyAuthSupported',
                'isDeviceOnlyAuthSupported desc',
                'isFallbackPublicClient',
                'isFallbackPublicClient desc',
                'keyCredentials',
                'keyCredentials desc',
                'logo',
                'logo desc',
                'notes',
                'notes desc',
                'oauth2RequirePostResponse',
                'oauth2RequirePostResponse desc',
                'optionalClaims',
                'optionalClaims desc',
                'parentalControlSettings',
                'parentalControlSettings desc',
                'passwordCredentials',
                'passwordCredentials desc',
                'publicClient',
                'publicClient desc',
                'publisherDomain',
                'publisherDomain desc',
                'requestSignatureVerification',
                'requestSignatureVerification desc',
                'requiredResourceAccess',
                'requiredResourceAccess desc',
                'samlMetadataUrl',
                'samlMetadataUrl desc',
                'serviceManagementReference',
                'serviceManagementReference desc',
                'signInAudience',
                'signInAudience desc',
                'spa',
                'spa desc',
                'tags',
                'tags desc',
                'tokenEncryptionKeyId',
                'tokenEncryptionKeyId desc',
                'verifiedPublisher',
                'verifiedPublisher desc',
                'web',
                'web desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'deletedDateTime',
                'addIns',
                'api',
                'appId',
                'applicationTemplateId',
                'appRoles',
                'certification',
                'createdDateTime',
                'defaultRedirectUri',
                'description',
                'disabledByMicrosoftStatus',
                'displayName',
                'groupMembershipClaims',
                'identifierUris',
                'info',
                'isDeviceOnlyAuthSupported',
                'isFallbackPublicClient',
                'keyCredentials',
                'logo',
                'notes',
                'oauth2RequirePostResponse',
                'optionalClaims',
                'parentalControlSettings',
                'passwordCredentials',
                'publicClient',
                'publisherDomain',
                'requestSignatureVerification',
                'requiredResourceAccess',
                'samlMetadataUrl',
                'serviceManagementReference',
                'signInAudience',
                'spa',
                'tags',
                'tokenEncryptionKeyId',
                'verifiedPublisher',
                'web',
                'createdOnBehalfOf',
                'extensionProperties',
                'federatedIdentityCredentials',
                'homeRealmDiscoveryPolicies',
                'owners',
                'tokenIssuancePolicies',
                'tokenLifetimePolicies',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'createdOnBehalfOf',
                'extensionProperties',
                'federatedIdentityCredentials',
                'homeRealmDiscoveryPolicies',
                'owners',
                'tokenIssuancePolicies',
                'tokenLifetimePolicies',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphApplicationCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplications: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphApplicationSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphApplicationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsCount: t.procedure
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
  getApplicationsMicrosoftGraphDelta: t.procedure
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
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'deletedDateTime',
                'addIns',
                'api',
                'appId',
                'applicationTemplateId',
                'appRoles',
                'certification',
                'createdDateTime',
                'defaultRedirectUri',
                'description',
                'disabledByMicrosoftStatus',
                'displayName',
                'groupMembershipClaims',
                'identifierUris',
                'info',
                'isDeviceOnlyAuthSupported',
                'isFallbackPublicClient',
                'keyCredentials',
                'logo',
                'notes',
                'oauth2RequirePostResponse',
                'optionalClaims',
                'parentalControlSettings',
                'passwordCredentials',
                'publicClient',
                'publisherDomain',
                'requestSignatureVerification',
                'requiredResourceAccess',
                'samlMetadataUrl',
                'serviceManagementReference',
                'signInAudience',
                'spa',
                'tags',
                'tokenEncryptionKeyId',
                'verifiedPublisher',
                'web',
                'createdOnBehalfOf',
                'extensionProperties',
                'federatedIdentityCredentials',
                'homeRealmDiscoveryPolicies',
                'owners',
                'tokenIssuancePolicies',
                'tokenLifetimePolicies',
              ]),
            ).check(Schema.isUnique()),
          ),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'id desc',
                'deletedDateTime',
                'deletedDateTime desc',
                'addIns',
                'addIns desc',
                'api',
                'api desc',
                'appId',
                'appId desc',
                'applicationTemplateId',
                'applicationTemplateId desc',
                'appRoles',
                'appRoles desc',
                'certification',
                'certification desc',
                'createdDateTime',
                'createdDateTime desc',
                'defaultRedirectUri',
                'defaultRedirectUri desc',
                'description',
                'description desc',
                'disabledByMicrosoftStatus',
                'disabledByMicrosoftStatus desc',
                'displayName',
                'displayName desc',
                'groupMembershipClaims',
                'groupMembershipClaims desc',
                'identifierUris',
                'identifierUris desc',
                'info',
                'info desc',
                'isDeviceOnlyAuthSupported',
                'isDeviceOnlyAuthSupported desc',
                'isFallbackPublicClient',
                'isFallbackPublicClient desc',
                'keyCredentials',
                'keyCredentials desc',
                'logo',
                'logo desc',
                'notes',
                'notes desc',
                'oauth2RequirePostResponse',
                'oauth2RequirePostResponse desc',
                'optionalClaims',
                'optionalClaims desc',
                'parentalControlSettings',
                'parentalControlSettings desc',
                'passwordCredentials',
                'passwordCredentials desc',
                'publicClient',
                'publicClient desc',
                'publisherDomain',
                'publisherDomain desc',
                'requestSignatureVerification',
                'requestSignatureVerification desc',
                'requiredResourceAccess',
                'requiredResourceAccess desc',
                'samlMetadataUrl',
                'samlMetadataUrl desc',
                'serviceManagementReference',
                'serviceManagementReference desc',
                'signInAudience',
                'signInAudience desc',
                'spa',
                'spa desc',
                'tags',
                'tags desc',
                'tokenEncryptionKeyId',
                'tokenEncryptionKeyId desc',
                'verifiedPublisher',
                'verifiedPublisher desc',
                'web',
                'web desc',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = BaseDeltaFunctionResponseSchema
          const M1 = Schema.Struct({
            value: Schema.optionalKey(
              Schema.Array(
                Schema.Union([MicrosoftGraphApplicationSchema, Schema.NullOr(Schema.Struct({}))]),
              ),
            ),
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
  postApplicationsMicrosoftGraphGetAvailableExtensionProperties: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          isSyncedFromOnPremises: Schema.NullOr(Schema.Boolean).pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = BaseCollectionPaginationCountResponseSchema
          const M1 = Schema.Struct({
            value: Schema.optionalKey(Schema.Array(MicrosoftGraphExtensionPropertySchema)),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplicationsMicrosoftGraphGetByIds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.optionalKey(Schema.Array(Schema.String)),
          types: Schema.optionalKey(Schema.Array(Schema.NullOr(Schema.String))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = BaseCollectionPaginationCountResponseSchema
          const M1 = Schema.Struct({
            value: Schema.optionalKey(Schema.Array(MicrosoftGraphDirectoryObjectSchema)),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplicationsMicrosoftGraphValidateProperties: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          displayName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          entityType: Schema.optionalKey(Schema.NullOr(Schema.String)),
          mailNickname: Schema.optionalKey(Schema.NullOr(Schema.String)),
          onBehalfOfUserId: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isUUID(),
                Schema.isPattern(
                  /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/,
                ),
              ),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'application-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'deletedDateTime',
                'addIns',
                'api',
                'appId',
                'applicationTemplateId',
                'appRoles',
                'certification',
                'createdDateTime',
                'defaultRedirectUri',
                'description',
                'disabledByMicrosoftStatus',
                'displayName',
                'groupMembershipClaims',
                'identifierUris',
                'info',
                'isDeviceOnlyAuthSupported',
                'isFallbackPublicClient',
                'keyCredentials',
                'logo',
                'notes',
                'oauth2RequirePostResponse',
                'optionalClaims',
                'parentalControlSettings',
                'passwordCredentials',
                'publicClient',
                'publisherDomain',
                'requestSignatureVerification',
                'requiredResourceAccess',
                'samlMetadataUrl',
                'serviceManagementReference',
                'signInAudience',
                'spa',
                'tags',
                'tokenEncryptionKeyId',
                'verifiedPublisher',
                'web',
                'createdOnBehalfOf',
                'extensionProperties',
                'federatedIdentityCredentials',
                'homeRealmDiscoveryPolicies',
                'owners',
                'tokenIssuancePolicies',
                'tokenLifetimePolicies',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'createdOnBehalfOf',
                'extensionProperties',
                'federatedIdentityCredentials',
                'homeRealmDiscoveryPolicies',
                'owners',
                'tokenIssuancePolicies',
                'tokenLifetimePolicies',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphApplicationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApplicationsApplicationId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'application-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApplicationsApplicationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'application-id': Schema.String, body: MicrosoftGraphApplicationSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphApplicationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdCreatedOnBehalfOf: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'application-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'deletedDateTime'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDirectoryObjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdExtensionProperties: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'application-id': Schema.String,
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
                'deletedDateTime',
                'deletedDateTime desc',
                'appDisplayName',
                'appDisplayName desc',
                'dataType',
                'dataType desc',
                'isSyncedFromOnPremises',
                'isSyncedFromOnPremises desc',
                'name',
                'name desc',
                'targetObjects',
                'targetObjects desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'deletedDateTime',
                'appDisplayName',
                'dataType',
                'isSyncedFromOnPremises',
                'name',
                'targetObjects',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphExtensionPropertyCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplicationsApplicationIdExtensionProperties: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'application-id': Schema.String,
          body: MicrosoftGraphExtensionPropertySchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphExtensionPropertySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdExtensionPropertiesCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'application-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdExtensionPropertiesExtensionPropertyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'application-id': Schema.String,
          'extensionProperty-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'deletedDateTime',
                'appDisplayName',
                'dataType',
                'isSyncedFromOnPremises',
                'name',
                'targetObjects',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphExtensionPropertySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApplicationsApplicationIdExtensionPropertiesExtensionPropertyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'application-id': Schema.String, 'extensionProperty-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApplicationsApplicationIdExtensionPropertiesExtensionPropertyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'application-id': Schema.String,
          'extensionProperty-id': Schema.String,
          body: MicrosoftGraphExtensionPropertySchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphExtensionPropertySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdFederatedIdentityCredentials: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'application-id': Schema.String,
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
                'audiences',
                'audiences desc',
                'description',
                'description desc',
                'issuer',
                'issuer desc',
                'name',
                'name desc',
                'subject',
                'subject desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['id', 'audiences', 'description', 'issuer', 'name', 'subject']),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(MicrosoftGraphFederatedIdentityCredentialCollectionResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplicationsApplicationIdFederatedIdentityCredentials: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'application-id': Schema.String,
          body: MicrosoftGraphFederatedIdentityCredentialSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphFederatedIdentityCredentialSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdFederatedIdentityCredentialsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'application-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdFederatedIdentityCredentialsFederatedIdentityCredentialId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'application-id': Schema.String,
          'federatedIdentityCredential-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['id', 'audiences', 'description', 'issuer', 'name', 'subject']),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphFederatedIdentityCredentialSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApplicationsApplicationIdFederatedIdentityCredentialsFederatedIdentityCredentialId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'application-id': Schema.String,
            'federatedIdentityCredential-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchApplicationsApplicationIdFederatedIdentityCredentialsFederatedIdentityCredentialId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'application-id': Schema.String,
            'federatedIdentityCredential-id': Schema.String,
            body: MicrosoftGraphFederatedIdentityCredentialSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphFederatedIdentityCredentialSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApplicationsApplicationIdHomeRealmDiscoveryPolicies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'application-id': Schema.String,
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
                'deletedDateTime',
                'deletedDateTime desc',
                'description',
                'description desc',
                'displayName',
                'displayName desc',
                'definition',
                'definition desc',
                'isOrganizationDefault',
                'isOrganizationDefault desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'deletedDateTime',
                'description',
                'displayName',
                'definition',
                'isOrganizationDefault',
                'appliesTo',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'appliesTo'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(MicrosoftGraphHomeRealmDiscoveryPolicyCollectionResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdHomeRealmDiscoveryPoliciesCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'application-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdHomeRealmDiscoveryPoliciesHomeRealmDiscoveryPolicyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'application-id': Schema.String,
          'homeRealmDiscoveryPolicy-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'deletedDateTime',
                'description',
                'displayName',
                'definition',
                'isOrganizationDefault',
                'appliesTo',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'appliesTo'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphHomeRealmDiscoveryPolicySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdLogo: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'application-id': Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApplicationsApplicationIdLogo: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'application-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplicationsApplicationIdMicrosoftGraphAddKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'application-id': Schema.String,
          keyCredential: Schema.optionalKey(MicrosoftGraphKeyCredentialSchema),
          passwordCredential: Schema.optionalKey(
            Schema.Union([
              MicrosoftGraphPasswordCredentialSchema,
              Schema.NullOr(Schema.Struct({})),
            ]),
          ),
          proof: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphKeyCredentialSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplicationsApplicationIdMicrosoftGraphAddPassword: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'application-id': Schema.String,
          passwordCredential: Schema.optionalKey(
            Schema.Union([
              MicrosoftGraphPasswordCredentialSchema,
              Schema.NullOr(Schema.Struct({})),
            ]),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPasswordCredentialSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplicationsApplicationIdMicrosoftGraphCheckMemberGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'application-id': Schema.String,
          groupIds: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = BaseCollectionPaginationCountResponseSchema
          const M1 = Schema.Struct({ value: Schema.optionalKey(Schema.Array(Schema.String)) })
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplicationsApplicationIdMicrosoftGraphCheckMemberObjects: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'application-id': Schema.String,
          ids: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = BaseCollectionPaginationCountResponseSchema
          const M1 = Schema.Struct({ value: Schema.optionalKey(Schema.Array(Schema.String)) })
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplicationsApplicationIdMicrosoftGraphGetMemberGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'application-id': Schema.String,
          securityEnabledOnly: Schema.NullOr(Schema.Boolean).pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = BaseCollectionPaginationCountResponseSchema
          const M1 = Schema.Struct({ value: Schema.optionalKey(Schema.Array(Schema.String)) })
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplicationsApplicationIdMicrosoftGraphGetMemberObjects: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'application-id': Schema.String,
          securityEnabledOnly: Schema.NullOr(Schema.Boolean).pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = BaseCollectionPaginationCountResponseSchema
          const M1 = Schema.Struct({ value: Schema.optionalKey(Schema.Array(Schema.String)) })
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplicationsApplicationIdMicrosoftGraphRemoveKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'application-id': Schema.String,
          keyId: Schema.optionalKey(
            Schema.String.check(
              Schema.isUUID(),
              Schema.isPattern(
                /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/,
              ),
            ),
          ),
          proof: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplicationsApplicationIdMicrosoftGraphRemovePassword: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'application-id': Schema.String,
          keyId: Schema.optionalKey(
            Schema.String.check(
              Schema.isUUID(),
              Schema.isPattern(
                /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/,
              ),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplicationsApplicationIdMicrosoftGraphRestore: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'application-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([MicrosoftGraphDirectoryObjectSchema, Schema.NullOr(Schema.Struct({}))]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplicationsApplicationIdMicrosoftGraphSetVerifiedPublisher: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'application-id': Schema.String,
          verifiedPublisherId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplicationsApplicationIdMicrosoftGraphUnsetVerifiedPublisher: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'application-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdOwners: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'application-id': Schema.String,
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
              Schema.Literals(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc']),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'deletedDateTime'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDirectoryObjectCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdOwnersCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'application-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdOwnersRef: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'application-id': Schema.String,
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
              Schema.Literals(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc']),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StringCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplicationsApplicationIdOwnersRef: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'application-id': Schema.String,
          '@odata.id': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdOwnersMicrosoftGraphAppRoleAssignment: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'application-id': Schema.String,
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
              Schema.Literals(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc']),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'deletedDateTime'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAppRoleAssignmentCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdOwnersMicrosoftGraphAppRoleAssignmentCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'application-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdOwnersMicrosoftGraphEndpoint: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'application-id': Schema.String,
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
              Schema.Literals(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc']),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'deletedDateTime'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEndpointCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdOwnersMicrosoftGraphEndpointCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'application-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdOwnersMicrosoftGraphServicePrincipal: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'application-id': Schema.String,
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
              Schema.Literals(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc']),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'deletedDateTime'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphServicePrincipalCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdOwnersMicrosoftGraphServicePrincipalCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'application-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdOwnersMicrosoftGraphUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'application-id': Schema.String,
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
              Schema.Literals(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc']),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'deletedDateTime'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphUserCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdOwnersMicrosoftGraphUserCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'application-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApplicationsApplicationIdOwnersDirectoryObjectIdRef: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'application-id': Schema.String,
          'directoryObject-id': Schema.String,
          '@id': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdOwnersDirectoryObjectIdMicrosoftGraphAppRoleAssignment: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'application-id': Schema.String,
          'directoryObject-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'deletedDateTime'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAppRoleAssignmentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdOwnersDirectoryObjectIdMicrosoftGraphEndpoint: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'application-id': Schema.String,
          'directoryObject-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'deletedDateTime'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEndpointSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdOwnersDirectoryObjectIdMicrosoftGraphServicePrincipal: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'application-id': Schema.String,
          'directoryObject-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'deletedDateTime'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphServicePrincipalSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdOwnersDirectoryObjectIdMicrosoftGraphUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'application-id': Schema.String,
          'directoryObject-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'deletedDateTime'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphUserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdTokenIssuancePolicies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'application-id': Schema.String,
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
                'deletedDateTime',
                'deletedDateTime desc',
                'description',
                'description desc',
                'displayName',
                'displayName desc',
                'definition',
                'definition desc',
                'isOrganizationDefault',
                'isOrganizationDefault desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'deletedDateTime',
                'description',
                'displayName',
                'definition',
                'isOrganizationDefault',
                'appliesTo',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'appliesTo'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphTokenIssuancePolicyCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdTokenIssuancePoliciesCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'application-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdTokenIssuancePoliciesRef: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'application-id': Schema.String,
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
                'deletedDateTime',
                'deletedDateTime desc',
                'description',
                'description desc',
                'displayName',
                'displayName desc',
                'definition',
                'definition desc',
                'isOrganizationDefault',
                'isOrganizationDefault desc',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StringCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplicationsApplicationIdTokenIssuancePoliciesRef: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'application-id': Schema.String,
          '@odata.id': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApplicationsApplicationIdTokenIssuancePoliciesTokenIssuancePolicyIdRef: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'application-id': Schema.String,
          'tokenIssuancePolicy-id': Schema.String,
          '@id': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdTokenLifetimePolicies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'application-id': Schema.String,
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
                'deletedDateTime',
                'deletedDateTime desc',
                'description',
                'description desc',
                'displayName',
                'displayName desc',
                'definition',
                'definition desc',
                'isOrganizationDefault',
                'isOrganizationDefault desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'deletedDateTime',
                'description',
                'displayName',
                'definition',
                'isOrganizationDefault',
                'appliesTo',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'appliesTo'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphTokenLifetimePolicyCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdTokenLifetimePoliciesCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'application-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdTokenLifetimePoliciesRef: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'application-id': Schema.String,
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
                'deletedDateTime',
                'deletedDateTime desc',
                'description',
                'description desc',
                'displayName',
                'displayName desc',
                'definition',
                'definition desc',
                'isOrganizationDefault',
                'isOrganizationDefault desc',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StringCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplicationsApplicationIdTokenLifetimePoliciesRef: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'application-id': Schema.String,
          '@odata.id': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApplicationsApplicationIdTokenLifetimePoliciesTokenLifetimePolicyIdRef: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'application-id': Schema.String,
          'tokenLifetimePolicy-id': Schema.String,
          '@id': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
