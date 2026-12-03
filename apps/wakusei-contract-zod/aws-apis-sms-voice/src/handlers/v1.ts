import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1SmsVoiceConfigurationSets = os.getV1SmsVoiceConfigurationSets.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1SmsVoiceConfigurationSets = os.postV1SmsVoiceConfigurationSets.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1SmsVoiceConfigurationSetsConfigurationSetNameEventDestinations =
  os.getV1SmsVoiceConfigurationSetsConfigurationSetNameEventDestinations.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postV1SmsVoiceConfigurationSetsConfigurationSetNameEventDestinations =
  os.postV1SmsVoiceConfigurationSetsConfigurationSetNameEventDestinations.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteV1SmsVoiceConfigurationSetsConfigurationSetName =
  os.deleteV1SmsVoiceConfigurationSetsConfigurationSetName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1SmsVoiceConfigurationSetsConfigurationSetNameEventDestinationsEventDestinationName =
  os.putV1SmsVoiceConfigurationSetsConfigurationSetNameEventDestinationsEventDestinationName.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteV1SmsVoiceConfigurationSetsConfigurationSetNameEventDestinationsEventDestinationName =
  os.deleteV1SmsVoiceConfigurationSetsConfigurationSetNameEventDestinationsEventDestinationName.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postV1SmsVoiceVoiceMessage = os.postV1SmsVoiceVoiceMessage.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
