import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDefaultAuthorizer = os.getDefaultAuthorizer.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDefaultAuthorizer = os.postDefaultAuthorizer.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteDefaultAuthorizer = os.deleteDefaultAuthorizer.handler(async ({ input }) => { throw new Error('Not implemented') })
