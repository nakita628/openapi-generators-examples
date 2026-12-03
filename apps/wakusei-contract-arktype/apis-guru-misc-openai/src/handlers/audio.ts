import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postAudioTranscriptions = os.postAudioTranscriptions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAudioTranslations = os.postAudioTranslations.handler(async ({ input }) => { throw new Error('Not implemented') })
