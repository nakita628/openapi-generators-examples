import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ActionResponseSchema,
  CollectionResponsePublicImportErrorForwardPagingSchema,
  CollectionResponsePublicImportResponseForwardPagingSchema,
  PublicImportResponseSchema,
} from '../components'

const t = initTRPC.create()

export const crmRouter = t.router({
  getCrmImports202609: t.procedure
    .input(
      z.object({
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .int32()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(CollectionResponsePublicImportResponseForwardPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmImports202609: t.procedure.output(PublicImportResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCrmImports202609ImportId: t.procedure
    .input(
      z.object({
        importId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] }),
      }),
    )
    .output(PublicImportResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmImports202609ImportIdCancel: t.procedure
    .input(
      z.object({
        importId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] }),
      }),
    )
    .output(ActionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmImports202609ImportIdErrors: t.procedure
    .input(
      z.object({
        importId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] }),
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        includeErrorMessage: z
          .boolean()
          .meta({ examples: [null] })
          .exactOptional(),
        includeRowData: z
          .boolean()
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .int32()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(CollectionResponsePublicImportErrorForwardPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
