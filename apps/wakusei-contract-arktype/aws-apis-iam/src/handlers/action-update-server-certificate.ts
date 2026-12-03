import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionUpdateServerCertificate = os.getActionUpdateServerCertificate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionUpdateServerCertificate = os.postActionUpdateServerCertificate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
