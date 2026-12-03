import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionAssociateDataShareConsumer = os.getActionAssociateDataShareConsumer.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionAssociateDataShareConsumer = os.postActionAssociateDataShareConsumer.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
