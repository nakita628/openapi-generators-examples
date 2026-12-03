import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionProvisionByoipCidr = os.getActionProvisionByoipCidr.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionProvisionByoipCidr = os.postActionProvisionByoipCidr.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
