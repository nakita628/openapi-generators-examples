import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postAnalystDataAddAnalystTypeAnalystObjectUUIDAnalystObjectType =
  os.postAnalystDataAddAnalystTypeAnalystObjectUUIDAnalystObjectType.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postAnalystDataEditAnalystTypeAnalystDataID =
  os.postAnalystDataEditAnalystTypeAnalystDataID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAnalystDataDeleteAnalystTypeAnalystDataID =
  os.deleteAnalystDataDeleteAnalystTypeAnalystDataID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAnalystDataIndexAnalystType = os.getAnalystDataIndexAnalystType.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAnalystDataViewAnalystTypeAnalystDataID =
  os.getAnalystDataViewAnalystTypeAnalystDataID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAnalystDataIndexMinimal = os.postAnalystDataIndexMinimal.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
