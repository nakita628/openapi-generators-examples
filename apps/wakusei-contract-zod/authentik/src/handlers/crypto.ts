import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCryptoCertificatekeypairs = os.getCryptoCertificatekeypairs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCryptoCertificatekeypairs = os.postCryptoCertificatekeypairs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCryptoCertificatekeypairsKpUuid = os.getCryptoCertificatekeypairsKpUuid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putCryptoCertificatekeypairsKpUuid = os.putCryptoCertificatekeypairsKpUuid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteCryptoCertificatekeypairsKpUuid =
  os.deleteCryptoCertificatekeypairsKpUuid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchCryptoCertificatekeypairsKpUuid = os.patchCryptoCertificatekeypairsKpUuid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCryptoCertificatekeypairsKpUuidUsedBy =
  os.getCryptoCertificatekeypairsKpUuidUsedBy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCryptoCertificatekeypairsKpUuidViewCertificate =
  os.getCryptoCertificatekeypairsKpUuidViewCertificate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCryptoCertificatekeypairsKpUuidViewPrivateKey =
  os.getCryptoCertificatekeypairsKpUuidViewPrivateKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCryptoCertificatekeypairsGenerate =
  os.postCryptoCertificatekeypairsGenerate.handler(async ({ input }) => { throw new Error('Not implemented') })
