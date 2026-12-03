import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ExtensionSchema, PaginationSchema } from '../components'

const t = initTRPC.create()

export const extensionsRouter = t.router({
  getExtensions: t.procedure
    .input(
      v.object({
        limit: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        total: v.optional(v.boolean(), false),
        query: v.optional(v.string()),
        extension_object_id: v.optional(v.string()),
        extension_schema_id: v.optional(v.string()),
        'include[]': v.optional(v.picklist(['extension_objects', 'extension_schemas'])),
      }),
    )
    .output(v.intersect([PaginationSchema, v.object({ extensions: v.array(ExtensionSchema) })]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExtensions: t.procedure
    .input(v.object({ extension: ExtensionSchema }))
    .output(v.object({ extension: ExtensionSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtensionsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        'include[]': v.optional(
          v.picklist(['extension_schemas', 'extension_objects', 'temporarily_disabled']),
        ),
      }),
    )
    .output(v.object({ extension: ExtensionSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putExtensionsId: t.procedure
    .input(v.object({ id: v.string(), extension: ExtensionSchema }))
    .output(v.object({ extension: ExtensionSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteExtensionsId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postExtensionsIdEnable: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.object({ extension: ExtensionSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
