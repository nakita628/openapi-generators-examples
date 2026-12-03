import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ExtensionSchemaSchema, PaginationSchema } from '../components'

const t = initTRPC.create()

export const extensionSchemasRouter = t.router({
  getExtensionSchemas: t.procedure
    .input(
      v.object({
        limit: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        total: v.optional(v.boolean(), false),
      }),
    )
    .output(
      v.intersect([
        PaginationSchema,
        v.object({ extension_schemas: v.array(ExtensionSchemaSchema) }),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtensionSchemasId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.object({ extension_schema: ExtensionSchemaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
