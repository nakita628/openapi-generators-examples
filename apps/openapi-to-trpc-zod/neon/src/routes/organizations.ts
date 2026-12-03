import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ org_id: z.string().regex(/^[a-z0-9-]{1,60}$/) }))
    .output(OrganizationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrgIdApiKeys: t.procedure
    .input(z.object({ org_id: z.string().regex(/^[a-z0-9-]{1,60}$/) }))
    .output(
      z.array(OrgApiKeysListResponseItemSchema).meta({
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrgIdApiKeys: t.procedure
    .input(
      z.object({
        org_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        body: OrgApiKeyCreateRequestSchema,
      }),
    )
    .output(OrgApiKeyCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsOrgIdApiKeysKeyId: t.procedure
    .input(
      z.object({
        org_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        key_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(OrgApiKeyRevokeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrgIdMembers: t.procedure
    .input(z.object({ org_id: z.string().regex(/^[a-z0-9-]{1,60}$/) }))
    .output(OrganizationMembersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrgIdMembersMemberId: t.procedure
    .input(z.object({ org_id: z.string().regex(/^[a-z0-9-]{1,60}$/), member_id: z.uuid() }))
    .output(MemberSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsOrgIdMembersMemberId: t.procedure
    .input(z.object({ org_id: z.string().regex(/^[a-z0-9-]{1,60}$/), member_id: z.uuid() }))
    .output(EmptyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationsOrgIdMembersMemberId: t.procedure
    .input(
      z.object({
        org_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        member_id: z.uuid(),
        role: MemberRoleSchema,
      }),
    )
    .output(MemberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrgIdInvitations: t.procedure
    .input(z.object({ org_id: z.string().regex(/^[a-z0-9-]{1,60}$/) }))
    .output(OrganizationInvitationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrgIdInvitations: t.procedure
    .input(
      z.object({
        org_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        invitations: z.array(OrganizationInviteCreateRequestSchema),
      }),
    )
    .output(OrganizationInvitationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrgIdVpcRegionRegionIdVpcEndpoints: t.procedure
    .input(z.object({ org_id: z.string().regex(/^[a-z0-9-]{1,60}$/), region_id: z.string() }))
    .output(VPCEndpointsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrgIdVpcRegionRegionIdVpcEndpointsVpcEndpointId: t.procedure
    .input(
      z.object({
        org_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        region_id: z.string(),
        vpc_endpoint_id: z.string(),
      }),
    )
    .output(VPCEndpointDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrgIdVpcRegionRegionIdVpcEndpointsVpcEndpointId: t.procedure
    .input(
      z.object({
        org_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        region_id: z.string(),
        vpc_endpoint_id: z.string(),
        label: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsOrgIdVpcRegionRegionIdVpcEndpointsVpcEndpointId: t.procedure
    .input(
      z.object({
        org_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        region_id: z.string(),
        vpc_endpoint_id: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
