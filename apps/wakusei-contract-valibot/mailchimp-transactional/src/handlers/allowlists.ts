import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postAllowlistsAdd = os.postAllowlistsAdd.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAllowlistsList = os.postAllowlistsList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAllowlistsDelete = os.postAllowlistsDelete.handler(async ({ input }) => { throw new Error('Not implemented') })
