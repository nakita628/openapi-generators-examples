import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAccountAwsAccountId = os.getAccountAwsAccountId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccountAwsAccountId = os.postAccountAwsAccountId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAccountAwsAccountId = os.deleteAccountAwsAccountId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
