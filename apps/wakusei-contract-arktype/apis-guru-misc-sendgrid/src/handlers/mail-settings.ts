import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMailSettings = os.getMailSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMailSettingsAddressWhitelist = os.getMailSettingsAddressWhitelist.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchMailSettingsAddressWhitelist = os.patchMailSettingsAddressWhitelist.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMailSettingsBouncePurge = os.getMailSettingsBouncePurge.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchMailSettingsBouncePurge = os.patchMailSettingsBouncePurge.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMailSettingsFooter = os.getMailSettingsFooter.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMailSettingsFooter = os.patchMailSettingsFooter.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMailSettingsForwardBounce = os.getMailSettingsForwardBounce.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchMailSettingsForwardBounce = os.patchMailSettingsForwardBounce.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMailSettingsForwardSpam = os.getMailSettingsForwardSpam.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchMailSettingsForwardSpam = os.patchMailSettingsForwardSpam.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMailSettingsTemplate = os.getMailSettingsTemplate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMailSettingsTemplate = os.patchMailSettingsTemplate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
