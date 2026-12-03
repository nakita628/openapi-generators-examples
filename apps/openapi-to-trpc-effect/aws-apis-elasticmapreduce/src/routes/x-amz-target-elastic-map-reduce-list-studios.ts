import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListStudiosOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceListStudiosRouter = t.router({
  postXAmzTargetElasticMapReduceListStudios: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ Marker: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(ListStudiosOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
