import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { BulkMappingJobResultSchema, BulkMappingJobSchema } from '../components'

const t = initTRPC.create()

export const mappingRouter = t.router({
  postMapping: t.procedure
    .input(BulkMappingJobSchema)
    .output(BulkMappingJobResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMappingValuesKey: t.procedure
    .input(
      v.object({
        key: v.picklist([
          'idType',
          'exchCode',
          'micCode',
          'currency',
          'marketSecDes',
          'securityType',
          'securityType2',
        ]),
      }),
    )
    .output(v.partial(v.object({ values: v.array(v.string()) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
