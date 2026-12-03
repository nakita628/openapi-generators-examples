import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionUpdateTemplate = os.getActionUpdateTemplate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionUpdateTemplate = os.postActionUpdateTemplate.handler(async ({ input }) => { throw new Error('Not implemented') })
