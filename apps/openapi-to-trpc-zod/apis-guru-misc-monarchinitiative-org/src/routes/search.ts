import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AutocompleteResultsSchema, LayResultsSchema, SearchResultSchema } from '../components'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearchEntityAutocompleteTerm: t.procedure
    .input(
      z.object({
        term: z.string(),
        fq: z.array(z.string()).exactOptional(),
        category: z.array(z.string()).exactOptional(),
        prefix: z.array(z.string()).exactOptional(),
        include_eqs: z.boolean().default(false).exactOptional(),
        boost_fx: z.array(z.string()).exactOptional(),
        boost_q: z.array(z.string()).exactOptional(),
        taxon: z.array(z.string()).exactOptional(),
        rows: z.int().default(20).exactOptional(),
        start: z.string().default('0').exactOptional(),
        highlight_class: z.string().exactOptional(),
        min_match: z.string().exactOptional(),
        exclude_groups: z.boolean().default(false).exactOptional(),
        minimal_tokenizer: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(AutocompleteResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchEntityHpoPlTerm: t.procedure
    .input(
      z.object({
        term: z.string(),
        rows: z.int().default(10).exactOptional(),
        start: z.string().default('0').exactOptional(),
        phenotype_group: z.string().exactOptional(),
        phenotype_group_label: z.string().exactOptional(),
        anatomical_system: z.string().exactOptional(),
        anatomical_system_label: z.string().exactOptional(),
        highlight_class: z.string().exactOptional(),
      }),
    )
    .output(LayResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchEntityTerm: t.procedure
    .input(
      z.object({
        term: z.string(),
        fq: z.array(z.string()).exactOptional(),
        category: z.array(z.string()).exactOptional(),
        prefix: z.array(z.string()).exactOptional(),
        include_eqs: z.boolean().default(false).exactOptional(),
        boost_fx: z.array(z.string()).exactOptional(),
        boost_q: z.array(z.string()).exactOptional(),
        taxon: z.array(z.string()).exactOptional(),
        rows: z.int().default(20).exactOptional(),
        start: z.string().default('0').exactOptional(),
        highlight_class: z.string().exactOptional(),
        min_match: z.string().exactOptional(),
        exclude_groups: z.boolean().default(false).exactOptional(),
        minimal_tokenizer: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(SearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
