import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMysqldatabases = os.getMysqldatabases.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMysqldatabases = os.postMysqldatabases.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMysqldatabasesDatabaseName = os.getMysqldatabasesDatabaseName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteMysqldatabasesDatabaseName = os.deleteMysqldatabasesDatabaseName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMysqldatabasesDatabaseNameUsers = os.getMysqldatabasesDatabaseNameUsers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMysqldatabasesDatabaseNameUsers = os.postMysqldatabasesDatabaseNameUsers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteMysqldatabasesDatabaseNameUsersUserName =
  os.deleteMysqldatabasesDatabaseNameUsersUserName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMysqldatabasesDatabaseNameUsersUserNamePassword =
  os.putMysqldatabasesDatabaseNameUsersUserNamePassword.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMysqldatabasesDatabaseNameUsersUserNameStatus =
  os.putMysqldatabasesDatabaseNameUsersUserNameStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
