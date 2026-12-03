import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionModifyEbsDefaultKmsKeyId = os.getActionModifyEbsDefaultKmsKeyId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionModifyEbsDefaultKmsKeyId = os.postActionModifyEbsDefaultKmsKeyId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
