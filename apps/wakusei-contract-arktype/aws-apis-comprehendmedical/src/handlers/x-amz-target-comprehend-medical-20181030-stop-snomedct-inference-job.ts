import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetComprehendMedical20181030StopSNOMEDCTInferenceJob =
  os.postXAmzTargetComprehendMedical20181030StopSNOMEDCTInferenceJob.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
