import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTriggers = os.getTriggers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTriggers = os.postTriggers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putTriggersTrigger = os.putTriggersTrigger.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteTriggersTrigger = os.deleteTriggersTrigger.handler(async ({ input }) => { throw new Error('Not implemented') })
