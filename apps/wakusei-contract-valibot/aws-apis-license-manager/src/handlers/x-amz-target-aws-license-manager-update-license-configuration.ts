import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWSLicenseManagerUpdateLicenseConfiguration =
  os.postXAmzTargetAWSLicenseManagerUpdateLicenseConfiguration.handler(async ({ input }) => { throw new Error('Not implemented') })
