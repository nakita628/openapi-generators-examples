import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getBlocklists = os.getBlocklists.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBlocklists = os.postBlocklists.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBlocklistsId = os.getBlocklistsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putBlocklistsId = os.putBlocklistsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteBlocklistsId = os.deleteBlocklistsId.handler(async ({ input }) => { throw new Error('Not implemented') })
