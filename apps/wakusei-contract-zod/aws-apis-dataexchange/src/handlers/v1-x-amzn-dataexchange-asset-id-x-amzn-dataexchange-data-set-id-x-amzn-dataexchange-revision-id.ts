import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postV1XAmznDataexchangeAssetIdXAmznDataexchangeDataSetIdXAmznDataexchangeRevisionId =
  os.postV1XAmznDataexchangeAssetIdXAmznDataexchangeDataSetIdXAmznDataexchangeRevisionId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
