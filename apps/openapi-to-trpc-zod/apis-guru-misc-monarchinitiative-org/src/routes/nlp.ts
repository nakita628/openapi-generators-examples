import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { EntityAnnotationResultSchema } from '../components'

const t = initTRPC.create()

export const nlpRouter = t.router({
  getNlpAnnotate: t.procedure
    .input(
      z.object({
        content: z.string().exactOptional(),
        include_category: z.array(z.string()).exactOptional(),
        exclude_category: z.array(z.string()).exactOptional(),
        min_length: z.string().default('4').exactOptional(),
        longest_only: z.boolean().default(false).exactOptional(),
        include_abbreviation: z.boolean().default(false).exactOptional(),
        include_acronym: z.boolean().default(false).exactOptional(),
        include_numbers: z.boolean().default(false).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNlpAnnotate: t.procedure
    .input(
      z.object({
        content: z.string().exactOptional(),
        include_category: z.array(z.string()).exactOptional(),
        exclude_category: z.array(z.string()).exactOptional(),
        min_length: z.string().default('4').exactOptional(),
        longest_only: z.boolean().default(false).exactOptional(),
        include_abbreviation: z.boolean().default(false).exactOptional(),
        include_acronym: z.boolean().default(false).exactOptional(),
        include_numbers: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNlpAnnotateEntities: t.procedure
    .input(
      z.object({
        content: z.string().exactOptional(),
        include_category: z.array(z.string()).exactOptional(),
        exclude_category: z.array(z.string()).exactOptional(),
        min_length: z.string().default('4').exactOptional(),
        longest_only: z.boolean().default(false).exactOptional(),
        include_abbreviation: z.boolean().default(false).exactOptional(),
        include_acronym: z.boolean().default(false).exactOptional(),
        include_numbers: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(EntityAnnotationResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNlpAnnotateEntities: t.procedure
    .input(
      z.object({
        content: z.string().exactOptional(),
        include_category: z.array(z.string()).exactOptional(),
        exclude_category: z.array(z.string()).exactOptional(),
        min_length: z.string().default('4').exactOptional(),
        longest_only: z.boolean().default(false).exactOptional(),
        include_abbreviation: z.boolean().default(false).exactOptional(),
        include_acronym: z.boolean().default(false).exactOptional(),
        include_numbers: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(EntityAnnotationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
