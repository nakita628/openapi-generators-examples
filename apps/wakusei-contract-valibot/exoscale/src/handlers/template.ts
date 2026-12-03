import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTemplateId = os.getTemplateId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTemplateId = os.postTemplateId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putTemplateId = os.putTemplateId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteTemplateId = os.deleteTemplateId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTemplate = os.getTemplate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTemplate = os.postTemplate.handler(async ({ input }) => { throw new Error('Not implemented') })
