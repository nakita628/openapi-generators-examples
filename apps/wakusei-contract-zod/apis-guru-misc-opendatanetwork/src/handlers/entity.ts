import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getEntityV1 = os.getEntityV1.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEntityV1Relation = os.getEntityV1Relation.handler(async ({ input }) => { throw new Error('Not implemented') })
