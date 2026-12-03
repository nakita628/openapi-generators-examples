import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAdministrationEntity = os.getAdministrationEntity.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAdministrationEntity = os.postAdministrationEntity.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAdministrationEntity = os.putAdministrationEntity.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAdministrationEntityId = os.deleteAdministrationEntityId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAdministrationFileToJson = os.postAdministrationFileToJson.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAdministrationModel = os.getAdministrationModel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAdministrationModel = os.postAdministrationModel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAdministrationModelEntityId = os.getAdministrationModelEntityId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAdministrationModelEntityId = os.postAdministrationModelEntityId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAdministrationPlanningLevelLock = os.postAdministrationPlanningLevelLock.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteAdministrationPlanningLevelEntityIdId =
  os.deleteAdministrationPlanningLevelEntityIdId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAdministrationToken = os.postAdministrationToken.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAdministrationUser = os.postAdministrationUser.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAdministrationUser = os.putAdministrationUser.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAdministrationUserLock = os.putAdministrationUserLock.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAdministrationUserEntityId = os.getAdministrationUserEntityId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteAdministrationUserEntityIdId = os.deleteAdministrationUserEntityIdId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
