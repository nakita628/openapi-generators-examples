import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionListReceiptRuleSets = os.getActionListReceiptRuleSets.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionListReceiptRuleSets = os.postActionListReceiptRuleSets.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
