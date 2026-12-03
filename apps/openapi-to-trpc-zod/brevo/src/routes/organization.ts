import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { InviteuserSchema } from '../components'

const t = initTRPC.create()

export const organizationRouter = t.router({
  getOrganizationActivities: t.procedure
    .input(
      z.object({
        startDate: z.string().exactOptional(),
        endDate: z.string().exactOptional(),
        email: z.string().exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(100n))
          .default(10n)
          .exactOptional(),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        logs: z
          .array(
            z.object({
              action: z
                .string()
                .meta({
                  description: 'Type of activity in the account.',
                  examples: ['login-success'],
                }),
              date: z
                .string()
                .meta({ description: 'Time of the activity.', examples: ['2023-03-27T16:30:00Z'] }),
              user_agent: z
                .string()
                .meta({
                  description: 'Browser details of the user who performed the activity.',
                  examples: ['Mozilla/5.0 (iPad; U; CPU OS 3_2_1 like Mac OS X; en-us)'],
                }),
              user_email: z
                .string()
                .meta({
                  description: 'Email address of the user who performed activity in the\naccount.',
                  examples: ['test@mycompany.com'],
                }),
              user_ip: z
                .string()
                .meta({
                  description: 'IP address of the user who performed activity in the\naccount.',
                  examples: ['192.158.1.38'],
                }),
            }),
          )
          .meta({ description: 'Get user activity logs' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationInvitedUsers: t.procedure
    .output(
      z.object({
        users: z
          .array(
            z.object({
              email: z
                .string()
                .meta({
                  description: 'Email address of the user.',
                  examples: ['pendingInvitedUser@company.com'],
                }),
              feature_access: z
                .object({
                  conversations: z
                    .string()
                    .meta({
                      description: 'Conversations features accessiblity.',
                      examples: ['none'],
                    })
                    .exactOptional(),
                  crm: z
                    .string()
                    .meta({ description: 'CRM features accessiblity.', examples: ['full'] })
                    .exactOptional(),
                  marketing: z
                    .string()
                    .meta({ description: 'Marketing features accessiblity.', examples: ['custom'] })
                    .exactOptional(),
                })
                .meta({ description: 'Feature accessiblity given to the user.' }),
              is_owner: z
                .string()
                .meta({
                  description: 'Flag for indicating is user owner of the organization.',
                  examples: [true],
                }),
              status: z
                .string()
                .meta({ description: 'Status of the invited user.', examples: ['active'] }),
            }),
          )
          .meta({ description: 'Get invited users list' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationUserInvitationRevokeEmail: t.procedure
    .input(z.object({ email: z.string() }))
    .output(
      z.object({
        credit_notes: z
          .array(z.string().meta({ examples: ['TEST-123'] }))
          .meta({ description: 'Credit note' })
          .exactOptional(),
        status: z.string().meta({ description: 'Status of the API operation.', examples: ['OK'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationUserInvitationSend: t.procedure
    .input(InviteuserSchema)
    .output(
      z.object({
        invoice_id: z.string().meta({ description: 'Invoice id' }).exactOptional(),
        status: z.string().meta({ description: 'Status of the API operation.', examples: ['OK'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationUserInvitationActionEmail: t.procedure
    .input(z.object({ action: z.enum(['resend', 'cancel']), email: z.string() }))
    .output(
      z.object({
        credit_notes: z
          .array(z.string().meta({ examples: ['TEST-123'] }))
          .meta({ description: 'Credit note' })
          .exactOptional(),
        status: z.string().meta({ description: 'Status of the API operation.', examples: ['OK'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationUserUpdatePermissions: t.procedure
    .input(InviteuserSchema)
    .output(
      z.object({
        credit_notes: z
          .array(z.string().meta({ examples: ['TEST-123'] }))
          .meta({ description: 'Credit note' })
          .exactOptional(),
        invoice_id: z.string().meta({ description: 'Invoice id' }).exactOptional(),
        status: z.string().meta({ description: 'Status of the API operation.', examples: ['OK'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationUserEmailPermissions: t.procedure
    .input(z.object({ email: z.string() }))
    .output(
      z
        .object({
          email: z
            .string()
            .meta({
              description: 'Email address of the user.',
              examples: ['invitedUser@company.com'],
            }),
          privileges: z
            .array(
              z.object({
                feature: z.string().meta({ examples: ['Email campaign'] }),
                permissions: z.array(z.string().meta({ examples: ['Create / edit / delete'] })),
              }),
            )
            .meta({ description: 'Granular feature permissions given to the user.' }),
          status: z
            .string()
            .meta({ description: 'Status of the invited user.', examples: ['active'] }),
        })
        .meta({ description: 'Check user permission' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
