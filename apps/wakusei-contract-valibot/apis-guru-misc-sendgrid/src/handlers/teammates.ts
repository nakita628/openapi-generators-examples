import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTeammates = os.getTeammates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTeammates = os.postTeammates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTeammatesPending = os.getTeammatesPending.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteTeammatesPendingToken = os.deleteTeammatesPendingToken.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTeammatesPendingTokenResend = os.postTeammatesPendingTokenResend.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTeammatesUsername = os.getTeammatesUsername.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteTeammatesUsername = os.deleteTeammatesUsername.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchTeammatesUsername = os.patchTeammatesUsername.handler(async ({ input }) => { throw new Error('Not implemented') })
