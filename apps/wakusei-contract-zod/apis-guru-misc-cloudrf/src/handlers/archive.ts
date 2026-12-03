import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getArchiveDelete = os.getArchiveDelete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getArchiveDeleteNetwork = os.getArchiveDeleteNetwork.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getArchiveExport = os.getArchiveExport.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getArchiveList = os.getArchiveList.handler(async ({ input }) => { throw new Error('Not implemented') })
