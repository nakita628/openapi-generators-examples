import { os } from '@orpc/server'
import * as v from 'valibot'
import { GetSourceSanctionedEntities200ResponseSchema, SourceEnumSchema } from '../components'

export const getSanctionsSource = os
  .route({
    method: 'GET',
    path: '/sanctions/{source}',
    tags: ['regulatory'],
    summary: 'Sanctioned entities',
    description:
      'The sanctions entities endpoint provides a comprehensive list of entities sanctioned by a specified authority, such as OFAC, UK, EU, or AU. Users can retrieve detailed information about individuals, organizations, and other entities subject to sanctions from the chosen source, facilitating compliance and risk management processes.',
  })
  .input(v.object({ source: SourceEnumSchema }))
  .output(GetSourceSanctionedEntities200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
