import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateTags = os.getActionCreateTags.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionCreateTags = os.postActionCreateTags.handler(async ({ input }) => { throw new Error('Not implemented') })
