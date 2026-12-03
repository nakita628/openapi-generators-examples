import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  ActionSchema,
  BoardFieldsSchema,
  BoardSchema,
  ExportSchema,
  MemberSchema,
  MembershipsSchema,
  OrganizationFieldsSchema,
  OrganizationSchema,
  PluginDataSchema,
  TagSchema,
  TrelloIDSchema,
} from '../components'

const t = initTRPC.create()

export const organizationsRouter = t.router({
  postOrganizations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          displayName: Schema.String,
          desc: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 3, {
                expected: 'a string of at least 3 characters',
              }),
            ),
          ),
          website: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Union([OrganizationSchema])))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })))
    .output(Schema.toStandardSchemaV1(OrganizationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TrelloIDSchema,
          name: Schema.optionalKey(Schema.String),
          displayName: Schema.optionalKey(Schema.String),
          desc: Schema.optionalKey(Schema.String),
          website: Schema.optionalKey(Schema.String),
          'prefs/associatedDomain': Schema.optionalKey(Schema.String),
          'prefs/externalMembersDisabled': Schema.optionalKey(Schema.Boolean),
          'prefs/googleAppsVersion': Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          'prefs/boardVisibilityRestrict/org': Schema.optionalKey(Schema.String),
          'prefs/boardVisibilityRestrict/private': Schema.optionalKey(Schema.String),
          'prefs/boardVisibilityRestrict/public': Schema.optionalKey(Schema.String),
          'prefs/orgInviteRestrict': Schema.optionalKey(Schema.String),
          'prefs/permissionLevel': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdField: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: TrelloIDSchema, field: OrganizationFieldsSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdActions: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })))
    .output(Schema.toStandardSchemaV1(Schema.Array(ActionSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdBoards: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TrelloIDSchema,
          filter: Schema.Literals([
            'all',
            'open',
            'closed',
            'members',
            'organization',
            'public',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          fields: BoardFieldsSchema.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Union([BoardSchema]))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdExports: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })))
    .output(Schema.toStandardSchemaV1(Schema.Array(ExportSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsIdExports: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TrelloIDSchema,
          attachments: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExportSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdMembers: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })))
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Union([MemberSchema]))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsIdMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TrelloIDSchema,
          email: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          ),
          fullName: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          type: Schema.Literals(['admin', 'normal']).pipe(
            Schema.withDecodingDefault(Effect.succeed('normal')),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdMemberships: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TrelloIDSchema,
          filter: Schema.Literals(['all', 'active', 'admin', 'deactivated', 'me', 'normal']).pipe(
            Schema.withDecodingDefault(Effect.succeed('all')),
          ),
          member: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Union([MembershipsSchema]))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdMembershipsIdMembership: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TrelloIDSchema,
          idMembership: TrelloIDSchema,
          member: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Union([MembershipsSchema])))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdPluginData: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })))
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Union([PluginDataSchema]))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.Union([Schema.String, TrelloIDSchema]) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Union([TagSchema]))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsIdTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.Union([Schema.String, TrelloIDSchema]) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Union([TagSchema])))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsIdMembersIdMember: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TrelloIDSchema,
          idMember: Schema.Union([Schema.String, TrelloIDSchema]),
          type: Schema.Literals(['admin', 'normal']),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Union([MemberSchema])))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsIdMembersIdMember: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            TrelloIDSchema,
            Schema.String.annotate({ description: 'Name of the organization' }),
          ]),
          idMember: TrelloIDSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsIdMembersIdMemberDeactivated: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TrelloIDSchema,
          idMember: Schema.Union([TrelloIDSchema, Schema.String]),
          value: Schema.Boolean,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsIdLogo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: TrelloIDSchema, file: Schema.optionalKey(Schema.instanceOf(File)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Union([OrganizationSchema])))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsIdLogo: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsIdMembersIdMemberAll: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, idMember: TrelloIDSchema })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsIdPrefsAssociatedDomain: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsIdPrefsOrgInviteRestrict: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsIdTagsIdTag: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, idTag: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdNewBillableGuestsIdBoard: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, idBoard: TrelloIDSchema })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
