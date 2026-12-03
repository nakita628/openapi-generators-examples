import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postPositions = os.postPositions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePositionsID = os.deletePositionsID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchPositionsID = os.patchPositionsID.handler(async ({ input }) => { throw new Error('Not implemented') })
