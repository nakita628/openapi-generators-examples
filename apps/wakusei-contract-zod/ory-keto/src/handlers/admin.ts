import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const putAdminRelationTuples = os.putAdminRelationTuples.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAdminRelationTuples = os.deleteAdminRelationTuples.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchAdminRelationTuples = os.patchAdminRelationTuples.handler(async ({ input }) => { throw new Error('Not implemented') })
