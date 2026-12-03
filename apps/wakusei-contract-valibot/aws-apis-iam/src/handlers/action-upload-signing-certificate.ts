import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionUploadSigningCertificate = os.getActionUploadSigningCertificate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionUploadSigningCertificate = os.postActionUploadSigningCertificate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
