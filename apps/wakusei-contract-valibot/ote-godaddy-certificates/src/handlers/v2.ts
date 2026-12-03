import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV2Certificates = os.getV2Certificates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2CertificatesDownload = os.getV2CertificatesDownload.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2CustomersCustomerIdCertificates = os.getV2CustomersCustomerIdCertificates.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2CustomersCustomerIdCertificatesAcmeExternalAccountBinding =
  os.getV2CustomersCustomerIdCertificatesAcmeExternalAccountBinding.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2CustomersCustomerIdCertificatesCertificateId =
  os.getV2CustomersCustomerIdCertificatesCertificateId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2CustomersCustomerIdCertificatesCertificateIdDomainVerifications =
  os.getV2CustomersCustomerIdCertificatesCertificateIdDomainVerifications.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getV2CustomersCustomerIdCertificatesCertificateIdDomainVerificationsDomain =
  os.getV2CustomersCustomerIdCertificatesCertificateIdDomainVerificationsDomain.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
