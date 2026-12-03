import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getProjectsProjectIdHmacKeys = os.getProjectsProjectIdHmacKeys.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postProjectsProjectIdHmacKeys = os.postProjectsProjectIdHmacKeys.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getProjectsProjectIdHmacKeysAccessId = os.getProjectsProjectIdHmacKeysAccessId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putProjectsProjectIdHmacKeysAccessId = os.putProjectsProjectIdHmacKeysAccessId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteProjectsProjectIdHmacKeysAccessId =
  os.deleteProjectsProjectIdHmacKeysAccessId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getProjectsProjectIdServiceAccount = os.getProjectsProjectIdServiceAccount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
