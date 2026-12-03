import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionListTemplates = os.getActionListTemplates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionListTemplates = os.postActionListTemplates.handler(async ({ input }) => { throw new Error('Not implemented') })
