import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCve = os.getCve.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCveCheck = os.postCveCheck.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCveCheckConfig = os.getCveCheckConfig.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCveCheckConfig = os.postCveCheckConfig.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCveCheckLast = os.getCveCheckLast.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCveList = os.postCveList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCveUpdate = os.postCveUpdate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCveUpdateFs = os.postCveUpdateFs.handler(async ({ input }) => { throw new Error('Not implemented') })
