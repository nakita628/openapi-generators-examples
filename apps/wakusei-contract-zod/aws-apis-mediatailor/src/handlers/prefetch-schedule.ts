import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPrefetchSchedulePlaybackConfigurationNameName =
  os.getPrefetchSchedulePlaybackConfigurationNameName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPrefetchSchedulePlaybackConfigurationNameName =
  os.postPrefetchSchedulePlaybackConfigurationNameName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePrefetchSchedulePlaybackConfigurationNameName =
  os.deletePrefetchSchedulePlaybackConfigurationNameName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPrefetchSchedulePlaybackConfigurationName =
  os.postPrefetchSchedulePlaybackConfigurationName.handler(async ({ input }) => { throw new Error('Not implemented') })
