import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWSOrganizationsV20161128DescribeOrganizationalUnit =
  os.postXAmzTargetAWSOrganizationsV20161128DescribeOrganizationalUnit.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
