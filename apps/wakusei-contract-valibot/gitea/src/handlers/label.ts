import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getLabelTemplates = os.getLabelTemplates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLabelTemplatesName = os.getLabelTemplatesName.handler(async ({ input }) => { throw new Error('Not implemented') })
