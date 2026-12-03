import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DatastoreFilterSchema, ListFHIRDatastoresResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetHealthLakeListFHIRDatastoresRouter = t.router({
  postXAmzTargetHealthLakeListFHIRDatastores: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filter: z
          .intersection(
            DatastoreFilterSchema,
            z
              .any()
              .meta({
                description: 'Lists all filters associated with a FHIR Data Store request.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListFHIRDatastoresResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
