import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postSettingsV1SettingsServiceDelete = os.postSettingsV1SettingsServiceDelete.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSettingsV1SettingsServiceGet = os.postSettingsV1SettingsServiceGet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSettingsV1SettingsServiceSet = os.postSettingsV1SettingsServiceSet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
