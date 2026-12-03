import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMysqlDatabaseMetadataQuery = os.getMysqlDatabaseMetadataQuery.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMysqlQueryMetadataValidate = os.postMysqlQueryMetadataValidate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMysqlQueryValidate = os.postMysqlQueryValidate.handler(async ({ input }) => { throw new Error('Not implemented') })
