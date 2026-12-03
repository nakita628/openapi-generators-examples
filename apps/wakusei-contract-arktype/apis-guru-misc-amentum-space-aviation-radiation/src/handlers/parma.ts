import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getParmaAmbientDose = os.getParmaAmbientDose.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getParmaDifferentialIntensity = os.getParmaDifferentialIntensity.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getParmaEffectiveDose = os.getParmaEffectiveDose.handler(async ({ input }) => { throw new Error('Not implemented') })
