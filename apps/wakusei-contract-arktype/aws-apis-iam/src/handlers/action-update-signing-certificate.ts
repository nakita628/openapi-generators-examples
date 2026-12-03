import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionUpdateSigningCertificate = os.getActionUpdateSigningCertificate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionUpdateSigningCertificate = os.postActionUpdateSigningCertificate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
