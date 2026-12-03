import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1Name = os.getV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameExecuteCommand = os.postV1NameExecuteCommand.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentDevices = os.getV1ParentDevices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentRooms = os.getV1ParentRooms.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentStructures = os.getV1ParentStructures.handler(async ({ input }) => { throw new Error('Not implemented') })
