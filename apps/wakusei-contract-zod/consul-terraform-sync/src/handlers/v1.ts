import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1StatusCluster = os.getV1StatusCluster.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Health = os.getV1Health.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Tasks = os.getV1Tasks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Tasks = os.postV1Tasks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1TasksName = os.getV1TasksName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1TasksName = os.deleteV1TasksName.handler(async ({ input }) => { throw new Error('Not implemented') })
