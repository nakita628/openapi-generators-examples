import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCacertificateCaCertificateId = os.getCacertificateCaCertificateId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putCacertificateCaCertificateId = os.putCacertificateCaCertificateId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteCacertificateCaCertificateId = os.deleteCacertificateCaCertificateId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCacertificate = os.postCacertificate.handler(async ({ input }) => { throw new Error('Not implemented') })
