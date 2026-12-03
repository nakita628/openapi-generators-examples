import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      nextToken: v.optional(v.string()),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(250),
        ),
      ),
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
    v.object({
      inputName: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z][a-zA-Z0-9_]*$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        v.description('The name you want to give to the input.'),
      ),
      inputDescription: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(128)),
          v.description('A brief description of the input.'),
        ),
      ),
      inputDefinition: v.pipe(
        v.partial(
          v.object({
            attributes: v.intersect([
              AttributesSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The attributes from the JSON payload that are made available by the input. Inputs are derived from messages sent to the AWS IoT Events system using <code>BatchPutMessage</code>. Each such message contains a JSON payload, and those attributes (and their paired values) specified here are available for use in the <code>condition</code> expressions used by detectors that monitor this input. ',
                ),
              ),
            ]),
          }),
        ),
        v.description('The definition of the input.'),
      ),
      tags: v.optional(
        v.pipe(v.array(TagSchema), v.description('Metadata that can be used to manage the input.')),
      ),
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
    v.object({
      inputName: v.pipe(
        v.string(),
        v.regex(/^[a-zA-Z][a-zA-Z0-9_]*$/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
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
    v.object({
      inputName: v.pipe(
        v.string(),
        v.regex(/^[a-zA-Z][a-zA-Z0-9_]*$/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
      inputDescription: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(128)),
          v.description('A brief description of the input.'),
        ),
      ),
      inputDefinition: v.pipe(
        v.partial(
          v.object({
            attributes: v.intersect([
              AttributesSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The attributes from the JSON payload that are made available by the input. Inputs are derived from messages sent to the AWS IoT Events system using <code>BatchPutMessage</code>. Each such message contains a JSON payload, and those attributes (and their paired values) specified here are available for use in the <code>condition</code> expressions used by detectors that monitor this input. ',
                ),
              ),
            ]),
          }),
        ),
        v.description('The definition of the input.'),
      ),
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
    v.object({
      inputName: v.pipe(
        v.string(),
        v.regex(/^[a-zA-Z][a-zA-Z0-9_]*$/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
    }),
  )
  .output(DeleteInputResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
