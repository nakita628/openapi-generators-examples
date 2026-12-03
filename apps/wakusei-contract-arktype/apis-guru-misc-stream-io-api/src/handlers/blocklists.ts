import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getBlocklists = os.getBlocklists.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBlocklists = os.postBlocklists.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBlocklistsName = os.getBlocklistsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putBlocklistsName = os.putBlocklistsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteBlocklistsName = os.deleteBlocklistsName.handler(async ({ input }) => { throw new Error('Not implemented') })
