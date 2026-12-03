import { os } from '@orpc/server'
import * as v from 'valibot'

export const putNestedTest = os
  .route({ method: 'PUT', path: '/nestedTest' })
  .input(
    v.partial(
      v.object({
        foo: v.string(),
        arr: v.array(
          v.array(v.array(v.array(v.array(v.array(v.array(v.array(v.array(v.string())))))))),
        ),
        obj: v.partial(
          v.object({
            ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff:
              v.partial(
                v.object({
                  fooa: v.partial(v.object({ 'foob:': v.partial(v.object({ fooc: v.string() })) })),
                }),
              ),
          }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
