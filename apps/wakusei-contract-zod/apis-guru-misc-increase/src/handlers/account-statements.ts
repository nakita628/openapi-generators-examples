import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAccountStatements = os.getAccountStatements.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountStatementsAccountStatementId =
  os.getAccountStatementsAccountStatementId.handler(async ({ input }) => { throw new Error('Not implemented') })
