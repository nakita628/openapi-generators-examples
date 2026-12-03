import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMailzonesDomainName = os.getMailzonesDomainName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMailzonesDomainNameAliases = os.postMailzonesDomainNameAliases.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putMailzonesDomainNameAliasesEmailAddress =
  os.putMailzonesDomainNameAliasesEmailAddress.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMailzonesDomainNameAliasesEmailAddress =
  os.deleteMailzonesDomainNameAliasesEmailAddress.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMailzonesDomainNameAntispam = os.putMailzonesDomainNameAntispam.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMailzonesDomainNameCatchall = os.postMailzonesDomainNameCatchall.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteMailzonesDomainNameCatchallEmailAddress =
  os.deleteMailzonesDomainNameCatchallEmailAddress.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMailzonesDomainNameSmtpdomains = os.postMailzonesDomainNameSmtpdomains.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putMailzonesDomainNameSmtpdomainsHostname =
  os.putMailzonesDomainNameSmtpdomainsHostname.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMailzonesDomainNameSmtpdomainsHostname =
  os.deleteMailzonesDomainNameSmtpdomainsHostname.handler(async ({ input }) => { throw new Error('Not implemented') })
