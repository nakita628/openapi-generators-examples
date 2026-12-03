import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postOrderShipmentAddJson = os.postOrderShipmentAddJson.handler(async ({ input }) => { throw new Error('Not implemented') })
