import { os } from '@orpc/server'
import * as v from 'valibot'
import { AssociationSchema } from '../components'

export const getIndividualPedigreeId = os
  .route({
    method: 'GET',
    path: '/individual/pedigree/{id}',
    tags: ['individual'],
    summary: 'Returns list of matches',
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string() }))
  .output(v.array(AssociationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndividualId = os
  .route({
    method: 'GET',
    path: '/individual/{id}',
    tags: ['individual'],
    summary: 'Returns list of matches',
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string() }))
  .output(v.array(AssociationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
