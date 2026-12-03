import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTransfersId = os.getTransfersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putTransfersId = os.putTransfersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteTransfersId = os.deleteTransfersId.handler(async ({ input }) => { throw new Error('Not implemented') })
