import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionListOriginationNumbers = os.getActionListOriginationNumbers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionListOriginationNumbers = os.postActionListOriginationNumbers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
