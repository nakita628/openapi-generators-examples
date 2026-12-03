import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSearch = os.getSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSearch = os.postSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSearchPipeline = os.getSearchPipeline.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSearchPipelineId = os.getSearchPipelineId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSearchPipelineId = os.putSearchPipelineId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSearchPipelineId = os.deleteSearchPipelineId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSearchPointInTime = os.deleteSearchPointInTime.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSearchPointInTimeAll = os.getSearchPointInTimeAll.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSearchPointInTimeAll = os.deleteSearchPointInTimeAll.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSearchScroll = os.getSearchScroll.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSearchScroll = os.postSearchScroll.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSearchScroll = os.deleteSearchScroll.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSearchScrollScrollId = os.getSearchScrollScrollId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSearchScrollScrollId = os.postSearchScrollScrollId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSearchScrollScrollId = os.deleteSearchScrollScrollId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSearchTemplate = os.getSearchTemplate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSearchTemplate = os.postSearchTemplate.handler(async ({ input }) => { throw new Error('Not implemented') })
