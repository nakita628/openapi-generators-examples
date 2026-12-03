import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateTemplate = os.getActionCreateTemplate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionCreateTemplate = os.postActionCreateTemplate.handler(async ({ input }) => { throw new Error('Not implemented') })
