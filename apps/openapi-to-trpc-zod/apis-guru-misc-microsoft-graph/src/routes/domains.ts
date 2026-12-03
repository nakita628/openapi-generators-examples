import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
              '*',
              'domainNameReferences',
              'federationConfiguration',
              'serviceConfigurationRecords',
              'verificationDnsRecords',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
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
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsDomainId: t.procedure
    .input(
      z.object({
        'domain-id': z.string(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
              '*',
              'domainNameReferences',
              'federationConfiguration',
              'serviceConfigurationRecords',
              'verificationDnsRecords',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphDomainSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDomainsDomainId: t.procedure.input(z.object({ 'domain-id': z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDomainsDomainId: t.procedure
    .input(z.object({ 'domain-id': z.string(), body: MicrosoftGraphDomainSchema }))
    .output(MicrosoftGraphDomainSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsDomainIdDomainNameReferences: t.procedure
    .input(
      z.object({
        'domain-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(z.enum(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'deletedDateTime']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphDirectoryObjectCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsDomainIdDomainNameReferencesCount: t.procedure
    .input(
      z.object({
        'domain-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsDomainIdDomainNameReferencesDirectoryObjectId: t.procedure
    .input(
      z.object({
        'domain-id': z.string(),
        'directoryObject-id': z.string(),
        $select: z
          .array(z.enum(['id', 'deletedDateTime']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphDirectoryObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsDomainIdFederationConfiguration: t.procedure
    .input(
      z.object({
        'domain-id': z.string(),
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphInternalDomainFederationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDomainsDomainIdFederationConfiguration: t.procedure
    .input(
      z.object({ 'domain-id': z.string(), body: MicrosoftGraphInternalDomainFederationSchema }),
    )
    .output(MicrosoftGraphInternalDomainFederationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsDomainIdFederationConfigurationCount: t.procedure
    .input(
      z.object({
        'domain-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsDomainIdFederationConfigurationInternalDomainFederationId: t.procedure
    .input(
      z.object({
        'domain-id': z.string(),
        'internalDomainFederation-id': z.string(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphInternalDomainFederationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDomainsDomainIdFederationConfigurationInternalDomainFederationId: t.procedure
    .input(z.object({ 'domain-id': z.string(), 'internalDomainFederation-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDomainsDomainIdFederationConfigurationInternalDomainFederationId: t.procedure
    .input(
      z.object({
        'domain-id': z.string(),
        'internalDomainFederation-id': z.string(),
        body: MicrosoftGraphInternalDomainFederationSchema,
      }),
    )
    .output(MicrosoftGraphInternalDomainFederationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDomainsDomainIdMicrosoftGraphForceDelete: t.procedure
    .input(
      z.object({
        'domain-id': z.string(),
        disableUserAccounts: z.boolean().nullable().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDomainsDomainIdMicrosoftGraphPromote: t.procedure
    .input(z.object({ 'domain-id': z.string() }))
    .output(z.object({ value: z.boolean().nullable().default(false).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDomainsDomainIdMicrosoftGraphVerify: t.procedure
    .input(z.object({ 'domain-id': z.string() }))
    .output(z.union([MicrosoftGraphDomainSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsDomainIdServiceConfigurationRecords: t.procedure
    .input(
      z.object({
        'domain-id': z.string(),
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'isOptional', 'label', 'recordType', 'supportedService', 'ttl']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphDomainDnsRecordCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDomainsDomainIdServiceConfigurationRecords: t.procedure
    .input(z.object({ 'domain-id': z.string(), body: MicrosoftGraphDomainDnsRecordSchema }))
    .output(MicrosoftGraphDomainDnsRecordSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsDomainIdServiceConfigurationRecordsCount: t.procedure
    .input(
      z.object({
        'domain-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsDomainIdServiceConfigurationRecordsDomainDnsRecordId: t.procedure
    .input(
      z.object({
        'domain-id': z.string(),
        'domainDnsRecord-id': z.string(),
        $select: z
          .array(z.enum(['id', 'isOptional', 'label', 'recordType', 'supportedService', 'ttl']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphDomainDnsRecordSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDomainsDomainIdServiceConfigurationRecordsDomainDnsRecordId: t.procedure
    .input(z.object({ 'domain-id': z.string(), 'domainDnsRecord-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDomainsDomainIdServiceConfigurationRecordsDomainDnsRecordId: t.procedure
    .input(
      z.object({
        'domain-id': z.string(),
        'domainDnsRecord-id': z.string(),
        body: MicrosoftGraphDomainDnsRecordSchema,
      }),
    )
    .output(MicrosoftGraphDomainDnsRecordSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsDomainIdVerificationDnsRecords: t.procedure
    .input(
      z.object({
        'domain-id': z.string(),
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'isOptional', 'label', 'recordType', 'supportedService', 'ttl']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphDomainDnsRecordCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDomainsDomainIdVerificationDnsRecords: t.procedure
    .input(z.object({ 'domain-id': z.string(), body: MicrosoftGraphDomainDnsRecordSchema }))
    .output(MicrosoftGraphDomainDnsRecordSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsDomainIdVerificationDnsRecordsCount: t.procedure
    .input(
      z.object({
        'domain-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsDomainIdVerificationDnsRecordsDomainDnsRecordId: t.procedure
    .input(
      z.object({
        'domain-id': z.string(),
        'domainDnsRecord-id': z.string(),
        $select: z
          .array(z.enum(['id', 'isOptional', 'label', 'recordType', 'supportedService', 'ttl']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphDomainDnsRecordSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDomainsDomainIdVerificationDnsRecordsDomainDnsRecordId: t.procedure
    .input(z.object({ 'domain-id': z.string(), 'domainDnsRecord-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDomainsDomainIdVerificationDnsRecordsDomainDnsRecordId: t.procedure
    .input(
      z.object({
        'domain-id': z.string(),
        'domainDnsRecord-id': z.string(),
        body: MicrosoftGraphDomainDnsRecordSchema,
      }),
    )
    .output(MicrosoftGraphDomainDnsRecordSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
