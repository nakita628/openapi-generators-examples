import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getOwlOntologyDlqueryQuery = os.getOwlOntologyDlqueryQuery.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getOwlOntologySparqlQuery = os.getOwlOntologySparqlQuery.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
