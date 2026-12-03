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
  MicrosoftGraphDirectoryRoleCollectionResponseSchema,
  MicrosoftGraphDirectoryRoleSchema,
  MicrosoftGraphExtensionPropertySchema,
  MicrosoftGraphGroupCollectionResponseSchema,
  MicrosoftGraphGroupSchema,
  MicrosoftGraphOrgContactCollectionResponseSchema,
  MicrosoftGraphOrgContactSchema,
  MicrosoftGraphScopedRoleMembershipCollectionResponseSchema,
  MicrosoftGraphScopedRoleMembershipSchema,
  MicrosoftGraphServicePrincipalCollectionResponseSchema,
  MicrosoftGraphServicePrincipalSchema,
  MicrosoftGraphUserCollectionResponseSchema,
  MicrosoftGraphUserSchema,
  StringCollectionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const directoryRolesRouter = t.router({
  getDirectoryRoles: t.procedure
    .input(
      z.object({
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
              'description',
              'description desc',
              'displayName',
              'displayName desc',
              'roleTemplateId',
              'roleTemplateId desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'deletedDateTime',
              'description',
              'displayName',
              'roleTemplateId',
              'members',
              'scopedMembers',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'members', 'scopedMembers']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphDirectoryRoleCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDirectoryRoles: t.procedure
    .input(MicrosoftGraphDirectoryRoleSchema)
    .output(MicrosoftGraphDirectoryRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDirectoryRolesCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDirectoryRolesMicrosoftGraphDelta: t.procedure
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
              'description',
              'displayName',
              'roleTemplateId',
              'members',
              'scopedMembers',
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
              'description',
              'description desc',
              'displayName',
              'displayName desc',
              'roleTemplateId',
              'roleTemplateId desc',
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
            .array(z.union([MicrosoftGraphDirectoryRoleSchema, z.object({}).nullable()]))
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDirectoryRolesMicrosoftGraphGetAvailableExtensionProperties: t.procedure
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
  postDirectoryRolesMicrosoftGraphGetByIds: t.procedure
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
  postDirectoryRolesMicrosoftGraphValidateProperties: t.procedure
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
  getDirectoryRolesDirectoryRoleId: t.procedure
    .input(
      z.object({
        'directoryRole-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'deletedDateTime',
              'description',
              'displayName',
              'roleTemplateId',
              'members',
              'scopedMembers',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'members', 'scopedMembers']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphDirectoryRoleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDirectoryRolesDirectoryRoleId: t.procedure
    .input(z.object({ 'directoryRole-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDirectoryRolesDirectoryRoleId: t.procedure
    .input(z.object({ 'directoryRole-id': z.string(), body: MicrosoftGraphDirectoryRoleSchema }))
    .output(MicrosoftGraphDirectoryRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDirectoryRolesDirectoryRoleIdMembers: t.procedure
    .input(
      z.object({
        'directoryRole-id': z.string(),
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
  getDirectoryRolesDirectoryRoleIdMembersCount: t.procedure
    .input(
      z.object({
        'directoryRole-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDirectoryRolesDirectoryRoleIdMembersRef: t.procedure
    .input(
      z.object({
        'directoryRole-id': z.string(),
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
  postDirectoryRolesDirectoryRoleIdMembersRef: t.procedure
    .input(z.object({ 'directoryRole-id': z.string(), '@odata.id': z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDirectoryRolesDirectoryRoleIdMembersMicrosoftGraphApplication: t.procedure
    .input(
      z.object({
        'directoryRole-id': z.string(),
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
  getDirectoryRolesDirectoryRoleIdMembersMicrosoftGraphApplicationCount: t.procedure
    .input(
      z.object({
        'directoryRole-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDirectoryRolesDirectoryRoleIdMembersMicrosoftGraphDevice: t.procedure
    .input(
      z.object({
        'directoryRole-id': z.string(),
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
  getDirectoryRolesDirectoryRoleIdMembersMicrosoftGraphDeviceCount: t.procedure
    .input(
      z.object({
        'directoryRole-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDirectoryRolesDirectoryRoleIdMembersMicrosoftGraphGroup: t.procedure
    .input(
      z.object({
        'directoryRole-id': z.string(),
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
  getDirectoryRolesDirectoryRoleIdMembersMicrosoftGraphGroupCount: t.procedure
    .input(
      z.object({
        'directoryRole-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDirectoryRolesDirectoryRoleIdMembersMicrosoftGraphOrgContact: t.procedure
    .input(
      z.object({
        'directoryRole-id': z.string(),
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
  getDirectoryRolesDirectoryRoleIdMembersMicrosoftGraphOrgContactCount: t.procedure
    .input(
      z.object({
        'directoryRole-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDirectoryRolesDirectoryRoleIdMembersMicrosoftGraphServicePrincipal: t.procedure
    .input(
      z.object({
        'directoryRole-id': z.string(),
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
  getDirectoryRolesDirectoryRoleIdMembersMicrosoftGraphServicePrincipalCount: t.procedure
    .input(
      z.object({
        'directoryRole-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDirectoryRolesDirectoryRoleIdMembersMicrosoftGraphUser: t.procedure
    .input(
      z.object({
        'directoryRole-id': z.string(),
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
  getDirectoryRolesDirectoryRoleIdMembersMicrosoftGraphUserCount: t.procedure
    .input(
      z.object({
        'directoryRole-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDirectoryRolesDirectoryRoleIdMembersDirectoryObjectIdRef: t.procedure
    .input(
      z.object({
        'directoryRole-id': z.string(),
        'directoryObject-id': z.string(),
        '@id': z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDirectoryRolesDirectoryRoleIdMembersDirectoryObjectIdMicrosoftGraphApplication: t.procedure
    .input(
      z.object({
        'directoryRole-id': z.string(),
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
  getDirectoryRolesDirectoryRoleIdMembersDirectoryObjectIdMicrosoftGraphDevice: t.procedure
    .input(
      z.object({
        'directoryRole-id': z.string(),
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
  getDirectoryRolesDirectoryRoleIdMembersDirectoryObjectIdMicrosoftGraphGroup: t.procedure
    .input(
      z.object({
        'directoryRole-id': z.string(),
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
  getDirectoryRolesDirectoryRoleIdMembersDirectoryObjectIdMicrosoftGraphOrgContact: t.procedure
    .input(
      z.object({
        'directoryRole-id': z.string(),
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
  getDirectoryRolesDirectoryRoleIdMembersDirectoryObjectIdMicrosoftGraphServicePrincipal:
    t.procedure
      .input(
        z.object({
          'directoryRole-id': z.string(),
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
  getDirectoryRolesDirectoryRoleIdMembersDirectoryObjectIdMicrosoftGraphUser: t.procedure
    .input(
      z.object({
        'directoryRole-id': z.string(),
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
  postDirectoryRolesDirectoryRoleIdMicrosoftGraphCheckMemberGroups: t.procedure
    .input(
      z.object({ 'directoryRole-id': z.string(), groupIds: z.array(z.string()).exactOptional() }),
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
  postDirectoryRolesDirectoryRoleIdMicrosoftGraphCheckMemberObjects: t.procedure
    .input(z.object({ 'directoryRole-id': z.string(), ids: z.array(z.string()).exactOptional() }))
    .output(
      z.intersection(
        BaseCollectionPaginationCountResponseSchema,
        z.object({ value: z.array(z.string()).exactOptional() }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDirectoryRolesDirectoryRoleIdMicrosoftGraphGetMemberGroups: t.procedure
    .input(
      z.object({
        'directoryRole-id': z.string(),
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
  postDirectoryRolesDirectoryRoleIdMicrosoftGraphGetMemberObjects: t.procedure
    .input(
      z.object({
        'directoryRole-id': z.string(),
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
  postDirectoryRolesDirectoryRoleIdMicrosoftGraphRestore: t.procedure
    .input(z.object({ 'directoryRole-id': z.string() }))
    .output(z.union([MicrosoftGraphDirectoryObjectSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDirectoryRolesDirectoryRoleIdScopedMembers: t.procedure
    .input(
      z.object({
        'directoryRole-id': z.string(),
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
              'administrativeUnitId',
              'administrativeUnitId desc',
              'roleId',
              'roleId desc',
              'roleMemberInfo',
              'roleMemberInfo desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'administrativeUnitId', 'roleId', 'roleMemberInfo']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphScopedRoleMembershipCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDirectoryRolesDirectoryRoleIdScopedMembers: t.procedure
    .input(
      z.object({ 'directoryRole-id': z.string(), body: MicrosoftGraphScopedRoleMembershipSchema }),
    )
    .output(MicrosoftGraphScopedRoleMembershipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDirectoryRolesDirectoryRoleIdScopedMembersCount: t.procedure
    .input(
      z.object({
        'directoryRole-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDirectoryRolesDirectoryRoleIdScopedMembersScopedRoleMembershipId: t.procedure
    .input(
      z.object({
        'directoryRole-id': z.string(),
        'scopedRoleMembership-id': z.string(),
        $select: z
          .array(z.enum(['id', 'administrativeUnitId', 'roleId', 'roleMemberInfo']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphScopedRoleMembershipSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDirectoryRolesDirectoryRoleIdScopedMembersScopedRoleMembershipId: t.procedure
    .input(z.object({ 'directoryRole-id': z.string(), 'scopedRoleMembership-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDirectoryRolesDirectoryRoleIdScopedMembersScopedRoleMembershipId: t.procedure
    .input(
      z.object({
        'directoryRole-id': z.string(),
        'scopedRoleMembership-id': z.string(),
        body: MicrosoftGraphScopedRoleMembershipSchema,
      }),
    )
    .output(MicrosoftGraphScopedRoleMembershipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
