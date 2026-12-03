import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeactivateType = os.getActionDeactivateType.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDeactivateType = os.postActionDeactivateType.handler(async ({ input }) => { throw new Error('Not implemented') })
