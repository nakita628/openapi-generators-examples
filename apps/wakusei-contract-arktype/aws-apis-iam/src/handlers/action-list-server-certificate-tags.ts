import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionListServerCertificateTags = os.getActionListServerCertificateTags.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionListServerCertificateTags = os.postActionListServerCertificateTags.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
