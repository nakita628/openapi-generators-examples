import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postTemplatesAdd = os.postTemplatesAdd.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTemplatesInfo = os.postTemplatesInfo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTemplatesUpdate = os.postTemplatesUpdate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTemplatesPublish = os.postTemplatesPublish.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTemplatesDelete = os.postTemplatesDelete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTemplatesList = os.postTemplatesList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTemplatesTimeSeries = os.postTemplatesTimeSeries.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTemplatesRender = os.postTemplatesRender.handler(async ({ input }) => { throw new Error('Not implemented') })
