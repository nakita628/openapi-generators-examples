import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getProjects = os.getProjects.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postProjects = os.postProjects.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getProjectsProjectId = os.getProjectsProjectId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteProjectsProjectId = os.deleteProjectsProjectId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchProjectsProjectId = os.patchProjectsProjectId.handler(async ({ input }) => { throw new Error('Not implemented') })
