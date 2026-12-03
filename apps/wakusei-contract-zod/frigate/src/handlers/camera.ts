import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const putCameraCameraNameSetFeatureSubCommand =
  os.putCameraCameraNameSetFeatureSubCommand.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putCameraCameraNameSetFeature = os.putCameraCameraNameSetFeature.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
