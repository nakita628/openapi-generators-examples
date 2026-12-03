import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetHealthLakeStartFHIRExportJob =
  os.postXAmzTargetHealthLakeStartFHIRExportJob.handler(async ({ input }) => { throw new Error('Not implemented') })
