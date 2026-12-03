import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        key: z.enum([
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
    .output(z.object({ values: z.array(z.string()).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
