import { os } from '@orpc/server'
import * as v from 'valibot'

export const getWants = os
  .route({
    method: 'GET',
    path: '/wants',
    tags: ['wants'],
    summary: 'A list of wanted items by the user',
    description: 'A list of wanted items by the user',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putWantsId = os
  .route({
    method: 'PUT',
    path: '/wants/{id}',
    tags: ['wants'],
    summary: 'Mark an item wanted. Returns 200 on success or 422 on failure.',
    description: 'Mark an item wanted. Returns 200 on success or 422 on failure.',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWantsId = os
  .route({
    method: 'DELETE',
    path: '/wants/{id}',
    tags: ['wants'],
    summary: 'Unmark an item wanted.',
    description: 'Unmark an item wanted.',
    successStatus: 204,
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
