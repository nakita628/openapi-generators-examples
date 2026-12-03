import { oc } from '@orpc/contract'
import * as z from 'zod'
import { CreateStatusSchema, DeleteStatusSchema, UpdateStatusSchema } from './components'

export const contract = {
  postBin: oc
    .route({
      method: 'POST',
      path: '/bin',
      summary: 'Create a json bin',
      successDescription: 'Bin information (id and URL)',
    })
    .output(CreateStatusSchema),
  getBinId: oc
    .route({
      method: 'GET',
      path: '/bin/{id}',
      summary: 'Return a json bin',
      successDescription: 'Bin data',
    })
    .input(z.object({ id: z.string() }))
    .output(z.object({})),
  putBinId: oc
    .route({
      method: 'PUT',
      path: '/bin/{id}',
      summary: 'Update a json bin',
      successDescription: 'Bin data updated',
    })
    .input(z.object({ id: z.string() }))
    .output(UpdateStatusSchema),
  deleteBinId: oc
    .route({
      method: 'DELETE',
      path: '/bin/{id}',
      summary: 'Delete a json bin',
      successDescription: 'Status of the deletion',
    })
    .input(z.object({ id: z.string() }))
    .output(DeleteStatusSchema),
  patchBinId: oc
    .route({
      method: 'PATCH',
      path: '/bin/{id}',
      summary: 'Partially update a json bin with JSON Merge Patch',
      successDescription: 'Bin data updated',
    })
    .input(z.object({ id: z.string() }))
    .output(UpdateStatusSchema),
}
