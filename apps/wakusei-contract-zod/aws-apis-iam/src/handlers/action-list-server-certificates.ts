import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionListServerCertificates = os.getActionListServerCertificates.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionListServerCertificates = os.postActionListServerCertificates.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
