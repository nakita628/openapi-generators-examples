import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CustomPermissionRequestSchema,
  CustomPermissionSchema,
  EndpointSchema,
  InitialPermissionsRequestSchema,
  InitialPermissionsSchema,
  ModelEnumSchema,
  PaginatedCustomPermissionListSchema,
  PaginatedExtraRoleObjectPermissionListSchema,
  PaginatedInitialPermissionsListSchema,
  PaginatedPermissionCheckListSchema,
  PaginatedPermissionListSchema,
  PaginatedRoleAssignedObjectPermissionListSchema,
  PaginatedRoleListSchema,
  PermissionAssignResultSchema,
  PermissionCheckRequestSchema,
  PermissionCheckSchema,
  PermissionSchema,
  RoleRequestSchema,
  RoleSchema,
  UsedBySchema,
} from '../components'

const t = initTRPC.create()

export const rbacRouter = t.router({
  getRbacCustomPermissions: t.procedure
    .input(
      z.object({
        codename: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(PaginatedCustomPermissionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRbacCustomPermissions: t.procedure
    .input(CustomPermissionRequestSchema)
    .output(CustomPermissionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRbacCustomPermissionsId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(CustomPermissionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRbacCustomPermissionsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        codename: z.string().min(1).max(100),
        name: z.string().min(1).max(255),
        model: z.string().min(1),
      }),
    )
    .output(CustomPermissionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRbacCustomPermissionsId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchRbacCustomPermissionsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        codename: z.string().min(1).max(100).exactOptional(),
        name: z.string().min(1).max(255).exactOptional(),
        model: z.string().min(1).exactOptional(),
      }),
    )
    .output(CustomPermissionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRbacEndpoints: t.procedure.output(z.array(EndpointSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRbacInitialPermissions: t.procedure
    .input(
      z.object({
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(PaginatedInitialPermissionsListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRbacInitialPermissions: t.procedure
    .input(InitialPermissionsRequestSchema)
    .output(InitialPermissionsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRbacInitialPermissionsId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(InitialPermissionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRbacInitialPermissionsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        name: z.string().min(1).max(150),
        role: z.uuid(),
        permissions: z.array(z.int()).exactOptional(),
      }),
    )
    .output(InitialPermissionsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRbacInitialPermissionsId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchRbacInitialPermissionsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        name: z.string().min(1).max(150).exactOptional(),
        role: z.uuid().exactOptional(),
        permissions: z.array(z.int()).exactOptional(),
      }),
    )
    .output(InitialPermissionsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRbacInitialPermissionsIdUsedBy: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRbacPermissionChecks: t.procedure
    .input(
      z.object({
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(PaginatedPermissionCheckListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRbacPermissionChecks: t.procedure
    .input(PermissionCheckRequestSchema)
    .output(PermissionCheckSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRbacPermissionChecksCheckUuid: t.procedure
    .input(z.object({ check_uuid: z.uuid() }))
    .output(PermissionCheckSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRbacPermissionChecksCheckUuid: t.procedure
    .input(
      z.object({
        check_uuid: z.uuid(),
        name: z.string().min(1),
        expression: z.string().min(1),
        endpoints: z.array(z.string().min(1)),
      }),
    )
    .output(PermissionCheckSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRbacPermissionChecksCheckUuid: t.procedure
    .input(z.object({ check_uuid: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchRbacPermissionChecksCheckUuid: t.procedure
    .input(
      z.object({
        check_uuid: z.uuid(),
        name: z.string().min(1).exactOptional(),
        expression: z.string().min(1).exactOptional(),
        endpoints: z.array(z.string().min(1)).exactOptional(),
      }),
    )
    .output(PermissionCheckSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRbacPermissionChecksCheckUuidUsedBy: t.procedure
    .input(z.object({ check_uuid: z.uuid() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRbacPermissions: t.procedure
    .input(
      z.object({
        codename: z.string().exactOptional(),
        content_type__app_label: z.string().exactOptional(),
        content_type__model: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        role: z.string().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(PaginatedPermissionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRbacPermissionsId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(PermissionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRbacPermissionsAssignedByRoles: t.procedure
    .input(
      z.object({
        model: z.string(),
        object_pk: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(PaginatedRoleAssignedObjectPermissionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRbacPermissionsAssignedByRolesUuidAssign: t.procedure
    .input(
      z.object({
        uuid: z.uuid(),
        permissions: z.array(z.string().min(1)),
        model: ModelEnumSchema.exactOptional(),
        object_pk: z.string().min(1).exactOptional(),
      }),
    )
    .output(z.array(PermissionAssignResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchRbacPermissionsAssignedByRolesUuidUnassign: t.procedure
    .input(
      z.object({
        uuid: z.uuid(),
        permissions: z.array(z.string().min(1)).exactOptional(),
        model: ModelEnumSchema.exactOptional(),
        object_pk: z.string().min(1).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRbacPermissionsRoles: t.procedure
    .input(
      z.object({
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
        uuid: z.uuid().exactOptional(),
      }),
    )
    .output(PaginatedExtraRoleObjectPermissionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRbacRoles: t.procedure
    .input(
      z.object({
        groups: z.uuid().exactOptional(),
        inherited: z.boolean().exactOptional(),
        managed: z.array(z.string()).exactOptional(),
        managed__isnull: z.boolean().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
        users: z.int().exactOptional(),
      }),
    )
    .output(PaginatedRoleListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRbacRoles: t.procedure
    .input(RoleRequestSchema)
    .output(RoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRbacRolesUuid: t.procedure
    .input(z.object({ uuid: z.uuid() }))
    .output(RoleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRbacRolesUuid: t.procedure
    .input(z.object({ uuid: z.uuid(), name: z.string().min(1) }))
    .output(RoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRbacRolesUuid: t.procedure.input(z.object({ uuid: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchRbacRolesUuid: t.procedure
    .input(z.object({ uuid: z.uuid(), name: z.string().min(1).exactOptional() }))
    .output(RoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRbacRolesUuidAddUser: t.procedure
    .input(z.object({ uuid: z.uuid(), pk: z.int() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRbacRolesUuidRemoveUser: t.procedure
    .input(z.object({ uuid: z.uuid(), pk: z.int() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRbacRolesUuidUsedBy: t.procedure
    .input(z.object({ uuid: z.uuid() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
