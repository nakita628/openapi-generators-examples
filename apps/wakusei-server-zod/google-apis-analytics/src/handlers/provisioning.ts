import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AccountSchema,
  AccountTicketSchema,
  AccountTreeResponseSchema,
  ProfileSchema,
  WebpropertySchema,
} from '../components'

export const postProvisioningCreateAccountTicket = os
  .route({
    method: 'POST',
    path: '/provisioning/createAccountTicket',
    tags: ['provisioning'],
    description: 'Creates an account ticket.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
      account: AccountSchema.exactOptional(),
      id: z
        .string()
        .meta({ description: 'Account ticket ID used to access the account ticket.' })
        .exactOptional(),
      kind: z
        .string()
        .default('analytics#accountTicket')
        .meta({ description: 'Resource type for account ticket.' })
        .exactOptional(),
      profile: ProfileSchema.exactOptional(),
      redirectUri: z
        .string()
        .meta({
          description:
            'Redirect URI where the user will be sent after accepting Terms of Service. Must be configured in APIs console as a callback URL.',
        })
        .exactOptional(),
      webproperty: WebpropertySchema.exactOptional(),
    }),
  )
  .output(AccountTicketSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProvisioningCreateAccountTree = os
  .route({
    method: 'POST',
    path: '/provisioning/createAccountTree',
    tags: ['provisioning'],
    description: 'Provision account.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
