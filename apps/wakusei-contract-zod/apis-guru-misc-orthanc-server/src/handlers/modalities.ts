import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getModalities = os.getModalities.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getModalitiesId = os.getModalitiesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putModalitiesId = os.putModalitiesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteModalitiesId = os.deleteModalitiesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getModalitiesIdConfiguration = os.getModalitiesIdConfiguration.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postModalitiesIdEcho = os.postModalitiesIdEcho.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postModalitiesIdFind = os.postModalitiesIdFind.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postModalitiesIdFindInstance = os.postModalitiesIdFindInstance.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postModalitiesIdFindPatient = os.postModalitiesIdFindPatient.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postModalitiesIdFindSeries = os.postModalitiesIdFindSeries.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postModalitiesIdFindStudy = os.postModalitiesIdFindStudy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postModalitiesIdFindWorklist = os.postModalitiesIdFindWorklist.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postModalitiesIdMove = os.postModalitiesIdMove.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postModalitiesIdQuery = os.postModalitiesIdQuery.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postModalitiesIdStorageCommitment = os.postModalitiesIdStorageCommitment.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postModalitiesIdStore = os.postModalitiesIdStore.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postModalitiesIdStoreStraight = os.postModalitiesIdStoreStraight.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
