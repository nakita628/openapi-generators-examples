import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionListUserTags = os.getActionListUserTags.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionListUserTags = os.postActionListUserTags.handler(async ({ input }) => { throw new Error('Not implemented') })
