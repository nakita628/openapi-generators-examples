import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTemplates = os.getTemplates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTemplates = os.postTemplates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTemplatesId = os.getTemplatesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteTemplatesId = os.deleteTemplatesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchTemplatesId = os.patchTemplatesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTemplatesIdPublish = os.postTemplatesIdPublish.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTemplatesIdDuplicate = os.postTemplatesIdDuplicate.handler(async ({ input }) => { throw new Error('Not implemented') })
