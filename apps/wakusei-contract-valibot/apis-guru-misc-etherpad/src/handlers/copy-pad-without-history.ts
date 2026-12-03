import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCopyPadWithoutHistory = os.getCopyPadWithoutHistory.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCopyPadWithoutHistory = os.postCopyPadWithoutHistory.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
