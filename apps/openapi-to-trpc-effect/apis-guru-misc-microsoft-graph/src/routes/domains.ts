import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  MicrosoftGraphDirectoryObjectCollectionResponseSchema,
  MicrosoftGraphDirectoryObjectSchema,
  MicrosoftGraphDomainCollectionResponseSchema,
  MicrosoftGraphDomainDnsRecordCollectionResponseSchema,
  MicrosoftGraphDomainDnsRecordSchema,
  MicrosoftGraphDomainSchema,
  MicrosoftGraphInternalDomainFederationCollectionResponseSchema,
  MicrosoftGraphInternalDomainFederationSchema,
} from '../components'

const t = initTRPC.create()

export const domainsRouter = t.router({
  getDomains: t.procedure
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
                'authenticationType',
                'authenticationType desc',
                'availabilityStatus',
                'availabilityStatus desc',
                'isAdminManaged',
                'isAdminManaged desc',
                'isDefault',
                'isDefault desc',
                'isInitial',
                'isInitial desc',
                'isRoot',
                'isRoot desc',
                'isVerified',
                'isVerified desc',
                'manufacturer',
                'manufacturer desc',
                'model',
                'model desc',
                'passwordNotificationWindowInDays',
                'passwordNotificationWindowInDays desc',
                'passwordValidityPeriodInDays',
                'passwordValidityPeriodInDays desc',
                'state',
                'state desc',
                'supportedServices',
                'supportedServices desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'authenticationType',
                'availabilityStatus',
                'isAdminManaged',
                'isDefault',
                'isInitial',
                'isRoot',
                'isVerified',
                'manufacturer',
                'model',
                'passwordNotificationWindowInDays',
                'passwordValidityPeriodInDays',
                'state',
                'supportedServices',
                'domainNameReferences',
                'federationConfiguration',
                'serviceConfigurationRecords',
                'verificationDnsRecords',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'domainNameReferences',
                'federationConfiguration',
                'serviceConfigurationRecords',
                'verificationDnsRecords',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDomainCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDomains: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphDomainSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDomainSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsCount: t.procedure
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
  getDomainsDomainId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'domain-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'authenticationType',
                'availabilityStatus',
                'isAdminManaged',
                'isDefault',
                'isInitial',
                'isRoot',
                'isVerified',
                'manufacturer',
                'model',
                'passwordNotificationWindowInDays',
                'passwordValidityPeriodInDays',
                'state',
                'supportedServices',
                'domainNameReferences',
                'federationConfiguration',
                'serviceConfigurationRecords',
                'verificationDnsRecords',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'domainNameReferences',
                'federationConfiguration',
                'serviceConfigurationRecords',
                'verificationDnsRecords',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDomainSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDomainsDomainId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'domain-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDomainsDomainId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'domain-id': Schema.String, body: MicrosoftGraphDomainSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDomainSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsDomainIdDomainNameReferences: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'domain-id': Schema.String,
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
  getDomainsDomainIdDomainNameReferencesCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'domain-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsDomainIdDomainNameReferencesDirectoryObjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'domain-id': Schema.String,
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
  getDomainsDomainIdFederationConfiguration: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'domain-id': Schema.String,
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
                'issuerUri',
                'issuerUri desc',
                'metadataExchangeUri',
                'metadataExchangeUri desc',
                'passiveSignInUri',
                'passiveSignInUri desc',
                'preferredAuthenticationProtocol',
                'preferredAuthenticationProtocol desc',
                'signingCertificate',
                'signingCertificate desc',
                'activeSignInUri',
                'activeSignInUri desc',
                'federatedIdpMfaBehavior',
                'federatedIdpMfaBehavior desc',
                'isSignedAuthenticationRequestRequired',
                'isSignedAuthenticationRequestRequired desc',
                'nextSigningCertificate',
                'nextSigningCertificate desc',
                'promptLoginBehavior',
                'promptLoginBehavior desc',
                'signingCertificateUpdateStatus',
                'signingCertificateUpdateStatus desc',
                'signOutUri',
                'signOutUri desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'displayName',
                'issuerUri',
                'metadataExchangeUri',
                'passiveSignInUri',
                'preferredAuthenticationProtocol',
                'signingCertificate',
                'activeSignInUri',
                'federatedIdpMfaBehavior',
                'isSignedAuthenticationRequestRequired',
                'nextSigningCertificate',
                'promptLoginBehavior',
                'signingCertificateUpdateStatus',
                'signOutUri',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(MicrosoftGraphInternalDomainFederationCollectionResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDomainsDomainIdFederationConfiguration: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'domain-id': Schema.String,
          body: MicrosoftGraphInternalDomainFederationSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphInternalDomainFederationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsDomainIdFederationConfigurationCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'domain-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsDomainIdFederationConfigurationInternalDomainFederationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'domain-id': Schema.String,
          'internalDomainFederation-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'displayName',
                'issuerUri',
                'metadataExchangeUri',
                'passiveSignInUri',
                'preferredAuthenticationProtocol',
                'signingCertificate',
                'activeSignInUri',
                'federatedIdpMfaBehavior',
                'isSignedAuthenticationRequestRequired',
                'nextSigningCertificate',
                'promptLoginBehavior',
                'signingCertificateUpdateStatus',
                'signOutUri',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphInternalDomainFederationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDomainsDomainIdFederationConfigurationInternalDomainFederationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'domain-id': Schema.String, 'internalDomainFederation-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDomainsDomainIdFederationConfigurationInternalDomainFederationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'domain-id': Schema.String,
          'internalDomainFederation-id': Schema.String,
          body: MicrosoftGraphInternalDomainFederationSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphInternalDomainFederationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDomainsDomainIdMicrosoftGraphForceDelete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'domain-id': Schema.String,
          disableUserAccounts: Schema.NullOr(Schema.Boolean).pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDomainsDomainIdMicrosoftGraphPromote: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'domain-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          value: Schema.NullOr(Schema.Boolean).pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDomainsDomainIdMicrosoftGraphVerify: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'domain-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([MicrosoftGraphDomainSchema, Schema.NullOr(Schema.Struct({}))]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsDomainIdServiceConfigurationRecords: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'domain-id': Schema.String,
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
                'isOptional',
                'isOptional desc',
                'label',
                'label desc',
                'recordType',
                'recordType desc',
                'supportedService',
                'supportedService desc',
                'ttl',
                'ttl desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'isOptional',
                'label',
                'recordType',
                'supportedService',
                'ttl',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDomainDnsRecordCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDomainsDomainIdServiceConfigurationRecords: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'domain-id': Schema.String, body: MicrosoftGraphDomainDnsRecordSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDomainDnsRecordSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsDomainIdServiceConfigurationRecordsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'domain-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsDomainIdServiceConfigurationRecordsDomainDnsRecordId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'domain-id': Schema.String,
          'domainDnsRecord-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'isOptional',
                'label',
                'recordType',
                'supportedService',
                'ttl',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDomainDnsRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDomainsDomainIdServiceConfigurationRecordsDomainDnsRecordId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'domain-id': Schema.String, 'domainDnsRecord-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDomainsDomainIdServiceConfigurationRecordsDomainDnsRecordId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'domain-id': Schema.String,
          'domainDnsRecord-id': Schema.String,
          body: MicrosoftGraphDomainDnsRecordSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDomainDnsRecordSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsDomainIdVerificationDnsRecords: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'domain-id': Schema.String,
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
                'isOptional',
                'isOptional desc',
                'label',
                'label desc',
                'recordType',
                'recordType desc',
                'supportedService',
                'supportedService desc',
                'ttl',
                'ttl desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'isOptional',
                'label',
                'recordType',
                'supportedService',
                'ttl',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDomainDnsRecordCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDomainsDomainIdVerificationDnsRecords: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'domain-id': Schema.String, body: MicrosoftGraphDomainDnsRecordSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDomainDnsRecordSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsDomainIdVerificationDnsRecordsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'domain-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsDomainIdVerificationDnsRecordsDomainDnsRecordId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'domain-id': Schema.String,
          'domainDnsRecord-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'isOptional',
                'label',
                'recordType',
                'supportedService',
                'ttl',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDomainDnsRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDomainsDomainIdVerificationDnsRecordsDomainDnsRecordId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'domain-id': Schema.String, 'domainDnsRecord-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDomainsDomainIdVerificationDnsRecordsDomainDnsRecordId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'domain-id': Schema.String,
          'domainDnsRecord-id': Schema.String,
          body: MicrosoftGraphDomainDnsRecordSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDomainDnsRecordSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
