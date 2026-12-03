import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAutomations = os.getAutomations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAutomations = os.postAutomations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAutomationsId = os.getAutomationsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAutomationsId = os.deleteAutomationsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchAutomationsId = os.patchAutomationsId.handler(async ({ input }) => { throw new Error('Not implemented') })
