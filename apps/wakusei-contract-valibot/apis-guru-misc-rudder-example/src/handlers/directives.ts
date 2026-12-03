import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDirectives = os.getDirectives.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putDirectives = os.putDirectives.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDirectivesDirectiveId = os.getDirectivesDirectiveId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDirectivesDirectiveId = os.postDirectivesDirectiveId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteDirectivesDirectiveId = os.deleteDirectivesDirectiveId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postDirectivesDirectiveIdCheck = os.postDirectivesDirectiveIdCheck.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
