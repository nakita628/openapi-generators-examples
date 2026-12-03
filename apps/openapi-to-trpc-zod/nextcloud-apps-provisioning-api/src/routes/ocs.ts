import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  GroupDetailsSchema,
  OCSMetaSchema,
  UserDetailsGroupDisplaynameSchema,
  UserDetailsSchema,
} from '../components'

const t = initTRPC.create()

export const ocsRouter = t.router({
  getOcsV2PhpCloudApps: t.procedure
    .input(
      z.object({
        filter: z.enum(['enabled', 'disabled']).nullable().default(null).exactOptional(),
      }),
    )
    .output(
      z.object({
        ocs: z.object({ meta: OCSMetaSchema, data: z.object({ apps: z.array(z.string()) }) }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpCloudAppsApp: t.procedure
    .input(z.object({ app: z.string() }))
    .output(
      z.object({
        ocs: z.object({ meta: OCSMetaSchema, data: z.record(z.string(), z.object({}).nullable()) }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpCloudAppsApp: t.procedure
    .input(z.object({ app: z.string() }))
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpCloudAppsApp: t.procedure
    .input(z.object({ app: z.string() }))
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpCloudGroupsGroupIdSubadmins: t.procedure
    .input(z.object({ groupId: z.string().regex(/^.+$/) }))
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(z.string()) }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpCloudGroups: t.procedure
    .input(
      z.object({
        search: z.string().default('').exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable()
          .default(null)
          .exactOptional(),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        ocs: z.object({ meta: OCSMetaSchema, data: z.object({ groups: z.array(z.string()) }) }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpCloudGroups: t.procedure
    .input(
      z.object({
        groupid: z.string().meta({ description: 'ID of the group' }),
        displayname: z
          .string()
          .default('')
          .meta({ description: 'Display name of the group' })
          .exactOptional(),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpCloudGroupsGroupId: t.procedure
    .input(z.object({ groupId: z.string().regex(/^.+$/) }))
    .output(
      z.object({
        ocs: z.object({ meta: OCSMetaSchema, data: z.object({ users: z.array(z.string()) }) }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpCloudGroupsGroupId: t.procedure
    .input(
      z.object({
        groupId: z.string().regex(/^.+$/),
        key: z.string().meta({ description: "Key to update, only 'displayname'" }),
        value: z.string().meta({ description: 'New value for the key' }),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpCloudGroupsGroupId: t.procedure
    .input(z.object({ groupId: z.string().regex(/^.+$/) }))
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpCloudUsersRecent: t.procedure
    .input(
      z.object({
        search: z.string().default('').exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable()
          .default(null)
          .exactOptional(),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .exactOptional(),
        enabled: z.boolean().nullable().default(null).exactOptional(),
      }),
    )
    .output(
      z.object({
        ocs: z.object({
          meta: OCSMetaSchema,
          data: z.object({
            users: z.record(z.string(), z.union([UserDetailsSchema, z.object({ id: z.string() })])),
          }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpCloudUsersUserIdSubadmins: t.procedure
    .input(z.object({ userId: z.string() }))
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(z.string()) }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpCloudUsersUserIdSubadmins: t.procedure
    .input(
      z.object({
        userId: z.string(),
        groupid: z.string().meta({ description: 'ID of the group' }),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpCloudUsersUserIdSubadmins: t.procedure
    .input(z.object({ userId: z.string(), groupid: z.string() }))
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsProvisioningApiApiV1ConfigApps: t.procedure
    .output(
      z.object({
        ocs: z.object({ meta: OCSMetaSchema, data: z.object({ data: z.array(z.string()) }) }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsProvisioningApiApiV1ConfigAppsApp: t.procedure
    .input(z.object({ app: z.string() }))
    .output(
      z.object({
        ocs: z.object({ meta: OCSMetaSchema, data: z.object({ data: z.array(z.string()) }) }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsProvisioningApiApiV1ConfigAppsAppKey: t.procedure
    .input(
      z.object({
        app: z.string(),
        key: z.string(),
        defaultValue: z.string().default('').exactOptional(),
      }),
    )
    .output(
      z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.object({ data: z.string() }) }) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsProvisioningApiApiV1ConfigAppsAppKey: t.procedure
    .input(
      z.object({
        app: z.string(),
        key: z.string(),
        value: z.string().meta({ description: 'New value for the key' }),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsProvisioningApiApiV1ConfigAppsAppKey: t.procedure
    .input(z.object({ app: z.string(), key: z.string() }))
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpCloudGroupsDetails: t.procedure
    .input(
      z.object({
        search: z.string().default('').exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable()
          .default(null)
          .exactOptional(),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        ocs: z.object({
          meta: OCSMetaSchema,
          data: z.object({ groups: z.array(GroupDetailsSchema) }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpCloudGroupsGroupIdUsers: t.procedure
    .input(z.object({ groupId: z.string().regex(/^.+$/) }))
    .output(
      z.object({
        ocs: z.object({ meta: OCSMetaSchema, data: z.object({ users: z.array(z.string()) }) }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpCloudGroupsGroupIdUsersDetails: t.procedure
    .input(
      z.object({
        groupId: z.string().regex(/^.+$/),
        search: z.string().default('').exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable()
          .default(null)
          .exactOptional(),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .exactOptional(),
        enabled: z.boolean().nullable().default(null).exactOptional(),
      }),
    )
    .output(
      z.object({
        ocs: z.object({
          meta: OCSMetaSchema,
          data: z.object({
            users: z.record(z.string(), z.union([UserDetailsSchema, z.object({ id: z.string() })])),
            groups: z.array(UserDetailsGroupDisplaynameSchema),
          }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpCloudUsers: t.procedure
    .input(
      z.object({
        search: z.string().default('').exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable()
          .default(null)
          .exactOptional(),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        ocs: z.object({ meta: OCSMetaSchema, data: z.object({ users: z.array(z.string()) }) }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpCloudUsers: t.procedure
    .input(
      z.object({
        userid: z.string().meta({ description: 'ID of the user' }),
        password: z
          .string()
          .default('')
          .meta({ description: 'Password of the user' })
          .exactOptional(),
        displayName: z
          .string()
          .default('')
          .meta({ description: 'Display name of the user' })
          .exactOptional(),
        email: z.string().default('').meta({ description: 'Email of the user' }).exactOptional(),
        groups: z
          .array(z.string())
          .default([])
          .meta({ description: 'Groups of the user' })
          .exactOptional(),
        subadmin: z
          .array(z.string())
          .default([])
          .meta({ description: 'Groups where the user is subadmin' })
          .exactOptional(),
        quota: z.string().default('').meta({ description: 'Quota of the user' }).exactOptional(),
        language: z
          .string()
          .default('')
          .meta({ description: 'Language of the user' })
          .exactOptional(),
        manager: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'Manager of the user' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.object({ id: z.string() }) }) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpCloudUsersDetails: t.procedure
    .input(
      z.object({
        search: z.string().default('').exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable()
          .default(null)
          .exactOptional(),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .exactOptional(),
        enabled: z.boolean().nullable().default(null).exactOptional(),
      }),
    )
    .output(
      z.object({
        ocs: z.object({
          meta: OCSMetaSchema,
          data: z.object({
            users: z.record(z.string(), z.union([UserDetailsSchema, z.object({ id: z.string() })])),
            groups: z.array(UserDetailsGroupDisplaynameSchema),
          }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpCloudUsersDisabled: t.procedure
    .input(
      z.object({
        search: z.string().default('').exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable()
          .default(null)
          .exactOptional(),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        ocs: z.object({
          meta: OCSMetaSchema,
          data: z.object({
            users: z.record(z.string(), z.union([UserDetailsSchema, z.object({ id: z.string() })])),
          }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpCloudUsersSearchByPhone: t.procedure
    .input(
      z.object({
        location: z
          .string()
          .meta({ description: 'Location of the phone number (for country code)' }),
        search: z
          .record(z.string(), z.array(z.string()))
          .meta({ description: 'Phone numbers to search for' }),
      }),
    )
    .output(
      z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.record(z.string(), z.string()) }) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpCloudUsersUserId: t.procedure
    .input(z.object({ userId: z.string() }))
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: UserDetailsSchema }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpCloudUsersUserId: t.procedure
    .input(
      z.object({
        userId: z.string(),
        key: z.string().meta({ description: 'Key that will be updated' }),
        value: z.string().meta({ description: 'New value for the key' }),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpCloudUsersUserId: t.procedure
    .input(z.object({ userId: z.string() }))
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOcsV2PhpCloudUsersUserId: t.procedure
    .input(
      z.object({
        userId: z.string(),
        displayName: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'New display name (null = no change)' })
          .exactOptional(),
        password: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'New password (null = no change)' })
          .exactOptional(),
        email: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: "New primary email (null = no change, '' = clear)" })
          .exactOptional(),
        quota: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'New quota e.g. "5 GB" (null = no change)' })
          .exactOptional(),
        language: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'Language code e.g. "de" (null = no change)' })
          .exactOptional(),
        manager: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: "Manager user ID (null = no change, '' = clear)" })
          .exactOptional(),
        groups: z
          .array(z.string())
          .nullable()
          .default(null)
          .meta({ description: 'Group IDs to assign (null = no change, [] = remove all)' })
          .exactOptional(),
        subadminGroups: z
          .array(z.string())
          .nullable()
          .default(null)
          .meta({ description: 'Subadmin group IDs (null = no change, [] = remove all)' })
          .exactOptional(),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: UserDetailsSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpCloudUser: t.procedure
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: UserDetailsSchema }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpCloudUserFields: t.procedure
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(z.string()) }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpCloudUserFieldsUserId: t.procedure
    .input(z.object({ userId: z.string() }))
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(z.string()) }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpCloudUserApps: t.procedure
    .output(
      z.object({
        ocs: z.object({ meta: OCSMetaSchema, data: z.object({ apps: z.array(z.string()) }) }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpCloudUsersUserIdCollectionName: t.procedure
    .input(
      z.object({
        userId: z.string(),
        collectionName: z.string().regex(/^(?!enable$|disable$)[a-zA-Z0-9_]*$/),
        key: z.string().meta({ description: 'Key that will be updated' }),
        value: z.string().meta({ description: 'New value for the key' }),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpCloudUsersUserIdWipe: t.procedure
    .input(z.object({ userId: z.string() }))
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpCloudUsersUserIdEnable: t.procedure
    .input(z.object({ userId: z.string() }))
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpCloudUsersUserIdDisable: t.procedure
    .input(z.object({ userId: z.string() }))
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpCloudUsersUserIdGroups: t.procedure
    .input(z.object({ userId: z.string() }))
    .output(
      z.object({
        ocs: z.object({ meta: OCSMetaSchema, data: z.object({ groups: z.array(z.string()) }) }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpCloudUsersUserIdGroups: t.procedure
    .input(
      z.object({
        userId: z.string(),
        groupid: z.string().default('').meta({ description: 'ID of the group' }).exactOptional(),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpCloudUsersUserIdGroups: t.procedure
    .input(z.object({ userId: z.string(), groupid: z.string() }))
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpCloudUsersUserIdGroupsDetails: t.procedure
    .input(z.object({ userId: z.string() }))
    .output(
      z.object({
        ocs: z.object({
          meta: OCSMetaSchema,
          data: z.object({ groups: z.array(GroupDetailsSchema) }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpCloudUsersUserIdSubadminsDetails: t.procedure
    .input(z.object({ userId: z.string() }))
    .output(
      z.object({
        ocs: z.object({
          meta: OCSMetaSchema,
          data: z.object({ groups: z.array(GroupDetailsSchema) }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpCloudUsersUserIdWelcome: t.procedure
    .input(z.object({ userId: z.string() }))
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsProvisioningApiApiV1ConfigUsersAppIdConfigKey: t.procedure
    .input(
      z.object({
        appId: z.string(),
        configKey: z.string(),
        configValue: z.string().meta({ description: 'New value' }),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsProvisioningApiApiV1ConfigUsersAppIdConfigKey: t.procedure
    .input(z.object({ appId: z.string(), configKey: z.string() }))
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsProvisioningApiApiV1ConfigUsersAppId: t.procedure
    .input(
      z.object({
        appId: z.string(),
        configs: z
          .record(z.string(), z.string())
          .meta({ description: 'Key-value pairs of the preferences' }),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsProvisioningApiApiV1ConfigUsersAppId: t.procedure
    .input(z.object({ appId: z.string(), 'configKeys[]': z.array(z.string()) }))
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
