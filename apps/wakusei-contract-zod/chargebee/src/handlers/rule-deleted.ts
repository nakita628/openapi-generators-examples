import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postRuleDeleted = os.postRuleDeleted.handler(async ({ input }) => { throw new Error('Not implemented') })
