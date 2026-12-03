import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getExports = os.getExports.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postExports = os.postExports.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getExportsId = os.getExportsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putExportsId = os.putExportsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteExportsId = os.deleteExportsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchExportsId = os.patchExportsId.handler(async ({ input }) => { throw new Error('Not implemented') })
