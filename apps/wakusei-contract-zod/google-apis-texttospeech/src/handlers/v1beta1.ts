import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postV1beta1TextSynthesize = os.postV1beta1TextSynthesize.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1beta1Voices = os.getV1beta1Voices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1beta1Name = os.getV1beta1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1beta1NameOperations = os.getV1beta1NameOperations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1beta1ParentSynthesizeLongAudio = os.postV1beta1ParentSynthesizeLongAudio.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
