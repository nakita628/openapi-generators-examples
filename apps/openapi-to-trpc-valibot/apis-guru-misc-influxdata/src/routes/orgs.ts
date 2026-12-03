import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  OrganizationSchema,
  OrganizationsSchema,
  PostOrganizationRequestSchema,
  ResourceMemberSchema,
  ResourceMembersSchema,
  ResourceOwnerSchema,
  ResourceOwnersSchema,
  SecretKeysResponseSchema,
  SecretsSchema,
} from '../components'

const t = initTRPC.create()

export const orgsRouter = t.router({
  getOrgs: t.procedure
    .input(
      v.object({
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 20),
        descending: v.optional(v.boolean(), false),
        org: v.optional(v.string()),
        orgID: v.optional(v.string()),
        userID: v.optional(v.string()),
      }),
    )
    .output(OrganizationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgs: t.procedure
    .input(PostOrganizationRequestSchema)
    .output(OrganizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgID: t.procedure
    .input(v.object({ orgID: v.string() }))
    .output(OrganizationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgsOrgID: t.procedure.input(v.object({ orgID: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchOrgsOrgID: t.procedure
    .input(
      v.object({
        orgID: v.string(),
        description: v.optional(
          v.pipe(v.string(), v.description('New description to set on the organization')),
        ),
        name: v.optional(v.pipe(v.string(), v.description('New name to set on the organization'))),
      }),
    )
    .output(OrganizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgIDMembers: t.procedure
    .input(v.object({ orgID: v.string() }))
    .output(ResourceMembersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgsOrgIDMembers: t.procedure
    .input(v.object({ orgID: v.string(), id: v.string(), name: v.optional(v.string()) }))
    .output(ResourceMemberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgsOrgIDMembersUserID: t.procedure
    .input(v.object({ userID: v.string(), orgID: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgIDOwners: t.procedure
    .input(v.object({ orgID: v.string() }))
    .output(ResourceOwnersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgsOrgIDOwners: t.procedure
    .input(v.object({ orgID: v.string(), id: v.string(), name: v.optional(v.string()) }))
    .output(ResourceOwnerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgsOrgIDOwnersUserID: t.procedure
    .input(v.object({ userID: v.string(), orgID: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgIDSecrets: t.procedure
    .input(v.object({ orgID: v.string() }))
    .output(SecretKeysResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrgsOrgIDSecrets: t.procedure
    .input(v.object({ orgID: v.string(), body: SecretsSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgsOrgIDSecretsDelete: t.procedure
    .input(v.object({ orgID: v.string(), secrets: v.optional(v.array(v.string())) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
