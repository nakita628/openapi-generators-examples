import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type(
      type({
        'license_allocations?': type(
          type({
            user: UserReferenceSchema,
            license: 'unknown',
            allocated_at: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('Indicates the date and time the License was allocated to the User'),
          }),
        ).array(),
      }),
    ).and(PaginationSchema),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
