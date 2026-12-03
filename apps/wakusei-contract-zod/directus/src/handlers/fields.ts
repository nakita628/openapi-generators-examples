import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getFields = os.getFields.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFieldsCollection = os.getFieldsCollection.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postFieldsCollection = os.postFieldsCollection.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFieldsCollectionId = os.getFieldsCollectionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteFieldsCollectionId = os.deleteFieldsCollectionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchFieldsCollectionId = os.patchFieldsCollectionId.handler(async ({ input }) => { throw new Error('Not implemented') })
