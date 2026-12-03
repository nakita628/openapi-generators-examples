import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AcceleratorIdSchema,
  DescribeAcceleratorsResponseSchema,
  FilterSchema,
} from '../components'

const t = initTRPC.create()

export const describeAcceleratorsRouter = t.router({
  postDescribeAccelerators: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
          acceleratorIds: Schema.optionalKey(
            Schema.Array(AcceleratorIdSchema)
              .check(Schema.isMinLength(0), Schema.isMaxLength(1000))
              .annotate({ description: ' The IDs of the accelerators to describe. ' }),
          ),
          filters: Schema.optionalKey(
            Schema.Array(FilterSchema)
              .check(Schema.isMinLength(0), Schema.isMaxLength(100))
              .annotate({
                description:
                  ' One or more filters. Filter names and values are case-sensitive. Valid filter names are: accelerator-types: can provide a list of accelerator type names to filter for. instance-id: can provide a list of EC2 instance ids to filter for. ',
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeAcceleratorsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
