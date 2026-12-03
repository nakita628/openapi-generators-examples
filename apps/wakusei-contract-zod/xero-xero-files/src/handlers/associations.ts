import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAssociationsObjectId = os.getAssociationsObjectId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAssociationsCount = os.getAssociationsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
