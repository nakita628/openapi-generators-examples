import { oc } from '@orpc/contract'
import * as z from 'zod'
import { ZoneRulesSchema } from './components'

export const contract = {
  putNestedTest: oc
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
    ),
  putCircular: oc.route({
    method: 'PUT',
    path: '/circular',
    successDescription: 'Successfully processed.',
  }),
  postNotQuiteCircular: oc
    .route({
      method: 'POST',
      path: '/not-quite-circular',
      description:
        'This is a schema that is technically circular, but not in a way that will cause infinite recursion when processing it.',
      successDescription: 'successful operation',
    })
    .input(z.object({ rules: ZoneRulesSchema.exactOptional() })),
}
