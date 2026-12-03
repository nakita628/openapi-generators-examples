import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionRemoveListenerCertificates = os.getActionRemoveListenerCertificates.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionRemoveListenerCertificates = os.postActionRemoveListenerCertificates.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
