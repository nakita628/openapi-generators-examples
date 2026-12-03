import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CreateSchemaSchema,
  ListSchemasResponseSchema,
  SchemaInfoSchema,
  SecurablePropertiesMapSchema,
} from '../components'

const t = initTRPC.create()

export const schemasRouter = t.router({
  getSchemas: t.procedure
    .input(
      z.object({
        catalog_name: z.string(),
        max_results: z.int32().max(1000).exactOptional(),
        page_token: z.string().exactOptional(),
        include_browse: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(ListSchemasResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSchemas: t.procedure
    .input(CreateSchemaSchema)
    .output(SchemaInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchemasFullName: t.procedure
    .input(
      z.object({
        full_name: z.string(),
        include_browse: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(SchemaInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSchemasFullName: t.procedure
    .input(z.object({ full_name: z.string(), force: z.boolean().exactOptional() }))
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSchemasFullName: t.procedure
    .input(
      z.object({
        full_name: z.string(),
        owner: z
          .string()
          .meta({ description: 'Username of the new owner. The user must already exist.' })
          .exactOptional(),
        comment: z
          .string()
          .meta({ description: 'User-provided free-form text description.' })
          .exactOptional(),
        properties: SecurablePropertiesMapSchema.exactOptional(),
        new_name: z.string().meta({ description: 'New name for the schema.' }).exactOptional(),
      }),
    )
    .output(SchemaInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
