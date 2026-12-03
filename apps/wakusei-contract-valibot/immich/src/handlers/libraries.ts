import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getLibraries = os.getLibraries.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postLibraries = os.postLibraries.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLibrariesId = os.getLibrariesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putLibrariesId = os.putLibrariesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteLibrariesId = os.deleteLibrariesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postLibrariesIdScan = os.postLibrariesIdScan.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLibrariesIdStatistics = os.getLibrariesIdStatistics.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postLibrariesIdValidate = os.postLibrariesIdValidate.handler(async ({ input }) => { throw new Error('Not implemented') })
