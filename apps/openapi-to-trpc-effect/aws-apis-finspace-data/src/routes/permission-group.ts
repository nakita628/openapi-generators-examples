import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          permissionGroupId: Schema.String.check(
            Schema.isPattern(/.*\S.*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 26, {
              expected: 'a string of at most 26 characters',
            }),
          ),
          userId: Schema.String.check(
            Schema.isPattern(/.*\S.*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 26, {
              expected: 'a string of at most 26 characters',
            }),
          ),
          clientToken: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/.*\S.*/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({ description: 'Idempotence Token for API operations' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssociateUserToPermissionGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePermissionGroupPermissionGroupIdUsersUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          permissionGroupId: Schema.String.check(
            Schema.isPattern(/.*\S.*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 26, {
              expected: 'a string of at most 26 characters',
            }),
          ),
          userId: Schema.String.check(
            Schema.isPattern(/.*\S.*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 26, {
              expected: 'a string of at most 26 characters',
            }),
          ),
          clientToken: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/.*\S.*/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({ description: 'Idempotence Token for API operations' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DisassociateUserFromPermissionGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPermissionGroup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.check(
            Schema.isPattern(/.*\S.*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({ description: 'The name of the permission group.' }),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\s\S]*/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 4000, {
                expected: 'a string of at most 4000 characters',
              }),
            ).annotate({ description: 'A brief description for the permission group.' }),
          ),
          applicationPermissions: Schema.Array(ApplicationPermissionSchema).annotate({
            description:
              "<p>The option to indicate FinSpace application permissions that are granted to a specific group.</p> <important> <p>When assigning application permissions, be aware that the permission <code>ManageUsersAndGroups</code> allows users to grant themselves or others access to any functionality in their FinSpace environment's application. It should only be granted to trusted users.</p> </important> <ul> <li> <p> <code>CreateDataset</code> – Group members can create new datasets.</p> </li> <li> <p> <code>ManageClusters</code> – Group members can manage Apache Spark clusters from FinSpace notebooks.</p> </li> <li> <p> <code>ManageUsersAndGroups</code> – Group members can manage users and permission groups. This is a privileged permission that allows users to grant themselves or others access to any functionality in the application. It should only be granted to trusted users.</p> </li> <li> <p> <code>ManageAttributeSets</code> – Group members can manage attribute sets.</p> </li> <li> <p> <code>ViewAuditData</code> – Group members can view audit data.</p> </li> <li> <p> <code>AccessNotebooks</code> – Group members will have access to FinSpace notebooks.</p> </li> <li> <p> <code>GetTemporaryCredentials</code> – Group members can get temporary API credentials.</p> </li> </ul>",
          }),
          clientToken: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/.*\S.*/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({ description: 'Idempotence Token for API operations' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreatePermissionGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPermissionGroupPermissionGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          permissionGroupId: Schema.String.check(
            Schema.isPattern(/.*\S.*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 26, {
              expected: 'a string of at most 26 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetPermissionGroupResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPermissionGroupPermissionGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          permissionGroupId: Schema.String.check(
            Schema.isPattern(/.*\S.*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 26, {
              expected: 'a string of at most 26 characters',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/.*\S.*/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'The name of the permission group.' }),
          ),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\s\S]*/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 4000, {
                expected: 'a string of at most 4000 characters',
              }),
            ).annotate({ description: 'A brief description for the permission group.' }),
          ),
          applicationPermissions: Schema.optionalKey(
            Schema.Array(ApplicationPermissionSchema).annotate({
              description:
                "<p>The permissions that are granted to a specific group for accessing the FinSpace application.</p> <important> <p>When assigning application permissions, be aware that the permission <code>ManageUsersAndGroups</code> allows users to grant themselves or others access to any functionality in their FinSpace environment's application. It should only be granted to trusted users.</p> </important> <ul> <li> <p> <code>CreateDataset</code> – Group members can create new datasets.</p> </li> <li> <p> <code>ManageClusters</code> – Group members can manage Apache Spark clusters from FinSpace notebooks.</p> </li> <li> <p> <code>ManageUsersAndGroups</code> – Group members can manage users and permission groups. This is a privileged permission that allows users to grant themselves or others access to any functionality in the application. It should only be granted to trusted users.</p> </li> <li> <p> <code>ManageAttributeSets</code> – Group members can manage attribute sets.</p> </li> <li> <p> <code>ViewAuditData</code> – Group members can view audit data.</p> </li> <li> <p> <code>AccessNotebooks</code> – Group members will have access to FinSpace notebooks.</p> </li> <li> <p> <code>GetTemporaryCredentials</code> – Group members can get temporary API credentials.</p> </li> </ul>",
            }),
          ),
          clientToken: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/.*\S.*/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({ description: 'Idempotence Token for API operations' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdatePermissionGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePermissionGroupPermissionGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          permissionGroupId: Schema.String.check(
            Schema.isPattern(/.*\S.*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 26, {
              expected: 'a string of at most 26 characters',
            }),
          ),
          clientToken: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/.*\S.*/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({ description: 'Idempotence Token for API operations' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeletePermissionGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPermissionGroupPermissionGroupIdUsersMaxResults: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          permissionGroupId: Schema.String.check(
            Schema.isPattern(/.*\S.*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 26, {
              expected: 'a string of at most 26 characters',
            }),
          ),
          nextToken: Schema.optionalKey(Schema.String),
          maxResults: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListUsersByPermissionGroupResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
