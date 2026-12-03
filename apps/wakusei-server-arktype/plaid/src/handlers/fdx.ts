import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  FDXConsentGrantSchema,
  FDXConsentGrantStatusSchema,
  FDXConsentRevocationsSchema,
  FDXNotificationSchema,
  FDXPartyTypeSchema,
  FDXUpdateReasonSchema,
  GetConsentsResponseSchema,
  GetRecipientResponseSchema,
  GetRecipientsResponseSchema,
} from '../components'

export const postFdxNotifications = os
  .route({
    method: 'POST',
    path: '/fdx/notifications',
    tags: ['plaid'],
    summary: 'Webhook receiver for fdx notifications',
    description: 'A generic webhook receiver endpoint for FDX Event Notifications',
  })
  .input(FDXNotificationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFdxRecipients = os
  .route({
    method: 'GET',
    path: '/fdx/recipients',
    tags: ['plaid'],
    summary: 'Get Recipients',
    description:
      "Returns metadata for every recipient (application) your customers have connected to via Plaid's App Directory.",
  })
  .output(GetRecipientsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFdxConsents = os
  .route({
    method: 'GET',
    path: '/fdx/consents',
    tags: ['plaid'],
    summary: 'List FDX consent grants for a customer',
    description:
      'Returns zero or more consent grants associated with the given data provider customer, optionally filtered by status.',
  })
  .input(type({ customerId: type('string'), 'status?': FDXConsentGrantStatusSchema }))
  .output(GetConsentsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFdxConsentsConsentIdRevocation = os
  .route({
    method: 'GET',
    path: '/fdx/consents/{consentId}/revocation',
    tags: ['plaid'],
    summary: 'Retrieve FDX consent grant revocation records',
    description: 'Returns the revocation history of a consent grant.',
  })
  .input(type({ consentId: type('string') }))
  .output(FDXConsentRevocationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putFdxConsentsConsentIdRevocation = os
  .route({
    method: 'PUT',
    path: '/fdx/consents/{consentId}/revocation',
    tags: ['plaid'],
    summary: 'Revoke FDX consent grant',
    description:
      "Revokes a consent grant, ending the data recipient's ongoing access to the customer's data.",
    successStatus: 204,
  })
  .input(
    type({
      consentId: type('string'),
      initiator: FDXPartyTypeSchema,
      reason: FDXUpdateReasonSchema,
      'otherReason?': type('string').describe(
        'Additional information or description of an `OTHER` reason',
      ),
      'updatedTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe("When the revocation was effected on the initiator's side"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFdxConsentsConsentId = os
  .route({
    method: 'GET',
    path: '/fdx/consents/{consentId}',
    tags: ['plaid'],
    summary: 'Get FDX consent grant',
    description: 'Returns a consent grant by its identifier.',
  })
  .input(type({ consentId: type('string') }))
  .output(FDXConsentGrantSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFdxRecipientRecipientId = os
  .route({
    method: 'GET',
    path: '/fdx/recipient/{recipientId}',
    tags: ['plaid'],
    summary: 'Get Recipient',
    description:
      'Returns metadata for a single recipient (application), identified by `recipientId`.',
  })
  .input(type({ recipientId: type('string') }))
  .output(GetRecipientResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
