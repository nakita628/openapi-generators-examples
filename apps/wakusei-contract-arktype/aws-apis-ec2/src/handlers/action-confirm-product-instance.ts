import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionConfirmProductInstance = os.getActionConfirmProductInstance.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionConfirmProductInstance = os.postActionConfirmProductInstance.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
