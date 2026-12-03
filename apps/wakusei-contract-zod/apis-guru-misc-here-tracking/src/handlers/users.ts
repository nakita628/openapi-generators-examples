import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getUsersV2Devices = os.getUsersV2Devices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersV2Health = os.getUsersV2Health.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersV2Login = os.postUsersV2Login.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersV2Refresh = os.postUsersV2Refresh.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersV2TokenExchange = os.postUsersV2TokenExchange.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersV2Version = os.getUsersV2Version.handler(async ({ input }) => { throw new Error('Not implemented') })
