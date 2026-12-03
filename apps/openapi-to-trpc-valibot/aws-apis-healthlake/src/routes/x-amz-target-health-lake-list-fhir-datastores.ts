import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DatastoreFilterSchema, ListFHIRDatastoresResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetHealthLakeListFHIRDatastoresRouter = t.router({
  postXAmzTargetHealthLakeListFHIRDatastores: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          Filter: v.intersect([
            DatastoreFilterSchema,
            v.pipe(
              v.any(),
              v.description('Lists all filters associated with a FHIR Data Store request.'),
            ),
          ]),
        }),
      ),
    )
    .output(ListFHIRDatastoresResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
