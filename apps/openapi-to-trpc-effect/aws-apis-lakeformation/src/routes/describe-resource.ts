import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeResourceResponseSchema } from '../components'

const t = initTRPC.create()

export const DescribeResourceRouter = t.router({
  postDescribeResource: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ResourceArn: Schema.String.annotate({ description: 'The resource ARN.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeResourceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
