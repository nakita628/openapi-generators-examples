import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSecurityCsrfToken = os.getSecurityCsrfToken.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSecurityLogin = os.postSecurityLogin.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSecurityRefresh = os.postSecurityRefresh.handler(async ({ input }) => { throw new Error('Not implemented') })
