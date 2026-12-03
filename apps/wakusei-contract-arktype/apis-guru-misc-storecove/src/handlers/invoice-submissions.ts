import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postInvoiceSubmissions = os.postInvoiceSubmissions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postInvoiceSubmissionsPreflight = os.postInvoiceSubmissionsPreflight.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getInvoiceSubmissionsGuidEvidence = os.getInvoiceSubmissionsGuidEvidence.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
