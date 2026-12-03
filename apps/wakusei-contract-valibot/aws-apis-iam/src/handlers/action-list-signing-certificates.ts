import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionListSigningCertificates = os.getActionListSigningCertificates.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionListSigningCertificates = os.postActionListSigningCertificates.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
