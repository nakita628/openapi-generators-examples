import { os } from '@orpc/server'
import * as z from 'zod'

export const getUsersUsername = os
  .route({
    method: 'GET',
    path: '/users/{username}',
    successDescription: 'A representation of a user',
  })
  .input(z.object({ username: z.string() }))
  .output(
    z.object({
      id: z.int().exactOptional(),
      firstname: z.string().exactOptional(),
      lastname: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUseridPhoto = os
  .route({ method: 'GET', path: '/users/{userid}/photo', successDescription: 'A photo image' })
  .input(
    z.object({
      userid: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
