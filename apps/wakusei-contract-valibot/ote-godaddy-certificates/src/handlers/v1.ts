import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postV1Certificates = os.postV1Certificates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1CertificatesValidate = os.postV1CertificatesValidate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1CertificatesCertificateId = os.getV1CertificatesCertificateId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1CertificatesCertificateIdActions =
  os.getV1CertificatesCertificateIdActions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1CertificatesCertificateIdCallback =
  os.getV1CertificatesCertificateIdCallback.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1CertificatesCertificateIdCallback =
  os.putV1CertificatesCertificateIdCallback.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1CertificatesCertificateIdCallback =
  os.deleteV1CertificatesCertificateIdCallback.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1CertificatesCertificateIdCancel =
  os.postV1CertificatesCertificateIdCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1CertificatesCertificateIdDownload =
  os.getV1CertificatesCertificateIdDownload.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1CertificatesCertificateIdEmailHistory =
  os.getV1CertificatesCertificateIdEmailHistory.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1CertificatesCertificateIdEmailResendEmailAddress =
  os.postV1CertificatesCertificateIdEmailResendEmailAddress.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1CertificatesCertificateIdEmailEmailIdResend =
  os.postV1CertificatesCertificateIdEmailEmailIdResend.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1CertificatesCertificateIdEmailEmailIdResendEmailAddress =
  os.postV1CertificatesCertificateIdEmailEmailIdResendEmailAddress.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1CertificatesCertificateIdReissue =
  os.postV1CertificatesCertificateIdReissue.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1CertificatesCertificateIdRenew = os.postV1CertificatesCertificateIdRenew.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1CertificatesCertificateIdRevoke =
  os.postV1CertificatesCertificateIdRevoke.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1CertificatesCertificateIdSiteSeal =
  os.getV1CertificatesCertificateIdSiteSeal.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1CertificatesCertificateIdVerifyDomainControl =
  os.postV1CertificatesCertificateIdVerifyDomainControl.handler(async ({ input }) => { throw new Error('Not implemented') })
