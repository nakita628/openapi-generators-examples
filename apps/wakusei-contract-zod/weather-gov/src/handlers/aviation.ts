import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAviationCwsusCwsuId = os.getAviationCwsusCwsuId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAviationCwsusCwsuIdCwas = os.getAviationCwsusCwsuIdCwas.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAviationCwsusCwsuIdCwasDateSequence =
  os.getAviationCwsusCwsuIdCwasDateSequence.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAviationSigmets = os.getAviationSigmets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAviationSigmetsAtsu = os.getAviationSigmetsAtsu.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAviationSigmetsAtsuDate = os.getAviationSigmetsAtsuDate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAviationSigmetsAtsuDateTime = os.getAviationSigmetsAtsuDateTime.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
