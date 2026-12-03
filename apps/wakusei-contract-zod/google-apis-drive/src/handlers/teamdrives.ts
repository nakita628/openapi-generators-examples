import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTeamdrives = os.getTeamdrives.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTeamdrives = os.postTeamdrives.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTeamdrivesTeamDriveId = os.getTeamdrivesTeamDriveId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteTeamdrivesTeamDriveId = os.deleteTeamdrivesTeamDriveId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchTeamdrivesTeamDriveId = os.patchTeamdrivesTeamDriveId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
