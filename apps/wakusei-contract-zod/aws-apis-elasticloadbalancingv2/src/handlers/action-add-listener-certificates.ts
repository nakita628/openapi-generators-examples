import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionAddListenerCertificates = os.getActionAddListenerCertificates.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionAddListenerCertificates = os.postActionAddListenerCertificates.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
