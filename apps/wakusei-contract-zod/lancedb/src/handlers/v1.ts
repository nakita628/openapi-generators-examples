import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1Table = os.getV1Table.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1TableNameCreate = os.postV1TableNameCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1TableNameQuery = os.postV1TableNameQuery.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1TableNameInsert = os.postV1TableNameInsert.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1TableNameMergeInsert = os.postV1TableNameMergeInsert.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1TableNameDelete = os.postV1TableNameDelete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1TableNameDrop = os.postV1TableNameDrop.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1TableNameDescribe = os.postV1TableNameDescribe.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1TableNameIndexList = os.postV1TableNameIndexList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1TableNameCreateIndex = os.postV1TableNameCreateIndex.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1TableNameCreateScalarIndex = os.postV1TableNameCreateScalarIndex.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1TableNameIndexIndexNameDrop = os.postV1TableNameIndexIndexNameDrop.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
