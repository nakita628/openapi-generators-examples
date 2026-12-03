import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      alt: v.optional(v.literal('json')),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      userIp: v.optional(v.string()),
      account: v.optional(AccountSchema),
      id: v.optional(
        v.pipe(v.string(), v.description('Account ticket ID used to access the account ticket.')),
      ),
      kind: v.optional(
        v.pipe(
          v.optional(v.string(), 'analytics#accountTicket'),
          v.description('Resource type for account ticket.'),
        ),
      ),
      profile: v.optional(ProfileSchema),
      redirectUri: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Redirect URI where the user will be sent after accepting Terms of Service. Must be configured in APIs console as a callback URL.',
          ),
        ),
      ),
      webproperty: v.optional(WebpropertySchema),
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
    v.object({
      alt: v.optional(v.literal('json')),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      userIp: v.optional(v.string()),
      accountName: v.optional(v.string()),
      kind: v.optional(
        v.pipe(
          v.optional(v.string(), 'analytics#accountTreeRequest'),
          v.description('Resource type for account ticket.'),
        ),
      ),
      profileName: v.optional(v.string()),
      timezone: v.optional(v.string()),
      webpropertyName: v.optional(v.string()),
      websiteUrl: v.optional(v.string()),
    }),
  )
  .output(AccountTreeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
