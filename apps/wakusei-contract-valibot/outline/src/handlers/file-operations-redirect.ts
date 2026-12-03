import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postFileOperationsRedirect = os.postFileOperationsRedirect.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
