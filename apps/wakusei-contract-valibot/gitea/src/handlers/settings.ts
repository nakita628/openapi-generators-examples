import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSettingsApi = os.getSettingsApi.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSettingsAttachment = os.getSettingsAttachment.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSettingsRepository = os.getSettingsRepository.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSettingsUi = os.getSettingsUi.handler(async ({ input }) => { throw new Error('Not implemented') })
