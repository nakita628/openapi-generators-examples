import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionGetSMSAttributes = os.getActionGetSMSAttributes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionGetSMSAttributes = os.postActionGetSMSAttributes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
