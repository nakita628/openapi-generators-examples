import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  LimitSchema,
  LinksSchema,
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
        name: v.optional(v.pipe(v.string(), v.description('The name of the organization.\n'))),
        description: v.optional(
          v.pipe(v.string(), v.description('The description of the organization.\n')),
        ),
      }),
    )
    .output(OrganizationSchema)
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
  getOrgsOrgIDMembers: t.procedure
    .input(v.object({ orgID: v.string() }))
    .output(ResourceMembersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgsOrgIDMembers: t.procedure
    .input(
      v.object({
        orgID: v.string(),
        id: v.pipe(v.string(), v.description('The ID of the user to add to the resource.\n')),
        name: v.optional(
          v.pipe(v.string(), v.description('The name of the user to add to the resource.\n')),
        ),
      }),
    )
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
    .input(
      v.object({
        orgID: v.string(),
        id: v.pipe(v.string(), v.description('The ID of the user to add to the resource.\n')),
        name: v.optional(
          v.pipe(v.string(), v.description('The name of the user to add to the resource.\n')),
        ),
      }),
    )
    .output(ResourceOwnerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgsOrgIDOwnersUserID: t.procedure
    .input(v.object({ userID: v.string(), orgID: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgsOrgIDSecretsDelete: t.procedure
    .input(v.object({ orgID: v.string(), secrets: v.optional(v.array(v.string())) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgsOrgIDSecretsSecretID: t.procedure
    .input(v.object({ orgID: v.string(), secretID: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgIDLimits: t.procedure
    .input(v.object({ orgID: v.string() }))
    .output(
      v.pipe(
        v.partial(v.object({ links: LinksSchema, limits: LimitSchema })),
        v.description('These are org limits similar to those configured in/by quartz.'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgIDUsage: t.procedure
    .input(
      v.object({
        orgID: v.string(),
        start: v.pipe(v.number(), v.integer()),
        stop: v.optional(v.pipe(v.number(), v.integer())),
        raw: v.optional(v.boolean(), false),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
