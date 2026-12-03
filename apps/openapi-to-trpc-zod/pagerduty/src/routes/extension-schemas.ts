import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ExtensionSchemaSchema, PaginationSchema } from '../components'

const t = initTRPC.create()

export const extensionSchemasRouter = t.router({
  getExtensionSchemas: t.procedure
    .input(
      z.object({
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(
      z.intersection(
        PaginationSchema,
        z.object({ extension_schemas: z.array(ExtensionSchemaSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtensionSchemasId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.object({ extension_schema: ExtensionSchemaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
