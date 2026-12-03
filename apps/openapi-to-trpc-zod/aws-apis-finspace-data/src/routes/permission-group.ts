import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ApplicationPermissionSchema,
  AssociateUserToPermissionGroupResponseSchema,
  CreatePermissionGroupResponseSchema,
  DeletePermissionGroupResponseSchema,
  DisassociateUserFromPermissionGroupResponseSchema,
  GetPermissionGroupResponseSchema,
  ListUsersByPermissionGroupResponseSchema,
  UpdatePermissionGroupResponseSchema,
} from '../components'

const t = initTRPC.create()

export const permissionGroupRouter = t.router({
  postPermissionGroupPermissionGroupIdUsersUserId: t.procedure
    .input(
      z.object({
        permissionGroupId: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(26),
        userId: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(26),
        clientToken: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(128)
          .meta({ description: 'Idempotence Token for API operations' })
          .exactOptional(),
      }),
    )
    .output(AssociateUserToPermissionGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePermissionGroupPermissionGroupIdUsersUserId: t.procedure
    .input(
      z.object({
        permissionGroupId: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(26),
        userId: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(26),
        clientToken: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(128)
          .meta({ description: 'Idempotence Token for API operations' })
          .exactOptional(),
      }),
    )
    .output(DisassociateUserFromPermissionGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPermissionGroup: t.procedure
    .input(
      z.object({
        name: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(255)
          .meta({ description: 'The name of the permission group.' }),
        description: z
          .string()
          .regex(/[\s\S]*/)
          .min(1)
          .max(4000)
          .meta({ description: 'A brief description for the permission group.' })
          .exactOptional(),
        applicationPermissions: z
          .array(ApplicationPermissionSchema)
          .meta({
            description:
              "<p>The option to indicate FinSpace application permissions that are granted to a specific group.</p> <important> <p>When assigning application permissions, be aware that the permission <code>ManageUsersAndGroups</code> allows users to grant themselves or others access to any functionality in their FinSpace environment's application. It should only be granted to trusted users.</p> </important> <ul> <li> <p> <code>CreateDataset</code> – Group members can create new datasets.</p> </li> <li> <p> <code>ManageClusters</code> – Group members can manage Apache Spark clusters from FinSpace notebooks.</p> </li> <li> <p> <code>ManageUsersAndGroups</code> – Group members can manage users and permission groups. This is a privileged permission that allows users to grant themselves or others access to any functionality in the application. It should only be granted to trusted users.</p> </li> <li> <p> <code>ManageAttributeSets</code> – Group members can manage attribute sets.</p> </li> <li> <p> <code>ViewAuditData</code> – Group members can view audit data.</p> </li> <li> <p> <code>AccessNotebooks</code> – Group members will have access to FinSpace notebooks.</p> </li> <li> <p> <code>GetTemporaryCredentials</code> – Group members can get temporary API credentials.</p> </li> </ul>",
          }),
        clientToken: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(128)
          .meta({ description: 'Idempotence Token for API operations' })
          .exactOptional(),
      }),
    )
    .output(CreatePermissionGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPermissionGroupPermissionGroupId: t.procedure
    .input(
      z.object({
        permissionGroupId: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(26),
      }),
    )
    .output(GetPermissionGroupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPermissionGroupPermissionGroupId: t.procedure
    .input(
      z.object({
        permissionGroupId: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(26),
        name: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(255)
          .meta({ description: 'The name of the permission group.' })
          .exactOptional(),
        description: z
          .string()
          .regex(/[\s\S]*/)
          .min(1)
          .max(4000)
          .meta({ description: 'A brief description for the permission group.' })
          .exactOptional(),
        applicationPermissions: z
          .array(ApplicationPermissionSchema)
          .meta({
            description:
              "<p>The permissions that are granted to a specific group for accessing the FinSpace application.</p> <important> <p>When assigning application permissions, be aware that the permission <code>ManageUsersAndGroups</code> allows users to grant themselves or others access to any functionality in their FinSpace environment's application. It should only be granted to trusted users.</p> </important> <ul> <li> <p> <code>CreateDataset</code> – Group members can create new datasets.</p> </li> <li> <p> <code>ManageClusters</code> – Group members can manage Apache Spark clusters from FinSpace notebooks.</p> </li> <li> <p> <code>ManageUsersAndGroups</code> – Group members can manage users and permission groups. This is a privileged permission that allows users to grant themselves or others access to any functionality in the application. It should only be granted to trusted users.</p> </li> <li> <p> <code>ManageAttributeSets</code> – Group members can manage attribute sets.</p> </li> <li> <p> <code>ViewAuditData</code> – Group members can view audit data.</p> </li> <li> <p> <code>AccessNotebooks</code> – Group members will have access to FinSpace notebooks.</p> </li> <li> <p> <code>GetTemporaryCredentials</code> – Group members can get temporary API credentials.</p> </li> </ul>",
          })
          .exactOptional(),
        clientToken: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(128)
          .meta({ description: 'Idempotence Token for API operations' })
          .exactOptional(),
      }),
    )
    .output(UpdatePermissionGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePermissionGroupPermissionGroupId: t.procedure
    .input(
      z.object({
        permissionGroupId: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(26),
        clientToken: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(128)
          .meta({ description: 'Idempotence Token for API operations' })
          .exactOptional(),
      }),
    )
    .output(DeletePermissionGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPermissionGroupPermissionGroupIdUsersMaxResults: t.procedure
    .input(
      z.object({
        permissionGroupId: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(26),
        nextToken: z.string().exactOptional(),
        maxResults: z.int().min(1).max(100),
      }),
    )
    .output(ListUsersByPermissionGroupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
