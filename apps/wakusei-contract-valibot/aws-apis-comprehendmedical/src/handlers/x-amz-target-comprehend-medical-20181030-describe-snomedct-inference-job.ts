import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetComprehendMedical20181030DescribeSNOMEDCTInferenceJob =
  os.postXAmzTargetComprehendMedical20181030DescribeSNOMEDCTInferenceJob.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
