import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAdminConfiguration = os.getAdminConfiguration.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchAdminConfiguration = os.patchAdminConfiguration.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAdmin = os.getAdmin.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAdmin = os.postAdmin.handler(async ({ input }) => { throw new Error('Not implemented') })
