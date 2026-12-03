import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postAdminDisable = os.postAdminDisable.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAdminEnable = os.postAdminEnable.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAdmin = os.getAdmin.handler(async ({ input }) => { throw new Error('Not implemented') })
