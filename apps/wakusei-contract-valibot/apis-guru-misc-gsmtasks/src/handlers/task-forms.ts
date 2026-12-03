import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTaskForms = os.getTaskForms.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTaskForms = os.postTaskForms.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTaskFormsId = os.getTaskFormsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putTaskFormsId = os.putTaskFormsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteTaskFormsId = os.deleteTaskFormsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchTaskFormsId = os.patchTaskFormsId.handler(async ({ input }) => { throw new Error('Not implemented') })
