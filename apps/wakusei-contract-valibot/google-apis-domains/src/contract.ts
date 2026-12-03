import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  AuthorizationCodeSchema,
  ContactSettingsSchema,
  DnsSettingsSchema,
  ListLocationsResponseSchema,
  ListOperationsResponseSchema,
  ListRegistrationsResponseSchema,
  ManagementSettingsSchema,
  MoneySchema,
  OperationSchema,
  PolicySchema,
  RegistrationSchema,
  RetrieveImportableDomainsResponseSchema,
  RetrieveRegisterParametersResponseSchema,
  RetrieveTransferParametersResponseSchema,
  SearchDomainsResponseSchema,
  TestIamPermissionsResponseSchema,
} from './components'

export const contract = {
  getV1beta1LocationRegistrationsRetrieveImportableDomains: oc
    .route({
      method: 'GET',
      path: '/v1beta1/{location}/registrations:retrieveImportableDomains',
      tags: ['projects'],
      description:
        'Lists domain names from [Google Domains](https://domains.google/) that can be imported to Cloud Domains using the `ImportDomain` method. Since individual users can own domains in Google Domains, the list of domains returned depends on the individual user making the call. Domains already managed by Cloud Domains are not returned.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        location: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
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
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(RetrieveImportableDomainsResponseSchema),
  getV1beta1LocationRegistrationsRetrieveRegisterParameters: oc
    .route({
      method: 'GET',
      path: '/v1beta1/{location}/registrations:retrieveRegisterParameters',
      tags: ['projects'],
      description:
        'Gets parameters needed to register a new domain name, including price and up-to-date availability. Use the returned values to call `RegisterDomain`.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        location: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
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
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        domainName: v.optional(v.string()),
      }),
    )
    .output(RetrieveRegisterParametersResponseSchema),
  getV1beta1LocationRegistrationsRetrieveTransferParameters: oc
    .route({
      method: 'GET',
      path: '/v1beta1/{location}/registrations:retrieveTransferParameters',
      tags: ['projects'],
      description:
        'Gets parameters needed to transfer a domain name from another registrar to Cloud Domains. For domains already managed by [Google Domains](https://domains.google/), use `ImportDomain` instead. Use the returned values to call `TransferDomain`.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        location: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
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
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        domainName: v.optional(v.string()),
      }),
    )
    .output(RetrieveTransferParametersResponseSchema),
  getV1beta1LocationRegistrationsSearchDomains: oc
    .route({
      method: 'GET',
      path: '/v1beta1/{location}/registrations:searchDomains',
      tags: ['projects'],
      description:
        'Searches for available domain names similar to the provided query. Availability results from this method are approximate; call `RetrieveRegisterParameters` on a domain before registering to confirm availability.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        location: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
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
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        query: v.optional(v.string()),
      }),
    )
    .output(SearchDomainsResponseSchema),
  getV1beta1Name: oc
    .route({
      method: 'GET',
      path: '/v1beta1/{name}',
      tags: ['projects'],
      description: 'Gets the details of a `Registration` resource.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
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
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(RegistrationSchema),
  deleteV1beta1Name: oc
    .route({
      method: 'DELETE',
      path: '/v1beta1/{name}',
      tags: ['projects'],
      description:
        "Deletes a `Registration` resource. This method works on any `Registration` resource using [Subscription or Commitment billing](/domains/pricing#billing-models), provided that the resource was created at least 1 day in the past. For `Registration` resources using [Monthly billing](/domains/pricing#billing-models), this method works if: * `state` is `EXPORTED` with `expire_time` in the past * `state` is `REGISTRATION_FAILED` * `state` is `TRANSFER_FAILED` When an active registration is successfully deleted, you can continue to use the domain in [Google Domains](https://domains.google/) until it expires. The calling user becomes the domain's sole owner in Google Domains, and permissions for the domain are subsequently managed there. The domain does not renew automatically unless the new owner sets up billing in Google Domains.",
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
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
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(OperationSchema),
  patchV1beta1Name: oc
    .route({
      method: 'PATCH',
      path: '/v1beta1/{name}',
      tags: ['projects'],
      description:
        'Updates select fields of a `Registration` resource, notably `labels`. To update other fields, use the appropriate custom update method: * To update management settings, see `ConfigureManagementSettings` * To update DNS configuration, see `ConfigureDnsSettings` * To update contact information, see `ConfigureContactSettings`',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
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
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        updateMask: v.optional(v.string()),
        contactSettings: v.optional(ContactSettingsSchema),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The creation timestamp of the `Registration` resource.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        dnsSettings: v.optional(DnsSettingsSchema),
        domainName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Immutable. The domain name. Unicode domain names must be expressed in Punycode format.',
            ),
          ),
        ),
        expireTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The expiration timestamp of the `Registration`.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        issues: v.optional(
          v.pipe(
            v.array(v.picklist(['ISSUE_UNSPECIFIED', 'CONTACT_SUPPORT', 'UNVERIFIED_EMAIL'])),
            v.description(
              'Output only. The set of issues with the `Registration` that require attention.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description('Set of labels associated with the `Registration`.'),
          ),
        ),
        managementSettings: v.optional(ManagementSettingsSchema),
        pendingContactSettings: v.optional(ContactSettingsSchema),
        registerFailureReason: v.optional(
          v.pipe(
            v.picklist([
              'REGISTER_FAILURE_REASON_UNSPECIFIED',
              'REGISTER_FAILURE_REASON_UNKNOWN',
              'DOMAIN_NOT_AVAILABLE',
              'INVALID_CONTACTS',
            ]),
            v.description(
              'Output only. The reason the domain registration failed. Only set for domains in REGISTRATION_FAILED state.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist([
              'STATE_UNSPECIFIED',
              'REGISTRATION_PENDING',
              'REGISTRATION_FAILED',
              'TRANSFER_PENDING',
              'TRANSFER_FAILED',
              'IMPORT_PENDING',
              'ACTIVE',
              'SUSPENDED',
              'EXPORTED',
            ]),
            v.description('Output only. The state of the `Registration`'),
            v.metadata({ readOnly: true }),
          ),
        ),
        supportedPrivacy: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'CONTACT_PRIVACY_UNSPECIFIED',
                'PUBLIC_CONTACT_DATA',
                'PRIVATE_CONTACT_DATA',
                'REDACTED_CONTACT_DATA',
              ]),
            ),
            v.description(
              'Output only. Set of options for the `contact_settings.privacy` field that this `Registration` supports.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        transferFailureReason: v.optional(
          v.pipe(
            v.picklist([
              'TRANSFER_FAILURE_REASON_UNSPECIFIED',
              'TRANSFER_FAILURE_REASON_UNKNOWN',
              'EMAIL_CONFIRMATION_FAILURE',
              'DOMAIN_NOT_REGISTERED',
              'DOMAIN_HAS_TRANSFER_LOCK',
              'INVALID_AUTHORIZATION_CODE',
              'TRANSFER_CANCELLED',
              'TRANSFER_REJECTED',
              'INVALID_REGISTRANT_EMAIL_ADDRESS',
              'DOMAIN_NOT_ELIGIBLE_FOR_TRANSFER',
              'TRANSFER_ALREADY_PENDING',
            ]),
            v.description(
              'Output only. The reason the domain transfer failed. Only set for domains in TRANSFER_FAILED state.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(OperationSchema),
  getV1beta1NameLocations: oc
    .route({
      method: 'GET',
      path: '/v1beta1/{name}/locations',
      tags: ['projects'],
      description: 'Lists information about the supported locations for this service.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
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
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        filter: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListLocationsResponseSchema),
  getV1beta1NameOperations: oc
    .route({
      method: 'GET',
      path: '/v1beta1/{name}/operations',
      tags: ['projects'],
      description:
        "Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.",
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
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
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        filter: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListOperationsResponseSchema),
  postV1beta1NameExport: oc
    .route({
      method: 'POST',
      path: '/v1beta1/{name}:export',
      tags: ['projects'],
      description:
        "Exports a `Registration` resource, such that it is no longer managed by Cloud Domains. When an active domain is successfully exported, you can continue to use the domain in [Google Domains](https://domains.google/) until it expires. The calling user becomes the domain's sole owner in Google Domains, and permissions for the domain are subsequently managed there. The domain does not renew automatically unless the new owner sets up billing in Google Domains.",
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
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
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(OperationSchema),
  getV1beta1ParentRegistrations: oc
    .route({
      method: 'GET',
      path: '/v1beta1/{parent}/registrations',
      tags: ['projects'],
      description: 'Lists the `Registration` resources in a project.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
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
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        filter: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListRegistrationsResponseSchema),
  postV1beta1ParentRegistrationsImport: oc
    .route({
      method: 'POST',
      path: '/v1beta1/{parent}/registrations:import',
      tags: ['projects'],
      description:
        'Imports a domain name from [Google Domains](https://domains.google/) for use in Cloud Domains. To transfer a domain from another registrar, use the `TransferDomain` method instead. Since individual users can own domains in Google Domains, the calling user must have ownership permission on the domain.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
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
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        domainName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The domain name. Unicode domain names must be expressed in Punycode format.',
            ),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description('Set of labels associated with the `Registration`.'),
          ),
        ),
      }),
    )
    .output(OperationSchema),
  postV1beta1ParentRegistrationsRegister: oc
    .route({
      method: 'POST',
      path: '/v1beta1/{parent}/registrations:register',
      tags: ['projects'],
      description:
        'Registers a new domain name and creates a corresponding `Registration` resource. Call `RetrieveRegisterParameters` first to check availability of the domain name and determine parameters like price that are needed to build a call to this method. A successful call creates a `Registration` resource in state `REGISTRATION_PENDING`, which resolves to `ACTIVE` within 1-2 minutes, indicating that the domain was successfully registered. If the resource ends up in state `REGISTRATION_FAILED`, it indicates that the domain was not registered successfully, and you can safely delete the resource and retry registration.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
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
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        contactNotices: v.optional(
          v.pipe(
            v.array(
              v.picklist(['CONTACT_NOTICE_UNSPECIFIED', 'PUBLIC_CONTACT_DATA_ACKNOWLEDGEMENT']),
            ),
            v.description(
              'The list of contact notices that the caller acknowledges. The notices needed here depend on the values specified in `registration.contact_settings`.',
            ),
          ),
        ),
        domainNotices: v.optional(
          v.pipe(
            v.array(v.picklist(['DOMAIN_NOTICE_UNSPECIFIED', 'HSTS_PRELOADED'])),
            v.description(
              'The list of domain notices that you acknowledge. Call `RetrieveRegisterParameters` to see the notices that need acknowledgement.',
            ),
          ),
        ),
        registration: v.optional(RegistrationSchema),
        validateOnly: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When true, only validation is performed, without actually registering the domain. Follows: https://cloud.google.com/apis/design/design_patterns#request_validation',
            ),
          ),
        ),
        yearlyPrice: v.optional(MoneySchema),
      }),
    )
    .output(OperationSchema),
  postV1beta1ParentRegistrationsTransfer: oc
    .route({
      method: 'POST',
      path: '/v1beta1/{parent}/registrations:transfer',
      tags: ['projects'],
      description:
        "Transfers a domain name from another registrar to Cloud Domains. For domains already managed by [Google Domains](https://domains.google/), use `ImportDomain` instead. Before calling this method, go to the domain's current registrar to unlock the domain for transfer and retrieve the domain's transfer authorization code. Then call `RetrieveTransferParameters` to confirm that the domain is unlocked and to get values needed to build a call to this method. A successful call creates a `Registration` resource in state `TRANSFER_PENDING`. It can take several days to complete the transfer process. The registrant can often speed up this process by approving the transfer through the current registrar, either by clicking a link in an email from the registrar or by visiting the registrar's website. A few minutes after transfer approval, the resource transitions to state `ACTIVE`, indicating that the transfer was successful. If the transfer is rejected or the request expires without being approved, the resource can end up in state `TRANSFER_FAILED`. If transfer fails, you can safely delete the resource and retry the transfer.",
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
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
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        authorizationCode: v.optional(AuthorizationCodeSchema),
        contactNotices: v.optional(
          v.pipe(
            v.array(
              v.picklist(['CONTACT_NOTICE_UNSPECIFIED', 'PUBLIC_CONTACT_DATA_ACKNOWLEDGEMENT']),
            ),
            v.description(
              'The list of contact notices that you acknowledge. The notices needed here depend on the values specified in `registration.contact_settings`.',
            ),
          ),
        ),
        registration: v.optional(RegistrationSchema),
        validateOnly: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Validate the request without actually transferring the domain.'),
          ),
        ),
        yearlyPrice: v.optional(MoneySchema),
      }),
    )
    .output(OperationSchema),
  postV1beta1RegistrationConfigureContactSettings: oc
    .route({
      method: 'POST',
      path: '/v1beta1/{registration}:configureContactSettings',
      tags: ['projects'],
      description:
        "Updates a `Registration`'s contact settings. Some changes require confirmation by the domain's registrant contact .",
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        registration: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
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
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        contactNotices: v.optional(
          v.pipe(
            v.array(
              v.picklist(['CONTACT_NOTICE_UNSPECIFIED', 'PUBLIC_CONTACT_DATA_ACKNOWLEDGEMENT']),
            ),
            v.description(
              'The list of contact notices that the caller acknowledges. The notices needed here depend on the values specified in `contact_settings`.',
            ),
          ),
        ),
        contactSettings: v.optional(ContactSettingsSchema),
        updateMask: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The field mask describing which fields to update as a comma-separated list. For example, if only the registrant contact is being updated, the `update_mask` is `"registrant_contact"`.',
            ),
          ),
        ),
        validateOnly: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Validate the request without actually updating the contact settings.'),
          ),
        ),
      }),
    )
    .output(OperationSchema),
  postV1beta1RegistrationConfigureDnsSettings: oc
    .route({
      method: 'POST',
      path: '/v1beta1/{registration}:configureDnsSettings',
      tags: ['projects'],
      description: "Updates a `Registration`'s DNS settings.",
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        registration: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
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
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        dnsSettings: v.optional(DnsSettingsSchema),
        updateMask: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The field mask describing which fields to update as a comma-separated list. For example, if only the name servers are being updated for an existing Custom DNS configuration, the `update_mask` is `"custom_dns.name_servers"`. When changing the DNS provider from one type to another, pass the new provider\'s field name as part of the field mask. For example, when changing from a Google Domains DNS configuration to a Custom DNS configuration, the `update_mask` is `"custom_dns"`. //',
            ),
          ),
        ),
        validateOnly: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Validate the request without actually updating the DNS settings.'),
          ),
        ),
      }),
    )
    .output(OperationSchema),
  postV1beta1RegistrationConfigureManagementSettings: oc
    .route({
      method: 'POST',
      path: '/v1beta1/{registration}:configureManagementSettings',
      tags: ['projects'],
      description: "Updates a `Registration`'s management settings.",
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        registration: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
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
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        managementSettings: v.optional(ManagementSettingsSchema),
        updateMask: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The field mask describing which fields to update as a comma-separated list. For example, if only the transfer lock is being updated, the `update_mask` is `"transfer_lock_state"`.',
            ),
          ),
        ),
      }),
    )
    .output(OperationSchema),
  postV1beta1RegistrationResetAuthorizationCode: oc
    .route({
      method: 'POST',
      path: '/v1beta1/{registration}:resetAuthorizationCode',
      tags: ['projects'],
      description:
        'Resets the authorization code of the `Registration` to a new random string. You can call this method only after 60 days have elapsed since the initial domain registration.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        registration: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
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
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(AuthorizationCodeSchema),
  getV1beta1RegistrationRetrieveAuthorizationCode: oc
    .route({
      method: 'GET',
      path: '/v1beta1/{registration}:retrieveAuthorizationCode',
      tags: ['projects'],
      description:
        'Gets the authorization code of the `Registration` for the purpose of transferring the domain to another registrar. You can call this method only after 60 days have elapsed since the initial domain registration.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        registration: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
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
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(AuthorizationCodeSchema),
  getV1beta1ResourceGetIamPolicy: oc
    .route({
      method: 'GET',
      path: '/v1beta1/{resource}:getIamPolicy',
      tags: ['projects'],
      description:
        'Gets the access control policy for a resource. Returns an empty policy if the resource exists and does not have a policy set.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        resource: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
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
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        'options.requestedPolicyVersion': v.optional(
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
    .output(PolicySchema),
  postV1beta1ResourceSetIamPolicy: oc
    .route({
      method: 'POST',
      path: '/v1beta1/{resource}:setIamPolicy',
      tags: ['projects'],
      description:
        'Sets the access control policy on the specified resource. Replaces any existing policy. Can return `NOT_FOUND`, `INVALID_ARGUMENT`, and `PERMISSION_DENIED` errors.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        resource: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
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
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        policy: v.optional(PolicySchema),
        updateMask: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
            ),
          ),
        ),
      }),
    )
    .output(PolicySchema),
  postV1beta1ResourceTestIamPermissions: oc
    .route({
      method: 'POST',
      path: '/v1beta1/{resource}:testIamPermissions',
      tags: ['projects'],
      description:
        'Returns permissions that a caller has on the specified resource. If the resource does not exist, this will return an empty set of permissions, not a `NOT_FOUND` error. Note: This operation is designed to be used for building permission-aware UIs and command-line tools, not for authorization checking. This operation may "fail open" without warning.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        resource: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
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
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        permissions: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
            ),
          ),
        ),
      }),
    )
    .output(TestIamPermissionsResponseSchema),
}
