import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BaseCollectionPaginationCountResponseSchema,
  BaseDeltaFunctionResponseSchema,
  MicrosoftGraphAppRoleAssignmentCollectionResponseSchema,
  MicrosoftGraphAppRoleAssignmentSchema,
  MicrosoftGraphApplicationCollectionResponseSchema,
  MicrosoftGraphApplicationSchema,
  MicrosoftGraphDeviceCollectionResponseSchema,
  MicrosoftGraphDeviceSchema,
  MicrosoftGraphDirectoryObjectCollectionResponseSchema,
  MicrosoftGraphDirectoryObjectSchema,
  MicrosoftGraphEndpointCollectionResponseSchema,
  MicrosoftGraphEndpointSchema,
  MicrosoftGraphExtensionCollectionResponseSchema,
  MicrosoftGraphExtensionPropertySchema,
  MicrosoftGraphExtensionSchema,
  MicrosoftGraphGroupCollectionResponseSchema,
  MicrosoftGraphGroupSchema,
  MicrosoftGraphOrgContactCollectionResponseSchema,
  MicrosoftGraphOrgContactSchema,
  MicrosoftGraphServicePrincipalCollectionResponseSchema,
  MicrosoftGraphServicePrincipalSchema,
  MicrosoftGraphUserCollectionResponseSchema,
  MicrosoftGraphUserSchema,
  StringCollectionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const devicesRouter = t.router({
  getDevices: t.procedure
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
              'accountEnabled',
              'accountEnabled desc',
              'alternativeSecurityIds',
              'alternativeSecurityIds desc',
              'approximateLastSignInDateTime',
              'approximateLastSignInDateTime desc',
              'complianceExpirationDateTime',
              'complianceExpirationDateTime desc',
              'deviceId',
              'deviceId desc',
              'deviceMetadata',
              'deviceMetadata desc',
              'deviceVersion',
              'deviceVersion desc',
              'displayName',
              'displayName desc',
              'isCompliant',
              'isCompliant desc',
              'isManaged',
              'isManaged desc',
              'mdmAppId',
              'mdmAppId desc',
              'onPremisesLastSyncDateTime',
              'onPremisesLastSyncDateTime desc',
              'onPremisesSyncEnabled',
              'onPremisesSyncEnabled desc',
              'operatingSystem',
              'operatingSystem desc',
              'operatingSystemVersion',
              'operatingSystemVersion desc',
              'physicalIds',
              'physicalIds desc',
              'profileType',
              'profileType desc',
              'systemLabels',
              'systemLabels desc',
              'trustType',
              'trustType desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'deletedDateTime',
              'accountEnabled',
              'alternativeSecurityIds',
              'approximateLastSignInDateTime',
              'complianceExpirationDateTime',
              'deviceId',
              'deviceMetadata',
              'deviceVersion',
              'displayName',
              'isCompliant',
              'isManaged',
              'mdmAppId',
              'onPremisesLastSyncDateTime',
              'onPremisesSyncEnabled',
              'operatingSystem',
              'operatingSystemVersion',
              'physicalIds',
              'profileType',
              'systemLabels',
              'trustType',
              'memberOf',
              'registeredOwners',
              'registeredUsers',
              'transitiveMemberOf',
              'extensions',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
              '*',
              'memberOf',
              'registeredOwners',
              'registeredUsers',
              'transitiveMemberOf',
              'extensions',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphDeviceCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevices: t.procedure
    .input(MicrosoftGraphDeviceSchema)
    .output(MicrosoftGraphDeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesMicrosoftGraphDelta: t.procedure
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
              'accountEnabled',
              'alternativeSecurityIds',
              'approximateLastSignInDateTime',
              'complianceExpirationDateTime',
              'deviceId',
              'deviceMetadata',
              'deviceVersion',
              'displayName',
              'isCompliant',
              'isManaged',
              'mdmAppId',
              'onPremisesLastSyncDateTime',
              'onPremisesSyncEnabled',
              'operatingSystem',
              'operatingSystemVersion',
              'physicalIds',
              'profileType',
              'systemLabels',
              'trustType',
              'memberOf',
              'registeredOwners',
              'registeredUsers',
              'transitiveMemberOf',
              'extensions',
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
              'accountEnabled',
              'accountEnabled desc',
              'alternativeSecurityIds',
              'alternativeSecurityIds desc',
              'approximateLastSignInDateTime',
              'approximateLastSignInDateTime desc',
              'complianceExpirationDateTime',
              'complianceExpirationDateTime desc',
              'deviceId',
              'deviceId desc',
              'deviceMetadata',
              'deviceMetadata desc',
              'deviceVersion',
              'deviceVersion desc',
              'displayName',
              'displayName desc',
              'isCompliant',
              'isCompliant desc',
              'isManaged',
              'isManaged desc',
              'mdmAppId',
              'mdmAppId desc',
              'onPremisesLastSyncDateTime',
              'onPremisesLastSyncDateTime desc',
              'onPremisesSyncEnabled',
              'onPremisesSyncEnabled desc',
              'operatingSystem',
              'operatingSystem desc',
              'operatingSystemVersion',
              'operatingSystemVersion desc',
              'physicalIds',
              'physicalIds desc',
              'profileType',
              'profileType desc',
              'systemLabels',
              'systemLabels desc',
              'trustType',
              'trustType desc',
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
            .array(z.union([MicrosoftGraphDeviceSchema, z.object({}).nullable()]))
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicesMicrosoftGraphGetAvailableExtensionProperties: t.procedure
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
  postDevicesMicrosoftGraphGetByIds: t.procedure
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
  postDevicesMicrosoftGraphValidateProperties: t.procedure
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
  getDevicesDeviceId: t.procedure
    .input(
      z.object({
        'device-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'deletedDateTime',
              'accountEnabled',
              'alternativeSecurityIds',
              'approximateLastSignInDateTime',
              'complianceExpirationDateTime',
              'deviceId',
              'deviceMetadata',
              'deviceVersion',
              'displayName',
              'isCompliant',
              'isManaged',
              'mdmAppId',
              'onPremisesLastSyncDateTime',
              'onPremisesSyncEnabled',
              'operatingSystem',
              'operatingSystemVersion',
              'physicalIds',
              'profileType',
              'systemLabels',
              'trustType',
              'memberOf',
              'registeredOwners',
              'registeredUsers',
              'transitiveMemberOf',
              'extensions',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
              '*',
              'memberOf',
              'registeredOwners',
              'registeredUsers',
              'transitiveMemberOf',
              'extensions',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphDeviceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDevicesDeviceId: t.procedure.input(z.object({ 'device-id': z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDevicesDeviceId: t.procedure
    .input(z.object({ 'device-id': z.string(), body: MicrosoftGraphDeviceSchema }))
    .output(MicrosoftGraphDeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdExtensions: t.procedure
    .input(
      z.object({
        'device-id': z.string(),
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
    .output(MicrosoftGraphExtensionCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicesDeviceIdExtensions: t.procedure
    .input(z.object({ 'device-id': z.string(), body: MicrosoftGraphExtensionSchema }))
    .output(MicrosoftGraphExtensionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdExtensionsCount: t.procedure
    .input(
      z.object({
        'device-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdExtensionsExtensionId: t.procedure
    .input(
      z.object({
        'device-id': z.string(),
        'extension-id': z.string(),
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
    .output(MicrosoftGraphExtensionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDevicesDeviceIdExtensionsExtensionId: t.procedure
    .input(z.object({ 'device-id': z.string(), 'extension-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDevicesDeviceIdExtensionsExtensionId: t.procedure
    .input(
      z.object({
        'device-id': z.string(),
        'extension-id': z.string(),
        body: MicrosoftGraphExtensionSchema,
      }),
    )
    .output(MicrosoftGraphExtensionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdMemberOf: t.procedure
    .input(
      z.object({
        'device-id': z.string(),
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
  getDevicesDeviceIdMemberOfCount: t.procedure
    .input(
      z.object({
        'device-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdMemberOfMicrosoftGraphApplication: t.procedure
    .input(
      z.object({
        'device-id': z.string(),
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
  getDevicesDeviceIdMemberOfMicrosoftGraphApplicationCount: t.procedure
    .input(
      z.object({
        'device-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdMemberOfMicrosoftGraphDevice: t.procedure
    .input(
      z.object({
        'device-id': z.string(),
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
  getDevicesDeviceIdMemberOfMicrosoftGraphDeviceCount: t.procedure
    .input(
      z.object({
        'device-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdMemberOfMicrosoftGraphGroup: t.procedure
    .input(
      z.object({
        'device-id': z.string(),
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
  getDevicesDeviceIdMemberOfMicrosoftGraphGroupCount: t.procedure
    .input(
      z.object({
        'device-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdMemberOfMicrosoftGraphOrgContact: t.procedure
    .input(
      z.object({
        'device-id': z.string(),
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
  getDevicesDeviceIdMemberOfMicrosoftGraphOrgContactCount: t.procedure
    .input(
      z.object({
        'device-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdMemberOfMicrosoftGraphServicePrincipal: t.procedure
    .input(
      z.object({
        'device-id': z.string(),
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
  getDevicesDeviceIdMemberOfMicrosoftGraphServicePrincipalCount: t.procedure
    .input(
      z.object({
        'device-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdMemberOfMicrosoftGraphUser: t.procedure
    .input(
      z.object({
        'device-id': z.string(),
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
  getDevicesDeviceIdMemberOfMicrosoftGraphUserCount: t.procedure
    .input(
      z.object({
        'device-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdMemberOfDirectoryObjectId: t.procedure
    .input(
      z.object({
        'device-id': z.string(),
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
  getDevicesDeviceIdMemberOfDirectoryObjectIdMicrosoftGraphApplication: t.procedure
    .input(
      z.object({
        'device-id': z.string(),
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
  getDevicesDeviceIdMemberOfDirectoryObjectIdMicrosoftGraphDevice: t.procedure
    .input(
      z.object({
        'device-id': z.string(),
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
  getDevicesDeviceIdMemberOfDirectoryObjectIdMicrosoftGraphGroup: t.procedure
    .input(
      z.object({
        'device-id': z.string(),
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
  getDevicesDeviceIdMemberOfDirectoryObjectIdMicrosoftGraphOrgContact: t.procedure
    .input(
      z.object({
        'device-id': z.string(),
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
  getDevicesDeviceIdMemberOfDirectoryObjectIdMicrosoftGraphServicePrincipal: t.procedure
    .input(
      z.object({
        'device-id': z.string(),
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
  getDevicesDeviceIdMemberOfDirectoryObjectIdMicrosoftGraphUser: t.procedure
    .input(
      z.object({
        'device-id': z.string(),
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
  postDevicesDeviceIdMicrosoftGraphCheckMemberGroups: t.procedure
    .input(z.object({ 'device-id': z.string(), groupIds: z.array(z.string()).exactOptional() }))
    .output(
      z.intersection(
        BaseCollectionPaginationCountResponseSchema,
        z.object({ value: z.array(z.string()).exactOptional() }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicesDeviceIdMicrosoftGraphCheckMemberObjects: t.procedure
    .input(z.object({ 'device-id': z.string(), ids: z.array(z.string()).exactOptional() }))
    .output(
      z.intersection(
        BaseCollectionPaginationCountResponseSchema,
        z.object({ value: z.array(z.string()).exactOptional() }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicesDeviceIdMicrosoftGraphGetMemberGroups: t.procedure
    .input(
      z.object({
        'device-id': z.string(),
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
  postDevicesDeviceIdMicrosoftGraphGetMemberObjects: t.procedure
    .input(
      z.object({
        'device-id': z.string(),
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
  postDevicesDeviceIdMicrosoftGraphRestore: t.procedure
    .input(z.object({ 'device-id': z.string() }))
    .output(z.union([MicrosoftGraphDirectoryObjectSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdRegisteredOwners: t.procedure
    .input(
      z.object({
        'device-id': z.string(),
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
  getDevicesDeviceIdRegisteredOwnersCount: t.procedure
    .input(
      z.object({
        'device-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdRegisteredOwnersRef: t.procedure
    .input(
      z.object({
        'device-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(z.enum(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(StringCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicesDeviceIdRegisteredOwnersRef: t.procedure
    .input(z.object({ 'device-id': z.string(), '@odata.id': z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdRegisteredOwnersMicrosoftGraphAppRoleAssignment: t.procedure
    .input(
      z.object({
        'device-id': z.string(),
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
    .output(MicrosoftGraphAppRoleAssignmentCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdRegisteredOwnersMicrosoftGraphAppRoleAssignmentCount: t.procedure
    .input(
      z.object({
        'device-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdRegisteredOwnersMicrosoftGraphEndpoint: t.procedure
    .input(
      z.object({
        'device-id': z.string(),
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
    .output(MicrosoftGraphEndpointCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdRegisteredOwnersMicrosoftGraphEndpointCount: t.procedure
    .input(
      z.object({
        'device-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdRegisteredOwnersMicrosoftGraphServicePrincipal: t.procedure
    .input(
      z.object({
        'device-id': z.string(),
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
  getDevicesDeviceIdRegisteredOwnersMicrosoftGraphServicePrincipalCount: t.procedure
    .input(
      z.object({
        'device-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdRegisteredOwnersMicrosoftGraphUser: t.procedure
    .input(
      z.object({
        'device-id': z.string(),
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
  getDevicesDeviceIdRegisteredOwnersMicrosoftGraphUserCount: t.procedure
    .input(
      z.object({
        'device-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDevicesDeviceIdRegisteredOwnersDirectoryObjectIdRef: t.procedure
    .input(
      z.object({
        'device-id': z.string(),
        'directoryObject-id': z.string(),
        '@id': z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdRegisteredOwnersDirectoryObjectIdMicrosoftGraphAppRoleAssignment: t.procedure
    .input(
      z.object({
        'device-id': z.string(),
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
    .output(MicrosoftGraphAppRoleAssignmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdRegisteredOwnersDirectoryObjectIdMicrosoftGraphEndpoint: t.procedure
    .input(
      z.object({
        'device-id': z.string(),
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
    .output(MicrosoftGraphEndpointSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdRegisteredOwnersDirectoryObjectIdMicrosoftGraphServicePrincipal: t.procedure
    .input(
      z.object({
        'device-id': z.string(),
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
  getDevicesDeviceIdRegisteredOwnersDirectoryObjectIdMicrosoftGraphUser: t.procedure
    .input(
      z.object({
        'device-id': z.string(),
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
  getDevicesDeviceIdRegisteredUsers: t.procedure
    .input(
      z.object({
        'device-id': z.string(),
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
  getDevicesDeviceIdRegisteredUsersCount: t.procedure
    .input(
      z.object({
        'device-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdRegisteredUsersMicrosoftGraphAppRoleAssignment: t.procedure
    .input(
      z.object({
        'device-id': z.string(),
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
    .output(MicrosoftGraphAppRoleAssignmentCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdRegisteredUsersMicrosoftGraphAppRoleAssignmentCount: t.procedure
    .input(
      z.object({
        'device-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdRegisteredUsersMicrosoftGraphEndpoint: t.procedure
    .input(
      z.object({
        'device-id': z.string(),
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
    .output(MicrosoftGraphEndpointCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdRegisteredUsersMicrosoftGraphEndpointCount: t.procedure
    .input(
      z.object({
        'device-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdRegisteredUsersMicrosoftGraphServicePrincipal: t.procedure
    .input(
      z.object({
        'device-id': z.string(),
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
  getDevicesDeviceIdRegisteredUsersMicrosoftGraphServicePrincipalCount: t.procedure
    .input(
      z.object({
        'device-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdRegisteredUsersMicrosoftGraphUser: t.procedure
    .input(
      z.object({
        'device-id': z.string(),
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
  getDevicesDeviceIdRegisteredUsersMicrosoftGraphUserCount: t.procedure
    .input(
      z.object({
        'device-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdRegisteredUsersDirectoryObjectId: t.procedure
    .input(
      z.object({
        'device-id': z.string(),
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
  getDevicesDeviceIdRegisteredUsersDirectoryObjectIdMicrosoftGraphAppRoleAssignment: t.procedure
    .input(
      z.object({
        'device-id': z.string(),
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
    .output(MicrosoftGraphAppRoleAssignmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdRegisteredUsersDirectoryObjectIdMicrosoftGraphEndpoint: t.procedure
    .input(
      z.object({
        'device-id': z.string(),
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
    .output(MicrosoftGraphEndpointSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdRegisteredUsersDirectoryObjectIdMicrosoftGraphServicePrincipal: t.procedure
    .input(
      z.object({
        'device-id': z.string(),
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
  getDevicesDeviceIdRegisteredUsersDirectoryObjectIdMicrosoftGraphUser: t.procedure
    .input(
      z.object({
        'device-id': z.string(),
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
  getDevicesDeviceIdTransitiveMemberOf: t.procedure
    .input(
      z.object({
        'device-id': z.string(),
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
  getDevicesDeviceIdTransitiveMemberOfCount: t.procedure
    .input(
      z.object({
        'device-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdTransitiveMemberOfMicrosoftGraphApplication: t.procedure
    .input(
      z.object({
        'device-id': z.string(),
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
  getDevicesDeviceIdTransitiveMemberOfMicrosoftGraphApplicationCount: t.procedure
    .input(
      z.object({
        'device-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdTransitiveMemberOfMicrosoftGraphDevice: t.procedure
    .input(
      z.object({
        'device-id': z.string(),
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
  getDevicesDeviceIdTransitiveMemberOfMicrosoftGraphDeviceCount: t.procedure
    .input(
      z.object({
        'device-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdTransitiveMemberOfMicrosoftGraphGroup: t.procedure
    .input(
      z.object({
        'device-id': z.string(),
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
  getDevicesDeviceIdTransitiveMemberOfMicrosoftGraphGroupCount: t.procedure
    .input(
      z.object({
        'device-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdTransitiveMemberOfMicrosoftGraphOrgContact: t.procedure
    .input(
      z.object({
        'device-id': z.string(),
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
  getDevicesDeviceIdTransitiveMemberOfMicrosoftGraphOrgContactCount: t.procedure
    .input(
      z.object({
        'device-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdTransitiveMemberOfMicrosoftGraphServicePrincipal: t.procedure
    .input(
      z.object({
        'device-id': z.string(),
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
  getDevicesDeviceIdTransitiveMemberOfMicrosoftGraphServicePrincipalCount: t.procedure
    .input(
      z.object({
        'device-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdTransitiveMemberOfMicrosoftGraphUser: t.procedure
    .input(
      z.object({
        'device-id': z.string(),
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
  getDevicesDeviceIdTransitiveMemberOfMicrosoftGraphUserCount: t.procedure
    .input(
      z.object({
        'device-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdTransitiveMemberOfDirectoryObjectId: t.procedure
    .input(
      z.object({
        'device-id': z.string(),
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
  getDevicesDeviceIdTransitiveMemberOfDirectoryObjectIdMicrosoftGraphApplication: t.procedure
    .input(
      z.object({
        'device-id': z.string(),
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
  getDevicesDeviceIdTransitiveMemberOfDirectoryObjectIdMicrosoftGraphDevice: t.procedure
    .input(
      z.object({
        'device-id': z.string(),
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
  getDevicesDeviceIdTransitiveMemberOfDirectoryObjectIdMicrosoftGraphGroup: t.procedure
    .input(
      z.object({
        'device-id': z.string(),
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
  getDevicesDeviceIdTransitiveMemberOfDirectoryObjectIdMicrosoftGraphOrgContact: t.procedure
    .input(
      z.object({
        'device-id': z.string(),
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
  getDevicesDeviceIdTransitiveMemberOfDirectoryObjectIdMicrosoftGraphServicePrincipal: t.procedure
    .input(
      z.object({
        'device-id': z.string(),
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
  getDevicesDeviceIdTransitiveMemberOfDirectoryObjectIdMicrosoftGraphUser: t.procedure
    .input(
      z.object({
        'device-id': z.string(),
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
