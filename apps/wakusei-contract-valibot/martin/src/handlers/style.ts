import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getStyleStyleId = os.getStyleStyleId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStyleStyleIdZXYFormat = os.getStyleStyleIdZXYFormat.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStyleStyleIdStaticCameraSizeFormat =
  os.getStyleStyleIdStaticCameraSizeFormat.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postStyleStyleIdStaticCameraSizeFormat =
  os.postStyleStyleIdStaticCameraSizeFormat.handler(async ({ input }) => { throw new Error('Not implemented') })
