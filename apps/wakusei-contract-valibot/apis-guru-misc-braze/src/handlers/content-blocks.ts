import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getContentBlocksInfo = os.getContentBlocksInfo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getContentBlocksList = os.getContentBlocksList.handler(async ({ input }) => { throw new Error('Not implemented') })
