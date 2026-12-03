import { oc } from '@orpc/contract'
import * as v from 'valibot'
import { CollectionResponsePublicBusinessUnitNoPagingSchema } from './components'

export const contract = {
  getBusinessUnitsPublic202609BusinessUnitsUserUserId: oc
    .route({
      method: 'GET',
      path: '/business-units/public/2026-09/business-units/user/{userId}',
      tags: ['Basic'],
      summary: 'Retrieve brands by associated user',
      description: 'Retrieve the brands that a specific user can access.',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        userId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        name: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        properties: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .output(CollectionResponsePublicBusinessUnitNoPagingSchema),
}
