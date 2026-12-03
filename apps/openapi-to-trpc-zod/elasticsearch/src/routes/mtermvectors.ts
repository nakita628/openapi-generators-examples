import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  GlobalMtermvectorsOperationSchema,
  GlobalMtermvectorsTermVectorsResultSchema,
  TypesFieldsSchema,
  TypesIdSchema,
  TypesRoutingSchema,
  TypesVersionNumberSchema,
  TypesVersionTypeSchema,
} from '../components'

const t = initTRPC.create()

export const mtermvectorsRouter = t.router({
  getMtermvectors: t.procedure
    .input(
      z.object({
        ids: z.array(TypesIdSchema).exactOptional(),
        fields: TypesFieldsSchema.exactOptional(),
        field_statistics: z.boolean().default(true).exactOptional(),
        offsets: z.boolean().default(true).exactOptional(),
        payloads: z.boolean().default(true).exactOptional(),
        positions: z.boolean().default(true).exactOptional(),
        preference: z.string().exactOptional(),
        realtime: z.boolean().default(true).exactOptional(),
        routing: TypesRoutingSchema.exactOptional(),
        term_statistics: z.boolean().default(false).exactOptional(),
        version: TypesVersionNumberSchema.exactOptional(),
        version_type: TypesVersionTypeSchema.exactOptional(),
        docs: z
          .array(GlobalMtermvectorsOperationSchema)
          .meta({ description: 'An array of existing or artificial documents.' })
          .exactOptional(),
      }),
    )
    .output(z.object({ docs: z.array(GlobalMtermvectorsTermVectorsResultSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMtermvectors: t.procedure
    .input(
      z.object({
        ids: z.array(TypesIdSchema).exactOptional(),
        fields: TypesFieldsSchema.exactOptional(),
        field_statistics: z.boolean().default(true).exactOptional(),
        offsets: z.boolean().default(true).exactOptional(),
        payloads: z.boolean().default(true).exactOptional(),
        positions: z.boolean().default(true).exactOptional(),
        preference: z.string().exactOptional(),
        realtime: z.boolean().default(true).exactOptional(),
        routing: TypesRoutingSchema.exactOptional(),
        term_statistics: z.boolean().default(false).exactOptional(),
        version: TypesVersionNumberSchema.exactOptional(),
        version_type: TypesVersionTypeSchema.exactOptional(),
        docs: z
          .array(GlobalMtermvectorsOperationSchema)
          .meta({ description: 'An array of existing or artificial documents.' })
          .exactOptional(),
      }),
    )
    .output(z.object({ docs: z.array(GlobalMtermvectorsTermVectorsResultSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
