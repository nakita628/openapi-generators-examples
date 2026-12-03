import { os } from '@orpc/server'
import { type } from 'arktype'
import { AssociationSchema } from '../components'

export const getIndividualPedigreeId = os
  .route({
    method: 'GET',
    path: '/individual/pedigree/{id}',
    tags: ['individual'],
    summary: 'Returns list of matches',
    successDescription: 'Success',
  })
  .input(type({ id: type('string') }))
  .output(type(AssociationSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndividualId = os
  .route({
    method: 'GET',
    path: '/individual/{id}',
    tags: ['individual'],
    summary: 'Returns list of matches',
    successDescription: 'Success',
  })
  .input(type({ id: type('string') }))
  .output(type(AssociationSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
