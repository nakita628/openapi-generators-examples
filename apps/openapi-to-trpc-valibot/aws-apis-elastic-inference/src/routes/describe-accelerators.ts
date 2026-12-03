import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AcceleratorIdSchema,
  DescribeAcceleratorsResponseSchema,
  FilterSchema,
} from '../components'

const t = initTRPC.create()

export const describeAcceleratorsRouter = t.router({
  postDescribeAccelerators: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.string(),
          nextToken: v.string(),
          acceleratorIds: v.pipe(
            v.pipe(v.array(AcceleratorIdSchema), v.minLength(0), v.maxLength(1000)),
            v.description(' The IDs of the accelerators to describe. '),
          ),
          filters: v.pipe(
            v.pipe(v.array(FilterSchema), v.minLength(0), v.maxLength(100)),
            v.description(
              ' One or more filters. Filter names and values are case-sensitive. Valid filter names are: accelerator-types: can provide a list of accelerator type names to filter for. instance-id: can provide a list of EC2 instance ids to filter for. ',
            ),
          ),
        }),
      ),
    )
    .output(DescribeAcceleratorsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
