import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1History = os.getV1History.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1HistoryDelete = os.postV1HistoryDelete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1HistoryDownload = os.postV1HistoryDownload.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1HistoryHistoryItemId = os.deleteV1HistoryHistoryItemId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1HistoryHistoryItemIdAudio = os.getV1HistoryHistoryItemIdAudio.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1TextToSpeechVoiceId = os.postV1TextToSpeechVoiceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1TextToSpeechVoiceIdStream = os.postV1TextToSpeechVoiceIdStream.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1User = os.getV1User.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1UserSubscription = os.getV1UserSubscription.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Voices = os.getV1Voices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1VoicesAdd = os.postV1VoicesAdd.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1VoicesSettingsDefault = os.getV1VoicesSettingsDefault.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1VoicesVoiceId = os.getV1VoicesVoiceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1VoicesVoiceId = os.deleteV1VoicesVoiceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1VoicesVoiceIdEdit = os.postV1VoicesVoiceIdEdit.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1VoicesVoiceIdSamplesSampleId = os.deleteV1VoicesVoiceIdSamplesSampleId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1VoicesVoiceIdSamplesSampleIdAudio =
  os.getV1VoicesVoiceIdSamplesSampleIdAudio.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1VoicesVoiceIdSettings = os.getV1VoicesVoiceIdSettings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1VoicesVoiceIdSettingsEdit = os.postV1VoicesVoiceIdSettingsEdit.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
