import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TransformDefinitionSchema } from '../components'

const t = initTRPC.create()

export const TransformRouter = t.router({
  getTransformTransformDefinitionId: t.procedure
    .input(v.object({ TransformDefinitionId: v.string() }))
    .output(TransformDefinitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTransformTransformDefinitionId: t.procedure
    .input(
      v.object({
        TransformDefinitionId: v.string(),
        TransformDefinition: v.optional(
          v.partial(
            v.object({
              Active: v.pipe(v.boolean(), v.description("The transform definitions' active")),
              ContentType: v.pipe(
                v.string(),
                v.description("The transform definitions' content type"),
              ),
              Definition: v.pipe(
                v.string(),
                v.description("The transform definitions' definition"),
              ),
              DefinitionType: v.pipe(
                v.string(),
                v.description("The transform definitions' definition type"),
              ),
              Readonly: v.pipe(v.boolean(), v.description("The transform definitions' readonly")),
              SupportedReports: v.pipe(
                v.string(),
                v.description("The transform definitions' supported reports"),
              ),
              TaxYear: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                v.description("The transform definitions' tax year"),
              ),
              Title: v.pipe(v.string(), v.description("The transform definitions' title")),
              Version: v.pipe(v.string(), v.description("The transform definitions' version")),
            }),
          ),
        ),
      }),
    )
    .output(TransformDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTransformTransformDefinitionId: t.procedure
    .input(v.object({ TransformDefinitionId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
