import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postVectorsDelete = os.postVectorsDelete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postVectorsFetch = os.postVectorsFetch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postVectorsUpdate = os.postVectorsUpdate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postVectorsUpsert = os.postVectorsUpsert.handler(async ({ input }) => { throw new Error('Not implemented') })
