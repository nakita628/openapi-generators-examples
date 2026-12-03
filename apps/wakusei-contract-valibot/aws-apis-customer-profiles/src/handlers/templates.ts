import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTemplatesTemplateId = os.getTemplatesTemplateId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTemplates = os.getTemplates.handler(async ({ input }) => { throw new Error('Not implemented') })
