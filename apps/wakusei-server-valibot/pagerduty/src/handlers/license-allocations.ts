import { os } from '@orpc/server'
import * as v from 'valibot'
import { PaginationSchema, UserReferenceSchema } from '../components'

export const getLicenseAllocations = os
  .route({
    method: 'GET',
    path: '/license_allocations',
    tags: ['Licenses'],
    summary: 'List License Allocations',
    description:
      'List the Licenses allocated to Users within your Account\n\nScoped OAuth requires: `licenses.read`\n',
    successDescription: 'License allocations to Users within your Account',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(
    v.intersect([
      v.partial(
        v.object({
          license_allocations: v.array(
            v.object({
              user: UserReferenceSchema,
              license: v.unknown(),
              allocated_at: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('Indicates the date and time the License was allocated to the User'),
              ),
            }),
          ),
        }),
      ),
      PaginationSchema,
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
