import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetSSMContactsDescribeEngagement =
  os.postXAmzTargetSSMContactsDescribeEngagement.handler(async ({ input }) => { throw new Error('Not implemented') })
