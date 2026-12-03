import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSmtpBlockedContacts = os.getSmtpBlockedContacts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSmtpBlockedContactsEmail = os.deleteSmtpBlockedContactsEmail.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSmtpBlockedDomains = os.getSmtpBlockedDomains.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSmtpBlockedDomains = os.postSmtpBlockedDomains.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSmtpBlockedDomainsDomain = os.deleteSmtpBlockedDomainsDomain.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSmtpDeleteHardbounces = os.postSmtpDeleteHardbounces.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSmtpEmail = os.postSmtpEmail.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSmtpEmailIdentifier = os.deleteSmtpEmailIdentifier.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSmtpEmailStatusIdentifier = os.getSmtpEmailStatusIdentifier.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSmtpEmails = os.getSmtpEmails.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSmtpEmailsUuid = os.getSmtpEmailsUuid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSmtpLogIdentifier = os.deleteSmtpLogIdentifier.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSmtpStatisticsAggregatedReport = os.getSmtpStatisticsAggregatedReport.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSmtpStatisticsEvents = os.getSmtpStatisticsEvents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSmtpStatisticsReports = os.getSmtpStatisticsReports.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSmtpTemplatePreview = os.postSmtpTemplatePreview.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSmtpTemplates = os.getSmtpTemplates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSmtpTemplates = os.postSmtpTemplates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSmtpTemplatesTemplateId = os.getSmtpTemplatesTemplateId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putSmtpTemplatesTemplateId = os.putSmtpTemplatesTemplateId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteSmtpTemplatesTemplateId = os.deleteSmtpTemplatesTemplateId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSmtpTemplatesTemplateIdSendTest = os.postSmtpTemplatesTemplateIdSendTest.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
