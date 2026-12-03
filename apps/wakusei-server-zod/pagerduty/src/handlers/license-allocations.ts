import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.intersection(
      z.object({
        license_allocations: z
          .array(
            z.object({
              user: UserReferenceSchema,
              license: z.unknown(),
              allocated_at: z.iso
                .datetime({ offset: true })
                .meta({
                  description: 'Indicates the date and time the License was allocated to the User',
                }),
            }),
          )
          .exactOptional(),
      }),
      PaginationSchema,
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
