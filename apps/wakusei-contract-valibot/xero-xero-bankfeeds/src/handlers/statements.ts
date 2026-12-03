import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getStatements = os.getStatements.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postStatements = os.postStatements.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStatementsStatementId = os.getStatementsStatementId.handler(async ({ input }) => { throw new Error('Not implemented') })
