import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  ActionSchema,
  ConsentDomainUpdateSchema,
  ConsentRedemptionSchema,
  ConsentSchema,
  ContactSchema,
  DNSRecordSchema,
  DomainAvailableBulkSchema,
  DomainAvailableResponseSchema,
  DomainDetailSchema,
  DomainDetailV2Schema,
  DomainForwardingMaskSchema,
  DomainForwardingSchema,
  DomainNotificationSchema,
  DomainPurchaseResponseSchema,
  DomainPurchaseSchema,
  DomainSuggestionSchema,
  DomainSummarySchema,
  JsonSchemaSchema,
  LegalAgreementSchema,
  MaintenanceDetailSchema,
  MaintenanceSchema,
  TldSummarySchema,
} from './components'

export const contract = {
  getV1Domains: oc
    .route({
      method: 'GET',
      path: '/v1/domains',
      tags: ['v1'],
      summary: 'Retrieve a list of Domains for the specified Shopper',
      successDescription: 'Request was successful',
    })
    .input(
      v.object({
        statuses: v.optional(
          v.pipe(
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
                'ACTIVE',
                'AWAITING_CLAIM_ACK',
                'AWAITING_DOCUMENT_AFTER_TRANSFER',
                'AWAITING_DOCUMENT_AFTER_UPDATE_ACCOUNT',
                'AWAITING_DOCUMENT_UPLOAD',
                'AWAITING_FAILED_TRANSFER_WHOIS_PRIVACY',
                'AWAITING_PAYMENT',
                'AWAITING_RENEWAL_TRANSFER_IN_COMPLETE',
                'AWAITING_TRANSFER_IN_ACK',
                'AWAITING_TRANSFER_IN_AUTH',
                'AWAITING_TRANSFER_IN_AUTO',
                'AWAITING_TRANSFER_IN_WHOIS',
                'AWAITING_TRANSFER_IN_WHOIS_FIX',
                'AWAITING_VERIFICATION_ICANN',
                'AWAITING_VERIFICATION_ICANN_MANUAL',
                'CANCELLED',
                'CANCELLED_HELD',
                'CANCELLED_REDEEMABLE',
                'CANCELLED_TRANSFER',
                'CONFISCATED',
                'DISABLED_SPECIAL',
                'EXCLUDED_INVALID_CLAIM_FIREHOSE',
                'EXPIRED_REASSIGNED',
                'FAILED_BACKORDER_CAPTURE',
                'FAILED_DROP_IMMEDIATE_THEN_ADD',
                'FAILED_PRE_REGISTRATION',
                'FAILED_REDEMPTION',
                'FAILED_REDEMPTION_REPORT',
                'FAILED_REGISTRATION',
                'FAILED_REGISTRATION_FIREHOSE',
                'FAILED_RESTORATION_REDEMPTION_MOCK',
                'FAILED_SETUP',
                'FAILED_TRANSFER_IN',
                'FAILED_TRANSFER_IN_BAD_STATUS',
                'FAILED_TRANSFER_IN_REGISTRY',
                'HELD_COURT_ORDERED',
                'HELD_DISPUTED',
                'HELD_EXPIRATION_PROTECTION',
                'HELD_EXPIRED_REDEMPTION_MOCK',
                'HELD_REGISTRAR_ADD',
                'HELD_REGISTRAR_REMOVE',
                'HELD_SHOPPER',
                'HELD_TEMPORARY',
                'LOCKED_ABUSE',
                'LOCKED_COPYRIGHT',
                'LOCKED_REGISTRY',
                'LOCKED_SUPER',
                'PARKED_AND_HELD',
                'PARKED_EXPIRED',
                'PARKED_VERIFICATION_ICANN',
                'PENDING_ABORT_CANCEL_SETUP',
                'PENDING_AGREEMENT_PRE_REGISTRATION',
                'PENDING_APPLY_RENEWAL_CREDITS',
                'PENDING_BACKORDER_CAPTURE',
                'PENDING_BLOCKED_REGISTRY',
                'PENDING_CANCEL_REGISTRANT_PROFILE',
                'PENDING_COMPLETE_REDEMPTION_WITHOUT_RECEIPT',
                'PENDING_COMPLETE_REGISTRANT_PROFILE',
                'PENDING_COO',
                'PENDING_COO_COMPLETE',
                'PENDING_DNS',
                'PENDING_DNS_ACTIVE',
                'PENDING_DNS_INACTIVE',
                'PENDING_DOCUMENT_VALIDATION',
                'PENDING_DOCUMENT_VERIFICATION',
                'PENDING_DROP_IMMEDIATE',
                'PENDING_DROP_IMMEDIATE_THEN_ADD',
                'PENDING_EPP_CREATE',
                'PENDING_EPP_DELETE',
                'PENDING_EPP_UPDATE',
                'PENDING_ESCALATION_REGISTRY',
                'PENDING_EXPIRATION',
                'PENDING_EXPIRATION_RESPONSE',
                'PENDING_EXPIRATION_SYNC',
                'PENDING_EXPIRED_REASSIGNMENT',
                'PENDING_EXPIRE_AUTO_ADD',
                'PENDING_EXTEND_REGISTRANT_PROFILE',
                'PENDING_FAILED_COO',
                'PENDING_FAILED_EPP_CREATE',
                'PENDING_FAILED_HELD',
                'PENDING_FAILED_PURCHASE_PREMIUM',
                'PENDING_FAILED_RECONCILE_FIREHOSE',
                'PENDING_FAILED_REDEMPTION_WITHOUT_RECEIPT',
                'PENDING_FAILED_RELEASE_PREMIUM',
                'PENDING_FAILED_RENEW_EXPIRATION_PROTECTION',
                'PENDING_FAILED_RESERVE_PREMIUM',
                'PENDING_FAILED_SUBMIT_FIREHOSE',
                'PENDING_FAILED_TRANSFER_ACK_PREMIUM',
                'PENDING_FAILED_TRANSFER_IN_ACK_PREMIUM',
                'PENDING_FAILED_TRANSFER_IN_PREMIUM',
                'PENDING_FAILED_TRANSFER_PREMIUM',
                'PENDING_FAILED_TRANSFER_SUBMIT_PREMIUM',
                'PENDING_FAILED_UNLOCK_PREMIUM',
                'PENDING_FAILED_UPDATE_API',
                'PENDING_FRAUD_VERIFICATION',
                'PENDING_FRAUD_VERIFIED',
                'PENDING_GET_CONTACTS',
                'PENDING_GET_HOSTS',
                'PENDING_GET_NAME_SERVERS',
                'PENDING_GET_STATUS',
                'PENDING_HOLD_ESCROW',
                'PENDING_HOLD_REDEMPTION',
                'PENDING_LOCK_CLIENT_REMOVE',
                'PENDING_LOCK_DATA_QUALITY',
                'PENDING_LOCK_THEN_HOLD_REDEMPTION',
                'PENDING_PARKING_DETERMINATION',
                'PENDING_PARK_INVALID_WHOIS',
                'PENDING_PARK_INVALID_WHOIS_REMOVAL',
                'PENDING_PURCHASE_PREMIUM',
                'PENDING_RECONCILE',
                'PENDING_RECONCILE_FIREHOSE',
                'PENDING_REDEMPTION',
                'PENDING_REDEMPTION_REPORT',
                'PENDING_REDEMPTION_REPORT_COMPLETE',
                'PENDING_REDEMPTION_REPORT_SUBMITTED',
                'PENDING_REDEMPTION_WITHOUT_RECEIPT',
                'PENDING_REDEMPTION_WITHOUT_RECEIPT_MOCK',
                'PENDING_RELEASE_PREMIUM',
                'PENDING_REMOVAL',
                'PENDING_REMOVAL_HELD',
                'PENDING_REMOVAL_PARKED',
                'PENDING_REMOVAL_UNPARK',
                'PENDING_RENEWAL',
                'PENDING_RENEW_EXPIRATION_PROTECTION',
                'PENDING_RENEW_INFINITE',
                'PENDING_RENEW_LOCKED',
                'PENDING_RENEW_WITHOUT_RECEIPT',
                'PENDING_REPORT_REDEMPTION_WITHOUT_RECEIPT',
                'PENDING_RESERVE_PREMIUM',
                'PENDING_RESET_VERIFICATION_ICANN',
                'PENDING_RESPONSE_FIREHOSE',
                'PENDING_RESTORATION',
                'PENDING_RESTORATION_INACTIVE',
                'PENDING_RESTORATION_REDEMPTION_MOCK',
                'PENDING_RETRY_EPP_CREATE',
                'PENDING_RETRY_HELD',
                'PENDING_SEND_AUTH_CODE',
                'PENDING_SETUP',
                'PENDING_SETUP_ABANDON',
                'PENDING_SETUP_AGREEMENT_LANDRUSH',
                'PENDING_SETUP_AGREEMENT_SUNRISE2_A',
                'PENDING_SETUP_AGREEMENT_SUNRISE2_B',
                'PENDING_SETUP_AGREEMENT_SUNRISE2_C',
                'PENDING_SETUP_AUTH',
                'PENDING_SETUP_DNS',
                'PENDING_SETUP_FAILED',
                'PENDING_SETUP_REVIEW',
                'PENDING_SETUP_SUNRISE',
                'PENDING_SETUP_SUNRISE_PRE',
                'PENDING_SETUP_SUNRISE_RESPONSE',
                'PENDING_SUBMIT_FAILURE',
                'PENDING_SUBMIT_FIREHOSE',
                'PENDING_SUBMIT_HOLD_FIREHOSE',
                'PENDING_SUBMIT_HOLD_LANDRUSH',
                'PENDING_SUBMIT_HOLD_SUNRISE',
                'PENDING_SUBMIT_LANDRUSH',
                'PENDING_SUBMIT_RESPONSE_FIREHOSE',
                'PENDING_SUBMIT_RESPONSE_LANDRUSH',
                'PENDING_SUBMIT_RESPONSE_SUNRISE',
                'PENDING_SUBMIT_SUCCESS_FIREHOSE',
                'PENDING_SUBMIT_SUCCESS_LANDRUSH',
                'PENDING_SUBMIT_SUCCESS_SUNRISE',
                'PENDING_SUBMIT_SUNRISE',
                'PENDING_SUBMIT_WAITING_LANDRUSH',
                'PENDING_SUCCESS_PRE_REGISTRATION',
                'PENDING_SUSPENDED_DATA_QUALITY',
                'PENDING_TRANSFER_ACK_PREMIUM',
                'PENDING_TRANSFER_IN',
                'PENDING_TRANSFER_IN_ACK',
                'PENDING_TRANSFER_IN_ACK_PREMIUM',
                'PENDING_TRANSFER_IN_BAD_REGISTRANT',
                'PENDING_TRANSFER_IN_CANCEL',
                'PENDING_TRANSFER_IN_CANCEL_REGISTRY',
                'PENDING_TRANSFER_IN_COMPLETE_ACK',
                'PENDING_TRANSFER_IN_DELETE',
                'PENDING_TRANSFER_IN_LOCK',
                'PENDING_TRANSFER_IN_NACK',
                'PENDING_TRANSFER_IN_NOTIFICATION',
                'PENDING_TRANSFER_IN_PREMIUM',
                'PENDING_TRANSFER_IN_RELEASE',
                'PENDING_TRANSFER_IN_RESPONSE',
                'PENDING_TRANSFER_IN_UNDERAGE',
                'PENDING_TRANSFER_OUT',
                'PENDING_TRANSFER_OUT_ACK',
                'PENDING_TRANSFER_OUT_NACK',
                'PENDING_TRANSFER_OUT_PREMIUM',
                'PENDING_TRANSFER_OUT_UNDERAGE',
                'PENDING_TRANSFER_OUT_VALIDATION',
                'PENDING_TRANSFER_PREMIUM',
                'PENDING_TRANSFER_PREMUIM',
                'PENDING_TRANSFER_SUBMIT_PREMIUM',
                'PENDING_UNLOCK_DATA_QUALITY',
                'PENDING_UNLOCK_PREMIUM',
                'PENDING_UPDATE',
                'PENDING_UPDATED_REGISTRANT_DATA_QUALITY',
                'PENDING_UPDATE_ACCOUNT',
                'PENDING_UPDATE_API',
                'PENDING_UPDATE_API_RESPONSE',
                'PENDING_UPDATE_AUTH',
                'PENDING_UPDATE_CONTACTS',
                'PENDING_UPDATE_CONTACTS_PRIVACY',
                'PENDING_UPDATE_DNS',
                'PENDING_UPDATE_DNS_SECURITY',
                'PENDING_UPDATE_ELIGIBILITY',
                'PENDING_UPDATE_EPP_CONTACTS',
                'PENDING_UPDATE_MEMBERSHIP',
                'PENDING_UPDATE_OWNERSHIP',
                'PENDING_UPDATE_OWNERSHIP_AUTH_AUCTION',
                'PENDING_UPDATE_OWNERSHIP_HELD',
                'PENDING_UPDATE_REGISTRANT',
                'PENDING_UPDATE_REPO',
                'PENDING_VALIDATION_DATA_QUALITY',
                'PENDING_VERIFICATION_FRAUD',
                'PENDING_VERIFICATION_STATUS',
                'PENDING_VERIFY_REGISTRANT_DATA_QUALITY',
                'RESERVED',
                'RESERVED_PREMIUM',
                'REVERTED',
                'SUSPENDED_VERIFICATION_ICANN',
                'TRANSFERRED_OUT',
                'UNLOCKED_ABUSE',
                'UNLOCKED_SUPER',
                'UNPARKED_AND_UNHELD',
                'UPDATED_OWNERSHIP',
                'UPDATED_OWNERSHIP_HELD',
              ]),
            ),
          ),
        ),
        statusGroups: v.optional(
          v.pipe(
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
                'INACTIVE',
                'PRE_REGISTRATION',
                'REDEMPTION',
                'RENEWABLE',
                'VERIFICATION_ICANN',
                'VISIBLE',
              ]),
            ),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
        ),
        marker: v.optional(v.string()),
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
            v.array(v.picklist(['authCode', 'contacts', 'nameServers'])),
          ),
        ),
        modifiedDate: v.optional(v.string()),
      }),
    )
    .output(v.array(DomainSummarySchema)),
  getV1DomainsAgreements: oc
    .route({
      method: 'GET',
      path: '/v1/domains/agreements',
      tags: ['v1'],
      summary: 'Retrieve the legal agreement(s) required to purchase the specified TLD and add-ons',
      successDescription: 'Request was successful',
    })
    .input(
      v.object({
        tlds: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        privacy: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        forTransfer: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.array(LegalAgreementSchema)),
  getV1DomainsAvailable: oc
    .route({
      method: 'GET',
      path: '/v1/domains/available',
      tags: ['v1'],
      summary: 'Determine whether or not the specified domain is available for purchase',
      successDescription: 'Request was successful',
    })
    .input(
      v.object({
        domain: v.string(),
        checkType: v.optional(v.optional(v.picklist(['FAST', 'FULL', 'fast', 'full']), 'FAST')),
        forTransfer: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(DomainAvailableResponseSchema),
  postV1DomainsAvailable: oc
    .route({
      method: 'POST',
      path: '/v1/domains/available',
      tags: ['v1'],
      summary: 'Determine whether or not the specified domains are available for purchase',
      successDescription: 'Request was successful',
    })
    .input(
      v.object({
        checkType: v.optional(v.optional(v.picklist(['FAST', 'FULL', 'fast', 'full']), 'FAST')),
      }),
    )
    .output(DomainAvailableBulkSchema),
  postV1DomainsContactsValidate: oc
    .route({
      method: 'POST',
      path: '/v1/domains/contacts/validate',
      tags: ['v1'],
      summary:
        'Validate the request body using the Domain Contact Validation Schema for specified domains.',
      description:
        'All contacts specified in request will be validated against all domains specifed in "domains". As an alternative, you can also pass in tlds, with the exception of `uk`, which requires full domain names',
      successDescription: 'No response was specified',
    })
    .input(
      v.object({
        marketId: v.optional(v.optional(v.string(), 'en-US')),
        contactAdmin: v.optional(ContactSchema),
        contactBilling: v.optional(ContactSchema),
        contactPresence: v.optional(ContactSchema),
        contactRegistrant: v.optional(ContactSchema),
        contactTech: v.optional(ContactSchema),
        domains: v.pipe(
          v.array(v.string()),
          v.description(
            'An array of domain names to be validated against. Alternatively, you can specify the extracted tlds. However, full domain names are required if the tld is `uk`',
          ),
        ),
        entityType: v.optional(
          v.pipe(
            v.picklist([
              'ABORIGINAL',
              'ASSOCIATION',
              'CITIZEN',
              'CORPORATION',
              'EDUCATIONAL',
              'GOVERNMENT',
              'HOSPITAL',
              'INDIAN_BAND',
              'LEGAL_REPRESENTATIVE',
              'LIBRARY_ARCHIVE_MUSEUM',
              'MARK_REGISTERED',
              'MARK_TRADE',
              'PARTNERSHIP',
              'POLITICAL_PARTY',
              'RESIDENT_PERMANENT',
              'TRUST',
              'UNION',
            ]),
            v.description('Canadian Presence Requirement (CA)'),
          ),
        ),
      }),
    ),
  postV1DomainsPurchase: oc
    .route({
      method: 'POST',
      path: '/v1/domains/purchase',
      tags: ['v1'],
      summary: 'Purchase and register the specified Domain',
      successDescription: 'Request was successful',
    })
    .input(DomainPurchaseSchema)
    .output(DomainPurchaseResponseSchema),
  getV1DomainsPurchaseSchemaTld: oc
    .route({
      method: 'GET',
      path: '/v1/domains/purchase/schema/{tld}',
      tags: ['v1'],
      summary:
        'Retrieve the schema to be submitted when registering a Domain for the specified TLD',
      successDescription: 'Request was successful',
    })
    .input(v.object({ tld: v.string() }))
    .output(JsonSchemaSchema),
  postV1DomainsPurchaseValidate: oc
    .route({
      method: 'POST',
      path: '/v1/domains/purchase/validate',
      tags: ['v1'],
      summary: 'Validate the request body using the Domain Purchase Schema for the specified TLD',
      successDescription: 'Request was successful',
    })
    .input(DomainPurchaseSchema),
  getV1DomainsSuggest: oc
    .route({
      method: 'GET',
      path: '/v1/domains/suggest',
      tags: ['v1'],
      summary:
        "Suggest alternate Domain names based on a seed Domain, a set of keywords, or the shopper's purchase history",
      successDescription: 'Request was successful',
    })
    .input(
      v.object({
        query: v.optional(v.string()),
        country: v.optional(
          v.picklist([
            'AC',
            'AD',
            'AE',
            'AF',
            'AG',
            'AI',
            'AL',
            'AM',
            'AO',
            'AQ',
            'AR',
            'AS',
            'AT',
            'AU',
            'AW',
            'AX',
            'AZ',
            'BA',
            'BB',
            'BD',
            'BE',
            'BF',
            'BG',
            'BH',
            'BI',
            'BJ',
            'BM',
            'BN',
            'BO',
            'BQ',
            'BR',
            'BS',
            'BT',
            'BV',
            'BW',
            'BY',
            'BZ',
            'CA',
            'CC',
            'CD',
            'CF',
            'CG',
            'CH',
            'CI',
            'CK',
            'CL',
            'CM',
            'CN',
            'CO',
            'CR',
            'CV',
            'CW',
            'CX',
            'CY',
            'CZ',
            'DE',
            'DJ',
            'DK',
            'DM',
            'DO',
            'DZ',
            'EC',
            'EE',
            'EG',
            'EH',
            'ER',
            'ES',
            'ET',
            'FI',
            'FJ',
            'FK',
            'FM',
            'FO',
            'FR',
            'GA',
            'GB',
            'GD',
            'GE',
            'GF',
            'GG',
            'GH',
            'GI',
            'GL',
            'GM',
            'GN',
            'GP',
            'GQ',
            'GR',
            'GS',
            'GT',
            'GU',
            'GW',
            'GY',
            'HK',
            'HM',
            'HN',
            'HR',
            'HT',
            'HU',
            'ID',
            'IE',
            'IL',
            'IM',
            'IN',
            'IO',
            'IQ',
            'IS',
            'IT',
            'JE',
            'JM',
            'JO',
            'JP',
            'KE',
            'KG',
            'KH',
            'KI',
            'KM',
            'KN',
            'KR',
            'KV',
            'KW',
            'KY',
            'KZ',
            'LA',
            'LB',
            'LC',
            'LI',
            'LK',
            'LR',
            'LS',
            'LT',
            'LU',
            'LV',
            'LY',
            'MA',
            'MC',
            'MD',
            'ME',
            'MG',
            'MH',
            'MK',
            'ML',
            'MM',
            'MN',
            'MO',
            'MP',
            'MQ',
            'MR',
            'MS',
            'MT',
            'MU',
            'MV',
            'MW',
            'MX',
            'MY',
            'MZ',
            'NA',
            'NC',
            'NE',
            'NF',
            'NG',
            'NI',
            'NL',
            'NO',
            'NP',
            'NR',
            'NU',
            'NZ',
            'OM',
            'PA',
            'PE',
            'PF',
            'PG',
            'PH',
            'PK',
            'PL',
            'PM',
            'PN',
            'PR',
            'PS',
            'PT',
            'PW',
            'PY',
            'QA',
            'RE',
            'RO',
            'RS',
            'RU',
            'RW',
            'SA',
            'SB',
            'SC',
            'SE',
            'SG',
            'SH',
            'SI',
            'SJ',
            'SK',
            'SL',
            'SM',
            'SN',
            'SO',
            'SR',
            'ST',
            'SV',
            'SX',
            'SZ',
            'TC',
            'TD',
            'TF',
            'TG',
            'TH',
            'TJ',
            'TK',
            'TL',
            'TM',
            'TN',
            'TO',
            'TP',
            'TR',
            'TT',
            'TV',
            'TW',
            'TZ',
            'UA',
            'UG',
            'UM',
            'US',
            'UY',
            'UZ',
            'VA',
            'VC',
            'VE',
            'VG',
            'VI',
            'VN',
            'VU',
            'WF',
            'WS',
            'YE',
            'YT',
            'ZA',
            'ZM',
            'ZW',
          ]),
        ),
        city: v.optional(v.string()),
        sources: v.optional(
          v.pipe(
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
                'CC_TLD',
                'EXTENSION',
                'KEYWORD_SPIN',
                'PREMIUM',
                'cctld',
                'extension',
                'keywordspin',
                'premium',
              ]),
            ),
          ),
        ),
        tlds: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        lengthMax: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        lengthMin: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        waitMs: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '1000',
            ),
            v.metadata({ default: 1000 }),
          ),
        ),
      }),
    )
    .output(v.array(DomainSuggestionSchema)),
  getV1DomainsTlds: oc
    .route({
      method: 'GET',
      path: '/v1/domains/tlds',
      tags: ['v1'],
      summary: 'Retrieves a list of TLDs supported and enabled for sale',
      successDescription: 'Request was successful',
    })
    .output(v.array(TldSummarySchema)),
  getV1DomainsDomain: oc
    .route({
      method: 'GET',
      path: '/v1/domains/{domain}',
      tags: ['v1'],
      summary: 'Retrieve details for the specified Domain',
      successDescription: 'Request was successful',
    })
    .input(v.object({ domain: v.string() }))
    .output(DomainDetailSchema),
  deleteV1DomainsDomain: oc
    .route({
      method: 'DELETE',
      path: '/v1/domains/{domain}',
      tags: ['v1'],
      summary: 'Cancel a purchased domain',
      successDescription: 'Request was successful',
    })
    .input(v.object({ domain: v.string() })),
  patchV1DomainsDomain: oc
    .route({
      method: 'PATCH',
      path: '/v1/domains/{domain}',
      tags: ['v1'],
      summary: 'Update details for the specified Domain',
      successDescription: 'Request was successful',
    })
    .input(
      v.object({
        domain: v.string(),
        consent: v.optional(ConsentDomainUpdateSchema),
        exposeWhois: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether or not the domain contact details should be shown in the WHOIS'),
          ),
        ),
        locked: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether or not the domain should be locked to prevent transfers'),
          ),
        ),
        nameServers: v.optional(
          v.pipe(
            v.array(v.any()),
            v.description(
              'Fully-qualified domain names for Name Servers to associate with the domain',
            ),
          ),
        ),
        renewAuto: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether or not the domain should be configured to automatically renew'),
          ),
        ),
        subaccountId: v.optional(
          v.pipe(
            v.string(),
            v.description('Reseller subaccount shopperid who can manage the domain'),
          ),
        ),
      }),
    ),
  patchV1DomainsDomainContacts: oc
    .route({
      method: 'PATCH',
      path: '/v1/domains/{domain}/contacts',
      tags: ['v1'],
      summary: 'Update domain',
      successDescription: 'No response was specified',
    })
    .input(
      v.object({
        domain: v.string(),
        contactAdmin: v.optional(ContactSchema),
        contactBilling: v.optional(ContactSchema),
        contactRegistrant: ContactSchema,
        contactTech: v.optional(ContactSchema),
      }),
    ),
  deleteV1DomainsDomainPrivacy: oc
    .route({
      method: 'DELETE',
      path: '/v1/domains/{domain}/privacy',
      tags: ['v1'],
      summary: 'Submit a privacy cancellation request for the given domain',
      successDescription: 'Request was successful',
    })
    .input(v.object({ domain: v.string() })),
  postV1DomainsDomainPrivacyPurchase: oc
    .route({
      method: 'POST',
      path: '/v1/domains/{domain}/privacy/purchase',
      tags: ['v1'],
      summary: 'Purchase privacy for a specified domain',
      successDescription: 'Request was successful',
    })
    .input(v.object({ domain: v.string(), consent: ConsentSchema }))
    .output(DomainPurchaseResponseSchema),
  putV1DomainsDomainRecords: oc
    .route({
      method: 'PUT',
      path: '/v1/domains/{domain}/records',
      tags: ['v1'],
      summary: 'Replace all DNS Records for the specified Domain',
      successDescription: 'Request was successful',
    })
    .input(v.object({ domain: v.string() })),
  patchV1DomainsDomainRecords: oc
    .route({
      method: 'PATCH',
      path: '/v1/domains/{domain}/records',
      tags: ['v1'],
      summary: 'Add the specified DNS Records to the specified Domain',
      successDescription: 'Request was successful',
    })
    .input(v.object({ domain: v.string() })),
  putV1DomainsDomainRecordsType: oc
    .route({
      method: 'PUT',
      path: '/v1/domains/{domain}/records/{type}',
      tags: ['v1'],
      summary: 'Replace all DNS Records for the specified Domain with the specified Type',
      successDescription: 'Request was successful',
    })
    .input(
      v.object({
        domain: v.string(),
        type: v.picklist(['A', 'AAAA', 'CNAME', 'MX', 'NS', 'SOA', 'SRV', 'TXT']),
      }),
    ),
  getV1DomainsDomainRecordsTypeName: oc
    .route({
      method: 'GET',
      path: '/v1/domains/{domain}/records/{type}/{name}',
      tags: ['v1'],
      summary:
        'Retrieve DNS Records for the specified Domain, optionally with the specified Type and/or Name',
      successDescription: 'Request was successful',
    })
    .input(
      v.object({
        domain: v.string(),
        type: v.picklist(['A', 'AAAA', 'CNAME', 'MX', 'NS', 'SOA', 'SRV', 'TXT']),
        name: v.string(),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(v.array(DNSRecordSchema)),
  putV1DomainsDomainRecordsTypeName: oc
    .route({
      method: 'PUT',
      path: '/v1/domains/{domain}/records/{type}/{name}',
      tags: ['v1'],
      summary: 'Replace all DNS Records for the specified Domain with the specified Type and Name',
      successDescription: 'Request was successful',
    })
    .input(
      v.object({
        domain: v.string(),
        type: v.picklist(['A', 'AAAA', 'CNAME', 'MX', 'NS', 'SOA', 'SRV', 'TXT']),
        name: v.string(),
      }),
    ),
  deleteV1DomainsDomainRecordsTypeName: oc
    .route({
      method: 'DELETE',
      path: '/v1/domains/{domain}/records/{type}/{name}',
      tags: ['v1'],
      summary: 'Delete all DNS Records for the specified Domain with the specified Type and Name',
      successStatus: 204,
      successDescription: 'Request was successful',
    })
    .input(
      v.object({
        domain: v.string(),
        type: v.picklist(['A', 'AAAA', 'CNAME', 'MX', 'SRV', 'TXT']),
        name: v.string(),
      }),
    ),
  postV1DomainsDomainRenew: oc
    .route({
      method: 'POST',
      path: '/v1/domains/{domain}/renew',
      tags: ['v1'],
      summary: 'Renew the specified Domain',
      successDescription: 'Request was successful',
    })
    .input(
      v.object({
        domain: v.string(),
        period: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10)),
            v.description(
              'Number of years to extend the Domain. Must not exceed maximum for TLD. When omitted, defaults to `period` specified during original purchase',
            ),
          ),
        ),
      }),
    )
    .output(DomainPurchaseResponseSchema),
  postV1DomainsDomainTransfer: oc
    .route({
      method: 'POST',
      path: '/v1/domains/{domain}/transfer',
      tags: ['v1'],
      summary: 'Purchase and start or restart transfer process',
      successDescription: 'Request was successful',
    })
    .input(
      v.object({
        domain: v.string(),
        authCode: v.pipe(
          v.string(),
          v.description('Authorization code from registrar for transferring a domain'),
        ),
        consent: ConsentSchema,
        contactAdmin: v.optional(ContactSchema),
        contactBilling: v.optional(ContactSchema),
        contactRegistrant: v.optional(ContactSchema),
        contactTech: v.optional(ContactSchema),
        period: v.optional(
          v.pipe(
            v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10)), 1),
            v.description(
              'Can be more than 1 but no more than 10 years total including current registration length',
            ),
          ),
        ),
        privacy: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description('Whether or not privacy has been requested'),
          ),
        ),
        renewAuto: v.optional(
          v.pipe(
            v.optional(v.boolean(), true),
            v.description('Whether or not the domain should be configured to automatically renew'),
          ),
        ),
      }),
    )
    .output(DomainPurchaseResponseSchema),
  postV1DomainsDomainVerifyRegistrantEmail: oc
    .route({
      method: 'POST',
      path: '/v1/domains/{domain}/verifyRegistrantEmail',
      tags: ['v1'],
      summary: 'Re-send Contact E-mail Verification for specified Domain',
      successDescription: 'Request was successful',
    })
    .input(v.object({ domain: v.string() })),
  getV2CustomersCustomerIdDomainsForwardsFqdn: oc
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
    .output(v.array(DomainForwardingSchema)),
  postV2CustomersCustomerIdDomainsForwardsFqdn: oc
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
    ),
  putV2CustomersCustomerIdDomainsForwardsFqdn: oc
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
    ),
  deleteV2CustomersCustomerIdDomainsForwardsFqdn: oc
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
    .input(v.object({ customerId: v.string(), fqdn: v.string() })),
  getV2CustomersCustomerIdDomainsNotifications: oc
    .route({
      method: 'GET',
      path: '/v2/customers/{customerId}/domains/notifications',
      tags: ['Notifications'],
      summary: 'Retrieve the next domain notification',
      successDescription: 'Request was successful',
    })
    .input(v.object({ customerId: v.string() }))
    .output(DomainNotificationSchema),
  getV2CustomersCustomerIdDomainsNotificationsOptIn: oc
    .route({
      method: 'GET',
      path: '/v2/customers/{customerId}/domains/notifications/optIn',
      tags: ['Notifications'],
      summary: 'Retrieve a list of notification types that are opted in',
      successDescription: 'Request was successful',
    })
    .input(v.object({ customerId: v.string() }))
    .output(v.array(DomainNotificationSchema)),
  putV2CustomersCustomerIdDomainsNotificationsOptIn: oc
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
    ),
  getV2CustomersCustomerIdDomainsNotificationsSchemasType: oc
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
    .output(JsonSchemaSchema),
  postV2CustomersCustomerIdDomainsNotificationsNotificationIdAcknowledge: oc
    .route({
      method: 'POST',
      path: '/v2/customers/{customerId}/domains/notifications/{notificationId}/acknowledge',
      tags: ['Notifications'],
      summary: 'Acknowledge a domain notification',
      successStatus: 204,
      successDescription: 'Message acknowledged',
    })
    .input(v.object({ customerId: v.string(), notificationId: v.string() })),
  getV2CustomersCustomerIdDomainsDomain: oc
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
    .output(DomainDetailV2Schema),
  getV2CustomersCustomerIdDomainsDomainActions: oc
    .route({
      method: 'GET',
      path: '/v2/customers/{customerId}/domains/{domain}/actions',
      tags: ['Actions'],
      summary: 'Retrieves a list of the most recent actions for the specified domain',
      successDescription: 'Request was successful',
    })
    .input(v.object({ customerId: v.string(), domain: v.string() }))
    .output(v.array(ActionSchema)),
  getV2CustomersCustomerIdDomainsDomainActionsType: oc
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
    .output(ActionSchema),
  deleteV2CustomersCustomerIdDomainsDomainActionsType: oc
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
    ),
  postV2CustomersCustomerIdDomainsDomainRedeem: oc
    .route({
      method: 'POST',
      path: '/v2/customers/{customerId}/domains/{domain}/redeem',
      tags: ['Domains'],
      summary: 'Purchase a restore for the given domain to bring it out of redemption',
      successStatus: 202,
      successDescription:
        'Request Accepted. You may use GET /v2/customers/{customerId}/domains/{domain}/actions/REDEEM to poll status',
    })
    .input(
      v.object({ customerId: v.string(), domain: v.string(), consent: ConsentRedemptionSchema }),
    ),
  postV2CustomersCustomerIdDomainsDomainTransferOut: oc
    .route({
      method: 'POST',
      path: '/v2/customers/{customerId}/domains/{domain}/transferOut',
      tags: ['Domains'],
      summary: 'Initiate transfer out to another registrar for a .uk domain.',
      successStatus: 202,
      successDescription:
        'Request Accepted. You may use GET /v2/customers/{customerId}/domains/{domain}/actions/TRANSFER_OUT_REQUESTED to poll status',
    })
    .input(v.object({ customerId: v.string(), domain: v.string(), registrar: v.string() })),
  getV2DomainsMaintenances: oc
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
    .output(MaintenanceSchema),
  getV2DomainsMaintenancesMaintenanceId: oc
    .route({
      method: 'GET',
      path: '/v2/domains/maintenances/{maintenanceId}',
      tags: ['Domains'],
      summary: 'Retrieve the details for an upcoming system Maintenances',
      successDescription: 'Request was successful',
    })
    .input(v.object({ maintenanceId: v.string() }))
    .output(MaintenanceDetailSchema),
}
