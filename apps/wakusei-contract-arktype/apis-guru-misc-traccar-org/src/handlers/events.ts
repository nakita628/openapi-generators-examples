import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getEventsId = os.getEventsId.handler(async ({ input }) => { throw new Error('Not implemented') })
