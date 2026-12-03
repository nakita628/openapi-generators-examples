import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getEnrichPolicyName = os.getEnrichPolicyName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putEnrichPolicyName = os.putEnrichPolicyName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteEnrichPolicyName = os.deleteEnrichPolicyName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putEnrichPolicyNameExecute = os.putEnrichPolicyNameExecute.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getEnrichPolicy = os.getEnrichPolicy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEnrichStats = os.getEnrichStats.handler(async ({ input }) => { throw new Error('Not implemented') })
