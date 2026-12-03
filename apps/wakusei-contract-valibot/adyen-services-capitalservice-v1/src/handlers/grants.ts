import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getGrants = os.getGrants.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGrants = os.postGrants.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGrantsGrantId = os.getGrantsGrantId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGrantsGrantIdDisbursements = os.getGrantsGrantIdDisbursements.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getGrantsGrantIdDisbursementsDisbursementId =
  os.getGrantsGrantIdDisbursementsDisbursementId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchGrantsGrantIdDisbursementsDisbursementId =
  os.patchGrantsGrantIdDisbursementsDisbursementId.handler(async ({ input }) => { throw new Error('Not implemented') })
