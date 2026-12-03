import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postSqlClose = os.postSqlClose.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSqlAsyncDeleteId = os.deleteSqlAsyncDeleteId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSqlAsyncId = os.getSqlAsyncId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSqlAsyncStatusId = os.getSqlAsyncStatusId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSql = os.getSql.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSql = os.postSql.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSqlTranslate = os.getSqlTranslate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSqlTranslate = os.postSqlTranslate.handler(async ({ input }) => { throw new Error('Not implemented') })
