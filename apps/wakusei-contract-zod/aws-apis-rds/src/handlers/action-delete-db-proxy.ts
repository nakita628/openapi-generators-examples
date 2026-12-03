import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteDBProxy = os.getActionDeleteDBProxy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDeleteDBProxy = os.postActionDeleteDBProxy.handler(async ({ input }) => { throw new Error('Not implemented') })
