import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSslcertificates = os.getSslcertificates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSslcertificatesSha1Fingerprint = os.getSslcertificatesSha1Fingerprint.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSslcertificatesSha1FingerprintDownload =
  os.getSslcertificatesSha1FingerprintDownload.handler(async ({ input }) => { throw new Error('Not implemented') })
