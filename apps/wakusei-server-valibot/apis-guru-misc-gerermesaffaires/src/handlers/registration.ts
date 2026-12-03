import { os } from '@orpc/server'
import * as v from 'valibot'

export const getRegistration = os
  .route({
    method: 'GET',
    path: '/registration',
    description:
      'Returns the method to get the validation code or the link to register after invitation',
    successDescription: 'the method to get the validation code or the registration link',
  })
  .input(v.object({ Code: v.pipe(v.string(), v.metadata({ examples: ['HFIHA'] })) }))
  .output(
    v.union([
      v.partial(
        v.object({
          Message: v.pipe(v.string(), v.metadata({ examples: ['Contacter Antoine Dupond'] })),
        }),
      ),
      v.partial(
        v.object({ url: v.pipe(v.string(), v.metadata({ examples: ['https://www.google.com'] })) }),
      ),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRegistration = os
  .route({
    method: 'POST',
    path: '/registration',
    description: 'complete the invitation',
    successStatus: 201,
    successDescription: 'Id of the private space and the contract folder',
  })
  .input(
    v.partial(
      v.object({
        Code: v.pipe(v.string(), v.metadata({ examples: ['OJFOA'] })),
        Secret: v.pipe(v.string(), v.metadata({ examples: [123456] })),
      }),
    ),
  )
  .output(
    v.partial(
      v.object({
        Private: v.partial(
          v.object({
            FolderId: v.pipe(v.string(), v.metadata({ examples: ['POJFA987EA'] })),
            SpaceId: v.pipe(v.string(), v.metadata({ examples: ['P1234'] })),
          }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
