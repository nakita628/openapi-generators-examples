import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionModifyCertificates = os.getActionModifyCertificates.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionModifyCertificates = os.postActionModifyCertificates.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
