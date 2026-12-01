import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CreateEvalCompletionsRunDataSourceSchema,
  CreateEvalJsonlRunDataSourceSchema,
  CreateEvalRequestSchema,
  CreateEvalResponsesRunDataSourceSchema,
  EvalListSchema,
  EvalRunListSchema,
  EvalRunOutputItemListSchema,
  EvalRunOutputItemSchema,
  EvalRunSchema,
  EvalSchema,
  MetadataSchema,
} from '../components'

export const getEvals = os
  .route({
    method: 'GET',
    path: '/evals',
    tags: ['Evals'],
    summary: 'List evals',
    description:
      'List evaluations for a project.\n\nDeprecated. OpenAI scheduled the shutdown of the Evals API for November 30, 2026.\n[Migrate to Promptfoo](https://developers.openai.com/cookbook/examples/evaluation/moving-from-openai-evals-to-promptfoo).\n',
    deprecated: true,
    successDescription: 'A list of evals',
  })
  .input(
    type({
      'after?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'order?': type("'asc' | 'desc'"),
      'order_by?': type("'created_at' | 'updated_at'"),
    }),
  )
  .output(EvalListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEvals = os
  .route({
    method: 'POST',
    path: '/evals',
    tags: ['Evals'],
    summary: 'Create eval',
    description:
      "Create the structure of an evaluation that can be used to test a model's performance.\nAn evaluation is a set of testing criteria and the config for a data source, which dictates the schema of the data used in the evaluation. After creating an evaluation, you can run it on different models and model parameters. We support several types of graders and datasources.\nFor more information, see the [Evals guide](https://developers.openai.com/api/docs/guides/evals).\n\nDeprecated. OpenAI scheduled the shutdown of the Evals API for November 30, 2026.\n[Migrate to Promptfoo](https://developers.openai.com/cookbook/examples/evaluation/moving-from-openai-evals-to-promptfoo).\n",
    deprecated: true,
    successStatus: 201,
  })
  .input(CreateEvalRequestSchema)
  .output(EvalSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEvalsEvalId = os
  .route({
    method: 'GET',
    path: '/evals/{eval_id}',
    tags: ['Evals'],
    summary: 'Get an eval',
    description:
      'Get an evaluation by ID.\n\nDeprecated. OpenAI scheduled the shutdown of the Evals API for November 30, 2026.\n[Migrate to Promptfoo](https://developers.openai.com/cookbook/examples/evaluation/moving-from-openai-evals-to-promptfoo).\n',
    deprecated: true,
    successDescription: 'The evaluation',
  })
  .input(type({ eval_id: type('string') }))
  .output(EvalSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEvalsEvalId = os
  .route({
    method: 'POST',
    path: '/evals/{eval_id}',
    tags: ['Evals'],
    summary: 'Update an eval',
    description:
      'Update certain properties of an evaluation.\n\nDeprecated. OpenAI scheduled the shutdown of the Evals API for November 30, 2026.\n[Migrate to Promptfoo](https://developers.openai.com/cookbook/examples/evaluation/moving-from-openai-evals-to-promptfoo).\n',
    deprecated: true,
    successDescription: 'The updated evaluation',
  })
  .input(
    type({
      eval_id: type('string'),
      'name?': type('string').describe('Rename the evaluation.'),
      'metadata?': MetadataSchema,
    }),
  )
  .output(EvalSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEvalsEvalId = os
  .route({
    method: 'DELETE',
    path: '/evals/{eval_id}',
    tags: ['Evals'],
    summary: 'Delete an eval',
    description:
      'Delete an evaluation.\n\nDeprecated. OpenAI scheduled the shutdown of the Evals API for November 30, 2026.\n[Migrate to Promptfoo](https://developers.openai.com/cookbook/examples/evaluation/moving-from-openai-evals-to-promptfoo).\n',
    deprecated: true,
    successDescription: 'Successfully deleted the evaluation.',
  })
  .input(type({ eval_id: type('string') }))
  .output(type({ object: 'string', deleted: 'boolean', eval_id: 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEvalsEvalIdRuns = os
  .route({
    method: 'GET',
    path: '/evals/{eval_id}/runs',
    tags: ['Evals'],
    summary: 'Get eval runs',
    description:
      'Get a list of runs for an evaluation.\n\nDeprecated. OpenAI scheduled the shutdown of the Evals API for November 30, 2026.\n[Migrate to Promptfoo](https://developers.openai.com/cookbook/examples/evaluation/moving-from-openai-evals-to-promptfoo).\n',
    deprecated: true,
    successDescription: 'A list of runs for the evaluation',
  })
  .input(
    type({
      eval_id: type('string'),
      'after?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'order?': type("'asc' | 'desc'"),
      'status?': type("'queued' | 'in_progress' | 'completed' | 'canceled' | 'failed'"),
    }),
  )
  .output(EvalRunListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEvalsEvalIdRuns = os
  .route({
    method: 'POST',
    path: '/evals/{eval_id}/runs',
    tags: ['Evals'],
    summary: 'Create eval run',
    description:
      'Kicks off a new run for a given evaluation, specifying the data source, and what model configuration to use to test. The datasource will be validated against the schema specified in the config of the evaluation.\n\nDeprecated. OpenAI scheduled the shutdown of the Evals API for November 30, 2026.\n[Migrate to Promptfoo](https://developers.openai.com/cookbook/examples/evaluation/moving-from-openai-evals-to-promptfoo).\n',
    deprecated: true,
    successStatus: 201,
    successDescription: 'Successfully created a run for the evaluation',
  })
  .input(
    type({
      eval_id: type('string'),
      'name?': type('string').describe('The name of the run.'),
      'metadata?': MetadataSchema,
      data_source: type(
        type(CreateEvalJsonlRunDataSourceSchema).or(CreateEvalCompletionsRunDataSourceSchema),
      )
        .or(CreateEvalResponsesRunDataSourceSchema)
        .describe("Details about the run's data source."),
    }),
  )
  .output(EvalRunSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEvalsEvalIdRunsRunId = os
  .route({
    method: 'GET',
    path: '/evals/{eval_id}/runs/{run_id}',
    tags: ['Evals'],
    summary: 'Get an eval run',
    description:
      'Get an evaluation run by ID.\n\nDeprecated. OpenAI scheduled the shutdown of the Evals API for November 30, 2026.\n[Migrate to Promptfoo](https://developers.openai.com/cookbook/examples/evaluation/moving-from-openai-evals-to-promptfoo).\n',
    deprecated: true,
    successDescription: 'The evaluation run',
  })
  .input(type({ eval_id: type('string'), run_id: type('string') }))
  .output(EvalRunSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEvalsEvalIdRunsRunId = os
  .route({
    method: 'DELETE',
    path: '/evals/{eval_id}/runs/{run_id}',
    tags: ['Evals'],
    summary: 'Delete eval run',
    description:
      'Delete an eval run.\n\nDeprecated. OpenAI scheduled the shutdown of the Evals API for November 30, 2026.\n[Migrate to Promptfoo](https://developers.openai.com/cookbook/examples/evaluation/moving-from-openai-evals-to-promptfoo).\n',
    deprecated: true,
    successDescription: 'Successfully deleted the eval run',
  })
  .input(type({ eval_id: type('string'), run_id: type('string') }))
  .output(type({ 'object?': 'string', 'deleted?': 'boolean', 'run_id?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEvalsEvalIdRunsRunIdCancel = os
  .route({
    method: 'POST',
    path: '/evals/{eval_id}/runs/{run_id}/cancel',
    tags: ['Evals'],
    summary: 'Cancel eval run',
    description:
      'Cancel an ongoing evaluation run.\n\nDeprecated. OpenAI scheduled the shutdown of the Evals API for November 30, 2026.\n[Migrate to Promptfoo](https://developers.openai.com/cookbook/examples/evaluation/moving-from-openai-evals-to-promptfoo).\n',
    deprecated: true,
    successDescription: 'The canceled eval run object',
  })
  .input(type({ eval_id: type('string'), run_id: type('string') }))
  .output(EvalRunSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEvalsEvalIdRunsRunIdOutputItems = os
  .route({
    method: 'GET',
    path: '/evals/{eval_id}/runs/{run_id}/output_items',
    tags: ['Evals'],
    summary: 'Get eval run output items',
    description:
      'Get a list of output items for an evaluation run.\n\nDeprecated. OpenAI scheduled the shutdown of the Evals API for November 30, 2026.\n[Migrate to Promptfoo](https://developers.openai.com/cookbook/examples/evaluation/moving-from-openai-evals-to-promptfoo).\n',
    deprecated: true,
    successDescription: 'A list of output items for the evaluation run',
  })
  .input(
    type({
      eval_id: type('string'),
      run_id: type('string'),
      'after?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'status?': type("'fail' | 'pass'"),
      'order?': type("'asc' | 'desc'"),
    }),
  )
  .output(EvalRunOutputItemListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEvalsEvalIdRunsRunIdOutputItemsOutputItemId = os
  .route({
    method: 'GET',
    path: '/evals/{eval_id}/runs/{run_id}/output_items/{output_item_id}',
    tags: ['Evals'],
    summary: 'Get an output item of an eval run',
    description:
      'Get an evaluation run output item by ID.\n\nDeprecated. OpenAI scheduled the shutdown of the Evals API for November 30, 2026.\n[Migrate to Promptfoo](https://developers.openai.com/cookbook/examples/evaluation/moving-from-openai-evals-to-promptfoo).\n',
    deprecated: true,
    successDescription: 'The evaluation run output item',
  })
  .input(type({ eval_id: type('string'), run_id: type('string'), output_item_id: type('string') }))
  .output(EvalRunOutputItemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
