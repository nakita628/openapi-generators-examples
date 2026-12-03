import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPostgres = os.getPostgres.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPostgres = os.postPostgres.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPostgresPostgresId = os.getPostgresPostgresId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePostgresPostgresId = os.deletePostgresPostgresId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchPostgresPostgresId = os.patchPostgresPostgresId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPostgresPostgresIdConnectionInfo = os.getPostgresPostgresIdConnectionInfo.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPostgresPostgresIdRecovery = os.getPostgresPostgresIdRecovery.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPostgresPostgresIdRecovery = os.postPostgresPostgresIdRecovery.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPostgresPostgresIdSuspend = os.postPostgresPostgresIdSuspend.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPostgresPostgresIdResume = os.postPostgresPostgresIdResume.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPostgresPostgresIdRestart = os.postPostgresPostgresIdRestart.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPostgresPostgresIdFailover = os.postPostgresPostgresIdFailover.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPostgresPostgresIdExport = os.getPostgresPostgresIdExport.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPostgresPostgresIdExport = os.postPostgresPostgresIdExport.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPostgresPostgresIdCredentials = os.getPostgresPostgresIdCredentials.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPostgresPostgresIdCredentials = os.postPostgresPostgresIdCredentials.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deletePostgresPostgresIdCredentialsUsername =
  os.deletePostgresPostgresIdCredentialsUsername.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPostgresPostgresIdQueryProcesses = os.getPostgresPostgresIdQueryProcesses.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPostgresPostgresIdQueryTopQueries = os.getPostgresPostgresIdQueryTopQueries.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPostgresPostgresIdQuerySizes = os.getPostgresPostgresIdQuerySizes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPostgresPostgresIdQueryTableScans = os.getPostgresPostgresIdQueryTableScans.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
