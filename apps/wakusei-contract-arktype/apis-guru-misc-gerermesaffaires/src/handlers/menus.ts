import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMenus = os.getMenus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMenusMenuIdDocuments = os.postMenusMenuIdDocuments.handler(async ({ input }) => { throw new Error('Not implemented') })
