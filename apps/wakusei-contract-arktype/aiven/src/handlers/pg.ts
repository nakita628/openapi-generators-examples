import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPgDatabaseMetadataQuery = os.getPgDatabaseMetadataQuery.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPgQueryMetadataValidate = os.postPgQueryMetadataValidate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPgQueryValidate = os.postPgQueryValidate.handler(async ({ input }) => { throw new Error('Not implemented') })
