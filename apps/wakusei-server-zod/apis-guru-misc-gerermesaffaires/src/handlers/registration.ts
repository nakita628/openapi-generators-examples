import { os } from '@orpc/server'
import * as z from 'zod'

export const getRegistration = os
  .route({
    method: 'GET',
    path: '/registration',
    description:
      'Returns the method to get the validation code or the link to register after invitation',
    successDescription: 'the method to get the validation code or the registration link',
  })
  .input(z.object({ Code: z.string().meta({ examples: ['HFIHA'] }) }))
  .output(
    z.xor([
      z.object({
        Message: z
          .string()
          .meta({ examples: ['Contacter Antoine Dupond'] })
          .exactOptional(),
      }),
      z.object({
        url: z
          .string()
          .meta({ examples: ['https://www.google.com'] })
          .exactOptional(),
      }),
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
    z.object({
      Code: z
        .string()
        .meta({ examples: ['OJFOA'] })
        .exactOptional(),
      Secret: z
        .string()
        .meta({ examples: [123456] })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      Private: z
        .object({
          FolderId: z
            .string()
            .meta({ examples: ['POJFA987EA'] })
            .exactOptional(),
          SpaceId: z
            .string()
            .meta({ examples: ['P1234'] })
            .exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
