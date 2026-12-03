import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { BulkMappingJobResultSchema, BulkMappingJobSchema } from '../components'

const t = initTRPC.create()

export const mappingRouter = t.router({
  postMapping: t.procedure
    .input(Schema.toStandardSchemaV1(BulkMappingJobSchema))
    .output(Schema.toStandardSchemaV1(BulkMappingJobResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMappingValuesKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.Literals([
            'idType',
            'exchCode',
            'micCode',
            'currency',
            'marketSecDes',
            'securityType',
            'securityType2',
          ]),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ values: Schema.optionalKey(Schema.Array(Schema.String)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
