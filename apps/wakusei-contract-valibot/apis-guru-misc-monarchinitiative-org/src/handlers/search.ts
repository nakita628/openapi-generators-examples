import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSearchEntityAutocompleteTerm = os.getSearchEntityAutocompleteTerm.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSearchEntityHpoPlTerm = os.getSearchEntityHpoPlTerm.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSearchEntityTerm = os.getSearchEntityTerm.handler(async ({ input }) => { throw new Error('Not implemented') })
