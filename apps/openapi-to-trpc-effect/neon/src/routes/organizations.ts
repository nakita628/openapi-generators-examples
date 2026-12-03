import { initTRPC, TRPCError } from '@trpc/server'
import { Schema, SchemaTransformation } from 'effect'
import {
  EmptyResponseSchema,
  MemberRoleSchema,
  MemberSchema,
  OrgApiKeyCreateRequestSchema,
  OrgApiKeyCreateResponseSchema,
  OrgApiKeyRevokeResponseSchema,
  OrgApiKeysListResponseItemSchema,
  OrganizationInvitationsResponseSchema,
  OrganizationInviteCreateRequestSchema,
  OrganizationMembersResponseSchema,
  OrganizationSchema,
  VPCEndpointDetailsSchema,
  VPCEndpointsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const organizationsRouter = t.router({
  getOrganizationsOrgId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ org_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrgIdApiKeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ org_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(OrgApiKeysListResponseItemSchema).annotate({
          jsonSchemaExamples: [
            [
              {
                id: 165432,
                name: 'orgkey_1',
                created_at: '2022-11-15T20:13:35Z',
                created_by: {
                  id: '629982cc-de05-43db-ae16-28f2399c4910',
                  name: 'John Smith',
                  image: 'http://link.to.image',
                },
                last_used_at: '2022-11-15T20:22:51Z',
                last_used_from_addr: '192.0.2.255',
              },
              {
                id: 165433,
                name: 'orgkey_2',
                created_at: '2022-11-15T20:12:36Z',
                created_by: {
                  id: '629982cc-de05-43db-ae16-28f2399c4910',
                  name: 'John Smith',
                  image: 'http://link.to.image',
                },
                last_used_at: '2022-11-15T20:15:04Z',
                last_used_from_addr: '192.0.2.255',
              },
            ],
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrgIdApiKeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          body: OrgApiKeyCreateRequestSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrgApiKeyCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsOrgIdApiKeysKeyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          key_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrgApiKeyRevokeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrgIdMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ org_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationMembersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrgIdMembersMemberId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          member_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MemberSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsOrgIdMembersMemberId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          member_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmptyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationsOrgIdMembersMemberId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          member_id: Schema.String.check(Schema.isUUID()),
          role: MemberRoleSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MemberSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrgIdInvitations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ org_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationInvitationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrgIdInvitations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          invitations: Schema.Array(OrganizationInviteCreateRequestSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationInvitationsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrgIdVpcRegionRegionIdVpcEndpoints: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          region_id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VPCEndpointsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrgIdVpcRegionRegionIdVpcEndpointsVpcEndpointId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          region_id: Schema.String,
          vpc_endpoint_id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VPCEndpointDetailsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrgIdVpcRegionRegionIdVpcEndpointsVpcEndpointId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          region_id: Schema.String,
          vpc_endpoint_id: Schema.String,
          label: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsOrgIdVpcRegionRegionIdVpcEndpointsVpcEndpointId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          region_id: Schema.String,
          vpc_endpoint_id: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
