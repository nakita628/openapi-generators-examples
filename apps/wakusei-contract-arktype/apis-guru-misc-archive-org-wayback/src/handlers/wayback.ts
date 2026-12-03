import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getWaybackV1Available = os.getWaybackV1Available.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWaybackV1Available = os.postWaybackV1Available.handler(async ({ input }) => { throw new Error('Not implemented') })
