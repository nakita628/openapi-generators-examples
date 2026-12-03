import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAssistant = os.getAssistant.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAssistant = os.postAssistant.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAssistantId = os.getAssistantId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAssistantId = os.deleteAssistantId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchAssistantId = os.patchAssistantId.handler(async ({ input }) => { throw new Error('Not implemented') })
