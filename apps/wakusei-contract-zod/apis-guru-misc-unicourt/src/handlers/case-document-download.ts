import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCaseDocumentDownloadCaseDocumentId =
  os.getCaseDocumentDownloadCaseDocumentId.handler(async ({ input }) => { throw new Error('Not implemented') })
