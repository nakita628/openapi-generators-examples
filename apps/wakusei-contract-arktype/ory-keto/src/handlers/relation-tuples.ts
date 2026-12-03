import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getRelationTuples = os.getRelationTuples.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRelationTuplesBatchCheck = os.postRelationTuplesBatchCheck.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getRelationTuplesCheck = os.getRelationTuplesCheck.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRelationTuplesCheck = os.postRelationTuplesCheck.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRelationTuplesCheckOpenapi = os.getRelationTuplesCheckOpenapi.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postRelationTuplesCheckOpenapi = os.postRelationTuplesCheckOpenapi.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getRelationTuplesExpand = os.getRelationTuplesExpand.handler(async ({ input }) => { throw new Error('Not implemented') })
