import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetComprehendMedical20181030StartICD10CMInferenceJob =
  os.postXAmzTargetComprehendMedical20181030StartICD10CMInferenceJob.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
