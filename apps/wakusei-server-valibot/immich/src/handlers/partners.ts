import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  PartnerCreateDtoSchema,
  PartnerDirectionSchema,
  PartnerResponseDtoSchema,
} from '../components'

export const getPartners = os
  .route({
    method: 'GET',
    path: '/partners',
    tags: ['Partners'],
    summary: 'Retrieve partners',
    description: 'Retrieve a list of partners with whom assets are shared.',
  })
  .input(v.object({ direction: PartnerDirectionSchema }))
  .output(v.array(PartnerResponseDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPartners = os
  .route({
    method: 'POST',
    path: '/partners',
    tags: ['Partners'],
    summary: 'Create a partner',
    description: 'Create a new partner to share assets with.',
    successStatus: 201,
  })
  .input(PartnerCreateDtoSchema)
  .output(PartnerResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPartnersId = os
  .route({
    method: 'PUT',
    path: '/partners/{id}',
    tags: ['Partners'],
    summary: 'Update a partner',
    description: "Specify whether a partner's assets should appear in the user's timeline.",
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
      inTimeline: v.pipe(v.boolean(), v.description('Show partner assets in timeline')),
    }),
  )
  .output(PartnerResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePartnersId = os
  .route({
    method: 'DELETE',
    path: '/partners/{id}',
    tags: ['Partners'],
    summary: 'Remove a partner',
    description: 'Stop sharing assets with a partner.',
    successStatus: 204,
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
