import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AccountSchema,
  AccountTicketSchema,
  AccountTreeResponseSchema,
  ProfileSchema,
  WebpropertySchema,
} from '../components'

const t = initTRPC.create()

export const provisioningRouter = t.router({
  postProvisioningCreateAccountTicket: t.procedure
    .input(
      v.object({
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        account: v.optional(v.pipe(AccountSchema, v.description('Account for this ticket.'))),
        id: v.optional(
          v.pipe(v.string(), v.description('Account ticket ID used to access the account ticket.')),
        ),
        kind: v.pipe(
          v.optional(v.string(), 'analytics#accountTicket'),
          v.description('Resource type for account ticket.'),
        ),
        profile: v.optional(
          v.pipe(ProfileSchema, v.description('View (Profile) for the account.')),
        ),
        redirectUri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Redirect URI where the user will be sent after accepting Terms of Service. Must be configured in APIs console as a callback URL.',
            ),
          ),
        ),
        webproperty: v.optional(
          v.pipe(WebpropertySchema, v.description('Web property for the account.')),
        ),
      }),
    )
    .output(AccountTicketSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProvisioningCreateAccountTree: t.procedure
    .input(
      v.object({
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        accountName: v.optional(v.string()),
        kind: v.pipe(
          v.optional(v.string(), 'analytics#accountTreeRequest'),
          v.description('Resource type for account ticket.'),
        ),
        profileName: v.optional(v.string()),
        timezone: v.optional(v.string()),
        webpropertyName: v.optional(v.string()),
        websiteUrl: v.optional(v.string()),
      }),
    )
    .output(AccountTreeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
