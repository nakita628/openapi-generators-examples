import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postV1Vehicles = os.postV1Vehicles.handler(async ({ input }) => { throw new Error('Not implemented') })
