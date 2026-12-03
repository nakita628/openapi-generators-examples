import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AllMemberResponseSchema,
  AuditLogQueryResponseSchema,
  BanListResultSchema,
  CategorySchema,
  ChannelSchema,
  CreateServerLegacyResponseSchema,
  DataCreateServerSchema,
  DiscoverRequestSchema,
  EmojiSchema,
  FetchServerResponseSchema,
  FieldsMemberSchema,
  FieldsRoleSchema,
  FieldsServerSchema,
  ISO8601TimestampSchema,
  IdSchema,
  InviteSchema,
  LegacyServerChannelTypeSchema,
  MemberQueryResponseSchema,
  MemberResponseSchema,
  MemberSchema,
  NewRoleResponseSchema,
  OverrideSchema,
  RoleSchema,
  ServerBanSchema,
  ServerSchema,
  SystemMessageChannelsSchema,
  VoiceInformationSchema,
} from '../components'

const t = initTRPC.create()

export const serversRouter = t.router({
  postServersCreate: t.procedure
    .input(DataCreateServerSchema)
    .output(CreateServerLegacyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServersTarget: t.procedure
    .input(
      z.object({
        target: IdSchema,
        include_channels: z
          .boolean()
          .nullable()
          .meta({ description: 'Whether to include channels' })
          .exactOptional(),
      }),
    )
    .output(FetchServerResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServersTarget: t.procedure
    .input(
      z.object({
        target: IdSchema,
        leave_silently: z
          .boolean()
          .nullable()
          .meta({ description: 'Whether to not send a leave message' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchServersTarget: t.procedure
    .input(
      z.object({
        target: IdSchema,
        name: z
          .string()
          .min(1)
          .max(32)
          .nullable()
          .meta({ description: 'Server name' })
          .exactOptional(),
        description: z
          .string()
          .min(0)
          .max(1024)
          .nullable()
          .meta({ description: 'Server description' })
          .exactOptional(),
        icon: z.string().nullable().meta({ description: 'Attachment Id for icon' }).exactOptional(),
        banner: z
          .string()
          .nullable()
          .meta({ description: 'Attachment Id for banner' })
          .exactOptional(),
        categories: z
          .array(CategorySchema)
          .nullable()
          .meta({ description: 'Category structure for server' })
          .exactOptional(),
        system_messages: SystemMessageChannelsSchema.nullable()
          .meta({ description: 'System message configuration' })
          .exactOptional(),
        flags: z
          .int32()
          .nullable()
          .meta({ description: 'Bitfield of server flags' })
          .exactOptional(),
        discoverable: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Whether this server is public and should show up on [Revolt Discover](https://rvlt.gg)',
          })
          .exactOptional(),
        analytics: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Whether analytics should be collected for this server\n\nMust be enabled in order to show up on [Revolt Discover](https://rvlt.gg).',
          })
          .exactOptional(),
        owner: z
          .string()
          .nullable()
          .meta({ description: 'User id of the new owner' })
          .exactOptional(),
        remove: z
          .array(FieldsServerSchema)
          .default([])
          .meta({ description: 'Fields to remove from server object' })
          .exactOptional(),
      }),
    )
    .output(ServerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServersTargetAck: t.procedure.input(z.object({ target: IdSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postServersServerChannels: t.procedure
    .input(
      z.object({
        server: IdSchema,
        type: LegacyServerChannelTypeSchema.default('Text')
          .meta({ description: 'Channel type' })
          .exactOptional(),
        name: z.string().min(1).max(32).meta({ description: 'Channel name' }),
        description: z
          .string()
          .min(0)
          .max(1024)
          .nullable()
          .meta({ description: 'Channel description' })
          .exactOptional(),
        nsfw: z
          .boolean()
          .nullable()
          .meta({ description: 'Whether this channel is age restricted' })
          .exactOptional(),
        voice: VoiceInformationSchema.nullable()
          .meta({ description: 'Voice Information for when this channel is also a voice channel' })
          .exactOptional(),
      }),
    )
    .output(ChannelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServersTargetMembers: t.procedure
    .input(
      z.object({
        target: IdSchema,
        exclude_offline: z
          .boolean()
          .nullable()
          .meta({ description: 'Whether to exclude offline users' })
          .exactOptional(),
      }),
    )
    .output(AllMemberResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServersServerIdMembersMemberId: t.procedure
    .input(
      z.object({
        server_id: IdSchema,
        member_id: IdSchema,
        roles: z.boolean().nullable().exactOptional(),
      }),
    )
    .output(MemberResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServersServerIdMembersMemberId: t.procedure
    .input(z.object({ server_id: IdSchema, member_id: IdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchServersServerIdMembersMemberId: t.procedure
    .input(
      z.object({
        server_id: IdSchema,
        member_id: IdSchema,
        nickname: z
          .string()
          .min(1)
          .max(32)
          .nullable()
          .meta({ description: 'Member nickname' })
          .exactOptional(),
        pronouns: z
          .string()
          .min(1)
          .max(24)
          .nullable()
          .meta({ description: 'Member pronouns' })
          .exactOptional(),
        avatar: z
          .string()
          .nullable()
          .meta({ description: 'Attachment Id to set for avatar' })
          .exactOptional(),
        roles: z
          .array(z.string())
          .nullable()
          .meta({ description: 'Array of role ids' })
          .exactOptional(),
        timeout: ISO8601TimestampSchema.nullable()
          .meta({ description: 'Timestamp this member is timed out until' })
          .exactOptional(),
        can_publish: z
          .boolean()
          .nullable()
          .meta({ description: 'server-wide voice muted' })
          .exactOptional(),
        can_receive: z
          .boolean()
          .nullable()
          .meta({ description: 'server-wide voice deafened' })
          .exactOptional(),
        voice_channel: z
          .string()
          .nullable()
          .meta({ description: 'voice channel to move to if already in a voice channel' })
          .exactOptional(),
        remove: z
          .array(FieldsMemberSchema)
          .default([])
          .meta({ description: 'Fields to remove from channel object' })
          .exactOptional(),
      }),
    )
    .output(MemberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServersTargetMembersExperimentalQuery: t.procedure
    .input(
      z.object({
        target: IdSchema,
        query: z.string().meta({ description: 'String to search for' }),
        experimental_api: z.boolean().meta({ description: 'Discourage use of this API' }),
      }),
    )
    .output(MemberQueryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServersServerBansTarget: t.procedure
    .input(
      z.object({
        server: IdSchema,
        target: IdSchema,
        reason: z
          .string()
          .min(0)
          .max(1024)
          .nullable()
          .meta({ description: 'Ban reason' })
          .exactOptional(),
        delete_message_seconds: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n).max(604800n))
          .nullable()
          .meta({ description: 'Messages to delete in seconds' })
          .exactOptional(),
      }),
    )
    .output(ServerBanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServersServerBansTarget: t.procedure
    .input(z.object({ server: IdSchema, target: IdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServersTargetBans: t.procedure
    .input(z.object({ target: IdSchema }))
    .output(BanListResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServersTargetInvites: t.procedure
    .input(z.object({ target: IdSchema }))
    .output(z.array(InviteSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServersTargetRoles: t.procedure
    .input(
      z.object({
        target: IdSchema,
        name: z.string().min(1).max(32).meta({ description: 'Role name' }),
        rank: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable()
          .meta({
            description:
              'Ranking position\n\nSmaller values take priority.\n\n**Removed** - no effect, use the edit server role positions route',
          })
          .exactOptional(),
      }),
    )
    .output(NewRoleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServersTargetRolesRoleId: t.procedure
    .input(z.object({ target: IdSchema, role_id: z.string() }))
    .output(RoleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServersTargetRolesRoleId: t.procedure
    .input(z.object({ target: IdSchema, role_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchServersTargetRolesRoleId: t.procedure
    .input(
      z.object({
        target: IdSchema,
        role_id: z.string(),
        name: z
          .string()
          .min(1)
          .max(32)
          .nullable()
          .meta({ description: 'Role name' })
          .exactOptional(),
        colour: z
          .string()
          .regex(
            /(?i)^(?:[a-z ]+|var\(--[a-z\d-]+\)|rgba?\([\d, ]+\)|#[a-f0-9]+|(repeating-)?(linear|conic|radial)-gradient\(([a-z ]+|var\(--[a-z\d-]+\)|rgba?\([\d, ]+\)|#[a-f0-9]+|\d+deg)([ ]+in[ ]+[a-z-]+([ ]+(shorter|longer|increasing|decreasing)[ ]+hue)?)?([ ]+(\d{1,3}%|0))?(,[ ]*([a-z ]+|var\(--[a-z\d-]+\)|rgba?\([\d, ]+\)|#[a-f0-9]+)([ ]+(\d{1,3}%|0))?)+\))$/,
          )
          .min(1)
          .max(128)
          .nullable()
          .meta({ description: 'Role colour' })
          .exactOptional(),
        hoist: z
          .boolean()
          .nullable()
          .meta({ description: 'Whether this role should be displayed separately' })
          .exactOptional(),
        rank: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable()
          .meta({
            description:
              'Ranking position\n\n**Removed** - no effect, use the edit server role positions route',
          })
          .exactOptional(),
        icon: z
          .string()
          .min(1)
          .max(128)
          .nullable()
          .meta({ description: 'Role icon\n\nProvide an Autumn attachment Id.' })
          .exactOptional(),
        remove: z
          .array(FieldsRoleSchema)
          .default([])
          .meta({ description: 'Fields to remove from role object' })
          .exactOptional(),
      }),
    )
    .output(RoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServersTargetPermissionsRoleId: t.procedure
    .input(
      z.object({
        target: IdSchema,
        role_id: z.string(),
        permissions: OverrideSchema.meta({
          description: 'Allow / deny values for the role in this server.',
        }),
      }),
    )
    .output(ServerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServersTargetPermissionsDefault: t.procedure
    .input(
      z.object({
        target: IdSchema,
        permissions: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.uint64().min(0n)),
      }),
    )
    .output(ServerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServersTargetEmojis: t.procedure
    .input(z.object({ target: IdSchema }))
    .output(z.array(EmojiSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchServersTargetRolesRanks: t.procedure
    .input(z.object({ target: IdSchema, ranks: z.array(z.string()) }))
    .output(ServerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServersTargetAuditLogs: t.procedure
    .input(
      z.object({
        target: z
          .string()
          .length(26)
          .nullable()
          .meta({ description: 'Filter by who the action is targetting' }),
        user: z
          .string()
          .length(26)
          .nullable()
          .meta({ description: 'Filter by who ran the action' })
          .exactOptional(),
        type: z
          .array(z.string())
          .nullable()
          .meta({ description: 'Filter by the action type' })
          .exactOptional(),
        before: z
          .string()
          .length(26)
          .nullable()
          .meta({ description: 'Entries before a certain entry id' })
          .exactOptional(),
        after: z
          .string()
          .length(26)
          .nullable()
          .meta({ description: 'Entries after a certain entry id' })
          .exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(100n))
          .nullable()
          .meta({ description: 'Maximum number of entries to fetch' })
          .exactOptional(),
      }),
    )
    .output(AuditLogQueryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServersServerDiscover: t.procedure
    .input(z.object({ server: IdSchema }))
    .output(DiscoverRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServersServerDiscover: t.procedure.input(z.object({ server: IdSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteServersServerDiscover: t.procedure.input(z.object({ server: IdSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
