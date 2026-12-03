import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionModifyDBProxy = os.getActionModifyDBProxy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionModifyDBProxy = os.postActionModifyDBProxy.handler(async ({ input }) => { throw new Error('Not implemented') })
