import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DataSourceGetResponseSchema, DataSourceUpdateResponseSchema } from '../components'

const t = initTRPC.create()

export const dataStudioRouter = t.router({
  postDataStudioDataSource202609: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getDataStudioDataSource202609DatasourceId: t.procedure
    .input(
      z.object({
        datasourceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] }),
      }),
    )
    .output(DataSourceGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDataStudioDataSource202609DatasourceId: t.procedure
    .input(
      z.object({
        datasourceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] }),
      }),
    )
    .output(DataSourceUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDataStudioDataSource202609DatasourceId: t.procedure
    .input(
      z.object({
        datasourceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
