import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTeamProfileGet = os.getTeamProfileGet.handler(async ({ input }) => { throw new Error('Not implemented') })
