import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postStatementsList = os.postStatementsList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postStatementsDownload = os.postStatementsDownload.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postStatementsRefresh = os.postStatementsRefresh.handler(async ({ input }) => { throw new Error('Not implemented') })
