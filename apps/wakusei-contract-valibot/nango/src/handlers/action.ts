import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionActionId = os.getActionActionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionTrigger = os.postActionTrigger.handler(async ({ input }) => { throw new Error('Not implemented') })
