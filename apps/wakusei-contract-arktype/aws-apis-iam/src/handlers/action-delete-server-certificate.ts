import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteServerCertificate = os.getActionDeleteServerCertificate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDeleteServerCertificate = os.postActionDeleteServerCertificate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
