import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { InviteuserSchema } from '../components'

const t = initTRPC.create()

export const organizationRouter = t.router({
  getOrganizationActivities: t.procedure
    .input(
      v.object({
        startDate: v.optional(v.string()),
        endDate: v.optional(v.string()),
        email: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(100n),
          ),
          10n,
        ),
        offset: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          0n,
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          logs: v.pipe(
            v.array(
              v.object({
                action: v.pipe(
                  v.string(),
                  v.description('Type of activity in the account.'),
                  v.metadata({ examples: ['login-success'] }),
                ),
                date: v.pipe(
                  v.string(),
                  v.description('Time of the activity.'),
                  v.metadata({ examples: ['2023-03-27T16:30:00Z'] }),
                ),
                user_agent: v.pipe(
                  v.string(),
                  v.description('Browser details of the user who performed the activity.'),
                  v.metadata({
                    examples: ['Mozilla/5.0 (iPad; U; CPU OS 3_2_1 like Mac OS X; en-us)'],
                  }),
                ),
                user_email: v.pipe(
                  v.string(),
                  v.description(
                    'Email address of the user who performed activity in the\naccount.',
                  ),
                  v.metadata({ examples: ['test@mycompany.com'] }),
                ),
                user_ip: v.pipe(
                  v.string(),
                  v.description('IP address of the user who performed activity in the\naccount.'),
                  v.metadata({ examples: ['192.158.1.38'] }),
                ),
              }),
            ),
            v.description('Get user activity logs'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationInvitedUsers: t.procedure
    .output(
      v.partial(
        v.object({
          users: v.pipe(
            v.array(
              v.object({
                email: v.pipe(
                  v.string(),
                  v.description('Email address of the user.'),
                  v.metadata({ examples: ['pendingInvitedUser@company.com'] }),
                ),
                feature_access: v.pipe(
                  v.partial(
                    v.object({
                      conversations: v.pipe(
                        v.string(),
                        v.description('Conversations features accessiblity.'),
                        v.metadata({ examples: ['none'] }),
                      ),
                      crm: v.pipe(
                        v.string(),
                        v.description('CRM features accessiblity.'),
                        v.metadata({ examples: ['full'] }),
                      ),
                      marketing: v.pipe(
                        v.string(),
                        v.description('Marketing features accessiblity.'),
                        v.metadata({ examples: ['custom'] }),
                      ),
                    }),
                  ),
                  v.description('Feature accessiblity given to the user.'),
                ),
                is_owner: v.pipe(
                  v.string(),
                  v.description('Flag for indicating is user owner of the organization.'),
                  v.metadata({ examples: [true] }),
                ),
                status: v.pipe(
                  v.string(),
                  v.description('Status of the invited user.'),
                  v.metadata({ examples: ['active'] }),
                ),
              }),
            ),
            v.description('Get invited users list'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationUserInvitationRevokeEmail: t.procedure
    .input(v.object({ email: v.string() }))
    .output(
      v.object({
        credit_notes: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: ['TEST-123'] }))),
            v.description('Credit note'),
          ),
        ),
        status: v.pipe(
          v.string(),
          v.description('Status of the API operation.'),
          v.metadata({ examples: ['OK'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationUserInvitationSend: t.procedure
    .input(InviteuserSchema)
    .output(
      v.object({
        invoice_id: v.optional(v.pipe(v.string(), v.description('Invoice id'))),
        status: v.pipe(
          v.string(),
          v.description('Status of the API operation.'),
          v.metadata({ examples: ['OK'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationUserInvitationActionEmail: t.procedure
    .input(v.object({ action: v.picklist(['resend', 'cancel']), email: v.string() }))
    .output(
      v.object({
        credit_notes: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: ['TEST-123'] }))),
            v.description('Credit note'),
          ),
        ),
        status: v.pipe(
          v.string(),
          v.description('Status of the API operation.'),
          v.metadata({ examples: ['OK'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationUserUpdatePermissions: t.procedure
    .input(InviteuserSchema)
    .output(
      v.object({
        credit_notes: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: ['TEST-123'] }))),
            v.description('Credit note'),
          ),
        ),
        invoice_id: v.optional(v.pipe(v.string(), v.description('Invoice id'))),
        status: v.pipe(
          v.string(),
          v.description('Status of the API operation.'),
          v.metadata({ examples: ['OK'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationUserEmailPermissions: t.procedure
    .input(v.object({ email: v.string() }))
    .output(
      v.pipe(
        v.object({
          email: v.pipe(
            v.string(),
            v.description('Email address of the user.'),
            v.metadata({ examples: ['invitedUser@company.com'] }),
          ),
          privileges: v.pipe(
            v.array(
              v.object({
                feature: v.pipe(v.string(), v.metadata({ examples: ['Email campaign'] })),
                permissions: v.array(
                  v.pipe(v.string(), v.metadata({ examples: ['Create / edit / delete'] })),
                ),
              }),
            ),
            v.description('Granular feature permissions given to the user.'),
          ),
          status: v.pipe(
            v.string(),
            v.description('Status of the invited user.'),
            v.metadata({ examples: ['active'] }),
          ),
        }),
        v.description('Check user permission'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
