import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionGenerateCredentialReport = os.getActionGenerateCredentialReport.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionGenerateCredentialReport = os.postActionGenerateCredentialReport.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
