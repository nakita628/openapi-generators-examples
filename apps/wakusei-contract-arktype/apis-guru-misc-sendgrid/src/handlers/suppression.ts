import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSuppressionBlocks = os.getSuppressionBlocks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSuppressionBlocks = os.deleteSuppressionBlocks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSuppressionBlocksEmail = os.getSuppressionBlocksEmail.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteSuppressionBlocksEmail = os.deleteSuppressionBlocksEmail.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSuppressionBounces = os.getSuppressionBounces.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSuppressionBounces = os.deleteSuppressionBounces.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSuppressionBouncesEmail = os.getSuppressionBouncesEmail.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteSuppressionBouncesEmail = os.deleteSuppressionBouncesEmail.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSuppressionInvalidEmails = os.getSuppressionInvalidEmails.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteSuppressionInvalidEmails = os.deleteSuppressionInvalidEmails.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSuppressionInvalidEmailsEmail = os.getSuppressionInvalidEmailsEmail.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteSuppressionInvalidEmailsEmail = os.deleteSuppressionInvalidEmailsEmail.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSuppressionSpamReports = os.getSuppressionSpamReports.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteSuppressionSpamReports = os.deleteSuppressionSpamReports.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSuppressionSpamReportsEmail = os.getSuppressionSpamReportsEmail.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteSuppressionSpamReportsEmail = os.deleteSuppressionSpamReportsEmail.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSuppressionUnsubscribes = os.getSuppressionUnsubscribes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
