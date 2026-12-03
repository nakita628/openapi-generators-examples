import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const deleteId = os.deleteId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getIdInfo = os.getIdInfo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putIdInfo = os.putIdInfo.handler(async ({ input }) => { throw new Error('Not implemented') })
