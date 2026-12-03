import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPolicyResourceArn = os.getPolicyResourceArn.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPolicyResourceArn = os.postPolicyResourceArn.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putPolicyResourceArn = os.putPolicyResourceArn.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePolicyResourceArn = os.deletePolicyResourceArn.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPolicyResourceArnStatements = os.postPolicyResourceArnStatements.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deletePolicyResourceArnStatementsStatementId =
  os.deletePolicyResourceArnStatementsStatementId.handler(async ({ input }) => { throw new Error('Not implemented') })
