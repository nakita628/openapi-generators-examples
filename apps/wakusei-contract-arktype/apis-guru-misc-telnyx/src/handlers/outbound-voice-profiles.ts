import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getOutboundVoiceProfiles = os.getOutboundVoiceProfiles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOutboundVoiceProfiles = os.postOutboundVoiceProfiles.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getOutboundVoiceProfilesId = os.getOutboundVoiceProfilesId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteOutboundVoiceProfilesId = os.deleteOutboundVoiceProfilesId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchOutboundVoiceProfilesId = os.patchOutboundVoiceProfilesId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
