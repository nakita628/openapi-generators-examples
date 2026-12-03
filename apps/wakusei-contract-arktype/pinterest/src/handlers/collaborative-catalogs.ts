import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postCollaborativeCatalogs = os.postCollaborativeCatalogs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
