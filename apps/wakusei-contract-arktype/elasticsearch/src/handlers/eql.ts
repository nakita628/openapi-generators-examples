import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getEqlSearchId = os.getEqlSearchId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteEqlSearchId = os.deleteEqlSearchId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEqlSearchStatusId = os.getEqlSearchStatusId.handler(async ({ input }) => { throw new Error('Not implemented') })
