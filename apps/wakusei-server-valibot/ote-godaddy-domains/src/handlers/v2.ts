import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ActionSchema,
  ConsentRedemptionSchema,
  DomainDetailV2Schema,
  DomainForwardingMaskSchema,
  DomainForwardingSchema,
  DomainNotificationSchema,
  JsonSchemaSchema,
  MaintenanceDetailSchema,
  MaintenanceSchema,
} from '../components'

export const getV2CustomersCustomerIdDomainsForwardsFqdn = os
  .route({
    method: 'GET',
    path: '/v2/customers/{customerId}/domains/forwards/{fqdn}',
    tags: ['Domains'],
    summary: 'Retrieve the forwarding information for the given fqdn',
    description:
      '<strong>Notes:</strong><ul><li>**shopperId** is **not the same** as **customerId**.  **shopperId** is a number of max length 10 digits (*ex:* 1234567890) whereas **customerId** is a UUIDv4 (*ex:* 295e3bc3-b3b9-4d95-aae5-ede41a994d13)</li></ul>',
    successDescription: 'Request was successful',
  })
  .input(
    v.object({
      customerId: v.string(),
      fqdn: v.string(),
      includeSubs: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.array(DomainForwardingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2CustomersCustomerIdDomainsForwardsFqdn = os
  .route({
    method: 'POST',
    path: '/v2/customers/{customerId}/domains/forwards/{fqdn}',
    tags: ['Domains'],
    summary: 'Create a new forwarding configuration for the given FQDN',
    description:
      '<strong>Notes:</strong><ul><li>**shopperId** is **not the same** as **customerId**.  **shopperId** is a number of max length 10 digits (*ex:* 1234567890) whereas **customerId** is a UUIDv4 (*ex:* 295e3bc3-b3b9-4d95-aae5-ede41a994d13)</li></ul>',
    successStatus: 204,
    successDescription: 'Request was successful',
  })
  .input(
    v.object({
      customerId: v.string(),
      fqdn: v.string(),
      mask: v.optional(DomainForwardingMaskSchema),
      type: v.pipe(
        v.optional(
          v.picklist(['MASKED', 'REDIRECT_PERMANENT', 'REDIRECT_TEMPORARY']),
          'REDIRECT_PERMANENT',
        ),
        v.description(
          "The type of fowarding to implement<br/><ul><li><strong style='margin-left: 12px;'>MASKED</strong> - Prevents the forwarded domain or subdomain URL from displaying in the browser's address bar.</li><li><strong style='margin-left: 12px;'>REDIRECT_PERMANENT*</strong> - Redirects to the url you specified in the forwardTo field using a `301 Moved Permanently` HTTP response. The HTTP 301 response code tells user-agents (including search engines) that the location has permanently moved.</li><li><strong style='margin-left: 12px;'>REDIRECT_TEMPORARY</strong> - Redirects to the url you specified in the forwardTo field using a `302 Found` HTTP response. The HTTP 302 response code tells user-agents (including search engines) that the location has temporarily moved.</li></ul>",
        ),
      ),
      url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description(
          'Forwards http(s) traffic to this destination url (ex. http://www.somedomain.com/)',
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV2CustomersCustomerIdDomainsForwardsFqdn = os
  .route({
    method: 'PUT',
    path: '/v2/customers/{customerId}/domains/forwards/{fqdn}',
    tags: ['Domains'],
    summary: 'Modify the forwarding information for the given fqdn',
    description:
      '<strong>Notes:</strong><ul><li>**shopperId** is **not the same** as **customerId**.  **shopperId** is a number of max length 10 digits (*ex:* 1234567890) whereas **customerId** is a UUIDv4 (*ex:* 295e3bc3-b3b9-4d95-aae5-ede41a994d13)</li></ul>',
    successStatus: 204,
    successDescription: 'Request was successful',
  })
  .input(
    v.object({
      customerId: v.string(),
      fqdn: v.string(),
      mask: v.optional(DomainForwardingMaskSchema),
      type: v.pipe(
        v.optional(
          v.picklist(['MASKED', 'REDIRECT_PERMANENT', 'REDIRECT_TEMPORARY']),
          'REDIRECT_PERMANENT',
        ),
        v.description(
          "The type of fowarding to implement<br/><ul><li><strong style='margin-left: 12px;'>MASKED</strong> - Prevents the forwarded domain or subdomain URL from displaying in the browser's address bar.</li><li><strong style='margin-left: 12px;'>REDIRECT_PERMANENT*</strong> - Redirects to the url you specified in the forwardTo field using a `301 Moved Permanently` HTTP response. The HTTP 301 response code tells user-agents (including search engines) that the location has permanently moved.</li><li><strong style='margin-left: 12px;'>REDIRECT_TEMPORARY</strong> - Redirects to the url you specified in the forwardTo field using a `302 Found` HTTP response. The HTTP 302 response code tells user-agents (including search engines) that the location has temporarily moved.</li></ul>",
        ),
      ),
      url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description(
          'Forwards http(s) traffic to this destination url (ex. http://www.somedomain.com/)',
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2CustomersCustomerIdDomainsForwardsFqdn = os
  .route({
    method: 'DELETE',
    path: '/v2/customers/{customerId}/domains/forwards/{fqdn}',
    tags: ['Domains'],
    summary: 'Submit a forwarding cancellation request for the given fqdn',
    description:
      '<strong>Notes:</strong><ul><li>**shopperId** is **not the same** as **customerId**.  **shopperId** is a number of max length 10 digits (*ex:* 1234567890) whereas **customerId** is a UUIDv4 (*ex:* 295e3bc3-b3b9-4d95-aae5-ede41a994d13)</li></ul>',
    successStatus: 204,
    successDescription: 'Request was successful',
  })
  .input(v.object({ customerId: v.string(), fqdn: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2CustomersCustomerIdDomainsNotifications = os
  .route({
    method: 'GET',
    path: '/v2/customers/{customerId}/domains/notifications',
    tags: ['Notifications'],
    summary: 'Retrieve the next domain notification',
    successDescription: 'Request was successful',
  })
  .input(v.object({ customerId: v.string() }))
  .output(DomainNotificationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2CustomersCustomerIdDomainsNotificationsOptIn = os
  .route({
    method: 'GET',
    path: '/v2/customers/{customerId}/domains/notifications/optIn',
    tags: ['Notifications'],
    summary: 'Retrieve a list of notification types that are opted in',
    successDescription: 'Request was successful',
  })
  .input(v.object({ customerId: v.string() }))
  .output(v.array(DomainNotificationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV2CustomersCustomerIdDomainsNotificationsOptIn = os
  .route({
    method: 'PUT',
    path: '/v2/customers/{customerId}/domains/notifications/optIn',
    tags: ['Notifications'],
    summary: 'Opt in to recieve notifications for the submitted notification types',
    successStatus: 204,
    successDescription: 'Command successful',
  })
  .input(
    v.object({
      customerId: v.string(),
      types: v.pipe(
        v.unknown(),
        v.transform((input) => {
          if (typeof input !== 'string') return input
          const text = input
          return text === '' ? [] : text.split(',')
        }),
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'AUTH_CODE_PURCHASE',
            'AUTH_CODE_REGENERATE',
            'AUTO_RENEWAL',
            'BACKORDER',
            'BACKORDER_PURCHASE',
            'BACKORDER_DELETE',
            'BACKORDER_UPDATE',
            'CONTACT_CREATE',
            'CONTACT_DELETE',
            'CONTACT_UPDATE',
            'DNS_VERIFICATION',
            'DNSSEC_CREATE',
            'DNSSEC_DELETE',
            'DOMAIN_DELETE',
            'DOMAIN_UPDATE',
            'DOMAIN_UPDATE_CONTACTS',
            'DOMAIN_UPDATE_NAME_SERVERS',
            'EXPIRY',
            'HOST_CREATE',
            'HOST_DELETE',
            'ICANN_VERIFICATION',
            'MIGRATE',
            'MIGRATE_IN',
            'PREMIUM',
            'PRIVACY_PURCHASE',
            'PRIVACY_DELETE',
            'REDEEM',
            'REGISTER',
            'RENEW',
            'RENEW_UNDO',
            'TRADE',
            'TRADE_CANCEL',
            'TRADE_PURCHASE',
            'TRADE_PURCHASE_AUTH_TEXT_MESSAGE',
            'TRADE_RESEND_AUTH_EMAIL',
            'TRANSFER',
            'TRANSFER_IN',
            'TRANSFER_IN_CANCEL',
            'TRANSFER_OUT',
            'TRANSFER_OUT_ACCEPT',
            'TRANSFER_OUT_REJECT',
            'TRANSFER_OUT_REQUESTED',
            'TRANSIT',
          ]),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2CustomersCustomerIdDomainsNotificationsSchemasType = os
  .route({
    method: 'GET',
    path: '/v2/customers/{customerId}/domains/notifications/schemas/{type}',
    tags: ['Notifications'],
    summary: 'Retrieve the schema for the notification data for the specified notification type',
    successDescription: 'Request was successful',
  })
  .input(
    v.object({
      customerId: v.string(),
      type: v.picklist([
        'AUTO_RENEWAL',
        'BACKORDER',
        'BACKORDER_PURCHASE',
        'EXPIRY',
        'PREMIUM',
        'PRIVACY_PURCHASE',
        'REDEEM',
        'REGISTER',
        'RENEW',
        'TRADE',
        'TRANSFER',
      ]),
    }),
  )
  .output(JsonSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2CustomersCustomerIdDomainsNotificationsNotificationIdAcknowledge = os
  .route({
    method: 'POST',
    path: '/v2/customers/{customerId}/domains/notifications/{notificationId}/acknowledge',
    tags: ['Notifications'],
    summary: 'Acknowledge a domain notification',
    successStatus: 204,
    successDescription: 'Message acknowledged',
  })
  .input(v.object({ customerId: v.string(), notificationId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2CustomersCustomerIdDomainsDomain = os
  .route({
    method: 'GET',
    path: '/v2/customers/{customerId}/domains/{domain}',
    tags: ['Domains'],
    summary: 'Retrieve details for the specified Domain',
    successDescription: 'Request was successful',
  })
  .input(
    v.object({
      customerId: v.string(),
      domain: v.string(),
      includes: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['actions', 'contacts', 'dnssecRecords', 'registryStatusCodes'])),
        ),
      ),
    }),
  )
  .output(DomainDetailV2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2CustomersCustomerIdDomainsDomainActions = os
  .route({
    method: 'GET',
    path: '/v2/customers/{customerId}/domains/{domain}/actions',
    tags: ['Actions'],
    summary: 'Retrieves a list of the most recent actions for the specified domain',
    successDescription: 'Request was successful',
  })
  .input(v.object({ customerId: v.string(), domain: v.string() }))
  .output(v.array(ActionSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2CustomersCustomerIdDomainsDomainActionsType = os
  .route({
    method: 'GET',
    path: '/v2/customers/{customerId}/domains/{domain}/actions/{type}',
    tags: ['Actions'],
    summary: 'Retrieves the most recent action for the specified domain',
    successDescription: 'Request was successful',
  })
  .input(
    v.object({
      customerId: v.string(),
      domain: v.string(),
      type: v.picklist([
        'AUTH_CODE_PURCHASE',
        'AUTH_CODE_REGENERATE',
        'AUTO_RENEWAL',
        'BACKORDER_PURCHASE',
        'BACKORDER_DELETE',
        'BACKORDER_UPDATE',
        'DNS_VERIFICATION',
        'DNSSEC_CREATE',
        'DNSSEC_DELETE',
        'DOMAIN_DELETE',
        'DOMAIN_UPDATE',
        'DOMAIN_UPDATE_CONTACTS',
        'DOMAIN_UPDATE_NAME_SERVERS',
        'EXPIRY',
        'ICANN_VERIFICATION',
        'MIGRATE',
        'MIGRATE_IN',
        'PREMIUM',
        'PRIVACY_PURCHASE',
        'PRIVACY_DELETE',
        'REDEEM',
        'REGISTER',
        'RENEW',
        'RENEW_UNDO',
        'TRADE',
        'TRADE_CANCEL',
        'TRADE_PURCHASE',
        'TRADE_PURCHASE_AUTH_TEXT_MESSAGE',
        'TRADE_RESEND_AUTH_EMAIL',
        'TRANSFER',
        'TRANSFER_IN',
        'TRANSFER_IN_CANCEL',
        'TRANSFER_OUT',
        'TRANSFER_OUT_ACCEPT',
        'TRANSFER_OUT_REJECT',
        'TRANSFER_OUT_REQUESTED',
        'TRANSIT',
      ]),
    }),
  )
  .output(ActionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2CustomersCustomerIdDomainsDomainActionsType = os
  .route({
    method: 'DELETE',
    path: '/v2/customers/{customerId}/domains/{domain}/actions/{type}',
    tags: ['Actions'],
    summary: 'Cancel the most recent user action for the specified domain',
    successStatus: 204,
    successDescription: 'Request was successful',
  })
  .input(
    v.object({
      customerId: v.string(),
      domain: v.string(),
      type: v.picklist([
        'AUTH_CODE_PURCHASE',
        'AUTH_CODE_REGENERATE',
        'BACKORDER_PURCHASE',
        'BACKORDER_DELETE',
        'BACKORDER_UPDATE',
        'DNSSEC_CREATE',
        'DNSSEC_DELETE',
        'DOMAIN_DELETE',
        'DOMAIN_UPDATE',
        'DOMAIN_UPDATE_CONTACTS',
        'DOMAIN_UPDATE_NAME_SERVERS',
        'MIGRATE',
        'PRIVACY_PURCHASE',
        'PRIVACY_DELETE',
        'REDEEM',
        'REGISTER',
        'RENEW',
        'RENEW_UNDO',
        'TRADE',
        'TRADE_CANCEL',
        'TRADE_PURCHASE',
        'TRADE_PURCHASE_AUTH_TEXT_MESSAGE',
        'TRADE_RESEND_AUTH_EMAIL',
        'TRANSFER',
        'TRANSFER_IN_CANCEL',
        'TRANSFER_OUT_ACCEPT',
        'TRANSFER_OUT_REJECT',
        'TRANSFER_OUT_REQUESTED',
        'TRANSIT',
      ]),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2CustomersCustomerIdDomainsDomainRedeem = os
  .route({
    method: 'POST',
    path: '/v2/customers/{customerId}/domains/{domain}/redeem',
    tags: ['Domains'],
    summary: 'Purchase a restore for the given domain to bring it out of redemption',
    successStatus: 202,
    successDescription:
      'Request Accepted. You may use GET /v2/customers/{customerId}/domains/{domain}/actions/REDEEM to poll status',
  })
  .input(v.object({ customerId: v.string(), domain: v.string(), consent: ConsentRedemptionSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2CustomersCustomerIdDomainsDomainTransferOut = os
  .route({
    method: 'POST',
    path: '/v2/customers/{customerId}/domains/{domain}/transferOut',
    tags: ['Domains'],
    summary: 'Initiate transfer out to another registrar for a .uk domain.',
    successStatus: 202,
    successDescription:
      'Request Accepted. You may use GET /v2/customers/{customerId}/domains/{domain}/actions/TRANSFER_OUT_REQUESTED to poll status',
  })
  .input(v.object({ customerId: v.string(), domain: v.string(), registrar: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2DomainsMaintenances = os
  .route({
    method: 'GET',
    path: '/v2/domains/maintenances',
    tags: ['Domains'],
    summary: 'Retrieve a list of upcoming system Maintenances',
    successDescription: 'Request was successful',
  })
  .input(
    v.object({
      status: v.optional(v.picklist(['ACTIVE', 'CANCELLED'])),
      modifiedAtAfter: v.optional(v.string()),
      startsAtAfter: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
    }),
  )
  .output(MaintenanceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2DomainsMaintenancesMaintenanceId = os
  .route({
    method: 'GET',
    path: '/v2/domains/maintenances/{maintenanceId}',
    tags: ['Domains'],
    summary: 'Retrieve the details for an upcoming system Maintenances',
    successDescription: 'Request was successful',
  })
  .input(v.object({ maintenanceId: v.string() }))
  .output(MaintenanceDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
