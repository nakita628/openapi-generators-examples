import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const v2Router = t.router({
  getV2CustomersCustomerIdDomainsForwardsFqdn: t.procedure
    .input(
      v.object({ customerId: v.string(), fqdn: v.string(), includeSubs: v.optional(v.boolean()) }),
    )
    .output(v.array(DomainForwardingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2CustomersCustomerIdDomainsForwardsFqdn: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CustomersCustomerIdDomainsForwardsFqdn: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2CustomersCustomerIdDomainsForwardsFqdn: t.procedure
    .input(v.object({ customerId: v.string(), fqdn: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomersCustomerIdDomainsNotifications: t.procedure
    .input(v.object({ customerId: v.string() }))
    .output(DomainNotificationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomersCustomerIdDomainsNotificationsOptIn: t.procedure
    .input(v.object({ customerId: v.string() }))
    .output(v.array(DomainNotificationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2CustomersCustomerIdDomainsNotificationsOptIn: t.procedure
    .input(
      v.object({
        customerId: v.string(),
        types: v.array(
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomersCustomerIdDomainsNotificationsSchemasType: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CustomersCustomerIdDomainsNotificationsNotificationIdAcknowledge: t.procedure
    .input(v.object({ customerId: v.string(), notificationId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomersCustomerIdDomainsDomain: t.procedure
    .input(
      v.object({
        customerId: v.string(),
        domain: v.string(),
        includes: v.optional(
          v.array(v.picklist(['actions', 'contacts', 'dnssecRecords', 'registryStatusCodes'])),
        ),
      }),
    )
    .output(DomainDetailV2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomersCustomerIdDomainsDomainActions: t.procedure
    .input(v.object({ customerId: v.string(), domain: v.string() }))
    .output(v.array(ActionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomersCustomerIdDomainsDomainActionsType: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2CustomersCustomerIdDomainsDomainActionsType: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CustomersCustomerIdDomainsDomainRedeem: t.procedure
    .input(
      v.object({ customerId: v.string(), domain: v.string(), consent: ConsentRedemptionSchema }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CustomersCustomerIdDomainsDomainTransferOut: t.procedure
    .input(v.object({ customerId: v.string(), domain: v.string(), registrar: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DomainsMaintenances: t.procedure
    .input(
      v.object({
        status: v.optional(v.picklist(['ACTIVE', 'CANCELLED'])),
        modifiedAtAfter: v.optional(v.string()),
        startsAtAfter: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 100),
      }),
    )
    .output(MaintenanceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DomainsMaintenancesMaintenanceId: t.procedure
    .input(v.object({ maintenanceId: v.string() }))
    .output(MaintenanceDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
