import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PaginationSchema, UserReferenceSchema } from '../components'

const t = initTRPC.create()

export const licenseAllocationsRouter = t.router({
  getLicenseAllocations: t.procedure
    .input(z.object({ limit: z.int().exactOptional(), offset: z.int().exactOptional() }))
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
                    description:
                      'Indicates the date and time the License was allocated to the User',
                  }),
              }),
            )
            .exactOptional(),
        }),
        PaginationSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
