import { os } from '@orpc/server'
import * as v from 'valibot'
import { CreateStatusSchema, DeleteStatusSchema, UpdateStatusSchema } from '../components'

export const postBin = os
  .route({
    method: 'POST',
    path: '/bin',
    summary: 'Create a json bin',
    successDescription: 'Bin information (id and URL)',
  })
  .output(CreateStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBinId = os
  .route({
    method: 'GET',
    path: '/bin/{id}',
    summary: 'Return a json bin',
    successDescription: 'Bin data',
  })
  .input(v.object({ id: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBinId = os
  .route({
    method: 'PUT',
    path: '/bin/{id}',
    summary: 'Update a json bin',
    successDescription: 'Bin data updated',
  })
  .input(v.object({ id: v.string() }))
  .output(UpdateStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBinId = os
  .route({
    method: 'DELETE',
    path: '/bin/{id}',
    summary: 'Delete a json bin',
    successDescription: 'Status of the deletion',
  })
  .input(v.object({ id: v.string() }))
  .output(DeleteStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchBinId = os
  .route({
    method: 'PATCH',
    path: '/bin/{id}',
    summary: 'Partially update a json bin with JSON Merge Patch',
    successDescription: 'Bin data updated',
  })
  .input(v.object({ id: v.string() }))
  .output(UpdateStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
