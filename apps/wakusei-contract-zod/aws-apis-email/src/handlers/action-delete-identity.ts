import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteIdentity = os.getActionDeleteIdentity.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDeleteIdentity = os.postActionDeleteIdentity.handler(async ({ input }) => { throw new Error('Not implemented') })
