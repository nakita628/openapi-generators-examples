import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTagGroupsJson = os.getTagGroupsJson.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTagGroupsJson = os.postTagGroupsJson.handler(async ({ input }) => { throw new Error('Not implemented') })
