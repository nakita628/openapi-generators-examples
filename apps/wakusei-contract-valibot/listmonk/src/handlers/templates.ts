import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTemplates = os.getTemplates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTemplates = os.postTemplates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTemplatesId = os.getTemplatesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putTemplatesId = os.putTemplatesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteTemplatesId = os.deleteTemplatesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTemplatesPreview = os.postTemplatesPreview.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTemplatesIdPreview = os.getTemplatesIdPreview.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putTemplatesIdDefault = os.putTemplatesIdDefault.handler(async ({ input }) => { throw new Error('Not implemented') })
