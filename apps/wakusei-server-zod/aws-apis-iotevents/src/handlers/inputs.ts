import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      nextToken: z.string().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .exactOptional(),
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
    z.object({
      inputName: z
        .string()
        .regex(/^[a-zA-Z][a-zA-Z0-9_]*$/)
        .min(1)
        .max(128)
        .meta({ description: 'The name you want to give to the input.' }),
      inputDescription: z
        .string()
        .max(128)
        .meta({ description: 'A brief description of the input.' })
        .exactOptional(),
      inputDefinition: z
        .object({
          attributes: z
            .intersection(
              AttributesSchema,
              z
                .any()
                .meta({
                  description:
                    'The attributes from the JSON payload that are made available by the input. Inputs are derived from messages sent to the AWS IoT Events system using <code>BatchPutMessage</code>. Each such message contains a JSON payload, and those attributes (and their paired values) specified here are available for use in the <code>condition</code> expressions used by detectors that monitor this input. ',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'The definition of the input.' }),
      tags: z
        .array(TagSchema)
        .meta({ description: 'Metadata that can be used to manage the input.' })
        .exactOptional(),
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
    z.object({
      inputName: z
        .string()
        .regex(/^[a-zA-Z][a-zA-Z0-9_]*$/)
        .min(1)
        .max(128),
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
    z.object({
      inputName: z
        .string()
        .regex(/^[a-zA-Z][a-zA-Z0-9_]*$/)
        .min(1)
        .max(128),
      inputDescription: z
        .string()
        .max(128)
        .meta({ description: 'A brief description of the input.' })
        .exactOptional(),
      inputDefinition: z
        .object({
          attributes: z
            .intersection(
              AttributesSchema,
              z
                .any()
                .meta({
                  description:
                    'The attributes from the JSON payload that are made available by the input. Inputs are derived from messages sent to the AWS IoT Events system using <code>BatchPutMessage</code>. Each such message contains a JSON payload, and those attributes (and their paired values) specified here are available for use in the <code>condition</code> expressions used by detectors that monitor this input. ',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'The definition of the input.' }),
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
    z.object({
      inputName: z
        .string()
        .regex(/^[a-zA-Z][a-zA-Z0-9_]*$/)
        .min(1)
        .max(128),
    }),
  )
  .output(DeleteInputResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
