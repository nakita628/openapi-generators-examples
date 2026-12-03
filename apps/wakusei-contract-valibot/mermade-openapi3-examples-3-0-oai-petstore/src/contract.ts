import { oc } from '@orpc/contract'
import * as v from 'valibot'
import { PetsSchema } from './components'

export const contract = {
  getPets: oc
    .route({
      method: 'GET',
      path: '/pets',
      tags: ['pets'],
      summary: 'List all pets',
      successDescription: 'An paged array of pets',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    )
    .output(PetsSchema),
  postPets: oc.route({
    method: 'POST',
    path: '/pets',
    tags: ['pets'],
    summary: 'Create a pet',
    successStatus: 201,
    successDescription: 'Null response',
  }),
  getPetsPetId: oc
    .route({
      method: 'GET',
      path: '/pets/{petId}',
      tags: ['pets'],
      summary: 'Info for a specific pet',
      successDescription: 'Expected response to a valid request',
    })
    .input(v.object({ petId: v.string() }))
    .output(PetsSchema),
}
