import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ org_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)) }))
    .output(OrganizationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrgIdApiKeys: t.procedure
    .input(v.object({ org_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)) }))
    .output(
      v.pipe(
        v.array(OrgApiKeysListResponseItemSchema),
        v.metadata({
          examples: [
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
      v.object({
        org_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        body: OrgApiKeyCreateRequestSchema,
      }),
    )
    .output(OrgApiKeyCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsOrgIdApiKeysKeyId: t.procedure
    .input(
      v.object({
        org_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        key_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(OrgApiKeyRevokeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrgIdMembers: t.procedure
    .input(v.object({ org_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)) }))
    .output(OrganizationMembersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrgIdMembersMemberId: t.procedure
    .input(
      v.object({
        org_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        member_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(MemberSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsOrgIdMembersMemberId: t.procedure
    .input(
      v.object({
        org_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        member_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(EmptyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationsOrgIdMembersMemberId: t.procedure
    .input(
      v.object({
        org_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        member_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        role: MemberRoleSchema,
      }),
    )
    .output(MemberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrgIdInvitations: t.procedure
    .input(v.object({ org_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)) }))
    .output(OrganizationInvitationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrgIdInvitations: t.procedure
    .input(
      v.object({
        org_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        invitations: v.array(OrganizationInviteCreateRequestSchema),
      }),
    )
    .output(OrganizationInvitationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrgIdVpcRegionRegionIdVpcEndpoints: t.procedure
    .input(
      v.object({ org_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)), region_id: v.string() }),
    )
    .output(VPCEndpointsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrgIdVpcRegionRegionIdVpcEndpointsVpcEndpointId: t.procedure
    .input(
      v.object({
        org_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        region_id: v.string(),
        vpc_endpoint_id: v.string(),
      }),
    )
    .output(VPCEndpointDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrgIdVpcRegionRegionIdVpcEndpointsVpcEndpointId: t.procedure
    .input(
      v.object({
        org_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        region_id: v.string(),
        vpc_endpoint_id: v.string(),
        label: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsOrgIdVpcRegionRegionIdVpcEndpointsVpcEndpointId: t.procedure
    .input(
      v.object({
        org_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        region_id: v.string(),
        vpc_endpoint_id: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
