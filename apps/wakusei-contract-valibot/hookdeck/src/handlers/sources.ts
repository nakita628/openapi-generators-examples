import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSources = os.getSources.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSources = os.postSources.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSources = os.putSources.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSourcesId = os.getSourcesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSourcesId = os.putSourcesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSourcesId = os.deleteSourcesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSourcesIdDisable = os.putSourcesIdDisable.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSourcesIdArchive = os.putSourcesIdArchive.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSourcesIdEnable = os.putSourcesIdEnable.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSourcesIdUnarchive = os.putSourcesIdUnarchive.handler(async ({ input }) => { throw new Error('Not implemented') })
