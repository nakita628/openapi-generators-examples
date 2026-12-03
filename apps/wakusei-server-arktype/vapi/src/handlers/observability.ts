import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CreateScorecardDTOSchema,
  ScorecardMetricSchema,
  ScorecardPaginatedResponseSchema,
  ScorecardSchema,
} from '../components'

export const getObservabilityScorecardId = os
  .route({
    method: 'GET',
    path: '/observability/scorecard/{id}',
    tags: ['Observability/Scorecard'],
    summary: 'Get Scorecard',
  })
  .input(type({ id: type('string') }))
  .output(ScorecardSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteObservabilityScorecardId = os
  .route({
    method: 'DELETE',
    path: '/observability/scorecard/{id}',
    tags: ['Observability/Scorecard'],
    summary: 'Delete Scorecard',
  })
  .input(type({ id: type('string') }))
  .output(ScorecardSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchObservabilityScorecardId = os
  .route({
    method: 'PATCH',
    path: '/observability/scorecard/{id}',
    tags: ['Observability/Scorecard'],
    summary: 'Update Scorecard',
  })
  .input(
    type({
      id: type('string'),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
        .describe(
          'This is the name of the scorecard. It is only for user reference and will not be used for any evaluation.',
        ),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
        .describe(
          'This is the description of the scorecard. It is only for user reference and will not be used for any evaluation.',
        ),
      'metrics?': type(ScorecardMetricSchema)
        .array()
        .describe(
          'These are the metrics that will be used to evaluate the scorecard.\nEach metric will have a set of conditions and points that will be used to generate the score.',
        ),
      'assistantIds?': type('string[]').describe(
        "These are the assistant IDs that this scorecard is linked to.\nWhen linked to assistants, this scorecard will be available for evaluation during those assistants' calls.",
      ),
    }),
  )
  .output(ScorecardSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getObservabilityScorecard = os
  .route({
    method: 'GET',
    path: '/observability/scorecard',
    tags: ['Observability/Scorecard'],
    summary: 'List Scorecards',
  })
  .input(
    type({
      'id?': type('string'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 1'),
      'sortOrder?': type("'ASC' | 'DESC'"),
      'sortBy?': type("'createdAt' | 'duration' | 'cost'"),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 0 & number <= 1000'),
      'createdAtGt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'createdAtLt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'createdAtGe?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'createdAtLe?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updatedAtGt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updatedAtLt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updatedAtGe?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updatedAtLe?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    }),
  )
  .output(ScorecardPaginatedResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postObservabilityScorecard = os
  .route({
    method: 'POST',
    path: '/observability/scorecard',
    tags: ['Observability/Scorecard'],
    summary: 'Create Scorecard',
    successStatus: 201,
  })
  .input(CreateScorecardDTOSchema)
  .output(ScorecardSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
