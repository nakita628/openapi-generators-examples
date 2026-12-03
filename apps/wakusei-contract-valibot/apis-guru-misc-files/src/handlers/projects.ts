import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getProjects = os.getProjects.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postProjects = os.postProjects.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getProjectsId = os.getProjectsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteProjectsId = os.deleteProjectsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchProjectsId = os.patchProjectsId.handler(async ({ input }) => { throw new Error('Not implemented') })
