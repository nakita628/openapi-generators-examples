import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        account: AccountSchema.meta({ description: 'Account for this ticket.' }).exactOptional(),
        id: z
          .string()
          .meta({ description: 'Account ticket ID used to access the account ticket.' })
          .exactOptional(),
        kind: z
          .string()
          .default('analytics#accountTicket')
          .meta({ description: 'Resource type for account ticket.' })
          .exactOptional(),
        profile: ProfileSchema.meta({
          description: 'View (Profile) for the account.',
        }).exactOptional(),
        redirectUri: z
          .string()
          .meta({
            description:
              'Redirect URI where the user will be sent after accepting Terms of Service. Must be configured in APIs console as a callback URL.',
          })
          .exactOptional(),
        webproperty: WebpropertySchema.meta({
          description: 'Web property for the account.',
        }).exactOptional(),
      }),
    )
    .output(AccountTicketSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProvisioningCreateAccountTree: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        accountName: z.string().exactOptional(),
        kind: z
          .string()
          .default('analytics#accountTreeRequest')
          .meta({ description: 'Resource type for account ticket.' })
          .exactOptional(),
        profileName: z.string().exactOptional(),
        timezone: z.string().exactOptional(),
        webpropertyName: z.string().exactOptional(),
        websiteUrl: z.string().exactOptional(),
      }),
    )
    .output(AccountTreeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
