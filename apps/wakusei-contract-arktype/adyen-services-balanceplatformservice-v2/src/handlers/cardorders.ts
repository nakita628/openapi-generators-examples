import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCardorders = os.getCardorders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCardordersIdItems = os.getCardordersIdItems.handler(async ({ input }) => { throw new Error('Not implemented') })
