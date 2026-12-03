import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCollectionId = os.getCollectionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCollectionIdMeta = os.getCollectionIdMeta.handler(async ({ input }) => { throw new Error('Not implemented') })
