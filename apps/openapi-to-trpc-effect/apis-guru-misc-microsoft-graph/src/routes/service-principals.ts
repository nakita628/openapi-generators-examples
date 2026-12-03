import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  BaseCollectionPaginationCountResponseSchema,
  BaseDeltaFunctionResponseSchema,
  MicrosoftGraphAppRoleAssignmentCollectionResponseSchema,
  MicrosoftGraphAppRoleAssignmentSchema,
  MicrosoftGraphApplicationCollectionResponseSchema,
  MicrosoftGraphApplicationSchema,
  MicrosoftGraphClaimsMappingPolicyCollectionResponseSchema,
  MicrosoftGraphDelegatedPermissionClassificationCollectionResponseSchema,
  MicrosoftGraphDelegatedPermissionClassificationSchema,
  MicrosoftGraphDeviceCollectionResponseSchema,
  MicrosoftGraphDeviceSchema,
  MicrosoftGraphDirectoryObjectCollectionResponseSchema,
  MicrosoftGraphDirectoryObjectSchema,
  MicrosoftGraphEndpointCollectionResponseSchema,
  MicrosoftGraphEndpointSchema,
  MicrosoftGraphExtensionPropertySchema,
  MicrosoftGraphFederatedIdentityCredentialCollectionResponseSchema,
  MicrosoftGraphFederatedIdentityCredentialSchema,
  MicrosoftGraphGroupCollectionResponseSchema,
  MicrosoftGraphGroupSchema,
  MicrosoftGraphHomeRealmDiscoveryPolicyCollectionResponseSchema,
  MicrosoftGraphKeyCredentialSchema,
  MicrosoftGraphOAuth2PermissionGrantCollectionResponseSchema,
  MicrosoftGraphOAuth2PermissionGrantSchema,
  MicrosoftGraphOrgContactCollectionResponseSchema,
  MicrosoftGraphOrgContactSchema,
  MicrosoftGraphPasswordCredentialSchema,
  MicrosoftGraphSelfSignedCertificateSchema,
  MicrosoftGraphServicePrincipalCollectionResponseSchema,
  MicrosoftGraphServicePrincipalSchema,
  MicrosoftGraphTokenIssuancePolicyCollectionResponseSchema,
  MicrosoftGraphTokenIssuancePolicySchema,
  MicrosoftGraphTokenLifetimePolicyCollectionResponseSchema,
  MicrosoftGraphTokenLifetimePolicySchema,
  MicrosoftGraphUserCollectionResponseSchema,
  MicrosoftGraphUserSchema,
  StringCollectionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const servicePrincipalsRouter = t.router({
  getServicePrincipals: t.procedure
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
                'accountEnabled',
                'accountEnabled desc',
                'addIns',
                'addIns desc',
                'alternativeNames',
                'alternativeNames desc',
                'appDescription',
                'appDescription desc',
                'appDisplayName',
                'appDisplayName desc',
                'appId',
                'appId desc',
                'applicationTemplateId',
                'applicationTemplateId desc',
                'appOwnerOrganizationId',
                'appOwnerOrganizationId desc',
                'appRoleAssignmentRequired',
                'appRoleAssignmentRequired desc',
                'appRoles',
                'appRoles desc',
                'description',
                'description desc',
                'disabledByMicrosoftStatus',
                'disabledByMicrosoftStatus desc',
                'displayName',
                'displayName desc',
                'homepage',
                'homepage desc',
                'info',
                'info desc',
                'keyCredentials',
                'keyCredentials desc',
                'loginUrl',
                'loginUrl desc',
                'logoutUrl',
                'logoutUrl desc',
                'notes',
                'notes desc',
                'notificationEmailAddresses',
                'notificationEmailAddresses desc',
                'oauth2PermissionScopes',
                'oauth2PermissionScopes desc',
                'passwordCredentials',
                'passwordCredentials desc',
                'preferredSingleSignOnMode',
                'preferredSingleSignOnMode desc',
                'preferredTokenSigningKeyThumbprint',
                'preferredTokenSigningKeyThumbprint desc',
                'replyUrls',
                'replyUrls desc',
                'resourceSpecificApplicationPermissions',
                'resourceSpecificApplicationPermissions desc',
                'samlSingleSignOnSettings',
                'samlSingleSignOnSettings desc',
                'servicePrincipalNames',
                'servicePrincipalNames desc',
                'servicePrincipalType',
                'servicePrincipalType desc',
                'signInAudience',
                'signInAudience desc',
                'tags',
                'tags desc',
                'tokenEncryptionKeyId',
                'tokenEncryptionKeyId desc',
                'verifiedPublisher',
                'verifiedPublisher desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'deletedDateTime',
                'accountEnabled',
                'addIns',
                'alternativeNames',
                'appDescription',
                'appDisplayName',
                'appId',
                'applicationTemplateId',
                'appOwnerOrganizationId',
                'appRoleAssignmentRequired',
                'appRoles',
                'description',
                'disabledByMicrosoftStatus',
                'displayName',
                'homepage',
                'info',
                'keyCredentials',
                'loginUrl',
                'logoutUrl',
                'notes',
                'notificationEmailAddresses',
                'oauth2PermissionScopes',
                'passwordCredentials',
                'preferredSingleSignOnMode',
                'preferredTokenSigningKeyThumbprint',
                'replyUrls',
                'resourceSpecificApplicationPermissions',
                'samlSingleSignOnSettings',
                'servicePrincipalNames',
                'servicePrincipalType',
                'signInAudience',
                'tags',
                'tokenEncryptionKeyId',
                'verifiedPublisher',
                'appRoleAssignedTo',
                'appRoleAssignments',
                'claimsMappingPolicies',
                'createdObjects',
                'delegatedPermissionClassifications',
                'endpoints',
                'federatedIdentityCredentials',
                'homeRealmDiscoveryPolicies',
                'memberOf',
                'oauth2PermissionGrants',
                'ownedObjects',
                'owners',
                'tokenIssuancePolicies',
                'tokenLifetimePolicies',
                'transitiveMemberOf',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'appRoleAssignedTo',
                'appRoleAssignments',
                'claimsMappingPolicies',
                'createdObjects',
                'delegatedPermissionClassifications',
                'endpoints',
                'federatedIdentityCredentials',
                'homeRealmDiscoveryPolicies',
                'memberOf',
                'oauth2PermissionGrants',
                'ownedObjects',
                'owners',
                'tokenIssuancePolicies',
                'tokenLifetimePolicies',
                'transitiveMemberOf',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphServicePrincipalCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicePrincipals: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphServicePrincipalSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphServicePrincipalSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsCount: t.procedure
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
  getServicePrincipalsMicrosoftGraphDelta: t.procedure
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
                'accountEnabled',
                'addIns',
                'alternativeNames',
                'appDescription',
                'appDisplayName',
                'appId',
                'applicationTemplateId',
                'appOwnerOrganizationId',
                'appRoleAssignmentRequired',
                'appRoles',
                'description',
                'disabledByMicrosoftStatus',
                'displayName',
                'homepage',
                'info',
                'keyCredentials',
                'loginUrl',
                'logoutUrl',
                'notes',
                'notificationEmailAddresses',
                'oauth2PermissionScopes',
                'passwordCredentials',
                'preferredSingleSignOnMode',
                'preferredTokenSigningKeyThumbprint',
                'replyUrls',
                'resourceSpecificApplicationPermissions',
                'samlSingleSignOnSettings',
                'servicePrincipalNames',
                'servicePrincipalType',
                'signInAudience',
                'tags',
                'tokenEncryptionKeyId',
                'verifiedPublisher',
                'appRoleAssignedTo',
                'appRoleAssignments',
                'claimsMappingPolicies',
                'createdObjects',
                'delegatedPermissionClassifications',
                'endpoints',
                'federatedIdentityCredentials',
                'homeRealmDiscoveryPolicies',
                'memberOf',
                'oauth2PermissionGrants',
                'ownedObjects',
                'owners',
                'tokenIssuancePolicies',
                'tokenLifetimePolicies',
                'transitiveMemberOf',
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
                'accountEnabled',
                'accountEnabled desc',
                'addIns',
                'addIns desc',
                'alternativeNames',
                'alternativeNames desc',
                'appDescription',
                'appDescription desc',
                'appDisplayName',
                'appDisplayName desc',
                'appId',
                'appId desc',
                'applicationTemplateId',
                'applicationTemplateId desc',
                'appOwnerOrganizationId',
                'appOwnerOrganizationId desc',
                'appRoleAssignmentRequired',
                'appRoleAssignmentRequired desc',
                'appRoles',
                'appRoles desc',
                'description',
                'description desc',
                'disabledByMicrosoftStatus',
                'disabledByMicrosoftStatus desc',
                'displayName',
                'displayName desc',
                'homepage',
                'homepage desc',
                'info',
                'info desc',
                'keyCredentials',
                'keyCredentials desc',
                'loginUrl',
                'loginUrl desc',
                'logoutUrl',
                'logoutUrl desc',
                'notes',
                'notes desc',
                'notificationEmailAddresses',
                'notificationEmailAddresses desc',
                'oauth2PermissionScopes',
                'oauth2PermissionScopes desc',
                'passwordCredentials',
                'passwordCredentials desc',
                'preferredSingleSignOnMode',
                'preferredSingleSignOnMode desc',
                'preferredTokenSigningKeyThumbprint',
                'preferredTokenSigningKeyThumbprint desc',
                'replyUrls',
                'replyUrls desc',
                'resourceSpecificApplicationPermissions',
                'resourceSpecificApplicationPermissions desc',
                'samlSingleSignOnSettings',
                'samlSingleSignOnSettings desc',
                'servicePrincipalNames',
                'servicePrincipalNames desc',
                'servicePrincipalType',
                'servicePrincipalType desc',
                'signInAudience',
                'signInAudience desc',
                'tags',
                'tags desc',
                'tokenEncryptionKeyId',
                'tokenEncryptionKeyId desc',
                'verifiedPublisher',
                'verifiedPublisher desc',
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
                Schema.Union([
                  MicrosoftGraphServicePrincipalSchema,
                  Schema.NullOr(Schema.Struct({})),
                ]),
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
  postServicePrincipalsMicrosoftGraphGetAvailableExtensionProperties: t.procedure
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
  postServicePrincipalsMicrosoftGraphGetByIds: t.procedure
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
  postServicePrincipalsMicrosoftGraphValidateProperties: t.procedure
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
  getServicePrincipalsServicePrincipalId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'deletedDateTime',
                'accountEnabled',
                'addIns',
                'alternativeNames',
                'appDescription',
                'appDisplayName',
                'appId',
                'applicationTemplateId',
                'appOwnerOrganizationId',
                'appRoleAssignmentRequired',
                'appRoles',
                'description',
                'disabledByMicrosoftStatus',
                'displayName',
                'homepage',
                'info',
                'keyCredentials',
                'loginUrl',
                'logoutUrl',
                'notes',
                'notificationEmailAddresses',
                'oauth2PermissionScopes',
                'passwordCredentials',
                'preferredSingleSignOnMode',
                'preferredTokenSigningKeyThumbprint',
                'replyUrls',
                'resourceSpecificApplicationPermissions',
                'samlSingleSignOnSettings',
                'servicePrincipalNames',
                'servicePrincipalType',
                'signInAudience',
                'tags',
                'tokenEncryptionKeyId',
                'verifiedPublisher',
                'appRoleAssignedTo',
                'appRoleAssignments',
                'claimsMappingPolicies',
                'createdObjects',
                'delegatedPermissionClassifications',
                'endpoints',
                'federatedIdentityCredentials',
                'homeRealmDiscoveryPolicies',
                'memberOf',
                'oauth2PermissionGrants',
                'ownedObjects',
                'owners',
                'tokenIssuancePolicies',
                'tokenLifetimePolicies',
                'transitiveMemberOf',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'appRoleAssignedTo',
                'appRoleAssignments',
                'claimsMappingPolicies',
                'createdObjects',
                'delegatedPermissionClassifications',
                'endpoints',
                'federatedIdentityCredentials',
                'homeRealmDiscoveryPolicies',
                'memberOf',
                'oauth2PermissionGrants',
                'ownedObjects',
                'owners',
                'tokenIssuancePolicies',
                'tokenLifetimePolicies',
                'transitiveMemberOf',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphServicePrincipalSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicePrincipalsServicePrincipalId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'servicePrincipal-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchServicePrincipalsServicePrincipalId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
          body: MicrosoftGraphServicePrincipalSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphServicePrincipalSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdAppRoleAssignedTo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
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
                'appRoleId',
                'appRoleId desc',
                'createdDateTime',
                'createdDateTime desc',
                'principalDisplayName',
                'principalDisplayName desc',
                'principalId',
                'principalId desc',
                'principalType',
                'principalType desc',
                'resourceDisplayName',
                'resourceDisplayName desc',
                'resourceId',
                'resourceId desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'deletedDateTime',
                'appRoleId',
                'createdDateTime',
                'principalDisplayName',
                'principalId',
                'principalType',
                'resourceDisplayName',
                'resourceId',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAppRoleAssignmentCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicePrincipalsServicePrincipalIdAppRoleAssignedTo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
          body: MicrosoftGraphAppRoleAssignmentSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAppRoleAssignmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdAppRoleAssignedToCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdAppRoleAssignedToAppRoleAssignmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
          'appRoleAssignment-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'deletedDateTime',
                'appRoleId',
                'createdDateTime',
                'principalDisplayName',
                'principalId',
                'principalType',
                'resourceDisplayName',
                'resourceId',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAppRoleAssignmentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicePrincipalsServicePrincipalIdAppRoleAssignedToAppRoleAssignmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
          'appRoleAssignment-id': Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchServicePrincipalsServicePrincipalIdAppRoleAssignedToAppRoleAssignmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
          'appRoleAssignment-id': Schema.String,
          body: MicrosoftGraphAppRoleAssignmentSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAppRoleAssignmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdAppRoleAssignments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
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
                'appRoleId',
                'appRoleId desc',
                'createdDateTime',
                'createdDateTime desc',
                'principalDisplayName',
                'principalDisplayName desc',
                'principalId',
                'principalId desc',
                'principalType',
                'principalType desc',
                'resourceDisplayName',
                'resourceDisplayName desc',
                'resourceId',
                'resourceId desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'deletedDateTime',
                'appRoleId',
                'createdDateTime',
                'principalDisplayName',
                'principalId',
                'principalType',
                'resourceDisplayName',
                'resourceId',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAppRoleAssignmentCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicePrincipalsServicePrincipalIdAppRoleAssignments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
          body: MicrosoftGraphAppRoleAssignmentSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAppRoleAssignmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdAppRoleAssignmentsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdAppRoleAssignmentsAppRoleAssignmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
          'appRoleAssignment-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'deletedDateTime',
                'appRoleId',
                'createdDateTime',
                'principalDisplayName',
                'principalId',
                'principalType',
                'resourceDisplayName',
                'resourceId',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAppRoleAssignmentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicePrincipalsServicePrincipalIdAppRoleAssignmentsAppRoleAssignmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
          'appRoleAssignment-id': Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchServicePrincipalsServicePrincipalIdAppRoleAssignmentsAppRoleAssignmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
          'appRoleAssignment-id': Schema.String,
          body: MicrosoftGraphAppRoleAssignmentSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAppRoleAssignmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdClaimsMappingPolicies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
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
    .output(Schema.toStandardSchemaV1(MicrosoftGraphClaimsMappingPolicyCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdClaimsMappingPoliciesCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdClaimsMappingPoliciesRef: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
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
  postServicePrincipalsServicePrincipalIdClaimsMappingPoliciesRef: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
          '@odata.id': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicePrincipalsServicePrincipalIdClaimsMappingPoliciesClaimsMappingPolicyIdRef:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'servicePrincipal-id': Schema.String,
            'claimsMappingPolicy-id': Schema.String,
            '@id': Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getServicePrincipalsServicePrincipalIdCreatedObjects: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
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
  getServicePrincipalsServicePrincipalIdCreatedObjectsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdCreatedObjectsMicrosoftGraphServicePrincipal: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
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
  getServicePrincipalsServicePrincipalIdCreatedObjectsMicrosoftGraphServicePrincipalCount:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'servicePrincipal-id': Schema.String,
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getServicePrincipalsServicePrincipalIdCreatedObjectsDirectoryObjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
          'directoryObject-id': Schema.String,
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
  getServicePrincipalsServicePrincipalIdCreatedObjectsDirectoryObjectIdMicrosoftGraphServicePrincipal:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'servicePrincipal-id': Schema.String,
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
  getServicePrincipalsServicePrincipalIdDelegatedPermissionClassifications: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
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
                'classification',
                'classification desc',
                'permissionId',
                'permissionId desc',
                'permissionName',
                'permissionName desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['id', 'classification', 'permissionId', 'permissionName']),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        MicrosoftGraphDelegatedPermissionClassificationCollectionResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicePrincipalsServicePrincipalIdDelegatedPermissionClassifications: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
          body: MicrosoftGraphDelegatedPermissionClassificationSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDelegatedPermissionClassificationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdDelegatedPermissionClassificationsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdDelegatedPermissionClassificationsDelegatedPermissionClassificationId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'servicePrincipal-id': Schema.String,
            'delegatedPermissionClassification-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals(['id', 'classification', 'permissionId', 'permissionName']),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphDelegatedPermissionClassificationSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteServicePrincipalsServicePrincipalIdDelegatedPermissionClassificationsDelegatedPermissionClassificationId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'servicePrincipal-id': Schema.String,
            'delegatedPermissionClassification-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchServicePrincipalsServicePrincipalIdDelegatedPermissionClassificationsDelegatedPermissionClassificationId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'servicePrincipal-id': Schema.String,
            'delegatedPermissionClassification-id': Schema.String,
            body: MicrosoftGraphDelegatedPermissionClassificationSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphDelegatedPermissionClassificationSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getServicePrincipalsServicePrincipalIdEndpoints: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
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
                'capability',
                'capability desc',
                'providerId',
                'providerId desc',
                'providerName',
                'providerName desc',
                'providerResourceId',
                'providerResourceId desc',
                'uri',
                'uri desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'deletedDateTime',
                'capability',
                'providerId',
                'providerName',
                'providerResourceId',
                'uri',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEndpointCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicePrincipalsServicePrincipalIdEndpoints: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'servicePrincipal-id': Schema.String, body: MicrosoftGraphEndpointSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEndpointSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdEndpointsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdEndpointsEndpointId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
          'endpoint-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'deletedDateTime',
                'capability',
                'providerId',
                'providerName',
                'providerResourceId',
                'uri',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEndpointSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicePrincipalsServicePrincipalIdEndpointsEndpointId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'servicePrincipal-id': Schema.String, 'endpoint-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchServicePrincipalsServicePrincipalIdEndpointsEndpointId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
          'endpoint-id': Schema.String,
          body: MicrosoftGraphEndpointSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEndpointSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdFederatedIdentityCredentials: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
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
  postServicePrincipalsServicePrincipalIdFederatedIdentityCredentials: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
          body: MicrosoftGraphFederatedIdentityCredentialSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphFederatedIdentityCredentialSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdFederatedIdentityCredentialsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdFederatedIdentityCredentialsFederatedIdentityCredentialId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'servicePrincipal-id': Schema.String,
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
  deleteServicePrincipalsServicePrincipalIdFederatedIdentityCredentialsFederatedIdentityCredentialId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'servicePrincipal-id': Schema.String,
            'federatedIdentityCredential-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchServicePrincipalsServicePrincipalIdFederatedIdentityCredentialsFederatedIdentityCredentialId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'servicePrincipal-id': Schema.String,
            'federatedIdentityCredential-id': Schema.String,
            body: MicrosoftGraphFederatedIdentityCredentialSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphFederatedIdentityCredentialSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getServicePrincipalsServicePrincipalIdHomeRealmDiscoveryPolicies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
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
  getServicePrincipalsServicePrincipalIdHomeRealmDiscoveryPoliciesCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdHomeRealmDiscoveryPoliciesRef: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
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
  postServicePrincipalsServicePrincipalIdHomeRealmDiscoveryPoliciesRef: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
          '@odata.id': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicePrincipalsServicePrincipalIdHomeRealmDiscoveryPoliciesHomeRealmDiscoveryPolicyIdRef:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'servicePrincipal-id': Schema.String,
            'homeRealmDiscoveryPolicy-id': Schema.String,
            '@id': Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getServicePrincipalsServicePrincipalIdMemberOf: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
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
  getServicePrincipalsServicePrincipalIdMemberOfCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdMemberOfMicrosoftGraphApplication: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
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
    .output(Schema.toStandardSchemaV1(MicrosoftGraphApplicationCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdMemberOfMicrosoftGraphApplicationCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdMemberOfMicrosoftGraphDevice: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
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
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdMemberOfMicrosoftGraphDeviceCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdMemberOfMicrosoftGraphGroup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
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
    .output(Schema.toStandardSchemaV1(MicrosoftGraphGroupCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdMemberOfMicrosoftGraphGroupCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdMemberOfMicrosoftGraphOrgContact: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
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
    .output(Schema.toStandardSchemaV1(MicrosoftGraphOrgContactCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdMemberOfMicrosoftGraphOrgContactCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdMemberOfMicrosoftGraphServicePrincipal: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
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
  getServicePrincipalsServicePrincipalIdMemberOfMicrosoftGraphServicePrincipalCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdMemberOfMicrosoftGraphUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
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
  getServicePrincipalsServicePrincipalIdMemberOfMicrosoftGraphUserCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdMemberOfDirectoryObjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
          'directoryObject-id': Schema.String,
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
  getServicePrincipalsServicePrincipalIdMemberOfDirectoryObjectIdMicrosoftGraphApplication:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'servicePrincipal-id': Schema.String,
            'directoryObject-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'deletedDateTime'])).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphApplicationSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getServicePrincipalsServicePrincipalIdMemberOfDirectoryObjectIdMicrosoftGraphDevice: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
          'directoryObject-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'deletedDateTime'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdMemberOfDirectoryObjectIdMicrosoftGraphGroup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
          'directoryObject-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'deletedDateTime'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphGroupSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdMemberOfDirectoryObjectIdMicrosoftGraphOrgContact:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'servicePrincipal-id': Schema.String,
            'directoryObject-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'deletedDateTime'])).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphOrgContactSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getServicePrincipalsServicePrincipalIdMemberOfDirectoryObjectIdMicrosoftGraphServicePrincipal:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'servicePrincipal-id': Schema.String,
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
  getServicePrincipalsServicePrincipalIdMemberOfDirectoryObjectIdMicrosoftGraphUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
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
  postServicePrincipalsServicePrincipalIdMicrosoftGraphAddKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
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
  postServicePrincipalsServicePrincipalIdMicrosoftGraphAddPassword: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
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
  postServicePrincipalsServicePrincipalIdMicrosoftGraphAddTokenSigningCertificate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
          displayName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          endDateTime: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                Schema.isPattern(
                  /^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])T([01][0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]([.][0-9]{1,12})?(Z|[+-][0-9][0-9]:[0-9][0-9])$/,
                ),
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSelfSignedCertificateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicePrincipalsServicePrincipalIdMicrosoftGraphCheckMemberGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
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
  postServicePrincipalsServicePrincipalIdMicrosoftGraphCheckMemberObjects: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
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
  postServicePrincipalsServicePrincipalIdMicrosoftGraphGetMemberGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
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
  postServicePrincipalsServicePrincipalIdMicrosoftGraphGetMemberObjects: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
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
  postServicePrincipalsServicePrincipalIdMicrosoftGraphRemoveKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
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
  postServicePrincipalsServicePrincipalIdMicrosoftGraphRemovePassword: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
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
  postServicePrincipalsServicePrincipalIdMicrosoftGraphRestore: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'servicePrincipal-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([MicrosoftGraphDirectoryObjectSchema, Schema.NullOr(Schema.Struct({}))]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdOauth2PermissionGrants: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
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
                'consentType',
                'consentType desc',
                'principalId',
                'principalId desc',
                'resourceId',
                'resourceId desc',
                'scope',
                'scope desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'clientId',
                'consentType',
                'principalId',
                'resourceId',
                'scope',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphOAuth2PermissionGrantCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdOauth2PermissionGrantsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdOauth2PermissionGrantsOAuth2PermissionGrantId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
          'oAuth2PermissionGrant-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'clientId',
                'consentType',
                'principalId',
                'resourceId',
                'scope',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphOAuth2PermissionGrantSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdOwnedObjects: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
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
  getServicePrincipalsServicePrincipalIdOwnedObjectsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdOwnedObjectsMicrosoftGraphAppRoleAssignment: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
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
  getServicePrincipalsServicePrincipalIdOwnedObjectsMicrosoftGraphAppRoleAssignmentCount:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'servicePrincipal-id': Schema.String,
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getServicePrincipalsServicePrincipalIdOwnedObjectsMicrosoftGraphApplication: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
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
    .output(Schema.toStandardSchemaV1(MicrosoftGraphApplicationCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdOwnedObjectsMicrosoftGraphApplicationCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdOwnedObjectsMicrosoftGraphEndpoint: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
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
  getServicePrincipalsServicePrincipalIdOwnedObjectsMicrosoftGraphEndpointCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdOwnedObjectsMicrosoftGraphGroup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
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
    .output(Schema.toStandardSchemaV1(MicrosoftGraphGroupCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdOwnedObjectsMicrosoftGraphGroupCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdOwnedObjectsMicrosoftGraphServicePrincipal: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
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
  getServicePrincipalsServicePrincipalIdOwnedObjectsMicrosoftGraphServicePrincipalCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdOwnedObjectsDirectoryObjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
          'directoryObject-id': Schema.String,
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
  getServicePrincipalsServicePrincipalIdOwnedObjectsDirectoryObjectIdMicrosoftGraphAppRoleAssignment:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'servicePrincipal-id': Schema.String,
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
  getServicePrincipalsServicePrincipalIdOwnedObjectsDirectoryObjectIdMicrosoftGraphApplication:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'servicePrincipal-id': Schema.String,
            'directoryObject-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'deletedDateTime'])).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphApplicationSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getServicePrincipalsServicePrincipalIdOwnedObjectsDirectoryObjectIdMicrosoftGraphEndpoint:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'servicePrincipal-id': Schema.String,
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
  getServicePrincipalsServicePrincipalIdOwnedObjectsDirectoryObjectIdMicrosoftGraphGroup:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'servicePrincipal-id': Schema.String,
            'directoryObject-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'deletedDateTime'])).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphGroupSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getServicePrincipalsServicePrincipalIdOwnedObjectsDirectoryObjectIdMicrosoftGraphServicePrincipal:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'servicePrincipal-id': Schema.String,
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
  getServicePrincipalsServicePrincipalIdOwners: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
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
  getServicePrincipalsServicePrincipalIdOwnersCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdOwnersRef: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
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
  postServicePrincipalsServicePrincipalIdOwnersRef: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
          '@odata.id': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdOwnersMicrosoftGraphAppRoleAssignment: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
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
  getServicePrincipalsServicePrincipalIdOwnersMicrosoftGraphAppRoleAssignmentCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdOwnersMicrosoftGraphEndpoint: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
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
  getServicePrincipalsServicePrincipalIdOwnersMicrosoftGraphEndpointCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdOwnersMicrosoftGraphServicePrincipal: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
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
  getServicePrincipalsServicePrincipalIdOwnersMicrosoftGraphServicePrincipalCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdOwnersMicrosoftGraphUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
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
  getServicePrincipalsServicePrincipalIdOwnersMicrosoftGraphUserCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicePrincipalsServicePrincipalIdOwnersDirectoryObjectIdRef: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
          'directoryObject-id': Schema.String,
          '@id': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdOwnersDirectoryObjectIdMicrosoftGraphAppRoleAssignment:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'servicePrincipal-id': Schema.String,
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
  getServicePrincipalsServicePrincipalIdOwnersDirectoryObjectIdMicrosoftGraphEndpoint: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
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
  getServicePrincipalsServicePrincipalIdOwnersDirectoryObjectIdMicrosoftGraphServicePrincipal:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'servicePrincipal-id': Schema.String,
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
  getServicePrincipalsServicePrincipalIdOwnersDirectoryObjectIdMicrosoftGraphUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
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
  getServicePrincipalsServicePrincipalIdTokenIssuancePolicies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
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
  getServicePrincipalsServicePrincipalIdTokenIssuancePoliciesCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdTokenIssuancePoliciesTokenIssuancePolicyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
          'tokenIssuancePolicy-id': Schema.String,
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
    .output(Schema.toStandardSchemaV1(MicrosoftGraphTokenIssuancePolicySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdTokenLifetimePolicies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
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
  getServicePrincipalsServicePrincipalIdTokenLifetimePoliciesCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdTokenLifetimePoliciesTokenLifetimePolicyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
          'tokenLifetimePolicy-id': Schema.String,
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
    .output(Schema.toStandardSchemaV1(MicrosoftGraphTokenLifetimePolicySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdTransitiveMemberOf: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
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
  getServicePrincipalsServicePrincipalIdTransitiveMemberOfCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdTransitiveMemberOfMicrosoftGraphApplication: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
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
    .output(Schema.toStandardSchemaV1(MicrosoftGraphApplicationCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdTransitiveMemberOfMicrosoftGraphApplicationCount:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'servicePrincipal-id': Schema.String,
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getServicePrincipalsServicePrincipalIdTransitiveMemberOfMicrosoftGraphDevice: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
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
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdTransitiveMemberOfMicrosoftGraphDeviceCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdTransitiveMemberOfMicrosoftGraphGroup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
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
    .output(Schema.toStandardSchemaV1(MicrosoftGraphGroupCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdTransitiveMemberOfMicrosoftGraphGroupCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdTransitiveMemberOfMicrosoftGraphOrgContact: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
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
    .output(Schema.toStandardSchemaV1(MicrosoftGraphOrgContactCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdTransitiveMemberOfMicrosoftGraphOrgContactCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdTransitiveMemberOfMicrosoftGraphServicePrincipal:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'servicePrincipal-id': Schema.String,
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
  getServicePrincipalsServicePrincipalIdTransitiveMemberOfMicrosoftGraphServicePrincipalCount:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'servicePrincipal-id': Schema.String,
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getServicePrincipalsServicePrincipalIdTransitiveMemberOfMicrosoftGraphUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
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
  getServicePrincipalsServicePrincipalIdTransitiveMemberOfMicrosoftGraphUserCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdTransitiveMemberOfDirectoryObjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipal-id': Schema.String,
          'directoryObject-id': Schema.String,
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
  getServicePrincipalsServicePrincipalIdTransitiveMemberOfDirectoryObjectIdMicrosoftGraphApplication:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'servicePrincipal-id': Schema.String,
            'directoryObject-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'deletedDateTime'])).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphApplicationSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getServicePrincipalsServicePrincipalIdTransitiveMemberOfDirectoryObjectIdMicrosoftGraphDevice:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'servicePrincipal-id': Schema.String,
            'directoryObject-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'deletedDateTime'])).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getServicePrincipalsServicePrincipalIdTransitiveMemberOfDirectoryObjectIdMicrosoftGraphGroup:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'servicePrincipal-id': Schema.String,
            'directoryObject-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'deletedDateTime'])).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphGroupSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getServicePrincipalsServicePrincipalIdTransitiveMemberOfDirectoryObjectIdMicrosoftGraphOrgContact:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'servicePrincipal-id': Schema.String,
            'directoryObject-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'deletedDateTime'])).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphOrgContactSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getServicePrincipalsServicePrincipalIdTransitiveMemberOfDirectoryObjectIdMicrosoftGraphServicePrincipal:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'servicePrincipal-id': Schema.String,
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
  getServicePrincipalsServicePrincipalIdTransitiveMemberOfDirectoryObjectIdMicrosoftGraphUser:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'servicePrincipal-id': Schema.String,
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
})
