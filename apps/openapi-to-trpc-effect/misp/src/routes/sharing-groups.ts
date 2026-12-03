import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  OrganisationIdSchema,
  OrganisationSchema,
  ServerIdSchema,
  SharingGroupIdSchema,
  SharingGroupListItemSchema,
  SharingGroupNoIdSchema,
  SharingGroupOrganisationSchema,
  SharingGroupSchema,
  SharingGroupServerIdSchema,
  SharingGroupServerSchema,
  UUIDSchema,
} from '../components'

const t = initTRPC.create()

export const sharingGroupsRouter = t.router({
  postSharingGroupsAdd: t.procedure
    .input(Schema.toStandardSchemaV1(SharingGroupNoIdSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          SharingGroup: Schema.optionalKey(SharingGroupSchema),
          Organisation: Schema.optionalKey(OrganisationSchema),
          SharingGroupOrg: Schema.optionalKey(Schema.Array(SharingGroupOrganisationSchema)),
          SharingGroupServer: Schema.optionalKey(Schema.Array(SharingGroupServerSchema)),
          editable: Schema.optionalKey(Schema.Boolean),
          deletable: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSharingGroupsEditSharingGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sharingGroupId: Schema.Union([SharingGroupIdSchema, UUIDSchema]),
          body: SharingGroupSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          SharingGroup: Schema.optionalKey(SharingGroupSchema),
          Organisation: Schema.optionalKey(OrganisationSchema),
          SharingGroupOrg: Schema.optionalKey(Schema.Array(SharingGroupOrganisationSchema)),
          SharingGroupServer: Schema.optionalKey(Schema.Array(SharingGroupServerSchema)),
          editable: Schema.optionalKey(Schema.Boolean),
          deletable: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSharingGroupsDeleteSharingGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ sharingGroupId: Schema.Union([SharingGroupIdSchema, UUIDSchema]) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          saved: Schema.optionalKey(Schema.Boolean),
          success: Schema.optionalKey(Schema.Boolean),
          name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['SharingGroup deleted'] }),
          ),
          message: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['SharingGroup deleted'] }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['/sharing_groups/delete/1'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharingGroups: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ response: Schema.optionalKey(Schema.Array(SharingGroupListItemSchema)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharingGroupsViewSharingGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ sharingGroupId: Schema.Union([SharingGroupIdSchema, UUIDSchema]) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          SharingGroup: Schema.optionalKey(SharingGroupSchema),
          Organisation: Schema.optionalKey(OrganisationSchema),
          SharingGroupOrg: Schema.optionalKey(Schema.Array(SharingGroupOrganisationSchema)),
          SharingGroupServer: Schema.optionalKey(Schema.Array(SharingGroupServerSchema)),
          editable: Schema.optionalKey(Schema.Boolean),
          deletable: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSharingGroupsAddOrgSharingGroupIdOrganisationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sharingGroupId: Schema.Union([SharingGroupIdSchema, UUIDSchema]),
          organisationId: Schema.Union([OrganisationIdSchema, UUIDSchema]),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          saved: Schema.optionalKey(Schema.Boolean),
          success: Schema.optionalKey(Schema.Boolean),
          name: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['Organisation added to the sharing group.'],
            }),
          ),
          message: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['Organisation added to the sharing group.'],
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['/sharing_groups/addOrg'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSharingGroupsRemoveOrgSharingGroupIdOrganisationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sharingGroupId: Schema.Union([SharingGroupIdSchema, UUIDSchema]),
          organisationId: Schema.Union([OrganisationIdSchema, UUIDSchema]),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          saved: Schema.optionalKey(Schema.Boolean),
          success: Schema.optionalKey(Schema.Boolean),
          name: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['Organisation removed from the sharing group.'],
            }),
          ),
          message: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['Organisation removed from the sharing group.'],
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['/sharing_groups/removeOrg'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSharingGroupsAddServerSharingGroupIdServerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sharingGroupId: Schema.Union([SharingGroupIdSchema, UUIDSchema]),
          serverId: Schema.Union([ServerIdSchema, UUIDSchema]),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          saved: Schema.optionalKey(Schema.Boolean),
          success: Schema.optionalKey(Schema.Boolean),
          name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Server added to the sharing group.'] }),
          ),
          message: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Server added to the sharing group.'] }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['/sharing_groups/addServer'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSharingGroupsRemoveServerSharingGroupServerIdServerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sharingGroupServerId: SharingGroupServerIdSchema,
          serverId: Schema.Union([ServerIdSchema, UUIDSchema]),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          saved: Schema.optionalKey(Schema.Boolean),
          success: Schema.optionalKey(Schema.Boolean),
          name: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['Server removed from the sharing group.'],
            }),
          ),
          message: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['Server removed from the sharing group.'],
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['/sharing_groups/removeServer'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
