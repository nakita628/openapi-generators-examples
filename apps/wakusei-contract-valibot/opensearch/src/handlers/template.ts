import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTemplate = os.getTemplate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTemplateName = os.getTemplateName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTemplateName = os.postTemplateName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putTemplateName = os.putTemplateName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteTemplateName = os.deleteTemplateName.handler(async ({ input }) => { throw new Error('Not implemented') })
