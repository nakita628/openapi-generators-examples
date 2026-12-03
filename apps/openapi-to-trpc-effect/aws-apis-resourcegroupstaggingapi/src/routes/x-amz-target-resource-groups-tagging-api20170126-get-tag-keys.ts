import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetTagKeysOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetResourceGroupsTaggingAPI20170126GetTagKeysRouter = t.router({
  postXAmzTargetResourceGroupsTaggingAPI20170126GetTagKeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ PaginationToken: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetTagKeysOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
