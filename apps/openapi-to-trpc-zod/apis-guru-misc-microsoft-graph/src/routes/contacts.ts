import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BaseCollectionPaginationCountResponseSchema,
  BaseDeltaFunctionResponseSchema,
  MicrosoftGraphApplicationCollectionResponseSchema,
  MicrosoftGraphApplicationSchema,
  MicrosoftGraphDeviceCollectionResponseSchema,
  MicrosoftGraphDeviceSchema,
  MicrosoftGraphDirectoryObjectCollectionResponseSchema,
  MicrosoftGraphDirectoryObjectSchema,
  MicrosoftGraphExtensionPropertySchema,
  MicrosoftGraphGroupCollectionResponseSchema,
  MicrosoftGraphGroupSchema,
  MicrosoftGraphOrgContactCollectionResponseSchema,
  MicrosoftGraphOrgContactSchema,
  MicrosoftGraphServicePrincipalCollectionResponseSchema,
  MicrosoftGraphServicePrincipalSchema,
  MicrosoftGraphUserCollectionResponseSchema,
  MicrosoftGraphUserSchema,
} from '../components'

const t = initTRPC.create()

export const contactsRouter = t.router({
  getContacts: t.procedure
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
              'deletedDateTime',
              'deletedDateTime desc',
              'addresses',
              'addresses desc',
              'companyName',
              'companyName desc',
              'department',
              'department desc',
              'displayName',
              'displayName desc',
              'givenName',
              'givenName desc',
              'jobTitle',
              'jobTitle desc',
              'mail',
              'mail desc',
              'mailNickname',
              'mailNickname desc',
              'onPremisesLastSyncDateTime',
              'onPremisesLastSyncDateTime desc',
              'onPremisesProvisioningErrors',
              'onPremisesProvisioningErrors desc',
              'onPremisesSyncEnabled',
              'onPremisesSyncEnabled desc',
              'phones',
              'phones desc',
              'proxyAddresses',
              'proxyAddresses desc',
              'surname',
              'surname desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'deletedDateTime',
              'addresses',
              'companyName',
              'department',
              'displayName',
              'givenName',
              'jobTitle',
              'mail',
              'mailNickname',
              'onPremisesLastSyncDateTime',
              'onPremisesProvisioningErrors',
              'onPremisesSyncEnabled',
              'phones',
              'proxyAddresses',
              'surname',
              'directReports',
              'manager',
              'memberOf',
              'transitiveMemberOf',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'directReports', 'manager', 'memberOf', 'transitiveMemberOf']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphOrgContactCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContacts: t.procedure
    .input(MicrosoftGraphOrgContactSchema)
    .output(MicrosoftGraphOrgContactSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsMicrosoftGraphDelta: t.procedure
    .input(
      z.object({
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'deletedDateTime',
              'addresses',
              'companyName',
              'department',
              'displayName',
              'givenName',
              'jobTitle',
              'mail',
              'mailNickname',
              'onPremisesLastSyncDateTime',
              'onPremisesProvisioningErrors',
              'onPremisesSyncEnabled',
              'phones',
              'proxyAddresses',
              'surname',
              'directReports',
              'manager',
              'memberOf',
              'transitiveMemberOf',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'deletedDateTime',
              'deletedDateTime desc',
              'addresses',
              'addresses desc',
              'companyName',
              'companyName desc',
              'department',
              'department desc',
              'displayName',
              'displayName desc',
              'givenName',
              'givenName desc',
              'jobTitle',
              'jobTitle desc',
              'mail',
              'mail desc',
              'mailNickname',
              'mailNickname desc',
              'onPremisesLastSyncDateTime',
              'onPremisesLastSyncDateTime desc',
              'onPremisesProvisioningErrors',
              'onPremisesProvisioningErrors desc',
              'onPremisesSyncEnabled',
              'onPremisesSyncEnabled desc',
              'phones',
              'phones desc',
              'proxyAddresses',
              'proxyAddresses desc',
              'surname',
              'surname desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(
        BaseDeltaFunctionResponseSchema,
        z.object({
          value: z
            .array(z.union([MicrosoftGraphOrgContactSchema, z.object({}).nullable()]))
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactsMicrosoftGraphGetAvailableExtensionProperties: t.procedure
    .input(
      z.object({ isSyncedFromOnPremises: z.boolean().nullable().default(false).exactOptional() }),
    )
    .output(
      z.intersection(
        BaseCollectionPaginationCountResponseSchema,
        z.object({ value: z.array(MicrosoftGraphExtensionPropertySchema).exactOptional() }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactsMicrosoftGraphGetByIds: t.procedure
    .input(
      z.object({
        ids: z.array(z.string()).exactOptional(),
        types: z.array(z.string().nullable()).exactOptional(),
      }),
    )
    .output(
      z.intersection(
        BaseCollectionPaginationCountResponseSchema,
        z.object({ value: z.array(MicrosoftGraphDirectoryObjectSchema).exactOptional() }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactsMicrosoftGraphValidateProperties: t.procedure
    .input(
      z.object({
        displayName: z.string().nullable().exactOptional(),
        entityType: z.string().nullable().exactOptional(),
        mailNickname: z.string().nullable().exactOptional(),
        onBehalfOfUserId: z
          .uuid()
          .regex(/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/)
          .nullable()
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsOrgContactId: t.procedure
    .input(
      z.object({
        'orgContact-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'deletedDateTime',
              'addresses',
              'companyName',
              'department',
              'displayName',
              'givenName',
              'jobTitle',
              'mail',
              'mailNickname',
              'onPremisesLastSyncDateTime',
              'onPremisesProvisioningErrors',
              'onPremisesSyncEnabled',
              'phones',
              'proxyAddresses',
              'surname',
              'directReports',
              'manager',
              'memberOf',
              'transitiveMemberOf',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'directReports', 'manager', 'memberOf', 'transitiveMemberOf']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphOrgContactSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContactsOrgContactId: t.procedure
    .input(z.object({ 'orgContact-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchContactsOrgContactId: t.procedure
    .input(z.object({ 'orgContact-id': z.string(), body: MicrosoftGraphOrgContactSchema }))
    .output(MicrosoftGraphOrgContactSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsOrgContactIdDirectReports: t.procedure
    .input(
      z.object({
        'orgContact-id': z.string(),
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
  getContactsOrgContactIdDirectReportsCount: t.procedure
    .input(
      z.object({
        'orgContact-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsOrgContactIdDirectReportsMicrosoftGraphOrgContact: t.procedure
    .input(
      z.object({
        'orgContact-id': z.string(),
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
    .output(MicrosoftGraphOrgContactCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsOrgContactIdDirectReportsMicrosoftGraphOrgContactCount: t.procedure
    .input(
      z.object({
        'orgContact-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsOrgContactIdDirectReportsMicrosoftGraphUser: t.procedure
    .input(
      z.object({
        'orgContact-id': z.string(),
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
    .output(MicrosoftGraphUserCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsOrgContactIdDirectReportsMicrosoftGraphUserCount: t.procedure
    .input(
      z.object({
        'orgContact-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsOrgContactIdDirectReportsDirectoryObjectId: t.procedure
    .input(
      z.object({
        'orgContact-id': z.string(),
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
  getContactsOrgContactIdDirectReportsDirectoryObjectIdMicrosoftGraphOrgContact: t.procedure
    .input(
      z.object({
        'orgContact-id': z.string(),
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
    .output(MicrosoftGraphOrgContactSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsOrgContactIdDirectReportsDirectoryObjectIdMicrosoftGraphUser: t.procedure
    .input(
      z.object({
        'orgContact-id': z.string(),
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
    .output(MicrosoftGraphUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsOrgContactIdManager: t.procedure
    .input(
      z.object({
        'orgContact-id': z.string(),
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
  getContactsOrgContactIdMemberOf: t.procedure
    .input(
      z.object({
        'orgContact-id': z.string(),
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
  getContactsOrgContactIdMemberOfCount: t.procedure
    .input(
      z.object({
        'orgContact-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsOrgContactIdMemberOfMicrosoftGraphApplication: t.procedure
    .input(
      z.object({
        'orgContact-id': z.string(),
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
    .output(MicrosoftGraphApplicationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsOrgContactIdMemberOfMicrosoftGraphApplicationCount: t.procedure
    .input(
      z.object({
        'orgContact-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsOrgContactIdMemberOfMicrosoftGraphDevice: t.procedure
    .input(
      z.object({
        'orgContact-id': z.string(),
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
    .output(MicrosoftGraphDeviceCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsOrgContactIdMemberOfMicrosoftGraphDeviceCount: t.procedure
    .input(
      z.object({
        'orgContact-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsOrgContactIdMemberOfMicrosoftGraphGroup: t.procedure
    .input(
      z.object({
        'orgContact-id': z.string(),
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
    .output(MicrosoftGraphGroupCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsOrgContactIdMemberOfMicrosoftGraphGroupCount: t.procedure
    .input(
      z.object({
        'orgContact-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsOrgContactIdMemberOfMicrosoftGraphOrgContact: t.procedure
    .input(
      z.object({
        'orgContact-id': z.string(),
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
    .output(MicrosoftGraphOrgContactCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsOrgContactIdMemberOfMicrosoftGraphOrgContactCount: t.procedure
    .input(
      z.object({
        'orgContact-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsOrgContactIdMemberOfMicrosoftGraphServicePrincipal: t.procedure
    .input(
      z.object({
        'orgContact-id': z.string(),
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
    .output(MicrosoftGraphServicePrincipalCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsOrgContactIdMemberOfMicrosoftGraphServicePrincipalCount: t.procedure
    .input(
      z.object({
        'orgContact-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsOrgContactIdMemberOfMicrosoftGraphUser: t.procedure
    .input(
      z.object({
        'orgContact-id': z.string(),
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
    .output(MicrosoftGraphUserCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsOrgContactIdMemberOfMicrosoftGraphUserCount: t.procedure
    .input(
      z.object({
        'orgContact-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsOrgContactIdMemberOfDirectoryObjectId: t.procedure
    .input(
      z.object({
        'orgContact-id': z.string(),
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
  getContactsOrgContactIdMemberOfDirectoryObjectIdMicrosoftGraphApplication: t.procedure
    .input(
      z.object({
        'orgContact-id': z.string(),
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
    .output(MicrosoftGraphApplicationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsOrgContactIdMemberOfDirectoryObjectIdMicrosoftGraphDevice: t.procedure
    .input(
      z.object({
        'orgContact-id': z.string(),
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
    .output(MicrosoftGraphDeviceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsOrgContactIdMemberOfDirectoryObjectIdMicrosoftGraphGroup: t.procedure
    .input(
      z.object({
        'orgContact-id': z.string(),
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
    .output(MicrosoftGraphGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsOrgContactIdMemberOfDirectoryObjectIdMicrosoftGraphOrgContact: t.procedure
    .input(
      z.object({
        'orgContact-id': z.string(),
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
    .output(MicrosoftGraphOrgContactSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsOrgContactIdMemberOfDirectoryObjectIdMicrosoftGraphServicePrincipal: t.procedure
    .input(
      z.object({
        'orgContact-id': z.string(),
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
    .output(MicrosoftGraphServicePrincipalSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsOrgContactIdMemberOfDirectoryObjectIdMicrosoftGraphUser: t.procedure
    .input(
      z.object({
        'orgContact-id': z.string(),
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
    .output(MicrosoftGraphUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactsOrgContactIdMicrosoftGraphCheckMemberGroups: t.procedure
    .input(z.object({ 'orgContact-id': z.string(), groupIds: z.array(z.string()).exactOptional() }))
    .output(
      z.intersection(
        BaseCollectionPaginationCountResponseSchema,
        z.object({ value: z.array(z.string()).exactOptional() }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactsOrgContactIdMicrosoftGraphCheckMemberObjects: t.procedure
    .input(z.object({ 'orgContact-id': z.string(), ids: z.array(z.string()).exactOptional() }))
    .output(
      z.intersection(
        BaseCollectionPaginationCountResponseSchema,
        z.object({ value: z.array(z.string()).exactOptional() }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactsOrgContactIdMicrosoftGraphGetMemberGroups: t.procedure
    .input(
      z.object({
        'orgContact-id': z.string(),
        securityEnabledOnly: z.boolean().nullable().default(false).exactOptional(),
      }),
    )
    .output(
      z.intersection(
        BaseCollectionPaginationCountResponseSchema,
        z.object({ value: z.array(z.string()).exactOptional() }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactsOrgContactIdMicrosoftGraphGetMemberObjects: t.procedure
    .input(
      z.object({
        'orgContact-id': z.string(),
        securityEnabledOnly: z.boolean().nullable().default(false).exactOptional(),
      }),
    )
    .output(
      z.intersection(
        BaseCollectionPaginationCountResponseSchema,
        z.object({ value: z.array(z.string()).exactOptional() }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactsOrgContactIdMicrosoftGraphRestore: t.procedure
    .input(z.object({ 'orgContact-id': z.string() }))
    .output(z.union([MicrosoftGraphDirectoryObjectSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsOrgContactIdTransitiveMemberOf: t.procedure
    .input(
      z.object({
        'orgContact-id': z.string(),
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
  getContactsOrgContactIdTransitiveMemberOfCount: t.procedure
    .input(
      z.object({
        'orgContact-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsOrgContactIdTransitiveMemberOfMicrosoftGraphApplication: t.procedure
    .input(
      z.object({
        'orgContact-id': z.string(),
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
    .output(MicrosoftGraphApplicationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsOrgContactIdTransitiveMemberOfMicrosoftGraphApplicationCount: t.procedure
    .input(
      z.object({
        'orgContact-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsOrgContactIdTransitiveMemberOfMicrosoftGraphDevice: t.procedure
    .input(
      z.object({
        'orgContact-id': z.string(),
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
    .output(MicrosoftGraphDeviceCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsOrgContactIdTransitiveMemberOfMicrosoftGraphDeviceCount: t.procedure
    .input(
      z.object({
        'orgContact-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsOrgContactIdTransitiveMemberOfMicrosoftGraphGroup: t.procedure
    .input(
      z.object({
        'orgContact-id': z.string(),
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
    .output(MicrosoftGraphGroupCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsOrgContactIdTransitiveMemberOfMicrosoftGraphGroupCount: t.procedure
    .input(
      z.object({
        'orgContact-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsOrgContactIdTransitiveMemberOfMicrosoftGraphOrgContact: t.procedure
    .input(
      z.object({
        'orgContact-id': z.string(),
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
    .output(MicrosoftGraphOrgContactCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsOrgContactIdTransitiveMemberOfMicrosoftGraphOrgContactCount: t.procedure
    .input(
      z.object({
        'orgContact-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsOrgContactIdTransitiveMemberOfMicrosoftGraphServicePrincipal: t.procedure
    .input(
      z.object({
        'orgContact-id': z.string(),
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
    .output(MicrosoftGraphServicePrincipalCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsOrgContactIdTransitiveMemberOfMicrosoftGraphServicePrincipalCount: t.procedure
    .input(
      z.object({
        'orgContact-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsOrgContactIdTransitiveMemberOfMicrosoftGraphUser: t.procedure
    .input(
      z.object({
        'orgContact-id': z.string(),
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
    .output(MicrosoftGraphUserCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsOrgContactIdTransitiveMemberOfMicrosoftGraphUserCount: t.procedure
    .input(
      z.object({
        'orgContact-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsOrgContactIdTransitiveMemberOfDirectoryObjectId: t.procedure
    .input(
      z.object({
        'orgContact-id': z.string(),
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
  getContactsOrgContactIdTransitiveMemberOfDirectoryObjectIdMicrosoftGraphApplication: t.procedure
    .input(
      z.object({
        'orgContact-id': z.string(),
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
    .output(MicrosoftGraphApplicationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsOrgContactIdTransitiveMemberOfDirectoryObjectIdMicrosoftGraphDevice: t.procedure
    .input(
      z.object({
        'orgContact-id': z.string(),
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
    .output(MicrosoftGraphDeviceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsOrgContactIdTransitiveMemberOfDirectoryObjectIdMicrosoftGraphGroup: t.procedure
    .input(
      z.object({
        'orgContact-id': z.string(),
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
    .output(MicrosoftGraphGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsOrgContactIdTransitiveMemberOfDirectoryObjectIdMicrosoftGraphOrgContact: t.procedure
    .input(
      z.object({
        'orgContact-id': z.string(),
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
    .output(MicrosoftGraphOrgContactSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsOrgContactIdTransitiveMemberOfDirectoryObjectIdMicrosoftGraphServicePrincipal:
    t.procedure
      .input(
        z.object({
          'orgContact-id': z.string(),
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
      .output(MicrosoftGraphServicePrincipalSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getContactsOrgContactIdTransitiveMemberOfDirectoryObjectIdMicrosoftGraphUser: t.procedure
    .input(
      z.object({
        'orgContact-id': z.string(),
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
    .output(MicrosoftGraphUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
