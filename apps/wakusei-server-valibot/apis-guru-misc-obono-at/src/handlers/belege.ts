import { os } from '@orpc/server'
import * as v from 'valibot'
import { BelegSchema } from '../components'

export const getBelegeBelegUuid = os
  .route({
    method: 'GET',
    path: '/belege/{belegUuid}',
    tags: ['beleg'],
    description: 'Retrieves a particular `Beleg` from the "Datenerfassungsprotokoll".',
    successDescription: 'The requested `Beleg` resource.',
  })
  .input(v.object({ belegUuid: v.string() }))
  .output(BelegSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
