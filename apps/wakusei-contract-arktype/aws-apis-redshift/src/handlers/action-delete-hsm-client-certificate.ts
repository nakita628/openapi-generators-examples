import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteHsmClientCertificate = os.getActionDeleteHsmClientCertificate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDeleteHsmClientCertificate = os.postActionDeleteHsmClientCertificate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
