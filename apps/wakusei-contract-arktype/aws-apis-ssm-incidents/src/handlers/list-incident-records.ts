import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postListIncidentRecords = os.postListIncidentRecords.handler(async ({ input }) => { throw new Error('Not implemented') })
