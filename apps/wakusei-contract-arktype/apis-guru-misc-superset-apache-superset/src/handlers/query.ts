import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getQuery = os.getQuery.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getQueryDistinctColumnName = os.getQueryDistinctColumnName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getQueryRelatedColumnName = os.getQueryRelatedColumnName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getQueryPk = os.getQueryPk.handler(async ({ input }) => { throw new Error('Not implemented') })
