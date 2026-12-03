import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateHsmClientCertificate = os.getActionCreateHsmClientCertificate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCreateHsmClientCertificate = os.postActionCreateHsmClientCertificate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
