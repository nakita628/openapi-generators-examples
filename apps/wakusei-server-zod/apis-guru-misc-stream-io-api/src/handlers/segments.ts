import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CreateSegmentRequestSchema,
  CreateSegmentResponseSchema,
  DeleteSegmentResponseSchema,
  QuerySegmentsRequestSchema,
  QuerySegmentsResponseSchema,
  SegmentUpdateableFieldsRequestSchema,
  UpdateSegmentResponseSchema,
} from '../components'

export const getSegments = os
  .route({
    method: 'GET',
    path: '/segments',
    tags: ['Campaigns'],
    summary: 'Query segments',
    description: 'Query segments',
    successDescription: 'Successful response',
  })
  .input(z.object({ payload: QuerySegmentsRequestSchema.exactOptional() }))
  .output(QuerySegmentsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSegments = os
  .route({
    method: 'POST',
    path: '/segments',
    tags: ['Campaigns'],
    summary: 'Create segment',
    description: 'Create a segment',
    successStatus: 201,
    successDescription: 'Successful response',
  })
  .input(CreateSegmentRequestSchema)
  .output(CreateSegmentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSegmentsId = os
  .route({
    method: 'PUT',
    path: '/segments/{id}',
    tags: ['Campaigns'],
    summary: 'Update segment',
    description: 'Update an existing segment',
    successStatus: 201,
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      id: z.string().meta({ writeOnly: true }),
      segment: SegmentUpdateableFieldsRequestSchema,
    }),
  )
  .output(UpdateSegmentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSegmentsId = os
  .route({
    method: 'DELETE',
    path: '/segments/{id}',
    tags: ['Campaigns'],
    summary: 'Delete segment',
    description: 'Delete a segment',
    successDescription: 'Successful response',
  })
  .input(z.object({ id: z.string().meta({ writeOnly: true }) }))
  .output(DeleteSegmentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
