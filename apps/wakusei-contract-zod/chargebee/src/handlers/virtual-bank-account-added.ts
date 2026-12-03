import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postVirtualBankAccountAdded = os.postVirtualBankAccountAdded.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
