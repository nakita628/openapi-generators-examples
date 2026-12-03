import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeregisterType = os.getActionDeregisterType.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDeregisterType = os.postActionDeregisterType.handler(async ({ input }) => { throw new Error('Not implemented') })
