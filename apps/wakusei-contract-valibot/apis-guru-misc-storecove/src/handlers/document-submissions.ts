import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postDocumentSubmissions = os.postDocumentSubmissions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDocumentSubmissionsGuidEvidenceEvidenceType =
  os.getDocumentSubmissionsGuidEvidenceEvidenceType.handler(async ({ input }) => { throw new Error('Not implemented') })
