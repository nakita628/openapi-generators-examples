import { os } from '@orpc/server'
import * as z from 'zod'
import { AssociationSchema } from '../components'

export const getIndividualPedigreeId = os
  .route({
    method: 'GET',
    path: '/individual/pedigree/{id}',
    tags: ['individual'],
    summary: 'Returns list of matches',
    successDescription: 'Success',
  })
  .input(z.object({ id: z.string() }))
  .output(z.array(AssociationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndividualId = os
  .route({
    method: 'GET',
    path: '/individual/{id}',
    tags: ['individual'],
    summary: 'Returns list of matches',
    successDescription: 'Success',
  })
  .input(z.object({ id: z.string() }))
  .output(z.array(AssociationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
