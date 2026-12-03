import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(
              v.picklist([
                '*',
                'domainNameReferences',
                'federationConfiguration',
                'serviceConfigurationRecords',
                'verificationDnsRecords',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    )
    .output(MicrosoftGraphDomainCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDomains: t.procedure
    .input(MicrosoftGraphDomainSchema)
    .output(MicrosoftGraphDomainSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsCount: t.procedure
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsDomainId: t.procedure
    .input(
      v.object({
        'domain-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                '*',
                'domainNameReferences',
                'federationConfiguration',
                'serviceConfigurationRecords',
                'verificationDnsRecords',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphDomainSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDomainsDomainId: t.procedure.input(v.object({ 'domain-id': v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDomainsDomainId: t.procedure
    .input(v.object({ 'domain-id': v.string(), body: MicrosoftGraphDomainSchema }))
    .output(MicrosoftGraphDomainSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsDomainIdDomainNameReferences: t.procedure
    .input(
      v.object({
        'domain-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'deletedDateTime'])),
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
    .output(MicrosoftGraphDirectoryObjectCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsDomainIdDomainNameReferencesCount: t.procedure
    .input(
      v.object({
        'domain-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsDomainIdDomainNameReferencesDirectoryObjectId: t.procedure
    .input(
      v.object({
        'domain-id': v.string(),
        'directoryObject-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'deletedDateTime'])),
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
    .output(MicrosoftGraphDirectoryObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsDomainIdFederationConfiguration: t.procedure
    .input(
      v.object({
        'domain-id': v.string(),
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
    .output(MicrosoftGraphInternalDomainFederationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDomainsDomainIdFederationConfiguration: t.procedure
    .input(
      v.object({ 'domain-id': v.string(), body: MicrosoftGraphInternalDomainFederationSchema }),
    )
    .output(MicrosoftGraphInternalDomainFederationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsDomainIdFederationConfigurationCount: t.procedure
    .input(
      v.object({
        'domain-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsDomainIdFederationConfigurationInternalDomainFederationId: t.procedure
    .input(
      v.object({
        'domain-id': v.string(),
        'internalDomainFederation-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
    .output(MicrosoftGraphInternalDomainFederationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDomainsDomainIdFederationConfigurationInternalDomainFederationId: t.procedure
    .input(v.object({ 'domain-id': v.string(), 'internalDomainFederation-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDomainsDomainIdFederationConfigurationInternalDomainFederationId: t.procedure
    .input(
      v.object({
        'domain-id': v.string(),
        'internalDomainFederation-id': v.string(),
        body: MicrosoftGraphInternalDomainFederationSchema,
      }),
    )
    .output(MicrosoftGraphInternalDomainFederationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDomainsDomainIdMicrosoftGraphForceDelete: t.procedure
    .input(
      v.object({
        'domain-id': v.string(),
        disableUserAccounts: v.optional(v.nullable(v.boolean()), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDomainsDomainIdMicrosoftGraphPromote: t.procedure
    .input(v.object({ 'domain-id': v.string() }))
    .output(v.object({ value: v.optional(v.nullable(v.boolean()), false) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDomainsDomainIdMicrosoftGraphVerify: t.procedure
    .input(v.object({ 'domain-id': v.string() }))
    .output(v.union([MicrosoftGraphDomainSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsDomainIdServiceConfigurationRecords: t.procedure
    .input(
      v.object({
        'domain-id': v.string(),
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist(['id', 'isOptional', 'label', 'recordType', 'supportedService', 'ttl']),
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
    .output(MicrosoftGraphDomainDnsRecordCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDomainsDomainIdServiceConfigurationRecords: t.procedure
    .input(v.object({ 'domain-id': v.string(), body: MicrosoftGraphDomainDnsRecordSchema }))
    .output(MicrosoftGraphDomainDnsRecordSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsDomainIdServiceConfigurationRecordsCount: t.procedure
    .input(
      v.object({
        'domain-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsDomainIdServiceConfigurationRecordsDomainDnsRecordId: t.procedure
    .input(
      v.object({
        'domain-id': v.string(),
        'domainDnsRecord-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist(['id', 'isOptional', 'label', 'recordType', 'supportedService', 'ttl']),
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
    .output(MicrosoftGraphDomainDnsRecordSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDomainsDomainIdServiceConfigurationRecordsDomainDnsRecordId: t.procedure
    .input(v.object({ 'domain-id': v.string(), 'domainDnsRecord-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDomainsDomainIdServiceConfigurationRecordsDomainDnsRecordId: t.procedure
    .input(
      v.object({
        'domain-id': v.string(),
        'domainDnsRecord-id': v.string(),
        body: MicrosoftGraphDomainDnsRecordSchema,
      }),
    )
    .output(MicrosoftGraphDomainDnsRecordSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsDomainIdVerificationDnsRecords: t.procedure
    .input(
      v.object({
        'domain-id': v.string(),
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist(['id', 'isOptional', 'label', 'recordType', 'supportedService', 'ttl']),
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
    .output(MicrosoftGraphDomainDnsRecordCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDomainsDomainIdVerificationDnsRecords: t.procedure
    .input(v.object({ 'domain-id': v.string(), body: MicrosoftGraphDomainDnsRecordSchema }))
    .output(MicrosoftGraphDomainDnsRecordSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsDomainIdVerificationDnsRecordsCount: t.procedure
    .input(
      v.object({
        'domain-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsDomainIdVerificationDnsRecordsDomainDnsRecordId: t.procedure
    .input(
      v.object({
        'domain-id': v.string(),
        'domainDnsRecord-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist(['id', 'isOptional', 'label', 'recordType', 'supportedService', 'ttl']),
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
    .output(MicrosoftGraphDomainDnsRecordSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDomainsDomainIdVerificationDnsRecordsDomainDnsRecordId: t.procedure
    .input(v.object({ 'domain-id': v.string(), 'domainDnsRecord-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDomainsDomainIdVerificationDnsRecordsDomainDnsRecordId: t.procedure
    .input(
      v.object({
        'domain-id': v.string(),
        'domainDnsRecord-id': v.string(),
        body: MicrosoftGraphDomainDnsRecordSchema,
      }),
    )
    .output(MicrosoftGraphDomainDnsRecordSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
