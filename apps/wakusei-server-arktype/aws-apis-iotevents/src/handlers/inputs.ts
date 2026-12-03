import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AttributesSchema,
  CreateInputResponseSchema,
  DeleteInputResponseSchema,
  DescribeInputResponseSchema,
  ListInputsResponseSchema,
  TagSchema,
  UpdateInputResponseSchema,
} from '../components'

export const getInputs = os
  .route({
    method: 'GET',
    path: '/inputs',
    description: 'Lists the inputs you have created.',
    successDescription: 'Success',
  })
  .input(
    type({
      'nextToken?': type('string'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
    }),
  )
  .output(ListInputsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInputs = os
  .route({
    method: 'POST',
    path: '/inputs',
    description: 'Creates an input.',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    type({
      inputName: type('string')
        .and(/^[a-zA-Z][a-zA-Z0-9_]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('The name you want to give to the input.'),
      'inputDescription?': type('string')
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('A brief description of the input.'),
      inputDefinition: type({
        'attributes?': type(AttributesSchema).and(
          type('unknown').describe(
            'The attributes from the JSON payload that are made available by the input. Inputs are derived from messages sent to the AWS IoT Events system using <code>BatchPutMessage</code>. Each such message contains a JSON payload, and those attributes (and their paired values) specified here are available for use in the <code>condition</code> expressions used by detectors that monitor this input. ',
          ),
        ),
      }).describe('The definition of the input.'),
      'tags?': type(TagSchema).array().describe('Metadata that can be used to manage the input.'),
    }),
  )
  .output(CreateInputResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInputsInputName = os
  .route({
    method: 'GET',
    path: '/inputs/{inputName}',
    description: 'Describes an input.',
    successDescription: 'Success',
  })
  .input(
    type({
      inputName: type('string')
        .and(/^[a-zA-Z][a-zA-Z0-9_]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    }),
  )
  .output(DescribeInputResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putInputsInputName = os
  .route({
    method: 'PUT',
    path: '/inputs/{inputName}',
    description: 'Updates an input.',
    successDescription: 'Success',
  })
  .input(
    type({
      inputName: type('string')
        .and(/^[a-zA-Z][a-zA-Z0-9_]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'inputDescription?': type('string')
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('A brief description of the input.'),
      inputDefinition: type({
        'attributes?': type(AttributesSchema).and(
          type('unknown').describe(
            'The attributes from the JSON payload that are made available by the input. Inputs are derived from messages sent to the AWS IoT Events system using <code>BatchPutMessage</code>. Each such message contains a JSON payload, and those attributes (and their paired values) specified here are available for use in the <code>condition</code> expressions used by detectors that monitor this input. ',
          ),
        ),
      }).describe('The definition of the input.'),
    }),
  )
  .output(UpdateInputResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteInputsInputName = os
  .route({
    method: 'DELETE',
    path: '/inputs/{inputName}',
    description: 'Deletes an input.',
    successDescription: 'Success',
  })
  .input(
    type({
      inputName: type('string')
        .and(/^[a-zA-Z][a-zA-Z0-9_]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    }),
  )
  .output(DeleteInputResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
