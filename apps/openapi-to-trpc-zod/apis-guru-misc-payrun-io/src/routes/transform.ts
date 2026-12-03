import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TransformDefinitionSchema } from '../components'

const t = initTRPC.create()

export const TransformRouter = t.router({
  getTransformTransformDefinitionId: t.procedure
    .input(z.object({ TransformDefinitionId: z.string() }))
    .output(TransformDefinitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTransformTransformDefinitionId: t.procedure
    .input(
      z.object({
        TransformDefinitionId: z.string(),
        TransformDefinition: z
          .object({
            Active: z
              .boolean()
              .meta({ description: "The transform definitions' active" })
              .exactOptional(),
            ContentType: z
              .string()
              .meta({ description: "The transform definitions' content type" })
              .exactOptional(),
            Definition: z
              .string()
              .meta({ description: "The transform definitions' definition" })
              .exactOptional(),
            DefinitionType: z
              .string()
              .meta({ description: "The transform definitions' definition type" })
              .exactOptional(),
            Readonly: z
              .boolean()
              .meta({ description: "The transform definitions' readonly" })
              .exactOptional(),
            SupportedReports: z
              .string()
              .meta({ description: "The transform definitions' supported reports" })
              .exactOptional(),
            TaxYear: z
              .int32()
              .meta({ description: "The transform definitions' tax year" })
              .exactOptional(),
            Title: z
              .string()
              .meta({ description: "The transform definitions' title" })
              .exactOptional(),
            Version: z
              .string()
              .meta({ description: "The transform definitions' version" })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(TransformDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTransformTransformDefinitionId: t.procedure
    .input(z.object({ TransformDefinitionId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
