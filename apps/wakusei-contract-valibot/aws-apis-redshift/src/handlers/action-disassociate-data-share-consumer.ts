import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDisassociateDataShareConsumer =
  os.getActionDisassociateDataShareConsumer.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDisassociateDataShareConsumer =
  os.postActionDisassociateDataShareConsumer.handler(async ({ input }) => { throw new Error('Not implemented') })
