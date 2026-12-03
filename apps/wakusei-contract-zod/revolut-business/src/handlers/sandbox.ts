import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postSandboxTransactionsIdAction = os.postSandboxTransactionsIdAction.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSandboxTopup = os.postSandboxTopup.handler(async ({ input }) => { throw new Error('Not implemented') })
