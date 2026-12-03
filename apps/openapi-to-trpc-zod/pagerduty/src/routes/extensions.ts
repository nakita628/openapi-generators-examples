import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ExtensionSchema, PaginationSchema } from '../components'

const t = initTRPC.create()

export const extensionsRouter = t.router({
  getExtensions: t.procedure
    .input(
      z.object({
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.boolean().default(false).exactOptional(),
        query: z.string().exactOptional(),
        extension_object_id: z.string().exactOptional(),
        extension_schema_id: z.string().exactOptional(),
        'include[]': z.enum(['extension_objects', 'extension_schemas']).exactOptional(),
      }),
    )
    .output(z.intersection(PaginationSchema, z.object({ extensions: z.array(ExtensionSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExtensions: t.procedure
    .input(z.object({ extension: ExtensionSchema }))
    .output(z.object({ extension: ExtensionSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtensionsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        'include[]': z
          .enum(['extension_schemas', 'extension_objects', 'temporarily_disabled'])
          .exactOptional(),
      }),
    )
    .output(z.object({ extension: ExtensionSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putExtensionsId: t.procedure
    .input(z.object({ id: z.string(), extension: ExtensionSchema }))
    .output(z.object({ extension: ExtensionSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteExtensionsId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postExtensionsIdEnable: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.object({ extension: ExtensionSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
