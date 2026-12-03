import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetTranscribeCreateMedicalVocabulary =
  os.postXAmzTargetTranscribeCreateMedicalVocabulary.handler(async ({ input }) => { throw new Error('Not implemented') })
