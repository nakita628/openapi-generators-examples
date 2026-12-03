import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTemplates = os.getTemplates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTemplatesIdFile = os.postTemplatesIdFile.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTemplatesHelm = os.getTemplatesHelm.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTemplatesHelmCommand = os.getTemplatesHelmCommand.handler(async ({ input }) => { throw new Error('Not implemented') })
