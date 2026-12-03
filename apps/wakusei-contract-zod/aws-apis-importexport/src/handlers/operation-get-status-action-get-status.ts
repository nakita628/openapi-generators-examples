import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getOperationGetStatusActionGetStatus = os.getOperationGetStatusActionGetStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postOperationGetStatusActionGetStatus =
  os.postOperationGetStatusActionGetStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
