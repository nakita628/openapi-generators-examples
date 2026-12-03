import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postVisitorIdentification202609TokensCreate =
  os.postVisitorIdentification202609TokensCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
