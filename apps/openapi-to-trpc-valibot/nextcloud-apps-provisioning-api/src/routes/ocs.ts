import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  GroupDetailsSchema,
  OCSMetaSchema,
  UserDetailsGroupDisplaynameSchema,
  UserDetailsSchema,
} from '../components'

const t = initTRPC.create()

export const ocsRouter = t.router({
  getOcsV2PhpCloudApps: t.procedure
    .input(v.object({ filter: v.optional(v.nullable(v.picklist(['enabled', 'disabled'])), null) }))
    .output(
      v.object({
        ocs: v.object({ meta: OCSMetaSchema, data: v.object({ apps: v.array(v.string()) }) }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpCloudAppsApp: t.procedure
    .input(v.object({ app: v.string() }))
    .output(
      v.object({
        ocs: v.object({
          meta: OCSMetaSchema,
          data: v.record(v.string(), v.nullable(v.object({}))),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpCloudAppsApp: t.procedure
    .input(v.object({ app: v.string() }))
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpCloudAppsApp: t.procedure
    .input(v.object({ app: v.string() }))
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpCloudGroupsGroupIdSubadmins: t.procedure
    .input(v.object({ groupId: v.pipe(v.string(), v.regex(/^.+$/)) }))
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(v.string()) }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpCloudGroups: t.procedure
    .input(
      v.object({
        search: v.optional(v.string(), ''),
        limit: v.optional(
          v.nullable(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          null,
        ),
        offset: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          0n,
        ),
      }),
    )
    .output(
      v.object({
        ocs: v.object({ meta: OCSMetaSchema, data: v.object({ groups: v.array(v.string()) }) }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpCloudGroups: t.procedure
    .input(
      v.object({
        groupid: v.pipe(v.string(), v.description('ID of the group')),
        displayname: v.pipe(v.optional(v.string(), ''), v.description('Display name of the group')),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpCloudGroupsGroupId: t.procedure
    .input(v.object({ groupId: v.pipe(v.string(), v.regex(/^.+$/)) }))
    .output(
      v.object({
        ocs: v.object({ meta: OCSMetaSchema, data: v.object({ users: v.array(v.string()) }) }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpCloudGroupsGroupId: t.procedure
    .input(
      v.object({
        groupId: v.pipe(v.string(), v.regex(/^.+$/)),
        key: v.pipe(v.string(), v.description("Key to update, only 'displayname'")),
        value: v.pipe(v.string(), v.description('New value for the key')),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpCloudGroupsGroupId: t.procedure
    .input(v.object({ groupId: v.pipe(v.string(), v.regex(/^.+$/)) }))
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpCloudUsersRecent: t.procedure
    .input(
      v.object({
        search: v.optional(v.string(), ''),
        limit: v.optional(
          v.nullable(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          null,
        ),
        offset: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          0n,
        ),
        enabled: v.optional(v.nullable(v.boolean()), null),
      }),
    )
    .output(
      v.object({
        ocs: v.object({
          meta: OCSMetaSchema,
          data: v.object({
            users: v.record(v.string(), v.union([UserDetailsSchema, v.object({ id: v.string() })])),
          }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpCloudUsersUserIdSubadmins: t.procedure
    .input(v.object({ userId: v.string() }))
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(v.string()) }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpCloudUsersUserIdSubadmins: t.procedure
    .input(
      v.object({
        userId: v.string(),
        groupid: v.pipe(v.string(), v.description('ID of the group')),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpCloudUsersUserIdSubadmins: t.procedure
    .input(v.object({ userId: v.string(), groupid: v.string() }))
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsProvisioningApiApiV1ConfigApps: t.procedure
    .output(
      v.object({
        ocs: v.object({ meta: OCSMetaSchema, data: v.object({ data: v.array(v.string()) }) }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsProvisioningApiApiV1ConfigAppsApp: t.procedure
    .input(v.object({ app: v.string() }))
    .output(
      v.object({
        ocs: v.object({ meta: OCSMetaSchema, data: v.object({ data: v.array(v.string()) }) }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsProvisioningApiApiV1ConfigAppsAppKey: t.procedure
    .input(v.object({ app: v.string(), key: v.string(), defaultValue: v.optional(v.string(), '') }))
    .output(
      v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.object({ data: v.string() }) }) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsProvisioningApiApiV1ConfigAppsAppKey: t.procedure
    .input(
      v.object({
        app: v.string(),
        key: v.string(),
        value: v.pipe(v.string(), v.description('New value for the key')),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsProvisioningApiApiV1ConfigAppsAppKey: t.procedure
    .input(v.object({ app: v.string(), key: v.string() }))
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpCloudGroupsDetails: t.procedure
    .input(
      v.object({
        search: v.optional(v.string(), ''),
        limit: v.optional(
          v.nullable(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          null,
        ),
        offset: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          0n,
        ),
      }),
    )
    .output(
      v.object({
        ocs: v.object({
          meta: OCSMetaSchema,
          data: v.object({ groups: v.array(GroupDetailsSchema) }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpCloudGroupsGroupIdUsers: t.procedure
    .input(v.object({ groupId: v.pipe(v.string(), v.regex(/^.+$/)) }))
    .output(
      v.object({
        ocs: v.object({ meta: OCSMetaSchema, data: v.object({ users: v.array(v.string()) }) }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpCloudGroupsGroupIdUsersDetails: t.procedure
    .input(
      v.object({
        groupId: v.pipe(v.string(), v.regex(/^.+$/)),
        search: v.optional(v.string(), ''),
        limit: v.optional(
          v.nullable(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          null,
        ),
        offset: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          0n,
        ),
        enabled: v.optional(v.nullable(v.boolean()), null),
      }),
    )
    .output(
      v.object({
        ocs: v.object({
          meta: OCSMetaSchema,
          data: v.object({
            users: v.record(v.string(), v.union([UserDetailsSchema, v.object({ id: v.string() })])),
            groups: v.array(UserDetailsGroupDisplaynameSchema),
          }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpCloudUsers: t.procedure
    .input(
      v.object({
        search: v.optional(v.string(), ''),
        limit: v.optional(
          v.nullable(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          null,
        ),
        offset: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          0n,
        ),
      }),
    )
    .output(
      v.object({
        ocs: v.object({ meta: OCSMetaSchema, data: v.object({ users: v.array(v.string()) }) }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpCloudUsers: t.procedure
    .input(
      v.object({
        userid: v.pipe(v.string(), v.description('ID of the user')),
        password: v.pipe(v.optional(v.string(), ''), v.description('Password of the user')),
        displayName: v.pipe(v.optional(v.string(), ''), v.description('Display name of the user')),
        email: v.pipe(v.optional(v.string(), ''), v.description('Email of the user')),
        groups: v.pipe(v.optional(v.array(v.string()), []), v.description('Groups of the user')),
        subadmin: v.pipe(
          v.optional(v.array(v.string()), []),
          v.description('Groups where the user is subadmin'),
        ),
        quota: v.pipe(v.optional(v.string(), ''), v.description('Quota of the user')),
        language: v.pipe(v.optional(v.string(), ''), v.description('Language of the user')),
        manager: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('Manager of the user'),
        ),
      }),
    )
    .output(
      v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.object({ id: v.string() }) }) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpCloudUsersDetails: t.procedure
    .input(
      v.object({
        search: v.optional(v.string(), ''),
        limit: v.optional(
          v.nullable(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          null,
        ),
        offset: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          0n,
        ),
        enabled: v.optional(v.nullable(v.boolean()), null),
      }),
    )
    .output(
      v.object({
        ocs: v.object({
          meta: OCSMetaSchema,
          data: v.object({
            users: v.record(v.string(), v.union([UserDetailsSchema, v.object({ id: v.string() })])),
            groups: v.array(UserDetailsGroupDisplaynameSchema),
          }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpCloudUsersDisabled: t.procedure
    .input(
      v.object({
        search: v.optional(v.string(), ''),
        limit: v.optional(
          v.nullable(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          null,
        ),
        offset: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          0n,
        ),
      }),
    )
    .output(
      v.object({
        ocs: v.object({
          meta: OCSMetaSchema,
          data: v.object({
            users: v.record(v.string(), v.union([UserDetailsSchema, v.object({ id: v.string() })])),
          }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpCloudUsersSearchByPhone: t.procedure
    .input(
      v.object({
        location: v.pipe(
          v.string(),
          v.description('Location of the phone number (for country code)'),
        ),
        search: v.pipe(
          v.record(v.string(), v.array(v.string())),
          v.description('Phone numbers to search for'),
        ),
      }),
    )
    .output(
      v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.record(v.string(), v.string()) }) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpCloudUsersUserId: t.procedure
    .input(v.object({ userId: v.string() }))
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: UserDetailsSchema }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpCloudUsersUserId: t.procedure
    .input(
      v.object({
        userId: v.string(),
        key: v.pipe(v.string(), v.description('Key that will be updated')),
        value: v.pipe(v.string(), v.description('New value for the key')),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpCloudUsersUserId: t.procedure
    .input(v.object({ userId: v.string() }))
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOcsV2PhpCloudUsersUserId: t.procedure
    .input(
      v.object({
        userId: v.string(),
        displayName: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('New display name (null = no change)'),
        ),
        password: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('New password (null = no change)'),
        ),
        email: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description("New primary email (null = no change, '' = clear)"),
        ),
        quota: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('New quota e.g. "5 GB" (null = no change)'),
        ),
        language: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('Language code e.g. "de" (null = no change)'),
        ),
        manager: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description("Manager user ID (null = no change, '' = clear)"),
        ),
        groups: v.pipe(
          v.optional(v.nullable(v.array(v.string())), null),
          v.description('Group IDs to assign (null = no change, [] = remove all)'),
        ),
        subadminGroups: v.pipe(
          v.optional(v.nullable(v.array(v.string())), null),
          v.description('Subadmin group IDs (null = no change, [] = remove all)'),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: UserDetailsSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpCloudUser: t.procedure
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: UserDetailsSchema }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpCloudUserFields: t.procedure
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(v.string()) }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpCloudUserFieldsUserId: t.procedure
    .input(v.object({ userId: v.string() }))
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(v.string()) }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpCloudUserApps: t.procedure
    .output(
      v.object({
        ocs: v.object({ meta: OCSMetaSchema, data: v.object({ apps: v.array(v.string()) }) }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpCloudUsersUserIdCollectionName: t.procedure
    .input(
      v.object({
        userId: v.string(),
        collectionName: v.pipe(v.string(), v.regex(/^(?!enable$|disable$)[a-zA-Z0-9_]*$/)),
        key: v.pipe(v.string(), v.description('Key that will be updated')),
        value: v.pipe(v.string(), v.description('New value for the key')),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpCloudUsersUserIdWipe: t.procedure
    .input(v.object({ userId: v.string() }))
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpCloudUsersUserIdEnable: t.procedure
    .input(v.object({ userId: v.string() }))
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpCloudUsersUserIdDisable: t.procedure
    .input(v.object({ userId: v.string() }))
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpCloudUsersUserIdGroups: t.procedure
    .input(v.object({ userId: v.string() }))
    .output(
      v.object({
        ocs: v.object({ meta: OCSMetaSchema, data: v.object({ groups: v.array(v.string()) }) }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpCloudUsersUserIdGroups: t.procedure
    .input(
      v.object({
        userId: v.string(),
        groupid: v.pipe(v.optional(v.string(), ''), v.description('ID of the group')),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpCloudUsersUserIdGroups: t.procedure
    .input(v.object({ userId: v.string(), groupid: v.string() }))
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpCloudUsersUserIdGroupsDetails: t.procedure
    .input(v.object({ userId: v.string() }))
    .output(
      v.object({
        ocs: v.object({
          meta: OCSMetaSchema,
          data: v.object({ groups: v.array(GroupDetailsSchema) }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpCloudUsersUserIdSubadminsDetails: t.procedure
    .input(v.object({ userId: v.string() }))
    .output(
      v.object({
        ocs: v.object({
          meta: OCSMetaSchema,
          data: v.object({ groups: v.array(GroupDetailsSchema) }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpCloudUsersUserIdWelcome: t.procedure
    .input(v.object({ userId: v.string() }))
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsProvisioningApiApiV1ConfigUsersAppIdConfigKey: t.procedure
    .input(
      v.object({
        appId: v.string(),
        configKey: v.string(),
        configValue: v.pipe(v.string(), v.description('New value')),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsProvisioningApiApiV1ConfigUsersAppIdConfigKey: t.procedure
    .input(v.object({ appId: v.string(), configKey: v.string() }))
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsProvisioningApiApiV1ConfigUsersAppId: t.procedure
    .input(
      v.object({
        appId: v.string(),
        configs: v.pipe(
          v.record(v.string(), v.string()),
          v.description('Key-value pairs of the preferences'),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsProvisioningApiApiV1ConfigUsersAppId: t.procedure
    .input(v.object({ appId: v.string(), 'configKeys[]': v.array(v.string()) }))
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
