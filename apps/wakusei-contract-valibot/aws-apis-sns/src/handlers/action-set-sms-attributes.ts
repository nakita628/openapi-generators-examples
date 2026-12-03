import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionSetSMSAttributes = os.getActionSetSMSAttributes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionSetSMSAttributes = os.postActionSetSMSAttributes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
