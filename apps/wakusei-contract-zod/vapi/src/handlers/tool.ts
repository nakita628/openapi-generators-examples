import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTool = os.getTool.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTool = os.postTool.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getToolId = os.getToolId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteToolId = os.deleteToolId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchToolId = os.patchToolId.handler(async ({ input }) => { throw new Error('Not implemented') })
