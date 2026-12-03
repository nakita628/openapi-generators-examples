import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionGetEbsDefaultKmsKeyId = os.getActionGetEbsDefaultKmsKeyId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionGetEbsDefaultKmsKeyId = os.postActionGetEbsDefaultKmsKeyId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
