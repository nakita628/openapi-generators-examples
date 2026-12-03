import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionRemoveTags = os.getActionRemoveTags.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionRemoveTags = os.postActionRemoveTags.handler(async ({ input }) => { throw new Error('Not implemented') })
