import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteSigningCertificate = os.getActionDeleteSigningCertificate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDeleteSigningCertificate = os.postActionDeleteSigningCertificate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
