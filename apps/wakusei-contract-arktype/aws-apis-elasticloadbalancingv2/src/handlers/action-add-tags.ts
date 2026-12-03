import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionAddTags = os.getActionAddTags.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionAddTags = os.postActionAddTags.handler(async ({ input }) => { throw new Error('Not implemented') })
