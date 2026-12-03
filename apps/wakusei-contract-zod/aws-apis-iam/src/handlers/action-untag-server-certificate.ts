import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionUntagServerCertificate = os.getActionUntagServerCertificate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionUntagServerCertificate = os.postActionUntagServerCertificate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
