import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWSLicenseManagerDeleteGrant =
  os.postXAmzTargetAWSLicenseManagerDeleteGrant.handler(async ({ input }) => { throw new Error('Not implemented') })
