import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTag = os.getTag.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTagRemove = os.postTagRemove.handler(async ({ input }) => { throw new Error('Not implemented') })
