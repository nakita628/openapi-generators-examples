import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteExpression = os.getActionDeleteExpression.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDeleteExpression = os.postActionDeleteExpression.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
