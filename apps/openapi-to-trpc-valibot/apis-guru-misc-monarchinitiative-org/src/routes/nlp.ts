import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { EntityAnnotationResultSchema } from '../components'

const t = initTRPC.create()

export const nlpRouter = t.router({
  getNlpAnnotate: t.procedure
    .input(
      v.object({
        content: v.optional(v.string()),
        include_category: v.optional(v.array(v.string())),
        exclude_category: v.optional(v.array(v.string())),
        min_length: v.optional(v.string(), '4'),
        longest_only: v.optional(v.boolean(), false),
        include_abbreviation: v.optional(v.boolean(), false),
        include_acronym: v.optional(v.boolean(), false),
        include_numbers: v.optional(v.boolean(), false),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNlpAnnotate: t.procedure
    .input(
      v.object({
        content: v.optional(v.string()),
        include_category: v.optional(v.array(v.string())),
        exclude_category: v.optional(v.array(v.string())),
        min_length: v.optional(v.string(), '4'),
        longest_only: v.optional(v.boolean(), false),
        include_abbreviation: v.optional(v.boolean(), false),
        include_acronym: v.optional(v.boolean(), false),
        include_numbers: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNlpAnnotateEntities: t.procedure
    .input(
      v.object({
        content: v.optional(v.string()),
        include_category: v.optional(v.array(v.string())),
        exclude_category: v.optional(v.array(v.string())),
        min_length: v.optional(v.string(), '4'),
        longest_only: v.optional(v.boolean(), false),
        include_abbreviation: v.optional(v.boolean(), false),
        include_acronym: v.optional(v.boolean(), false),
        include_numbers: v.optional(v.boolean(), false),
      }),
    )
    .output(EntityAnnotationResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNlpAnnotateEntities: t.procedure
    .input(
      v.object({
        content: v.optional(v.string()),
        include_category: v.optional(v.array(v.string())),
        exclude_category: v.optional(v.array(v.string())),
        min_length: v.optional(v.string(), '4'),
        longest_only: v.optional(v.boolean(), false),
        include_abbreviation: v.optional(v.boolean(), false),
        include_acronym: v.optional(v.boolean(), false),
        include_numbers: v.optional(v.boolean(), false),
      }),
    )
    .output(EntityAnnotationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
