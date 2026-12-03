import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const adminPortalLinkTokensRouter = t.router({
  postAdminPortalLinkTokens: t.procedure
    .input(
      z.strictObject({
        organization_id: z
          .string()
          .regex(/^org_\w{27}$/)
          .exactOptional(),
        it_contact_id: z.string().min(1).exactOptional(),
        scopes: z.array(z.string().min(1)).exactOptional(),
        seconds_until_expiration: z.int().positive().max(86400).default(3600).exactOptional(),
      }),
    )
    .output(
      z.strictObject({
        object: z.literal('admin_portal_link_token'),
        id: z
          .string()
          .regex(/^aplt_[0-9A-Fa-f]{32}$/)
          .meta({ examples: ['aplt_3beecc9c60adb5f9b850e91a83beecc9'] }),
        admin_portal_link_id: z
          .string()
          .regex(/^apl_\w{27}$/)
          .meta({
            description: 'The origin-level admin_portal_link this token was issued for.',
            examples: ['apl_3beecc9c60adb5f9b850e91a8d2'],
          }),
        instance_id: z
          .string()
          .regex(/^ins_\w{27}$/)
          .meta({ examples: ['ins_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
        organization_id: z
          .string()
          .regex(/^org_\w{27}$/)
          .nullable()
          .meta({
            description: 'Optional. Present only when the link is scoped to an existing org.',
            examples: ['org_2xhFjEI5X2qWRvtV13BzSj8H6Dk'],
          }),
        it_contact_id: z
          .string()
          .nullable()
          .meta({
            description: 'Optional opaque reference to the IT contact associated with this link.',
            examples: ['usr_abc123'],
          }),
        scopes: z
          .array(z.string())
          .nullable()
          .meta({
            description: 'Caller-provided scopes for this token.',
            examples: [['admin_portal:read']],
          }),
        token: z
          .string()
          .meta({
            description:
              'The single-use admin portal link token. Returned only on creation. URL-borne; treat as a secret.',
            examples: ['aplt_XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX'],
          }),
        revoked: z.boolean().meta({ examples: [false] }),
        revocation_reason: z
          .string()
          .nullable()
          .meta({ examples: ['Revoked by user'] }),
        expired: z.boolean().meta({ examples: [false] }),
        expiration: z
          .number()
          .nullable()
          .meta({
            description: 'The timestamp for when the token will expire, in milliseconds.',
            examples: [1716883200000],
          }),
        created_at: z
          .number()
          .meta({
            description: 'The timestamp for when the token was created, in milliseconds.',
            examples: [1716883200000],
          }),
        updated_at: z
          .number()
          .meta({
            description: 'The timestamp for when the token was last updated, in milliseconds.',
            examples: [1716883200000],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminPortalLinkTokensAdminPortalLinkTokenIDRevoke: t.procedure
    .input(
      z.object({
        adminPortalLinkTokenID: z.string().regex(/^aplt_[0-9A-Fa-f]{32}$/),
        revocation_reason: z.string().nullable().exactOptional(),
      }),
    )
    .output(
      z.strictObject({
        object: z.literal('admin_portal_link_token'),
        id: z
          .string()
          .regex(/^aplt_[0-9A-Fa-f]{32}$/)
          .meta({ examples: ['aplt_3beecc9c60adb5f9b850e91a83beecc9'] }),
        admin_portal_link_id: z
          .string()
          .regex(/^apl_\w{27}$/)
          .meta({
            description: 'The origin-level admin_portal_link this token was issued for.',
            examples: ['apl_3beecc9c60adb5f9b850e91a8d2'],
          }),
        instance_id: z
          .string()
          .regex(/^ins_\w{27}$/)
          .meta({ examples: ['ins_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
        organization_id: z
          .string()
          .regex(/^org_\w{27}$/)
          .nullable()
          .meta({
            description: 'Optional. Present only when the link is scoped to an existing org.',
            examples: ['org_2xhFjEI5X2qWRvtV13BzSj8H6Dk'],
          }),
        it_contact_id: z
          .string()
          .nullable()
          .meta({
            description: 'Optional opaque reference to the IT contact associated with this link.',
            examples: ['usr_abc123'],
          }),
        scopes: z
          .array(z.string())
          .nullable()
          .meta({
            description: 'Caller-provided scopes for this token.',
            examples: [['admin_portal:read']],
          }),
        revoked: z.boolean().meta({ examples: [false] }),
        revocation_reason: z
          .string()
          .nullable()
          .meta({ examples: ['Revoked by user'] }),
        expired: z.boolean().meta({ examples: [false] }),
        expiration: z
          .number()
          .nullable()
          .meta({
            description: 'The timestamp for when the token will expire, in milliseconds.',
            examples: [1716883200000],
          }),
        created_at: z
          .number()
          .meta({
            description: 'The timestamp for when the token was created, in milliseconds.',
            examples: [1716883200000],
          }),
        updated_at: z
          .number()
          .meta({
            description: 'The timestamp for when the token was last updated, in milliseconds.',
            examples: [1716883200000],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
