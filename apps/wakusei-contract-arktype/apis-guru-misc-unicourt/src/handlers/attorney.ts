import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAttorneyAttorneyId = os.getAttorneyAttorneyId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAttorneyAttorneyIdAssociatedParties =
  os.getAttorneyAttorneyIdAssociatedParties.handler(async ({ input }) => { throw new Error('Not implemented') })
