import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        catalog_name: v.string(),
        max_results: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.maxValue(1000),
          ),
        ),
        page_token: v.optional(v.string()),
        include_browse: v.optional(v.boolean(), false),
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
    .input(v.object({ full_name: v.string(), include_browse: v.optional(v.boolean(), false) }))
    .output(SchemaInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSchemasFullName: t.procedure
    .input(v.object({ full_name: v.string(), force: v.optional(v.boolean()) }))
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSchemasFullName: t.procedure
    .input(
      v.object({
        full_name: v.string(),
        owner: v.optional(
          v.pipe(
            v.string(),
            v.description('Username of the new owner. The user must already exist.'),
          ),
        ),
        comment: v.optional(
          v.pipe(v.string(), v.description('User-provided free-form text description.')),
        ),
        properties: v.optional(SecurablePropertiesMapSchema),
        new_name: v.optional(v.pipe(v.string(), v.description('New name for the schema.'))),
      }),
    )
    .output(SchemaInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
