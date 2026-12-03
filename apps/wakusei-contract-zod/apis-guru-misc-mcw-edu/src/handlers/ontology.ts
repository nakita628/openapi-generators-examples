import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getOntologyOntAccId = os.getOntologyOntAccId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOntologyTermAccId1AccId2 = os.getOntologyTermAccId1AccId2.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getOntologyTermAccId = os.getOntologyTermAccId.handler(async ({ input }) => { throw new Error('Not implemented') })
