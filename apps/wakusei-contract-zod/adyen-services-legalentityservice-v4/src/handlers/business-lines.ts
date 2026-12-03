import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postBusinessLines = os.postBusinessLines.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBusinessLinesId = os.getBusinessLinesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteBusinessLinesId = os.deleteBusinessLinesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchBusinessLinesId = os.patchBusinessLinesId.handler(async ({ input }) => { throw new Error('Not implemented') })
