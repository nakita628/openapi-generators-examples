import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        offset: z.int().min(0).exactOptional(),
        limit: z.int().min(1).max(100).default(20).exactOptional(),
        descending: z.boolean().default(false).exactOptional(),
        org: z.string().exactOptional(),
        orgID: z.string().exactOptional(),
        userID: z.string().exactOptional(),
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
    .input(z.object({ orgID: z.string() }))
    .output(OrganizationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgsOrgID: t.procedure.input(z.object({ orgID: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchOrgsOrgID: t.procedure
    .input(
      z.object({
        orgID: z.string(),
        name: z.string().meta({ description: 'The name of the organization.\n' }).exactOptional(),
        description: z
          .string()
          .meta({ description: 'The description of the organization.\n' })
          .exactOptional(),
      }),
    )
    .output(OrganizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgIDSecrets: t.procedure
    .input(z.object({ orgID: z.string() }))
    .output(SecretKeysResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrgsOrgIDSecrets: t.procedure
    .input(z.object({ orgID: z.string(), body: SecretsSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgIDMembers: t.procedure
    .input(z.object({ orgID: z.string() }))
    .output(ResourceMembersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgsOrgIDMembers: t.procedure
    .input(
      z.object({
        orgID: z.string(),
        id: z.string().meta({ description: 'The ID of the user to add to the resource.\n' }),
        name: z
          .string()
          .meta({ description: 'The name of the user to add to the resource.\n' })
          .exactOptional(),
      }),
    )
    .output(ResourceMemberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgsOrgIDMembersUserID: t.procedure
    .input(z.object({ userID: z.string(), orgID: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgIDOwners: t.procedure
    .input(z.object({ orgID: z.string() }))
    .output(ResourceOwnersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgsOrgIDOwners: t.procedure
    .input(
      z.object({
        orgID: z.string(),
        id: z.string().meta({ description: 'The ID of the user to add to the resource.\n' }),
        name: z
          .string()
          .meta({ description: 'The name of the user to add to the resource.\n' })
          .exactOptional(),
      }),
    )
    .output(ResourceOwnerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgsOrgIDOwnersUserID: t.procedure
    .input(z.object({ userID: z.string(), orgID: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgsOrgIDSecretsDelete: t.procedure
    .input(z.object({ orgID: z.string(), secrets: z.array(z.string()).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgsOrgIDSecretsSecretID: t.procedure
    .input(z.object({ orgID: z.string(), secretID: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgIDLimits: t.procedure
    .input(z.object({ orgID: z.string() }))
    .output(
      z
        .object({ links: LinksSchema.exactOptional(), limits: LimitSchema.exactOptional() })
        .meta({ description: 'These are org limits similar to those configured in/by quartz.' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgIDUsage: t.procedure
    .input(
      z.object({
        orgID: z.string(),
        start: z.int(),
        stop: z.int().exactOptional(),
        raw: z.boolean().default(false).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
