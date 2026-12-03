import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWSLicenseManagerDeleteLicenseManagerReportGenerator =
  os.postXAmzTargetAWSLicenseManagerDeleteLicenseManagerReportGenerator.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
