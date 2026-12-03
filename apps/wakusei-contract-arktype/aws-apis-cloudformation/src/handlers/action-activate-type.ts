import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionActivateType = os.getActionActivateType.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionActivateType = os.postActionActivateType.handler(async ({ input }) => { throw new Error('Not implemented') })
