import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDbrps = os.getDbrps.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDbrps = os.postDbrps.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDbrpsDbrpID = os.getDbrpsDbrpID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteDbrpsDbrpID = os.deleteDbrpsDbrpID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchDbrpsDbrpID = os.patchDbrpsDbrpID.handler(async ({ input }) => { throw new Error('Not implemented') })
