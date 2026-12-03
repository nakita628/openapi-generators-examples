import { os } from '@orpc/server'
import * as v from 'valibot'
import { ResPrfIdSchema, ResourceProofEditableSchema } from '../components'

export const getResourceProofsResPrfId = os
  .route({
    method: 'GET',
    path: '/resource_proofs/{res_prf_id}',
    tags: ['Resource Proofs'],
    summary: 'Retrieve',
    description:
      'Retrieves the details of an existing resource proof. You need only supply the unique resource proof identifier.',
    successDescription: 'Returns a resource proof object',
  })
  .input(v.object({ res_prf_id: ResPrfIdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchResourceProofsResPrfId = os
  .route({
    method: 'PATCH',
    path: '/resource_proofs/{res_prf_id}',
    tags: ['Resource Proofs'],
    summary: 'Update',
    description: 'Updates the specified resource proof.',
    successDescription: 'Returns an updated resource proof object',
  })
  .input(
    v.object({
      res_prf_id: ResPrfIdSchema,
      template_id: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('The template ID to associate with the resource proof.'),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postResourceProofs = os
  .route({
    method: 'POST',
    path: '/resource_proofs',
    tags: ['Resource Proofs'],
    summary: 'Create',
    description: 'Creates a new resource proof with the provided properties.',
    successStatus: 201,
    successDescription: 'Returns a resource proof object',
  })
  .input(ResourceProofEditableSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
