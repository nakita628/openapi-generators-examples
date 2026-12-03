import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postRetrieveApplicableDefenseReasons = os.postRetrieveApplicableDefenseReasons.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
