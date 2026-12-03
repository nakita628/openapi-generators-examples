import { os } from '@orpc/server'
import * as z from 'zod'

export const putNestedTest = os
  .route({ method: 'PUT', path: '/nestedTest' })
  .input(
    z.object({
      foo: z.string().exactOptional(),
      arr: z
        .array(z.array(z.array(z.array(z.array(z.array(z.array(z.array(z.array(z.string())))))))))
        .exactOptional(),
      obj: z
        .object({
          ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff:
            z
              .object({
                fooa: z
                  .object({
                    'foob:': z.object({ fooc: z.string().exactOptional() }).exactOptional(),
                  })
                  .exactOptional(),
              })
              .exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
