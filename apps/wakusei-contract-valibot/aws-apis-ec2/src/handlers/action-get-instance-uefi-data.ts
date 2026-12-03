import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionGetInstanceUefiData = os.getActionGetInstanceUefiData.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionGetInstanceUefiData = os.postActionGetInstanceUefiData.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
