import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCertificates = os.getCertificates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCertificates = os.postCertificates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCertificatesCertificateId = os.getCertificatesCertificateId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteCertificatesCertificateId = os.deleteCertificatesCertificateId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putCertificatesCertificateIdNewStatus =
  os.putCertificatesCertificateIdNewStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
