import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionMoveAddressToVpc = os.getActionMoveAddressToVpc.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionMoveAddressToVpc = os.postActionMoveAddressToVpc.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
