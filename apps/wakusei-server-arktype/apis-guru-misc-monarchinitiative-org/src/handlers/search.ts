import { os } from '@orpc/server'
import { type } from 'arktype'
import { AutocompleteResultsSchema, LayResultsSchema, SearchResultSchema } from '../components'

export const getSearchEntityAutocompleteTerm = os
  .route({
    method: 'GET',
    path: '/search/entity/autocomplete/{term}',
    tags: ['search'],
    summary: 'Returns list of matching concepts or entities using lexical search',
    successDescription: 'Success',
  })
  .input(
    type({
      term: type('string'),
      'fq?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'category?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'prefix?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'include_eqs?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'boost_fx?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'boost_q?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'taxon?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'rows?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'start?': type('string'),
      'highlight_class?': type('string'),
      'min_match?': type('string'),
      'exclude_groups?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'minimal_tokenizer?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(AutocompleteResultsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSearchEntityHpoPlTerm = os
  .route({
    method: 'GET',
    path: '/search/entity/hpo-pl/{term}',
    tags: ['search'],
    summary: 'Returns list of matching concepts or entities using lexical search',
    successDescription: 'Success',
  })
  .input(
    type({
      term: type('string'),
      'rows?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'start?': type('string'),
      'phenotype_group?': type('string'),
      'phenotype_group_label?': type('string'),
      'anatomical_system?': type('string'),
      'anatomical_system_label?': type('string'),
      'highlight_class?': type('string'),
    }),
  )
  .output(LayResultsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSearchEntityTerm = os
  .route({
    method: 'GET',
    path: '/search/entity/{term}',
    tags: ['search'],
    summary: 'Returns list of matching concepts or entities using lexical search',
    successDescription: 'Success',
  })
  .input(
    type({
      term: type('string'),
      'fq?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'category?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'prefix?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'include_eqs?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'boost_fx?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'boost_q?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'taxon?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'rows?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'start?': type('string'),
      'highlight_class?': type('string'),
      'min_match?': type('string'),
      'exclude_groups?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'minimal_tokenizer?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(SearchResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
