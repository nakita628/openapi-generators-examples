import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CertificateBundleSchema,
  CertificateDetailV2Schema,
  CertificateSchema,
  CertificateSummariesV2Schema,
  DomainVerificationDetailSchema,
  DomainVerificationSummarySchema,
  ExternalAccountBindingSchema,
} from '../components'

export const getV2Certificates = os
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
  .output(v.array(CertificateSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2CertificatesDownload = os
  .route({
    method: 'GET',
    path: '/v2/certificates/download',
    tags: ['v1'],
    summary: 'Download certificate by entitlement',
    successDescription: 'Certificate retrieved',
  })
  .input(v.object({ entitlementId: v.string() }))
  .output(CertificateBundleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2CustomersCustomerIdCertificates = os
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
  .output(CertificateSummariesV2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2CustomersCustomerIdCertificatesAcmeExternalAccountBinding = os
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
  .output(ExternalAccountBindingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2CustomersCustomerIdCertificatesCertificateId = os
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
  .output(CertificateDetailV2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2CustomersCustomerIdCertificatesCertificateIdDomainVerifications = os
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
  .output(v.array(DomainVerificationSummarySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2CustomersCustomerIdCertificatesCertificateIdDomainVerificationsDomain = os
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
  .output(DomainVerificationDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
