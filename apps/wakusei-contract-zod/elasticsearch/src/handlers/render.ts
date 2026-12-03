import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getRenderTemplate = os.getRenderTemplate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRenderTemplate = os.postRenderTemplate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRenderTemplateId = os.getRenderTemplateId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRenderTemplateId = os.postRenderTemplateId.handler(async ({ input }) => { throw new Error('Not implemented') })
