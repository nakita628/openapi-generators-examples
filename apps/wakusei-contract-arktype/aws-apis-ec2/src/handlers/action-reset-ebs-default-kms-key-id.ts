import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionResetEbsDefaultKmsKeyId = os.getActionResetEbsDefaultKmsKeyId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionResetEbsDefaultKmsKeyId = os.postActionResetEbsDefaultKmsKeyId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
