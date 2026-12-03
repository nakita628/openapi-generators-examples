import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
      'account?': AccountSchema,
      'id?': type('string').describe('Account ticket ID used to access the account ticket.'),
      'kind?': type('string').describe('Resource type for account ticket.'),
      'profile?': ProfileSchema,
      'redirectUri?': type('string').describe(
        'Redirect URI where the user will be sent after accepting Terms of Service. Must be configured in APIs console as a callback URL.',
      ),
      'webproperty?': WebpropertySchema,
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
    type({
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
      'accountName?': type('string'),
      'kind?': type('string').describe('Resource type for account ticket.'),
      'profileName?': type('string'),
      'timezone?': type('string'),
      'webpropertyName?': type('string'),
      'websiteUrl?': type('string'),
    }),
  )
  .output(AccountTreeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
