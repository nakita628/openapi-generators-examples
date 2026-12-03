import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAdministrator = os.getAdministrator.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAdministrator = os.postAdministrator.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAdministratorDisassociate = os.postAdministratorDisassociate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
