import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionGetCredentialReport = os.getActionGetCredentialReport.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionGetCredentialReport = os.postActionGetCredentialReport.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
