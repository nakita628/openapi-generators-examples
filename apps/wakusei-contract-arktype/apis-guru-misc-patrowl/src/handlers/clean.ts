import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getClean = os.getClean.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCleanScanId = os.getCleanScanId.handler(async ({ input }) => { throw new Error('Not implemented') })
