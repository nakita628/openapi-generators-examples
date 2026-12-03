import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  ArrayOfCertificateActionSchema,
  CertificateBundleSchema,
  CertificateCallbackSchema,
  CertificateCreateSchema,
  CertificateDetailV2Schema,
  CertificateEmailHistorySchema,
  CertificateIdentifierSchema,
  CertificateSchema,
  CertificateSiteSealSchema,
  CertificateSummariesV2Schema,
  DomainVerificationDetailSchema,
  DomainVerificationSummarySchema,
  ExternalAccountBindingSchema,
} from './components'

export const contract = {
  postV1Certificates: oc
    .route({
      method: 'POST',
      path: '/v1/certificates',
      tags: ['v1'],
      summary: 'Create a pending order for certificate',
      description:
        "<p>Creating a certificate order can be a long running asynchronous operation in the PKI workflow. The PKI API supports 2 options for getting the completion stateful actions for this asynchronous operations: 1) by polling operations -- see /v1/certificates/{certificateId}/actions 2) via WebHook style callback -- see '/v1/certificates/{certificateId}/callback'.</p>",
      successStatus: 202,
      successDescription: 'Request was successful',
    })
    .input(CertificateCreateSchema)
    .output(CertificateIdentifierSchema),
  postV1CertificatesValidate: oc
    .route({
      method: 'POST',
      path: '/v1/certificates/validate',
      tags: ['v1'],
      summary: 'Validate a pending order for certificate',
      successStatus: 204,
      successDescription: 'Request validated successfully',
    })
    .input(CertificateCreateSchema),
  getV1CertificatesCertificateId: oc
    .route({
      method: 'GET',
      path: '/v1/certificates/{certificateId}',
      tags: ['v1'],
      summary: 'Retrieve certificate details',
      description:
        'Once the certificate order has been created, this method can be used to check the status of the certificate. This method can also be used to retrieve details of the certificate.',
      successDescription: 'Certificate details retrieved',
    })
    .input(v.object({ certificateId: v.string() }))
    .output(CertificateSchema),
  getV1CertificatesCertificateIdActions: oc
    .route({
      method: 'GET',
      path: '/v1/certificates/{certificateId}/actions',
      tags: ['v1'],
      summary: 'Retrieve all certificate actions',
      description:
        'This method is used to retrieve all stateful actions relating to a certificate lifecycle.',
      successDescription: 'Action retrieval successful',
    })
    .input(v.object({ certificateId: v.string() }))
    .output(ArrayOfCertificateActionSchema),
  getV1CertificatesCertificateIdCallback: oc
    .route({
      method: 'GET',
      path: '/v1/certificates/{certificateId}/callback',
      tags: ['v1'],
      summary: 'Retrieve system stateful action callback url',
      description: 'This method is used to retrieve the registered callback url for a certificate.',
      successDescription: 'Callback registered',
    })
    .input(v.object({ certificateId: v.string() }))
    .output(CertificateCallbackSchema),
  putV1CertificatesCertificateIdCallback: oc
    .route({
      method: 'PUT',
      path: '/v1/certificates/{certificateId}/callback',
      tags: ['v1'],
      summary: 'Register of certificate action callback',
      description:
        'This method is used to register/replace url for callbacks for stateful actions relating to a certificate lifecycle. The callback url is a Webhook style pattern and will receive POST http requests with json body defined in the CertificateAction model definition for each certificate action.  Only one callback URL is allowed to be registered for each certificateId, so it will replace a previous registration.',
      successStatus: 204,
      successDescription: 'Callback replaced/registered',
    })
    .input(v.object({ certificateId: v.string(), callbackUrl: v.string() })),
  deleteV1CertificatesCertificateIdCallback: oc
    .route({
      method: 'DELETE',
      path: '/v1/certificates/{certificateId}/callback',
      tags: ['v1'],
      summary: 'Unregister system callback',
      description: 'Unregister the callback for a particular certificate.',
      successStatus: 204,
      successDescription: 'Callback removed',
    })
    .input(v.object({ certificateId: v.string() })),
  postV1CertificatesCertificateIdCancel: oc
    .route({
      method: 'POST',
      path: '/v1/certificates/{certificateId}/cancel',
      tags: ['v1'],
      summary: 'Cancel a pending certificate',
      description: 'Use the cancel call to cancel a pending certificate order.',
      successStatus: 204,
      successDescription: 'Certificate order has been canceled',
    })
    .input(v.object({ certificateId: v.string() })),
  getV1CertificatesCertificateIdDownload: oc
    .route({
      method: 'GET',
      path: '/v1/certificates/{certificateId}/download',
      tags: ['v1'],
      summary: 'Download certificate',
      successDescription: 'Certificate retrieved',
    })
    .input(v.object({ certificateId: v.string() }))
    .output(CertificateBundleSchema),
  getV1CertificatesCertificateIdEmailHistory: oc
    .route({
      method: 'GET',
      path: '/v1/certificates/{certificateId}/email/history',
      tags: ['v1'],
      summary: 'Retrieve email history',
      description: 'This method can be used to retrieve all emails sent for a certificate.',
      successDescription: 'Email history retrieval successful',
    })
    .input(v.object({ certificateId: v.string() }))
    .output(CertificateEmailHistorySchema),
  postV1CertificatesCertificateIdEmailResendEmailAddress: oc
    .route({
      method: 'POST',
      path: '/v1/certificates/{certificateId}/email/resend/{emailAddress}',
      tags: ['v1'],
      summary: 'Add alternate email address',
      description:
        'This method adds an alternate email address to a certificate order and re-sends all existing request emails to that address.',
      successDescription: 'Alternate email address added and emails re-sent',
    })
    .input(v.object({ certificateId: v.string(), emailAddress: v.string() }))
    .output(CertificateEmailHistorySchema),
  postV1CertificatesCertificateIdEmailEmailIdResend: oc
    .route({
      method: 'POST',
      path: '/v1/certificates/{certificateId}/email/{emailId}/resend',
      tags: ['v1'],
      summary: 'Resend an email',
      description:
        'This method can be used to resend emails by providing the certificate id and the email id',
      successStatus: 204,
      successDescription: 'Email sent successfully',
    })
    .input(v.object({ certificateId: v.string(), emailId: v.string() })),
  postV1CertificatesCertificateIdEmailEmailIdResendEmailAddress: oc
    .route({
      method: 'POST',
      path: '/v1/certificates/{certificateId}/email/{emailId}/resend/{emailAddress}',
      tags: ['v1'],
      summary: 'Resend email to email address',
      description:
        'This method can be used to resend emails by providing the certificate id, the email id, and the recipient email address',
      successStatus: 204,
      successDescription: 'Email sent successfully',
    })
    .input(v.object({ certificateId: v.string(), emailId: v.string(), emailAddress: v.string() })),
  postV1CertificatesCertificateIdReissue: oc
    .route({
      method: 'POST',
      path: '/v1/certificates/{certificateId}/reissue',
      tags: ['v1'],
      summary: 'Reissue active certificate',
      description:
        '<p>Rekeying is the process by which the private and public key is changed for a certificate. It is a simplified reissue,where only the CSR is changed. Reissuing is the process by which domain names are added or removed from a certificate.Once a request is validated and approved, the certificate will be reissued with the new common name and sans specified. Unlimited reissues are available during the lifetime of the certificate.New names added to a certificate that do not share the base domain of the common name may take additional time to validate. If this API call is made before a previous pending reissue has been validated and issued, the previous reissue request is automatically rejected and replaced with the current request.</p>',
      successStatus: 202,
      successDescription: 'Reissue request created',
    })
    .input(
      v.object({
        certificateId: v.string(),
        callbackUrl: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required if client would like to receive stateful action via callback during certificate lifecyle',
            ),
          ),
        ),
        commonName: v.optional(
          v.pipe(
            v.optional(v.string(), 'Existing common name'),
            v.description('The common name of certificate to be secured'),
          ),
        ),
        csr: v.optional(
          v.pipe(
            v.optional(v.string(), 'Existing CSR'),
            v.description('Certificate Signing Request.'),
          ),
        ),
        delayExistingRevoke: v.optional(
          v.pipe(
            v.optional(v.pipe(v.number(), v.integer(), v.maxValue(168)), 72),
            v.description(
              'In hours, time to delay revoking existing certificate after issuance of new certificate. If revokeExistingCertOnIssuance is enabled, this value will be ignored',
            ),
          ),
        ),
        forceDomainRevetting: v.optional(
          v.pipe(
            v.pipe(
              v.array(v.string()),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description(
              'Optional field. Domain verification will be required for each domain listed here. Specify a value of * to indicate that all domains associated with the request should have their domain information reverified.',
            ),
          ),
        ),
        rootType: v.optional(
          v.pipe(
            v.optional(
              v.picklist(['GODADDY_SHA_1', 'GODADDY_SHA_2', 'STARFIELD_SHA_1', 'STARFIELD_SHA_2']),
              'GODADDY_SHA_1',
            ),
            v.description(
              'Root Type. Depending on certificate expiration date, SHA_1 not be allowed. Will default to SHA_2 if expiration date exceeds sha1 allowed date',
            ),
          ),
        ),
        subjectAlternativeNames: v.optional(
          v.pipe(
            v.pipe(
              v.array(v.string()),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description(
              'Only used for UCC products. An array of subject alternative names to include in certificate.',
            ),
          ),
        ),
      }),
    ),
  postV1CertificatesCertificateIdRenew: oc
    .route({
      method: 'POST',
      path: '/v1/certificates/{certificateId}/renew',
      tags: ['v1'],
      summary: 'Renew active certificate',
      description:
        'Renewal is the process by which the validity of a certificate is extended. Renewal is only available 60 days prior to expiration of the previous certificate and 30 days after the expiration of the previous certificate. The renewal supports modifying a set of the original certificate order information. Once a request is validated and approved, the certificate will be issued with extended validity. Since subject alternative names can be removed during a renewal, we require that you provide the subject alternative names you expect in the renewed certificate. New names added to a certificate that do not share the base domain of the common name may take additional time to validate. </p>',
      successStatus: 202,
      successDescription: 'Renew request created',
    })
    .input(
      v.object({
        certificateId: v.string(),
        callbackUrl: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required if client would like to receive stateful actions via callback during certificate lifecyle',
            ),
          ),
        ),
        commonName: v.optional(
          v.pipe(
            v.optional(v.string(), 'Existing common name'),
            v.description('The common name of certificate to be secured'),
          ),
        ),
        csr: v.optional(
          v.pipe(
            v.optional(v.string(), 'Existing CSR'),
            v.description('Certificate Signing Request.'),
          ),
        ),
        period: v.optional(
          v.pipe(
            v.optional(v.pipe(v.number(), v.integer()), 0),
            v.description(
              'Number of years for certificate validity period, if different from previous certificate',
            ),
          ),
        ),
        rootType: v.optional(
          v.pipe(
            v.optional(
              v.picklist(['GODADDY_SHA_1', 'GODADDY_SHA_2', 'STARFIELD_SHA_1', 'STARFIELD_SHA_2']),
              'GODADDY_SHA_1',
            ),
            v.description(
              'Root Type. Depending on certificate expiration date, SHA_1 not be allowed. Will default to SHA_2 if expiration date exceeds sha1 allowed date',
            ),
          ),
        ),
        subjectAlternativeNames: v.optional(
          v.pipe(
            v.pipe(
              v.array(v.string()),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description(
              'Only used for UCC products. An array of subject alternative names to include in certificate. Not including a subject alternative name that was in the previous certificate will remove it from the renewed certificate.',
            ),
          ),
        ),
      }),
    ),
  postV1CertificatesCertificateIdRevoke: oc
    .route({
      method: 'POST',
      path: '/v1/certificates/{certificateId}/revoke',
      tags: ['v1'],
      summary: 'Revoke active certificate',
      description:
        'Use revoke call to revoke an active certificate, if the certificate has not been issued a 404 response will be returned.',
      successStatus: 204,
      successDescription: 'Certificate Revoked',
    })
    .input(
      v.object({
        certificateId: v.string(),
        reason: v.pipe(
          v.picklist([
            'AFFILIATION_CHANGED',
            'CESSATION_OF_OPERATION',
            'KEY_COMPROMISE',
            'PRIVILEGE_WITHDRAWN',
            'SUPERSEDED',
          ]),
          v.description('Reason for revocation'),
        ),
      }),
    ),
  getV1CertificatesCertificateIdSiteSeal: oc
    .route({
      method: 'GET',
      path: '/v1/certificates/{certificateId}/siteSeal',
      tags: ['v1'],
      summary: 'Get Site seal',
      description:
        "<p>This method is used to obtain the site seal information for an issued certificate. A site seal is a graphic that the certificate purchaser can embed on their web site to show their visitors information about their SSL certificate. If a web site visitor clicks on the site seal image, a pop-up page is displayed that contains detailed information about the SSL certificate. The site seal token is used to link the site seal graphic image to the appropriate certificate details pop-up page display when a user clicks on the site seal. The site seal images are expected to be static images and hosted on the reseller's website, to minimize delays for customer page load times.</p>",
      successDescription: 'Site seal retrieved',
    })
    .input(
      v.object({
        certificateId: v.string(),
        theme: v.optional(v.optional(v.picklist(['DARK', 'LIGHT']), 'LIGHT')),
        locale: v.optional(v.optional(v.string(), 'en')),
      }),
    )
    .output(CertificateSiteSealSchema),
  postV1CertificatesCertificateIdVerifyDomainControl: oc
    .route({
      method: 'POST',
      path: '/v1/certificates/{certificateId}/verifyDomainControl',
      tags: ['v1'],
      summary: 'Check Domain Control',
      description:
        'Domain control is a means for verifying the domain included in the certificate order. This resource is useful for resellers that control the domains for their customers, and can expedite the verification process. See https://www.godaddy.com/help/verifying-your-domain-ownership-for-ssl-certificate-requests-html-or-dns-7452',
      successStatus: 204,
      successDescription: 'Domain control was successful',
    })
    .input(v.object({ certificateId: v.string() })),
  getV2Certificates: oc
    .route({
      method: 'GET',
      path: '/v2/certificates',
      tags: ['v1'],
      summary: 'Search for certificate details by entitlement',
      description:
        'Once the certificate order has been created, this method can be used to check the status of the certificate. This method can also be used to retrieve details of the certificates associated to an entitlement.',
      successDescription: 'Certificate details retrieved',
    })
    .input(
      v.object({
        entitlementId: v.string(),
        latest: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
      }),
    )
    .output(v.array(CertificateSchema)),
  getV2CertificatesDownload: oc
    .route({
      method: 'GET',
      path: '/v2/certificates/download',
      tags: ['v1'],
      summary: 'Download certificate by entitlement',
      successDescription: 'Certificate retrieved',
    })
    .input(v.object({ entitlementId: v.string() }))
    .output(CertificateBundleSchema),
  getV2CustomersCustomerIdCertificates: oc
    .route({
      method: 'GET',
      path: '/v2/customers/{customerId}/certificates',
      tags: ['v2'],
      summary: "Retrieve customer's certificates",
      description:
        'This method can be used to retrieve a list of certificates for a specified customer. <ul><li>**shopperId** is **not the same** as **customerId**.  **shopperId** is a number of max length 10 digits (*ex:* 1234567890) whereas **customerId** is a UUIDv4 (*ex:* 295e3bc3-b3b9-4d95-aae5-ede41a994d13)</li></ul>',
      successDescription: 'Customer certificate information retrieved.',
    })
    .input(
      v.object({
        customerId: v.string(),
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
    .output(CertificateSummariesV2Schema),
  getV2CustomersCustomerIdCertificatesAcmeExternalAccountBinding: oc
    .route({
      method: 'GET',
      path: '/v2/customers/{customerId}/certificates/acme/externalAccountBinding',
      tags: ['v2'],
      summary: 'Retrieves the external account binding for the specified customer',
      description:
        'Use this endpoint to retrieve a key identifier and Hash-based Message Authentication Code (HMAC) key for Automated Certificate Management Environment (ACME) External Account Binding (EAB). These credentials can be used with an ACME client that supports EAB (ex. CertBot) to automate the issuance request and deployment of DV SSL certificates',
      successDescription:
        'Acme key identifier and HMAC key for the external account binding. Directory URI is also provided for making ACME requests.',
    })
    .input(v.object({ customerId: v.string() }))
    .output(ExternalAccountBindingSchema),
  getV2CustomersCustomerIdCertificatesCertificateId: oc
    .route({
      method: 'GET',
      path: '/v2/customers/{customerId}/certificates/{certificateId}',
      tags: ['v2'],
      summary: 'Retrieve individual certificate details',
      description:
        'Once the certificate order has been created, this method can be used to check the status of the certificate. This method can also be used to retrieve details of the certificate. <ul><li>**shopperId** is **not the same** as **customerId**. **shopperId** is a number of max length 10 digits (*ex:* 1234567890) whereas **customerId** is a UUIDv4 (*ex:* 295e3bc3-b3b9-4d95-aae5-ede41a994d13)</li></ul>',
      successDescription: 'Certificate details retrieved',
    })
    .input(v.object({ customerId: v.string(), certificateId: v.string() }))
    .output(CertificateDetailV2Schema),
  getV2CustomersCustomerIdCertificatesCertificateIdDomainVerifications: oc
    .route({
      method: 'GET',
      path: '/v2/customers/{customerId}/certificates/{certificateId}/domainVerifications',
      tags: ['v2'],
      summary: 'Retrieve domain verification status',
      description:
        'This method can be used to retrieve the domain verification status for a certificate request.<ul><li>**shopperId** is **not the same** as **customerId**.  **shopperId** is a number of max length 10 digits (*ex:* 1234567890) whereas **customerId** is a UUIDv4 (*ex:* 295e3bc3-b3b9-4d95-aae5-ede41a994d13)</li></ul>"',
      successDescription: 'Domain verification status list for specified certificateId.',
    })
    .input(v.object({ customerId: v.string(), certificateId: v.string() }))
    .output(v.array(DomainVerificationSummarySchema)),
  getV2CustomersCustomerIdCertificatesCertificateIdDomainVerificationsDomain: oc
    .route({
      method: 'GET',
      path: '/v2/customers/{customerId}/certificates/{certificateId}/domainVerifications/{domain}',
      tags: ['v2'],
      summary: 'Retrieve detailed information for supplied domain',
      description:
        'Retrieve detailed information for supplied domain, including domain verification details and Certificate Authority Authorization (CAA) verification details. <ul><li>**shopperId** is **not the same** as **customerId**.  **shopperId** is a number of max length 10 digits (*ex:* 1234567890) whereas **customerId** is a UUIDv4 (*ex:* 295e3bc3-b3b9-4d95-aae5-ede41a994d13)</li></ul>',
      successDescription:
        'Retrieve detailed information for supplied domain, including domain verification details and Certificate Authority Authorization (CAA) verification details.',
    })
    .input(v.object({ customerId: v.string(), certificateId: v.string(), domain: v.string() }))
    .output(DomainVerificationDetailSchema),
}
