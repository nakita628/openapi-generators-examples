import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postV1beta1ProjectsProjectIdExport = os.postV1beta1ProjectsProjectIdExport.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1beta1ProjectsProjectIdImport = os.postV1beta1ProjectsProjectIdImport.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
