import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTagGroupsIdJson = os.getTagGroupsIdJson.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putTagGroupsIdJson = os.putTagGroupsIdJson.handler(async ({ input }) => { throw new Error('Not implemented') })
