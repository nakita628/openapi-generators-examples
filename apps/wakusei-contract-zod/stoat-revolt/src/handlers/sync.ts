import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postSyncSettingsFetch = os.postSyncSettingsFetch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSyncSettingsSet = os.postSyncSettingsSet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSyncUnreads = os.getSyncUnreads.handler(async ({ input }) => { throw new Error('Not implemented') })
