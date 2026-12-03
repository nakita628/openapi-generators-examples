import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWSOrganizationsV20161128ListTagsForResource =
  os.postXAmzTargetAWSOrganizationsV20161128ListTagsForResource.handler(async ({ input }) => { throw new Error('Not implemented') })
