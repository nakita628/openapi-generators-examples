import { os } from '@orpc/server'
import { StoredValueRequestSchema, StoredValueResponseSchema } from '../components'

export const postStoredvalue = os
  .route({
    method: 'POST',
    path: '/storedvalue',
    summary: 'StoredValue Request',
    description:
      'It conveys Information related to the Stored Value transaction to process.\nContent of the Stored Value Request message.',
    successDescription:
      'It conveys Information related to the Stored Value transaction processed by the POI System.\nContent of the Stored Value Response message.',
  })
  .input(StoredValueRequestSchema)
  .output(StoredValueResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
