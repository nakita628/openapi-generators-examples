import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerId: Schema.String,
          fqdn: Schema.String,
          includeSubs: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(DomainForwardingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2CustomersCustomerIdDomainsForwardsFqdn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerId: Schema.String,
          fqdn: Schema.String,
          mask: Schema.optionalKey(DomainForwardingMaskSchema),
          type: Schema.Literals(['MASKED', 'REDIRECT_PERMANENT', 'REDIRECT_TEMPORARY'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('REDIRECT_PERMANENT')))
            .annotate({
              description:
                "The type of fowarding to implement<br/><ul><li><strong style='margin-left: 12px;'>MASKED</strong> - Prevents the forwarded domain or subdomain URL from displaying in the browser's address bar.</li><li><strong style='margin-left: 12px;'>REDIRECT_PERMANENT*</strong> - Redirects to the url you specified in the forwardTo field using a `301 Moved Permanently` HTTP response. The HTTP 301 response code tells user-agents (including search engines) that the location has permanently moved.</li><li><strong style='margin-left: 12px;'>REDIRECT_TEMPORARY</strong> - Redirects to the url you specified in the forwardTo field using a `302 Found` HTTP response. The HTTP 302 response code tells user-agents (including search engines) that the location has temporarily moved.</li></ul>",
            }),
          url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
            description:
              'Forwards http(s) traffic to this destination url (ex. http://www.somedomain.com/)',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CustomersCustomerIdDomainsForwardsFqdn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerId: Schema.String,
          fqdn: Schema.String,
          mask: Schema.optionalKey(DomainForwardingMaskSchema),
          type: Schema.Literals(['MASKED', 'REDIRECT_PERMANENT', 'REDIRECT_TEMPORARY'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('REDIRECT_PERMANENT')))
            .annotate({
              description:
                "The type of fowarding to implement<br/><ul><li><strong style='margin-left: 12px;'>MASKED</strong> - Prevents the forwarded domain or subdomain URL from displaying in the browser's address bar.</li><li><strong style='margin-left: 12px;'>REDIRECT_PERMANENT*</strong> - Redirects to the url you specified in the forwardTo field using a `301 Moved Permanently` HTTP response. The HTTP 301 response code tells user-agents (including search engines) that the location has permanently moved.</li><li><strong style='margin-left: 12px;'>REDIRECT_TEMPORARY</strong> - Redirects to the url you specified in the forwardTo field using a `302 Found` HTTP response. The HTTP 302 response code tells user-agents (including search engines) that the location has temporarily moved.</li></ul>",
            }),
          url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
            description:
              'Forwards http(s) traffic to this destination url (ex. http://www.somedomain.com/)',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2CustomersCustomerIdDomainsForwardsFqdn: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ customerId: Schema.String, fqdn: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomersCustomerIdDomainsNotifications: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ customerId: Schema.String })))
    .output(Schema.toStandardSchemaV1(DomainNotificationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomersCustomerIdDomainsNotificationsOptIn: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ customerId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(DomainNotificationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2CustomersCustomerIdDomainsNotificationsOptIn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerId: Schema.String,
          types: Schema.Array(
            Schema.Literals([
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
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomersCustomerIdDomainsNotificationsSchemasType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerId: Schema.String,
          type: Schema.Literals([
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
      ),
    )
    .output(Schema.toStandardSchemaV1(JsonSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CustomersCustomerIdDomainsNotificationsNotificationIdAcknowledge: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ customerId: Schema.String, notificationId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomersCustomerIdDomainsDomain: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerId: Schema.String,
          domain: Schema.String,
          includes: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['actions', 'contacts', 'dnssecRecords', 'registryStatusCodes']),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DomainDetailV2Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomersCustomerIdDomainsDomainActions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ customerId: Schema.String, domain: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ActionSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomersCustomerIdDomainsDomainActionsType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerId: Schema.String,
          domain: Schema.String,
          type: Schema.Literals([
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
      ),
    )
    .output(Schema.toStandardSchemaV1(ActionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2CustomersCustomerIdDomainsDomainActionsType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerId: Schema.String,
          domain: Schema.String,
          type: Schema.Literals([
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
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CustomersCustomerIdDomainsDomainRedeem: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerId: Schema.String,
          domain: Schema.String,
          consent: ConsentRedemptionSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CustomersCustomerIdDomainsDomainTransferOut: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerId: Schema.String,
          domain: Schema.String,
          registrar: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DomainsMaintenances: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(Schema.Literals(['ACTIVE', 'CANCELLED'])),
          modifiedAtAfter: Schema.optionalKey(Schema.String),
          startsAtAfter: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MaintenanceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DomainsMaintenancesMaintenanceId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ maintenanceId: Schema.String })))
    .output(Schema.toStandardSchemaV1(MaintenanceDetailSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
