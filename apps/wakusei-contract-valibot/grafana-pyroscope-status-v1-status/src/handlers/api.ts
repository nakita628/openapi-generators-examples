import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getApiV1StatusBuildinfo = os.getApiV1StatusBuildinfo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1StatusConfig = os.getApiV1StatusConfig.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1StatusConfigDefault = os.getApiV1StatusConfigDefault.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1StatusConfigDiff = os.getApiV1StatusConfigDiff.handler(async ({ input }) => { throw new Error('Not implemented') })
