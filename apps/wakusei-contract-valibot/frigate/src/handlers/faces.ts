import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getFaces = os.getFaces.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postFacesReprocess = os.postFacesReprocess.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postFacesTrainNameClassify = os.postFacesTrainNameClassify.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postFacesNameCreate = os.postFacesNameCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postFacesNameRegister = os.postFacesNameRegister.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postFacesRecognize = os.postFacesRecognize.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postFacesNameReclassify = os.postFacesNameReclassify.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postFacesNameDelete = os.postFacesNameDelete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putFacesOldNameRename = os.putFacesOldNameRename.handler(async ({ input }) => { throw new Error('Not implemented') })
