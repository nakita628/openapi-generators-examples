import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AutocompleteResultsSchema, LayResultsSchema, SearchResultSchema } from '../components'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearchEntityAutocompleteTerm: t.procedure
    .input(
      v.object({
        term: v.string(),
        fq: v.optional(v.array(v.string())),
        category: v.optional(v.array(v.string())),
        prefix: v.optional(v.array(v.string())),
        include_eqs: v.optional(v.boolean(), false),
        boost_fx: v.optional(v.array(v.string())),
        boost_q: v.optional(v.array(v.string())),
        taxon: v.optional(v.array(v.string())),
        rows: v.optional(v.pipe(v.number(), v.integer()), 20),
        start: v.optional(v.string(), '0'),
        highlight_class: v.optional(v.string()),
        min_match: v.optional(v.string()),
        exclude_groups: v.optional(v.boolean(), false),
        minimal_tokenizer: v.optional(v.boolean(), false),
      }),
    )
    .output(AutocompleteResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchEntityHpoPlTerm: t.procedure
    .input(
      v.object({
        term: v.string(),
        rows: v.optional(v.pipe(v.number(), v.integer()), 10),
        start: v.optional(v.string(), '0'),
        phenotype_group: v.optional(v.string()),
        phenotype_group_label: v.optional(v.string()),
        anatomical_system: v.optional(v.string()),
        anatomical_system_label: v.optional(v.string()),
        highlight_class: v.optional(v.string()),
      }),
    )
    .output(LayResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchEntityTerm: t.procedure
    .input(
      v.object({
        term: v.string(),
        fq: v.optional(v.array(v.string())),
        category: v.optional(v.array(v.string())),
        prefix: v.optional(v.array(v.string())),
        include_eqs: v.optional(v.boolean(), false),
        boost_fx: v.optional(v.array(v.string())),
        boost_q: v.optional(v.array(v.string())),
        taxon: v.optional(v.array(v.string())),
        rows: v.optional(v.pipe(v.number(), v.integer()), 20),
        start: v.optional(v.string(), '0'),
        highlight_class: v.optional(v.string()),
        min_match: v.optional(v.string()),
        exclude_groups: v.optional(v.boolean(), false),
        minimal_tokenizer: v.optional(v.boolean(), false),
      }),
    )
    .output(SearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
