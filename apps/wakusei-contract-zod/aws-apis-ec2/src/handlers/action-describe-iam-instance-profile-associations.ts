import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeIamInstanceProfileAssociations =
  os.getActionDescribeIamInstanceProfileAssociations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDescribeIamInstanceProfileAssociations =
  os.postActionDescribeIamInstanceProfileAssociations.handler(async ({ input }) => { throw new Error('Not implemented') })
